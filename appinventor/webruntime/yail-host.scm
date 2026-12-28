;;; -*- mode: scheme -*-
;;; Supertech: browser versions of the block-language primitives.
;;;
;;; The Android runtime (buildserver/.../resources/runtime.scm) implements these by calling
;;; Java. This file supplies the same names in plain Scheme for "Test in Web".
;;; yail-core.scm holds the primitives that could be taken over unchanged.

;;; Errors

(define-record-type yail-error
  (make-yail-error message type)
  yail-error?
  (message yail-error-message)
  (type yail-error-type))

(define (exception->message e)
  (if (yail-error? e)
      (yail-error-message e)
      (call-with-output-string (lambda (port) (display-exception e port)))))

(define (signal-runtime-error message error-type)
  (raise (make-yail-error message error-type)))

;;; The only form error raised by the primitives is division by zero.
(define ERROR_DIVISION_BY_ZERO 3200)
(define (signal-runtime-form-error function-name error-number message)
  (signal-runtime-error (string-append "Cannot divide " (coerce-to-string message) " by zero.")
                        function-name))

;;; Runs thunk. An error is reported and stops only this event, not the whole app.
(define (run-event thunk)
  ((call-with-current-continuation
    (lambda (k)
      (with-exception-handler
       (lambda (e)
         (k (lambda ()
              (let ((message (exception->message e)))
                (!s "RetValManager.runtimeError(@scm2host@(@1@));" message)))))
       (lambda ()
         (thunk)
         (lambda () #!void)))))))

;;; (yfmt "text ~A" value ...) understands ~A ~S ~P ~% and ~~
(define (yfmt str . args)
  (call-with-output-string
   (lambda (port)
     (let loop ((cs (string->list str)) (args args))
       (cond ((null? cs) #!void)
             ((and (char=? (car cs) #\~) (pair? (cdr cs)))
              (case (cadr cs)
                ((#\A #\a) (display (car args) port) (loop (cddr cs) (cdr args)))
                ((#\S #\s) (write (car args) port) (loop (cddr cs) (cdr args)))
                ((#\P #\p)
                 (if (not (equal? (car args) 1)) (display "s" port))
                 (loop (cddr cs) (cdr args)))
                ((#\%) (newline port) (loop (cddr cs) args))
                (else (display (cadr cs) port) (loop (cddr cs) args))))
             (else (display (car cs) port) (loop (cdr cs) args)))))))

;;; Variables and procedures are kept in Scheme, so lists stay shared and fractions stay exact.

(define *global-vars* (make-table test: eq?))

(define (add-global-var-to-current-form-environment name object)
  (table-set! *global-vars* name object)
  *the-null-value*)

(define (lookup-global-var-in-current-form-environment name #!optional (default-value #f))
  (table-ref *global-vars* name default-value))

(define (reset-global-vars)
  (set! *global-vars* (make-table test: eq?)))

;;; Values passed to and from components

(define (->host value)
  (cond ((and (number? value) (exact? value) (not (integer? value))) (exact->inexact value))
        ((yail-list? value) (map ->host (cdr value)))
        (else value)))

(define (component? x)
  (##foreign? x))

(define (component-type-name component)
  (!e "@host2scm@(appinventor.ComponentFactory.typeName(@scm2host@(@1@)))" component))

(define (sanitize-component-data data)
  (cond ((string? data) data)
        ((yail-dictionary? data) data)
        ((yail-list? data) data)
        ((or (pair? data) (null? data)) (kawa-list->yail-list data))
        ((vector? data) (kawa-list->yail-list (vector->list data)))
        (else (sanitize-atomic data))))

(define (invoke-method component method-name args)
  (let ((name (if (symbol? method-name) (symbol->string method-name) method-name))
        (args (map ->host args)))
    (check-host-result
     (!e "yailInvoke(@scm2host@(@1@), @scm2host@(@2@), @scm2host@(@3@))" component name args))))

;;; Turns a failure inside a component into a runtime error that the editor can show.
(define (check-host-result result)
  (let ((message (!e "@host2scm@(@1@.error)" result)))
    (if (string? message)
        (signal-runtime-error message "Component error")
        (!e "@host2scm@(@1@.value)" result))))

(define (call-method component method-name arglist typelist)
  (let ((coerced-args (coerce-args method-name arglist typelist)))
    (if (all-coercible? coerced-args)
        (sanitize-component-data (invoke-method component method-name coerced-args))
        (generate-runtime-type-error method-name arglist))))

(define (call-component-method component-name method-name arglist typelist)
  (call-method (lookup-in-current-form-environment component-name) method-name arglist typelist))

(define (call-component-type-method component component-type method-name arglist typelist)
  (call-method (check-component component component-type) method-name arglist (cdr typelist)))

(define (check-component component component-type)
  (if (is-coercible? (coerce-to-component-of-type component component-type))
      component
      (signal-runtime-error
       (yfmt "Expected a ~A component but got ~A instead."
             component-type (get-display-representation component))
       "Problem with application")))

(define (coerce-to-component arg)
  (cond ((component? arg) arg)
        ((symbol? arg) (or (lookup-in-current-form-environment arg) *non-coercible-value*))
        (else *non-coercible-value*)))

(define (short-type-name type)
  (let* ((s (if (symbol? type) (symbol->string type) type))
         (parts (split-string s ".")))
    (list-ref parts (- (length parts) 1))))

(define (coerce-to-component-of-type arg type)
  (let ((component (coerce-to-component arg)))
    (if (and (component? component)
             (equal? (component-type-name component) (short-type-name type)))
        component
        *non-coercible-value*)))

(define (get-property-and-check component component-type prop-name)
  (let ((component (check-component component component-type)))
    (sanitize-component-data
     (!e "@host2scm@(@scm2host@(@1@)[@scm2host@(@2@)])" component (symbol->string prop-name)))))

(define (set-and-coerce-property-and-check! component comp-type prop-sym property-value property-type)
  (%set-and-coerce-property! (check-component component comp-type)
                             prop-sym property-value property-type))

(define (%set-and-coerce-property! component prop-name property-value property-type)
  (let ((value (coerce-arg property-value property-type)))
    (if (is-coercible? value)
        (let ((host-value (->host value)) (name (symbol->string prop-name)))
          (check-host-result
           (!e "yailSet(@scm2host@(@1@), @scm2host@(@2@), @scm2host@(@3@))"
               component name host-value))
          *the-null-value*)
        (generate-runtime-type-error prop-name (list property-value)))))

(define (generate-runtime-type-error proc-name arglist)
  (let ((string-name (coerce-to-string proc-name)))
    (signal-runtime-error
     (string-append "The operation " string-name
                    (yfmt " cannot accept the argument~P: " (length arglist))
                    (show-arglist-no-parens arglist))
     (string-append "Bad arguments to " string-name))))

(define (coerce-arg arg type)
  (let ((arg (sanitize-atomic arg)))
    (case type
      ((number) (coerce-to-number arg))
      ((text) (coerce-to-text arg))
      ((boolean) (coerce-to-boolean arg))
      ((list pair) (coerce-to-yail-list arg))
      ((list-of-number) (coerce-to-number-list arg))
      ((component) (coerce-to-component arg))
      ((key) (coerce-to-key arg))
      ((dictionary) (coerce-to-dictionary arg))
      ((any InstantInTime) arg)
      (else (if (component? arg) (coerce-to-component-of-type arg type) arg)))))

(define (coerce-to-number arg)
  (cond ((number? arg) arg)
        ((string? arg) (or (padded-string->number arg) *non-coercible-value*))
        (else *non-coercible-value*)))

(define (padded-string->number s)
  (let ((s (string-trim s)))
    (and (is-decimal-text? s)
         (string->number (if (char=? (string-ref s 0) #\+) (substring s 1 (string-length s)) s)))))

(define (is-decimal-text? s)
  (!e "@host2scm@(/^[+-]?([0-9]+\\.?[0-9]*|\\.[0-9]+)([eE][+-]?[0-9]+)?$/.test(@scm2host@(@1@)))" s))

(define (is-number? arg)
  (or (number? arg) (and (string? arg) (padded-string->number arg) #t)))

(define (coerce-to-number-list l)
  (if (yail-list? l)
      (let ((coerced (map coerce-to-number (cdr l))))
        (if (all-coercible? coerced) (apply make-yail-list coerced) *non-coercible-value*))
      *non-coercible-value*))

(define (coerce-to-yail-list arg)
  (cond ((yail-list? arg) arg)
        ((yail-dictionary? arg) (yail-dictionary-dict-to-alist arg))
        (else *non-coercible-value*)))

(define (coerce-to-dictionary arg)
  (cond ((yail-dictionary? arg) arg)
        ((yail-list? arg) (yail-dictionary-alist-to-dict arg))
        (else *non-coercible-value*)))

(define (coerce-to-key arg)
  (cond ((number? arg) arg)
        ((string? arg) arg)
        ((component? arg) arg)
        (else *non-coercible-value*)))

(define (appinventor-number->string n)
  (cond ((not (real? n)) (call-with-output-string (lambda (port) (display n port))))
        ((and (inexact? n) (not (finite? n))) (*format-inexact* n))
        ((integer? n) (number->string (inexact->exact n)))
        (else (*format-inexact* (exact->inexact n)))))

(define (get-display-representation arg)
  (display-value arg #f))

(define (get-json-display-representation arg)
  (display-value arg #t))

(define (coerce-to-string arg)
  (if (string? arg) arg (display-value arg #f)))

(define (display-value arg nested?)
  (cond ((eq? arg *the-null-value*) *the-null-value-printed-rep*)
        ((symbol? arg) (symbol->string arg))
        ((string? arg)
         (cond (nested? (!e "@host2scm@(JSON.stringify(@scm2host@(@1@)))" arg))
               ((string=? arg "") *the-empty-string-printed-rep*)
               (else arg)))
        ((number? arg) (appinventor-number->string arg))
        ((boolean? arg) (boolean->string arg))
        ((yail-dictionary? arg)
         (string-append
          "{"
          (join-strings (map (lambda (p)
                               (string-append (display-value (coerce-to-string (car p)) #t)
                                              ": " (display-value (cdr p) #t)))
                             (dict-pairs arg))
                        ", ")
          "}"))
        ((yail-list? arg) (display-value (cdr arg) #t))
        ((or (pair? arg) (null? arg))
         (string-append "[" (join-strings (map (lambda (x) (display-value x #t)) arg) ", ") "]"))
        ((component? arg) (string-append (component-type-name arg) " component"))
        (else (call-with-output-string (lambda (port) (display arg port))))))

(define (join-strings strings separator)
  (let ((strings (map coerce-to-string strings)))
    (if (null? strings)
        ""
        (apply string-append
               (car strings)
               (let loop ((rest (cdr strings)))
                 (if (null? rest) '() (cons separator (cons (car rest) (loop (cdr rest))))))))))

(define (show-arglist-no-parens args)
  (join-strings (map (lambda (x) (string-append "[" (get-display-representation x) "]")) args)
                ", "))

(define (sanitize-return-value component func-name value)
  (sanitize-component-data value))

;;; Math

(define (format-as-decimal number places)
  (if (and (integer? places) (>= places 0))
      (!e "@host2scm@(Number(@scm2host@(@1@)).toFixed(@scm2host@(@2@)))" (->host number) (->host places))
      (signal-runtime-error
       (string-append "format-as-decimal was called with "
                      (get-display-representation places)
                      " as the number of decimal places.  This number must be a non-negative integer.")
       "Bad number of decimal places for format as decimal")))

;;; Colors are signed 32-bit numbers, as on Android.
(define (make-color components)
  (let* ((parts (map make-exact-yail-integer (yail-list-contents components)))
         (alpha (if (> (length parts) 3) (list-ref parts 3) *alpha-opaque*))
         (byte (lambda (n shift) (arithmetic-shift (bitwise-and n 255) shift))))
    (if (< (length parts) 3)
        (signal-runtime-error "Make color needs red, green and blue." "Bad arguments to make color"))
    (let ((color (+ (byte alpha 24) (byte (car parts) 16) (byte (cadr parts) 8)
                    (byte (caddr parts) 0))))
      (if (>= color 2147483648) (- color 4294967296) color))))

(define (random-set-seed seed) *the-null-value*)
(define (random-fraction) (!e "@host2scm@(Math.random())"))
(define (random-integer low high)
  (let ((low (inexact->exact (ceiling low))) (high (inexact->exact (floor high))))
    (if (> low high)
        (random-integer high low)
        (+ low (inexact->exact (floor (* (random-fraction) (+ 1 (- high low)))))))))

(define (bitwise-arithmetic-shift-left n count) (arithmetic-shift n count))
(define (bitwise-arithmetic-shift-right n count) (arithmetic-shift n (- count)))

(define (matches-digits? text pattern)
  (!e "@host2scm@(new RegExp('^[' + @scm2host@(@2@) + ']+$').test(@scm2host@(@1@)))"
      (coerce-to-string text) pattern))
(define (is-base10? arg) (matches-digits? arg "0-9"))
(define (is-hexadecimal? arg) (matches-digits? arg "0-9a-fA-F"))
(define (is-binary? arg) (matches-digits? arg "01"))

;;; Text

(define (string-to-upper-case s) (!e "@host2scm@(@scm2host@(@1@).toUpperCase())" s))
(define (string-to-lower-case s) (!e "@host2scm@(@scm2host@(@1@).toLowerCase())" s))
(define (string-to-title-case s)
  (join-strings
   (map (lambda (word)
          (if (string=? word "")
              word
              (string-append (string-to-upper-case (substring word 0 1))
                             (string-to-lower-case (substring word 1 (string-length word))))))
        (split-string s " "))
   " "))
(define (string-trim s) (!e "@host2scm@(@scm2host@(@1@).trim())" s))
(define (string-reverse s) (!e "@host2scm@(Array.from(@scm2host@(@1@)).reverse().join(''))" s))
(define (string-starts-at text piece)
  (!e "@host2scm@(@scm2host@(@1@).indexOf(@scm2host@(@2@)) + 1)" text piece))
(define (string-contains text piece) (> (string-starts-at text piece) 0))
(define (string-replace-all text substring replacement)
  (if (string=? substring "")
      text
      (join-strings (split-string text substring) replacement)))

(define (split-string text at)
  (vector->list (!e "@host2scm@(@scm2host@(@1@).split(@scm2host@(@2@)))" text at)))

;;; Splits text at any of the strings in seps, at most limit pieces (0 means no limit).
(define (split-any text seps limit)
  (!e "@host2scm@((function (text, seps, limit) {
         var out = [], rest = text;
         while (!limit || out.length < limit - 1) {
           var at = -1, len = 0;
           for (var i = 0; i < seps.length; i++) {
             var p = seps[i] === '' ? (rest.length > 1 ? 1 : -1) : rest.indexOf(seps[i]);
             if (p >= 0 && (at < 0 || p < at)) { at = p; len = seps[i].length; }
           }
           if (at < 0) break;
           out.push(rest.substring(0, at));
           rest = rest.substring(at + len);
         }
         out.push(rest);
         return out;
       })(@scm2host@(@1@), @scm2host@(@2@), @scm2host@(@3@)))"
      text seps limit))

(define (separators at who)
  (if (null? (yail-list-contents at))
      (signal-runtime-error (string-append who ": The list of places to split at is empty.")
                            "Invalid text operation")
      (map coerce-to-string (yail-list-contents at))))

(define (string-split text at) (kawa-list->yail-list (split-any text (list at) 0)))
(define (string-split-at-first text at) (kawa-list->yail-list (split-any text (list at) 2)))
(define (string-split-at-any text at)
  (kawa-list->yail-list (split-any text (separators at "split at any") 0)))
(define (string-split-at-first-of-any text at)
  (kawa-list->yail-list (split-any text (separators at "split at first of any") 2)))
(define (string-split-at-spaces text)
  (kawa-list->yail-list (!e "@host2scm@(@scm2host@(@1@).trim().split(/\\s+/))" text)))

(define (string-replace-mappings text mappings longest-first?)
  (let ((pairs (map (lambda (p) (list (coerce-to-string (car p)) (coerce-to-string (cdr p))))
                    (dict-pairs mappings))))
    (!e "@host2scm@((function (text, pairs, longest) {
           if (longest) pairs = pairs.slice().sort(function (a, b) { return b[0].length - a[0].length; });
           var out = '', i = 0;
           while (i < text.length) {
             var hit = null;
             for (var j = 0; j < pairs.length && !hit; j++)
               if (pairs[j][0] !== '' && text.startsWith(pairs[j][0], i)) hit = pairs[j];
             if (hit) { out += hit[1]; i += hit[0].length; } else { out += text[i++]; }
           }
           return out;
         })(@scm2host@(@1@), @scm2host@(@2@), @scm2host@(@3@)))"
        text pairs longest-first?)))
(define (string-replace-mappings-longest-string text mappings)
  (string-replace-mappings text mappings #t))
(define (string-replace-mappings-earliest-occurrence text mappings)
  (string-replace-mappings text mappings #f))
(define (string-replace-mappings-dictionary text mappings)
  (let loop ((text text) (pairs (dict-pairs mappings)))
    (if (null? pairs)
        text
        (loop (string-replace-all text (coerce-to-string (caar pairs)) (coerce-to-string (cdar pairs)))
              (cdr pairs)))))

;;; Lists. A list is a Scheme list whose first element is the symbol *list*.

(define (yail-list? x) (and (pair? x) (eq? (car x) '*list*)))
(define (make-yail-list . args) (cons '*list* args))
(define (insert-yail-list-header x) (cons '*list* x))
(define (kawa-list->yail-list x)
  (cond ((null? x) (make-yail-list))
        ((vector? x) (kawa-list->yail-list (vector->list x)))
        ((not (pair? x)) (sanitize-atomic x))
        ((yail-list? x) x)
        (else (cons '*list* (map kawa-list->yail-list x)))))
(define (yail-list-copy yl)
  (if (yail-list? yl) (cons '*list* (map yail-list-copy (cdr yl))) yl))
(define (yail-list-sort yl)
  (insert-yail-list-header (yail-mergesort is-leq? (yail-list-contents yl))))
(define (yail-list-sort-comparator lessthan? yl)
  (insert-yail-list-header (yail-mergesort lessthan? (yail-list-contents yl))))
(define (yail-list-sort-key key yl)
  (insert-yail-list-header (mergesort-key is-leq? key (yail-list-contents yl))))
(define (yail-typeof val)
  (cond ((boolean? val) 'boolean)
        ((number? val) 'number)
        ((string? val) 'text)
        ((yail-list? val) 'list)
        (else 'component)))
(define (component-lt? a b) (string<? (component-type-name a) (component-type-name b)))
(define (component-eq? a b) (eq? a b))
(define (component-leq? a b) (or (component-eq? a b) (component-lt? a b)))

(define (csv-cell x)
  (!e "@host2scm@('\"' + @scm2host@(@1@).replace(/\"/g, '\"\"') + '\"')" (coerce-to-string x)))
(define (yail-list-to-csv-row yl)
  (join-strings (map csv-cell (yail-list-contents yl)) ","))
(define (yail-list-to-csv-table yl)
  (apply string-append
         (map (lambda (row) (string-append (yail-list-to-csv-row row) "\r\n"))
              (yail-list-contents yl))))
(define (yail-list-from-csv-table str)
  (kawa-list->yail-list
   (!e "@host2scm@((function (s) {
          var rows = [], row = [], cell = '', quoted = false;
          s = s.replace(/\\r\\n/g, '\\n').replace(/\\n$/, '');
          for (var i = 0; i < s.length; i++) {
            var c = s[i];
            if (quoted) {
              if (c === '\"' && s[i + 1] === '\"') { cell += '\"'; i++; }
              else if (c === '\"') quoted = false;
              else cell += c;
            } else if (c === '\"') quoted = true;
            else if (c === ',') { row.push(cell); cell = ''; }
            else if (c === '\\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
            else cell += c;
          }
          row.push(cell); rows.push(row);
          return rows;
        })(@scm2host@(@1@)))" str)))
(define (yail-list-from-csv-row str)
  (let ((table (yail-list-from-csv-table str)))
    (if (= (length table) 2)
        (cadr table)
        (signal-runtime-error
         "Cannot parse text argument to \"list from csv row\" as CSV-formatted row"
         "Bad arguments to list from csv row"))))

;;; Dictionaries keep their pairs in the order they were added.

(define-record-type yail-dictionary
  (make-dict pairs)
  yail-dictionary?
  (pairs dict-pairs dict-pairs-set!))

(define (dict-find key dict)
  (let loop ((pairs (dict-pairs dict)))
    (cond ((null? pairs) #f)
          ((yail-equal? key (caar pairs)) (car pairs))
          (else (loop (cdr pairs))))))
(define (yail-dictionary-set-pair key dict value)
  (let ((pair (dict-find key dict)))
    (if pair
        (set-cdr! pair value)
        (dict-pairs-set! dict (append (dict-pairs dict) (list (cons key value)))))
    *the-null-value*))
(define (make-dictionary-pair key value) (make-yail-list key value))
(define (make-yail-dictionary . pairs)
  (yail-dictionary-alist-to-dict (insert-yail-list-header pairs)))
(define (yail-dictionary-alist-to-dict alist)
  (let ((dict (make-dict '())))
    (for-each
     (lambda (p)
       (if (pair-ok? p)
           (yail-dictionary-set-pair (cadr p) dict (caddr p))
           (signal-runtime-error
            (yfmt "List of pairs to dict: the list ~A is not a well-formed list of pairs"
                  (get-display-representation alist))
            "Invalid list of pairs")))
     (yail-list-contents alist))
    dict))
(define (yail-dictionary-dict-to-alist dict)
  (insert-yail-list-header (map (lambda (p) (make-yail-list (car p) (cdr p))) (dict-pairs dict))))
(define (yail-dictionary-delete-pair dict key)
  (let ((pair (dict-find key dict)))
    (dict-pairs-set! dict (let loop ((pairs (dict-pairs dict)))
                            (cond ((null? pairs) '())
                                  ((eq? (car pairs) pair) (cdr pairs))
                                  (else (cons (car pairs) (loop (cdr pairs)))))))
    *the-null-value*))
(define (yail-dictionary-lookup key dict default)
  (cond ((yail-dictionary? dict)
         (let ((pair (dict-find key dict))) (if pair (cdr pair) default)))
        ((yail-list? dict) (yail-alist-lookup key dict default))
        (else default)))
(define (yail-dictionary-recursive-lookup keys dict default)
  (let loop ((keys (yail-list-contents keys)) (value dict))
    (cond ((null? keys) value)
          ((yail-dictionary? value)
           (let ((pair (dict-find (car keys) value)))
             (if pair (loop (cdr keys) (cdr pair)) default)))
          ((yail-list? value)
           (let ((i (coerce-to-number (car keys))))
             (if (and (number? i) (integer? i) (<= 1 i (yail-list-length value)))
                 (loop (cdr keys) (yail-list-get-item value i))
                 default)))
          (else default))))
(define (yail-dictionary-recursive-set keys dict value)
  (let loop ((keys (yail-list-contents keys)) (target dict))
    (cond ((null? keys) *the-null-value*)
          ((yail-list? target)
           (if (null? (cdr keys))
               (yail-list-set-item! target (coerce-to-number (car keys)) value)
               (loop (cdr keys) (yail-list-get-item target (coerce-to-number (car keys))))))
          ((null? (cdr keys)) (yail-dictionary-set-pair (car keys) target value))
          (else
           (if (not (dict-find (car keys) target))
               (yail-dictionary-set-pair (car keys) target (make-dict '())))
           (loop (cdr keys) (cdr (dict-find (car keys) target)))))))
(define (yail-dictionary-walk path dict)
  (insert-yail-list-header
   (let walk ((keys (yail-list-contents path)) (value dict))
     (cond ((null? keys) (list value))
           ((eq? (car keys) 'ALL)
            (apply append
                   (map (lambda (v) (walk (cdr keys) v))
                        (cond ((yail-dictionary? value) (map cdr (dict-pairs value)))
                              ((yail-list? value) (cdr value))
                              (else '())))))
           (else
            (let ((next (yail-dictionary-recursive-lookup (make-yail-list (car keys)) value walk)))
              (if (eq? next walk) '() (walk (cdr keys) next))))))))
(define (yail-dictionary-get-keys dict) (insert-yail-list-header (map car (dict-pairs dict))))
(define (yail-dictionary-get-values dict) (insert-yail-list-header (map cdr (dict-pairs dict))))
(define (yail-dictionary-is-key-in key dict) (and (dict-find key dict) #t))
(define (yail-dictionary-length dict) (length (dict-pairs dict)))
(define (yail-dictionary-copy dict)
  (make-dict (map (lambda (p)
                    (cons (car p)
                          (cond ((yail-dictionary? (cdr p)) (yail-dictionary-copy (cdr p)))
                                ((yail-list? (cdr p)) (yail-list-copy (cdr p)))
                                (else (cdr p)))))
                  (dict-pairs dict))))
(define (yail-dictionary-combine-dicts first second)
  (for-each (lambda (p) (yail-dictionary-set-pair (car p) first (cdr p))) (dict-pairs second))
  *the-null-value*)

;;; The app being tested

(define (in-ui blockid promise)
  (set! *this-is-the-repl* #t)
  (send-to-block
   blockid
   (call-with-current-continuation
    (lambda (k)
      (with-exception-handler
       (lambda (e) (k (list "NOK" (exception->message e))))
       (lambda () (list "OK" (get-display-representation (force promise)))))))))

(define (reset-current-form-environment)
  (reset-global-vars)
  (!s "@1@.environment = {'Screen1': @host2scm@(@1@)};" *this-form*))

(define (rename-component old-name new-name)
  (!s "yailRename(@1@.environment, @scm2host@(@2@), @scm2host@(@3@));"
      (get-repl-form) (symbol->string old-name) (symbol->string new-name))
  *the-null-value*)

(define (remove-component name)
  (!s "delete @1@.environment[@scm2host@(@2@)];" (get-repl-form) (symbol->string name))
  *the-null-value*)

(define (*yail-break* ignore)
  (signal-runtime-error "Break should be run only from within a loop" "Bad use of Break"))

(define yail-matrix? (lambda (x) #f))
(define (yail-matrix-equal? a b) #f)
(define (yail-matrix-to-alist x) (make-yail-list))

;;; (make Type) builds an empty dictionary, (make Type container) builds a component.
(define com.google.appinventor.components.runtime.util.YailDictionary 'YailDictionary)
(define (make type #!optional container)
  (cond (container
         (let ((name (if (symbol? type) (symbol->string type) type)))
           (!e "@host2scm@(appinventor.ComponentFactory.create(@scm2host@(@1@), @scm2host@(@2@)))"
               container name)))
        ((eq? type 'YailDictionary) (make-dict '()))
        (else (signal-runtime-error (yfmt "~A is not available in Test in Web yet." type)
                                    "Not available in Test in Web"))))
