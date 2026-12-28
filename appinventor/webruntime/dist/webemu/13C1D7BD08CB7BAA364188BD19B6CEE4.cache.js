var $wnd = $wnd || window.parent;
var __gwtModuleFunction = $wnd.webemu;
var $sendStats = __gwtModuleFunction.__sendStats;
$sendStats('moduleStartup', 'moduleEvalStart');
var $gwt_version = "2.8.1-patched";
var $strongName = '13C1D7BD08CB7BAA364188BD19B6CEE4';
var $gwt = {};
var $doc = $wnd.document;
var $moduleName, $moduleBase;
function __gwtStartLoadingFragment(frag) {
var fragFile = 'deferredjs/' + $strongName + '/' + frag + '.cache.js';
return __gwtModuleFunction.__startLoadingFragment(fragFile);
}
function __gwtInstallCode(code) {return __gwtModuleFunction.__installRunAsyncCode(code);}
function __gwt_isKnownPropertyValue(propName, propValue) {
return __gwtModuleFunction.__gwt_isKnownPropertyValue(propName, propValue);
}
function __gwt_getMetaProperty(name) {
return __gwtModuleFunction.__gwt_getMetaProperty(name);
}
var $stats = $wnd.__gwtStatsEvent ? function(a) {
return $wnd.__gwtStatsEvent && $wnd.__gwtStatsEvent(a);
} : null;
var $sessionId = $wnd.__gwtStatsSessionId ? $wnd.__gwtStatsSessionId : null;
var $intern_0 = {3:1, 4:1}, $intern_1 = 2147483647, $intern_2 = -2147483648, $intern_3 = {3:1, 7:1}, $intern_4 = {3:1, 8:1, 7:1}, $intern_5 = {3:1, 4:1, 38:1}, $intern_6 = 65536, $intern_7 = 65535, $intern_8 = {455:1, 123:1}, $intern_9 = 16908310, $intern_10 = 17039360, $intern_11 = {3:1}, $intern_12 = {11:1}, $intern_13 = {86:1}, $intern_14 = {11:1, 19:1}, $intern_15 = {14:1}, $intern_16 = 16777215, $intern_17 = {36:1, 14:1}, $intern_18 = -16777216, $intern_19 = {14:1, 129:1, 106:1, 128:1}, $intern_20 = 0.10000000149011612, $intern_21 = 1000, $intern_22 = {25:1}, $intern_23 = 3.141592653589793, $intern_24 = {81:1}, $intern_25 = {9:1, 13:1, 3:1, 6:1, 5:1}, $intern_26 = {60:1, 13:1, 3:1, 6:1, 5:1}, $intern_27 = {13:1, 50:1, 3:1, 6:1, 5:1}, $intern_28 = {13:1, 51:1, 3:1, 6:1, 5:1}, $intern_29 = {20:1, 3:1, 6:1, 5:1}, $intern_30 = {84:1, 3:1, 8:1, 7:1}, $intern_31 = 4194303, $intern_32 = 1048575, $intern_33 = 524288, $intern_34 = 4194304, $intern_35 = 17592186044416, $intern_36 = -17592186044416, $intern_37 = 131072, $intern_38 = 1048576, $intern_39 = 16777216, $intern_40 = 33554432, $intern_41 = 67108864, $intern_42 = {82:1}, $intern_43 = {44:1, 33:1, 30:1, 37:1, 45:1, 32:1, 24:1}, $intern_44 = {44:1, 33:1, 30:1, 37:1, 45:1, 122:1, 32:1, 24:1}, $intern_45 = {29:1}, $intern_46 = {3:1, 8:1, 12:1, 7:1}, $intern_47 = {6:1, 62:1}, $intern_48 = {40:1}, $intern_49 = {10:1}, $intern_50 = {3:1, 25:1, 102:1}, $intern_51 = 15525485, $intern_52 = 5.9604644775390625E-8, $intern_53 = {3:1, 4:1, 198:1};
var _, prototypesByTypeId_0, initFnList_0, permutationId = -1;
function create_com_google_gwt_useragent_client_UserAgent(){
  if (permutationId == 0) {
    return new UserAgentImplGecko1_8;
  }
  return new UserAgentImplSafari;
}

function create_com_google_gwt_user_client_ui_impl_PopupImpl(){
  if (permutationId == 1) {
    return new PopupImpl;
  }
  return new PopupImplMozilla;
}

function create_com_google_gwt_user_client_impl_WindowImpl(){
  if (permutationId == 0) {
    return new WindowImplMozilla;
  }
  return new WindowImpl;
}

function create_com_google_gwt_user_client_impl_DOMImpl(){
  if (permutationId == 1) {
    return new DOMImplWebkit_0;
  }
  return new DOMImplMozilla_0;
}

function create_com_google_gwt_dom_client_DOMImpl(){
  if (permutationId == 0) {
    return new DOMImplMozilla;
  }
  return new DOMImplWebkit;
}

function setGwtProperty(propertyName, propertyValue){
  typeof window === 'object' && typeof window['$gwt'] === 'object' && (window['$gwt'][propertyName] = propertyValue);
}

function gwtOnLoad_0(errFn, modName, modBase, softPermutationId){
  ensureModuleInit();
  var initFnList = initFnList_0;
  $moduleName = modName;
  $moduleBase = modBase;
  permutationId = softPermutationId;
  function initializeModules(){
    for (var i = 0; i < initFnList.length; i++) {
      initFnList[i]();
    }
  }

  if (errFn) {
    try {
      $entry(initializeModules)();
    }
     catch (e) {
      errFn(modName, e);
    }
  }
   else {
    $entry(initializeModules)();
  }
}

function ensureModuleInit(){
  initFnList_0 == null && (initFnList_0 = []);
}

function addInitFunctions(){
  ensureModuleInit();
  var initFnList = initFnList_0;
  for (var i = 0; i < arguments.length; i++) {
    initFnList.push(arguments[i]);
  }
}

function typeMarkerFn(){
}

function toString_13(object){
  var number;
  if (Array.isArray(object) && object.typeMarker === typeMarkerFn) {
    return $getName(getClass__Ljava_lang_Class___devirtual$(object)) + '@' + (number = hashCode__I__devirtual$(object) >>> 0 , number.toString(16));
  }
  return object.toString();
}

function provide(namespace, optCtor){
  var cur = $wnd;
  if (namespace === '') {
    return cur;
  }
  var parts = namespace.split('.');
  !(parts[0] in cur) && cur.execScript && cur.execScript('var ' + parts[0]);
  if (optCtor) {
    var clazz = optCtor.prototype.___clazz;
    clazz.jsConstructor = optCtor;
  }
  for (var part; parts.length && (part = parts.shift());) {
    cur = cur[part] = cur[part] || !parts.length && optCtor || {};
  }
  return cur;
}

function portableObjCreate(obj){
  function F(){
  }

  ;
  F.prototype = obj || {};
  return new F;
}

function emptyMethod(){
}

function defineProperties(proto, propertyDefinition){
  for (var key in propertyDefinition) {
    propertyDefinition[key]['configurable'] = true;
  }
  Object.defineProperties(proto, propertyDefinition);
}

function defineClass(typeId, superTypeIdOrPrototype, castableTypeMap){
  var prototypesByTypeId = prototypesByTypeId_0, superPrototype;
  var prototype_0 = prototypesByTypeId[typeId];
  var clazz = prototype_0 instanceof Array?prototype_0[0]:null;
  if (prototype_0 && !clazz) {
    _ = prototype_0;
  }
   else {
    _ = (superPrototype = superTypeIdOrPrototype && superTypeIdOrPrototype.prototype , !superPrototype && (superPrototype = prototypesByTypeId_0[superTypeIdOrPrototype]) , portableObjCreate(superPrototype));
    _.castableTypeMap = castableTypeMap;
    !superTypeIdOrPrototype && (_.typeMarker = typeMarkerFn);
    prototypesByTypeId[typeId] = _;
  }
  for (var i = 3; i < arguments.length; ++i) {
    arguments[i].prototype = _;
  }
  clazz && (_.___clazz = clazz);
}

function bootstrap(){
  prototypesByTypeId_0 = {};
  !Array.isArray && (Array.isArray = function(vArg){
    return Object.prototype.toString.call(vArg) === '[object Array]';
  }
  );
  function now_0(){
    return (new Date).getTime();
  }

  !Date.now && (Date.now = now_0);
}

bootstrap();
function Object_0(){
}

function equals_Ljava_lang_Object__Z__devirtual$(this$static, other){
  return instanceOfString(this$static)?$equals(this$static, other):instanceOfDouble(this$static)?(checkCriticalNotNull(this$static) , this$static === other):instanceOfBoolean(this$static)?(checkCriticalNotNull(this$static) , this$static === other):hasJavaObjectVirtualDispatch(this$static)?this$static.equals_0(other):isJavaArray(this$static)?this$static === other:!!this$static && !!this$static.equals?this$static.equals(other):maskUndefined(this$static) === maskUndefined(other);
}

function getClass__Ljava_lang_Class___devirtual$(this$static){
  return instanceOfString(this$static)?Ljava_lang_String_2_classLit:instanceOfDouble(this$static)?Ljava_lang_Double_2_classLit:instanceOfBoolean(this$static)?Ljava_lang_Boolean_2_classLit:hasJavaObjectVirtualDispatch(this$static)?this$static.___clazz:isJavaArray(this$static)?this$static.___clazz:this$static.___clazz || Array.isArray(this$static) && getClassLiteralForArray(Lcom_google_gwt_core_client_JavaScriptObject_2_classLit, 1) || Lcom_google_gwt_core_client_JavaScriptObject_2_classLit;
}

function hashCode__I__devirtual$(this$static){
  return instanceOfString(this$static)?getHashCode_1(this$static):instanceOfDouble(this$static)?round_int((checkCriticalNotNull(this$static) , this$static)):instanceOfBoolean(this$static)?(checkCriticalNotNull(this$static) , this$static)?1231:1237:hasJavaObjectVirtualDispatch(this$static)?this$static.hashCode_0():isJavaArray(this$static)?getHashCode_0(this$static):!!this$static && !!this$static.hashCode?this$static.hashCode():getHashCode_0(this$static);
}

defineClass(1, null, {}, Object_0);
_.equals_0 = function equals(other){
  return this === other;
}
;
_.getClass_0 = function getClass_0(){
  return this.___clazz;
}
;
_.hashCode_0 = function hashCode_0(){
  return getHashCode_0(this);
}
;
_.toString_0 = function toString_0(){
  var number;
  return $getName(getClass__Ljava_lang_Class___devirtual$(this)) + '@' + (number = hashCode__I__devirtual$(this) >>> 0 , number.toString(16));
}
;
_.equals = function(other){
  return this.equals_0(other);
}
;
_.hashCode = function(){
  return this.hashCode_0();
}
;
_.toString = function(){
  return this.toString_0();
}
;
function toStringSimple(obj){
  return obj.toString?obj.toString():'[JavaScriptObject]';
}

function $clinit_StackTraceCreator(){
  $clinit_StackTraceCreator = emptyMethod;
  var c, enforceLegacy;
  enforceLegacy = !supportsErrorStack();
  c = new StackTraceCreator$CollectorModernNoSourceMap;
  collector = enforceLegacy?new StackTraceCreator$CollectorLegacy:c;
}

function captureStackTrace(error){
  $clinit_StackTraceCreator();
  collector.collect(error);
}

function dropInternalFrames(stackTrace){
  var dropFrameUntilFnName, dropFrameUntilFnName2, i, numberOfFramesToSearch;
  dropFrameUntilFnName = 'captureStackTrace';
  dropFrameUntilFnName2 = 'initializeBackingError';
  numberOfFramesToSearch = $wnd.Math.min(stackTrace.length, 5);
  for (i = numberOfFramesToSearch - 1; i >= 0; i--) {
    if ($equals(stackTrace[i].methodName, dropFrameUntilFnName) || $equals(stackTrace[i].methodName, dropFrameUntilFnName2)) {
      stackTrace.length >= i + 1 && stackTrace.splice(0, i + 1);
      break;
    }
  }
  return stackTrace;
}

function extractFunctionName(fnName){
  var fnRE = /function(?:\s+([\w$]+))?\s*\(/;
  var match_0 = fnRE.exec(fnName);
  return match_0 && match_0[1] || 'anonymous';
}

function parseInt_0(number){
  $clinit_StackTraceCreator();
  return parseInt(number) || -1;
}

function supportsErrorStack(){
  if (Error.stackTraceLimit > 0) {
    $wnd.Error.stackTraceLimit = Error.stackTraceLimit = 64;
    return true;
  }
  return 'stack' in new Error;
}

var collector;
defineClass(475, 1, {});
function StackTraceCreator$CollectorLegacy(){
}

defineClass(240, 475, {}, StackTraceCreator$CollectorLegacy);
_.collect = function collect(error){
  var seen = {}, name_1;
  var fnStack = [];
  error['fnStack'] = fnStack;
  var callee = arguments.callee.caller;
  while (callee) {
    var name_0 = ($clinit_StackTraceCreator() , callee.name || (callee.name = extractFunctionName(callee.toString())));
    fnStack.push(name_0);
    var keyName = ':' + name_0;
    var withThisName = seen[keyName];
    if (withThisName) {
      var i, j;
      for (i = 0 , j = withThisName.length; i < j; i++) {
        if (withThisName[i] === callee) {
          return;
        }
      }
    }
    (withThisName || (seen[keyName] = [])).push(callee);
    callee = callee.caller;
  }
}
;
_.getStackTrace = function getStackTrace(t){
  var i, length_0, stack_0, stackTrace;
  stack_0 = ($clinit_StackTraceCreator() , t && t['fnStack']?t['fnStack']:[]);
  length_0 = stack_0.length;
  stackTrace = initUnidimensionalArray(Ljava_lang_StackTraceElement_2_classLit, $intern_0, 53, length_0, 0, 1);
  for (i = 0; i < length_0; i++) {
    stackTrace[i] = new StackTraceElement(stack_0[i], null, -1);
  }
  return stackTrace;
}
;
function $parse(this$static, stString){
  var closeParen, col, endFileUrlIndex, fileName, index_0, lastColonIndex, line, location_0, toReturn;
  if (stString.length == 0) {
    return this$static.createSte('Unknown', 'anonymous', -1, -1);
  }
  toReturn = $trim(stString);
  $equals(toReturn.substr(0, 3), 'at ') && (toReturn = toReturn.substr(3));
  toReturn = toReturn.replace(/\[.*?\]/g, '');
  index_0 = toReturn.indexOf('(');
  if (index_0 == -1) {
    index_0 = toReturn.indexOf('@');
    if (index_0 == -1) {
      location_0 = toReturn;
      toReturn = '';
    }
     else {
      location_0 = $trim(toReturn.substr(index_0 + 1));
      toReturn = $trim(toReturn.substr(0, index_0));
    }
  }
   else {
    closeParen = toReturn.indexOf(')', index_0);
    location_0 = toReturn.substr(index_0 + 1, closeParen - (index_0 + 1));
    toReturn = $trim(toReturn.substr(0, index_0));
  }
  index_0 = $indexOf_0(toReturn, fromCodePoint(46));
  index_0 != -1 && (toReturn = toReturn.substr(index_0 + 1));
  (toReturn.length == 0 || $equals(toReturn, 'Anonymous function')) && (toReturn = 'anonymous');
  lastColonIndex = $lastIndexOf(location_0, fromCodePoint(58));
  endFileUrlIndex = $lastIndexOf_0(location_0, fromCodePoint(58), lastColonIndex - 1);
  line = -1;
  col = -1;
  fileName = 'Unknown';
  if (lastColonIndex != -1 && endFileUrlIndex != -1) {
    fileName = location_0.substr(0, endFileUrlIndex);
    line = parseInt_0(location_0.substr(endFileUrlIndex + 1, lastColonIndex - (endFileUrlIndex + 1)));
    col = parseInt_0(location_0.substr(lastColonIndex + 1));
  }
  return this$static.createSte(fileName, toReturn, line, col);
}

defineClass(476, 475, {});
_.collect = function collect_0(error){
}
;
_.createSte = function createSte(fileName, method, line, col){
  return new StackTraceElement(method, fileName + '@' + col, line < 0?-1:line);
}
;
_.getStackTrace = function getStackTrace_0(t){
  var addIndex, i, length_0, stack_0, stackTrace, ste, e;
  stack_0 = ($clinit_StackTraceCreator() , e = t.backingJsObject , e && e.stack?e.stack.split('\n'):[]);
  stackTrace = initUnidimensionalArray(Ljava_lang_StackTraceElement_2_classLit, $intern_0, 53, 0, 0, 1);
  addIndex = 0;
  length_0 = stack_0.length;
  if (length_0 == 0) {
    return stackTrace;
  }
  ste = $parse(this, stack_0[0]);
  $equals(ste.methodName, 'anonymous') || (stackTrace[addIndex++] = ste);
  for (i = 1; i < length_0; i++) {
    stackTrace[addIndex++] = $parse(this, stack_0[i]);
  }
  return stackTrace;
}
;
function StackTraceCreator$CollectorModernNoSourceMap(){
}

defineClass(241, 476, {}, StackTraceCreator$CollectorModernNoSourceMap);
_.createSte = function createSte_0(fileName, method, line, col){
  return new StackTraceElement(method, fileName, -1);
}
;
function canSet(array, value_0){
  var elementTypeCategory;
  switch (getElementTypeCategory(array)) {
    case 6:
      return instanceOfString(value_0);
    case 7:
      return instanceOfDouble(value_0);
    case 8:
      return instanceOfBoolean(value_0);
    case 3:
      return Array.isArray(value_0) && (elementTypeCategory = getElementTypeCategory(value_0) , !(elementTypeCategory >= 14 && elementTypeCategory <= 16));
    case 11:
      return value_0 != null && typeof value_0 === 'function';
    case 12:
      return value_0 != null && (typeof value_0 === 'object' || typeof value_0 == 'function');
    case 0:
      return canCast(value_0, array.__elementTypeId$);
    case 2:
      return isJsObjectOrFunction(value_0) && !(value_0.typeMarker === typeMarkerFn);
    case 1:
      return isJsObjectOrFunction(value_0) && !(value_0.typeMarker === typeMarkerFn) || canCast(value_0, array.__elementTypeId$);
    default:return true;
  }
}

function getClassLiteralForArray(clazz, dimensions){
  return getClassLiteralForArray_0(clazz, dimensions);
}

function getElementTypeCategory(array){
  return array.__elementTypeCategory$ == null?10:array.__elementTypeCategory$;
}

function initUnidimensionalArray(leafClassLiteral, castableTypeMap, elementTypeId, length_0, elementTypeCategory, dimensions){
  var result;
  result = initializeArrayElementsWithDefaults(elementTypeCategory, length_0);
  elementTypeCategory != 10 && stampJavaTypeInfo(getClassLiteralForArray(leafClassLiteral, dimensions), castableTypeMap, elementTypeId, elementTypeCategory, result);
  return result;
}

function initializeArrayElementsWithDefaults(elementTypeCategory, length_0){
  var array = new Array(length_0);
  var initValue;
  switch (elementTypeCategory) {
    case 14:
    case 15:
      initValue = 0;
      break;
    case 16:
      initValue = false;
      break;
    default:return array;
  }
  for (var i = 0; i < length_0; ++i) {
    array[i] = initValue;
  }
  return array;
}

function isJavaArray(src_0){
  return Array.isArray(src_0) && src_0.typeMarker === typeMarkerFn;
}

function setCheck(array, index_0, value_0){
  checkCriticalArrayType(value_0 == null || canSet(array, value_0));
  return array[index_0] = value_0;
}

function stampJavaTypeInfo(arrayClass, castableTypeMap, elementTypeId, elementTypeCategory, array){
  array.___clazz = arrayClass;
  array.castableTypeMap = castableTypeMap;
  array.typeMarker = typeMarkerFn;
  array.__elementTypeId$ = elementTypeId;
  array.__elementTypeCategory$ = elementTypeCategory;
  return array;
}

function stampJavaTypeInfo_0(array, referenceType){
  getElementTypeCategory(referenceType) != 10 && stampJavaTypeInfo(getClass__Ljava_lang_Class___devirtual$(referenceType), referenceType.castableTypeMap, referenceType.__elementTypeId$, getElementTypeCategory(referenceType), array);
  return array;
}

function canCast(src_0, dstId){
  if (instanceOfString(src_0)) {
    return !!stringCastMap[dstId];
  }
   else if (src_0.castableTypeMap) {
    return !!src_0.castableTypeMap[dstId];
  }
   else if (instanceOfDouble(src_0)) {
    return !!doubleCastMap[dstId];
  }
   else if (instanceOfBoolean(src_0)) {
    return !!booleanCastMap[dstId];
  }
  return false;
}

function castTo(src_0, dstId){
  checkCriticalType(src_0 == null || canCast(src_0, dstId));
  return src_0;
}

function castToArray(src_0){
  var elementTypeCategory;
  checkCriticalType(src_0 == null || Array.isArray(src_0) && (elementTypeCategory = getElementTypeCategory(src_0) , !(elementTypeCategory >= 14 && elementTypeCategory <= 16)));
  return src_0;
}

function castToJso(src_0){
  checkCriticalType(src_0 == null || isJsObjectOrFunction(src_0) && !(src_0.typeMarker === typeMarkerFn));
  return src_0;
}

function castToString(src_0){
  checkCriticalType(src_0 == null || instanceOfString(src_0));
  return src_0;
}

function hasJavaObjectVirtualDispatch(src_0){
  return !Array.isArray(src_0) && src_0.typeMarker === typeMarkerFn;
}

function instanceOf(src_0, dstId){
  return src_0 != null && canCast(src_0, dstId);
}

function instanceOfBoolean(src_0){
  return typeof src_0 === 'boolean';
}

function instanceOfDouble(src_0){
  return typeof src_0 === 'number';
}

function instanceOfJso(src_0){
  return src_0 != null && isJsObjectOrFunction(src_0) && !(src_0.typeMarker === typeMarkerFn);
}

function instanceOfNative(src_0, jsType){
  return src_0 && jsType && src_0 instanceof jsType;
}

function instanceOfString(src_0){
  return typeof src_0 === 'string';
}

function isJsObjectOrFunction(src_0){
  return typeof src_0 === 'object' || typeof src_0 === 'function';
}

function maskUndefined(src_0){
  return src_0 == null?null:src_0;
}

function round_int(x_0){
  return Math.max(Math.min(x_0, $intern_1), -2147483648) | 0;
}

function throwClassCastExceptionUnlessNull(o){
  checkCriticalType(o == null);
  return o;
}

var booleanCastMap, doubleCastMap, stringCastMap;
function toJava(e){
  var javaException;
  if (instanceOf(e, 7)) {
    return e;
  }
  javaException = e && e['__java$exception'];
  if (!javaException) {
    javaException = new JavaScriptException(e);
    captureStackTrace(javaException);
  }
  return javaException;
}

function toJs(t){
  return t.backingJsObject;
}

function $isInstance_1(instance){
  var type_0;
  type_0 = typeof(instance);
  if ($equals(type_0, 'boolean') || $equals(type_0, 'number') || $equals(type_0, 'string')) {
    return true;
  }
  return instance != null && instance.$implements__java_lang_Comparable;
}

function $clinit_Boolean(){
  $clinit_Boolean = emptyMethod;
  TRUE = true;
}

function $isInstance(instance){
  $clinit_Boolean();
  return $equals('boolean', typeof(instance));
}

booleanCastMap = {3:1, 6:1};
var TRUE;
function $isInstance_0(instance){
  if ($equals(typeof(instance), 'string')) {
    return true;
  }
  return instance != null && instance.$implements__java_lang_CharSequence;
}

function $ensureNamesAreInitialized(this$static){
  if (this$static.typeName_0 != null) {
    return;
  }
  initializeNames(this$static);
}

function $getName(this$static){
  $ensureNamesAreInitialized(this$static);
  return this$static.typeName_0;
}

function Class(){
  ++nextSequentialId;
  this.typeName_0 = null;
  this.simpleName = null;
  this.packageName = null;
  this.compoundName = null;
  this.canonicalName = null;
  this.typeId = null;
  this.arrayLiterals = null;
}

function createClassObject(packageName, compoundClassName){
  var clazz;
  clazz = new Class;
  clazz.packageName = packageName;
  clazz.compoundName = compoundClassName;
  return clazz;
}

function createForClass(packageName, compoundClassName, typeId){
  var clazz;
  clazz = createClassObject(packageName, compoundClassName);
  maybeSetClassLiteral(typeId, clazz);
  return clazz;
}

function createForEnum(packageName, compoundClassName, typeId, enumConstantsFunc){
  var clazz;
  clazz = createClassObject(packageName, compoundClassName);
  maybeSetClassLiteral(typeId, clazz);
  clazz.modifiers = enumConstantsFunc?8:0;
  return clazz;
}

function createForInterface(packageName, compoundClassName){
  var clazz;
  clazz = createClassObject(packageName, compoundClassName);
  clazz.modifiers = 2;
  return clazz;
}

function createForPrimitive(className, primitiveTypeId){
  var clazz;
  clazz = createClassObject('', className);
  clazz.typeId = primitiveTypeId;
  clazz.modifiers = 1;
  return clazz;
}

function getClassLiteralForArray_0(leafClass, dimensions){
  var arrayLiterals = leafClass.arrayLiterals = leafClass.arrayLiterals || [];
  return arrayLiterals[dimensions] || (arrayLiterals[dimensions] = leafClass.createClassLiteralForArray(dimensions));
}

function getPrototypeForClass(clazz){
  if (clazz.isPrimitive()) {
    return null;
  }
  var typeId = clazz.typeId;
  return prototypesByTypeId_0[typeId];
}

function initializeNames(clazz){
  if (clazz.isArray_0()) {
    var componentType = clazz.componentType;
    componentType.isPrimitive()?(clazz.typeName_0 = '[' + componentType.typeId):!componentType.isArray_0()?(clazz.typeName_0 = '[L' + componentType.getName() + ';'):(clazz.typeName_0 = '[' + componentType.getName());
    clazz.canonicalName = componentType.getCanonicalName() + '[]';
    clazz.simpleName = componentType.getSimpleName() + '[]';
    return;
  }
  var packageName = clazz.packageName;
  var compoundName = clazz.compoundName;
  compoundName = compoundName.split('/');
  clazz.typeName_0 = join_0('.', [packageName, join_0('$', compoundName)]);
  clazz.canonicalName = join_0('.', [packageName, join_0('.', compoundName)]);
  clazz.simpleName = compoundName[compoundName.length - 1];
}

function join_0(separator, strings){
  var i = 0;
  while (!strings[i] || strings[i] == '') {
    i++;
  }
  var result = strings[i++];
  for (; i < strings.length; i++) {
    if (!strings[i] || strings[i] == '') {
      continue;
    }
    result += separator + strings[i];
  }
  return result;
}

function maybeSetClassLiteral(typeId, clazz){
  var proto;
  if (!typeId) {
    return;
  }
  clazz.typeId = typeId;
  var prototype_0 = getPrototypeForClass(clazz);
  if (!prototype_0) {
    prototypesByTypeId_0[typeId] = [clazz];
    return;
  }
  prototype_0.___clazz = clazz;
}

defineClass(156, 1, {}, Class);
_.createClassLiteralForArray = function createClassLiteralForArray(dimensions){
  var clazz;
  clazz = new Class;
  clazz.modifiers = 4;
  dimensions > 1?(clazz.componentType = getClassLiteralForArray_0(this, dimensions - 1)):(clazz.componentType = this);
  return clazz;
}
;
_.getCanonicalName = function getCanonicalName(){
  $ensureNamesAreInitialized(this);
  return this.canonicalName;
}
;
_.getName = function getName(){
  return $getName(this);
}
;
_.getSimpleName = function getSimpleName(){
  return $ensureNamesAreInitialized(this) , this.simpleName;
}
;
_.isArray_0 = function isArray(){
  return (this.modifiers & 4) != 0;
}
;
_.isPrimitive = function isPrimitive(){
  return (this.modifiers & 1) != 0;
}
;
_.toString_0 = function toString_18(){
  return ((this.modifiers & 2) != 0?'interface ':(this.modifiers & 1) != 0?'':'class ') + ($ensureNamesAreInitialized(this) , this.typeName_0);
}
;
_.modifiers = 0;
var nextSequentialId = 1;
function $isInstance_2(instance){
  return $equals('number', typeof(instance)) || instanceOfNative(instance, $wnd.java.lang.Number$impl);
}

function __parseAndValidateInt(s){
  var i, isTooLow, length_0, startIndex, toReturn;
  if (s == null) {
    throw toJs(new NumberFormatException('null'));
  }
  length_0 = s.length;
  startIndex = length_0 > 0 && (s.charCodeAt(0) == 45 || s.charCodeAt(0) == 43)?1:0;
  for (i = startIndex; i < length_0; i++) {
    if (digit_0(s.charCodeAt(i), 10) == -1) {
      throw toJs(new NumberFormatException('For input string: "' + s + '"'));
    }
  }
  toReturn = parseInt(s, 10);
  isTooLow = toReturn < $intern_2;
  if (isNaN(toReturn)) {
    throw toJs(new NumberFormatException('For input string: "' + s + '"'));
  }
   else if (isTooLow || toReturn > $intern_1) {
    throw toJs(new NumberFormatException('For input string: "' + s + '"'));
  }
  return toReturn;
}

function __parseAndValidateLong(s){
  var c, firstTime, head, i, length_0, maxDigits, minValue, negative, orig, radixPower, toReturn;
  if (s == null) {
    throw toJs(new NumberFormatException('null'));
  }
  orig = s;
  length_0 = s.length;
  negative = false;
  if (length_0 > 0) {
    c = s.charCodeAt(0);
    if (c == 45 || c == 43) {
      s = s.substr(1);
      --length_0;
      negative = c == 45;
    }
  }
  if (length_0 == 0) {
    throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
  }
  while (s.length > 0 && s.charCodeAt(0) == 48) {
    s = s.substr(1);
    --length_0;
  }
  if (length_0 > ($clinit_Number$__ParseLong() , maxLengthForRadix)[16]) {
    throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
  }
  for (i = 0; i < length_0; i++) {
    if (digit_0(s.charCodeAt(i), 16) == -1) {
      throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
    }
  }
  toReturn = 0;
  maxDigits = maxDigitsForRadix[16];
  radixPower = maxDigitsRadixPower[16];
  minValue = neg_0(maxValueForRadix[16]);
  firstTime = true;
  head = length_0 % maxDigits;
  if (head > 0) {
    toReturn = -parseInt(s.substr(0, head), 16);
    s = s.substr(head);
    length_0 -= head;
    firstTime = false;
  }
  while (length_0 >= maxDigits) {
    head = parseInt(s.substr(0, maxDigits), 16);
    s = s.substr(maxDigits);
    length_0 -= maxDigits;
    if (firstTime) {
      firstTime = false;
    }
     else {
      if (compare_0(toReturn, minValue) < 0) {
        throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
      }
      toReturn = mul_0(toReturn, radixPower);
    }
    toReturn = sub_1(toReturn, head);
  }
  if (compare_0(toReturn, 0) > 0) {
    throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
  }
  if (!negative) {
    toReturn = neg_0(toReturn);
    if (compare_0(toReturn, 0) < 0) {
      throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
    }
  }
  return toReturn;
}

defineClass(109, 1, {3:1, 109:1});
function $isInstance_3(instance){
  return $equals('number', typeof(instance));
}

function compare_1(x_0, y_0){
  if (x_0 < y_0) {
    return -1;
  }
  if (x_0 > y_0) {
    return 1;
  }
  if (x_0 == y_0) {
    return 0;
  }
  return isNaN(x_0)?isNaN(y_0)?0:1:-1;
}

doubleCastMap = {3:1, 6:1, 109:1};
function $$init_2(this$static){
  this$static.stackTrace = initUnidimensionalArray(Ljava_lang_StackTraceElement_2_classLit, $intern_0, 53, 0, 0, 1);
}

function $addSuppressed(this$static, exception){
  checkCriticalNotNull_0(exception, 'Cannot suppress a null exception.');
  checkCriticalArgument_0(exception != this$static, 'Exception can not suppress itself.');
  if (this$static.disableSuppression) {
    return;
  }
  this$static.suppressedExceptions == null?(this$static.suppressedExceptions = stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_Throwable_2_classLit, 1), $intern_0, 7, 0, [exception])):(this$static.suppressedExceptions[this$static.suppressedExceptions.length] = exception);
}

function $constructJavaStackTrace(this$static){
  var stackTrace;
  return $clinit_StackTraceCreator() , stackTrace = collector.getStackTrace(this$static) , dropInternalFrames(stackTrace);
}

function $fillInStackTrace(this$static){
  if (this$static.writetableStackTrace) {
    this$static.backingJsObject !== '__noinit__' && this$static.initializeBackingError();
    this$static.stackTrace = null;
  }
  return this$static;
}

function $printStackTraceImpl(this$static, out, prefix, ident){
  var t, t$array, t$index, t$max, theCause;
  out.println(ident + prefix + this$static);
  $printStackTraceItems(this$static, out, ident);
  for (t$array = (this$static.suppressedExceptions == null && (this$static.suppressedExceptions = initUnidimensionalArray(Ljava_lang_Throwable_2_classLit, $intern_0, 7, 0, 0, 1)) , this$static.suppressedExceptions) , t$index = 0 , t$max = t$array.length; t$index < t$max; ++t$index) {
    t = t$array[t$index];
    $printStackTraceImpl(t, out, 'Suppressed: ', '\t' + ident);
  }
  theCause = this$static.cause;
  !!theCause && $printStackTraceImpl(theCause, out, 'Caused by: ', ident);
}

function $printStackTraceItems(this$static, out, ident){
  var element, element$array, element$index, element$max;
  for (element$array = (this$static.stackTrace == null && (this$static.stackTrace = $constructJavaStackTrace(this$static)) , this$static.stackTrace) , element$index = 0 , element$max = element$array.length; element$index < element$max; ++element$index) {
    element = element$array[element$index];
    out.println(ident + '\tat ' + element);
  }
}

function $setBackingJsObject(this$static, backingJsObject){
  this$static.backingJsObject = backingJsObject;
  backingJsObject != null && setPropertySafe(backingJsObject, '__java$exception', this$static);
}

function $toString(this$static){
  return $toString_0(this$static, this$static.getMessage());
}

function $toString_0(this$static, message){
  var className;
  className = $getName(this$static.___clazz);
  return message == null?className:className + ': ' + message;
}

function Throwable(message, cause){
  $$init_2(this);
  this.cause = cause;
  this.detailMessage = message;
  $fillInStackTrace(this);
  this.initializeBackingError();
}

function fixIE(e){
  if (!('stack' in e)) {
    try {
      throw e;
    }
     catch (ignored) {
    }
  }
  return e;
}

function of(e){
  var throwable;
  if (e != null) {
    throwable = e['__java$exception'];
    if (throwable) {
      return throwable;
    }
  }
  return instanceOfNative(e, TypeError)?new NullPointerException_0(e):new JsException(e);
}

defineClass(7, 1, $intern_3);
_.createError = function createError(msg){
  return new Error(msg);
}
;
_.getMessage = function getMessage(){
  return this.detailMessage;
}
;
_.initializeBackingError = function initializeBackingError(){
  var className, errorMessage, message;
  message = this.detailMessage == null?null:this.detailMessage.replace(new RegExp('\n', 'g'), ' ');
  errorMessage = (className = $getName(this.___clazz) , message == null?className:className + ': ' + message);
  $setBackingJsObject(this, fixIE(this.createError(errorMessage)));
  captureStackTrace(this);
}
;
_.toString_0 = function toString_6(){
  return $toString(this);
}
;
_.backingJsObject = '__noinit__';
_.disableSuppression = false;
_.writetableStackTrace = true;
function Exception(message){
  $$init_2(this);
  this.detailMessage = message;
  $fillInStackTrace(this);
  this.initializeBackingError();
}

defineClass(8, 7, $intern_4);
function Integer(value_0){
  this.value_0 = value_0;
}

function numberOfLeadingZeros_0(i){
  var m, n, y_0;
  if (i < 0) {
    return 0;
  }
   else if (i == 0) {
    return 32;
  }
   else {
    y_0 = -(i >> 16);
    m = y_0 >> 16 & 16;
    n = 16 - m;
    i = i >> m;
    y_0 = i - 256;
    m = y_0 >> 16 & 8;
    n += m;
    i <<= m;
    y_0 = i - 4096;
    m = y_0 >> 16 & 4;
    n += m;
    i <<= m;
    y_0 = i - 16384;
    m = y_0 >> 16 & 2;
    n += m;
    i <<= m;
    y_0 = i >> 14;
    m = y_0 & ~(y_0 >> 1);
    return n + 2 - m;
  }
}

function numberOfTrailingZeros(i){
  var r, rtn;
  if (i == 0) {
    return 32;
  }
   else {
    rtn = 0;
    for (r = 1; (r & i) == 0; r <<= 1) {
      ++rtn;
    }
    return rtn;
  }
}

function valueOf(i){
  var rebase, result;
  if (i > -129 && i < 128) {
    rebase = i + 128;
    result = ($clinit_Integer$BoxedValues() , boxedValues)[rebase];
    !result && (result = boxedValues[rebase] = new Integer(i));
    return result;
  }
  return new Integer(i);
}

defineClass(65, 109, {3:1, 6:1, 65:1, 109:1}, Integer);
_.equals_0 = function equals_7(o){
  return instanceOf(o, 65) && castTo(o, 65).value_0 == this.value_0;
}
;
_.hashCode_0 = function hashCode_7(){
  return this.value_0;
}
;
_.toString_0 = function toString_20(){
  return '' + this.value_0;
}
;
_.value_0 = 0;
function RuntimeException(){
  $$init_2(this);
  $fillInStackTrace(this);
  this.initializeBackingError();
}

function RuntimeException_0(message){
  Exception.call(this, message);
}

function RuntimeException_1(message, cause){
  Throwable.call(this, message, cause);
}

defineClass(17, 8, $intern_4, RuntimeException);
function JsException(backingJsObject){
  $$init_2(this);
  $fillInStackTrace(this);
  this.backingJsObject = backingJsObject;
  backingJsObject != null && setPropertySafe(backingJsObject, '__java$exception', this);
  this.detailMessage = backingJsObject == null?'null':toString_13(backingJsObject);
}

defineClass(85, 17, $intern_4, JsException);
function NullPointerException(){
  RuntimeException.call(this);
}

function NullPointerException_0(typeError){
  JsException.call(this, typeError);
}

function NullPointerException_1(message){
  RuntimeException_0.call(this, message);
}

defineClass(46, 85, $intern_4, NullPointerException, NullPointerException_0, NullPointerException_1);
_.createError = function createError_0(msg){
  return new TypeError(msg);
}
;
function $charAt(this$static, index_0){
  return this$static.charCodeAt(index_0);
}

function $endsWith(this$static){
  var suffixlength;
  suffixlength = '/'.length;
  return $equals(this$static.substr(this$static.length - suffixlength, suffixlength), '/');
}

function $equals(this$static, other){
  return checkCriticalNotNull(this$static) , this$static === other;
}

function $equalsIgnoreCase(this$static, other){
  checkCriticalNotNull(this$static);
  if (other == null) {
    return false;
  }
  if ($equals(this$static, other)) {
    return true;
  }
  return this$static.length == other.length && $equals(this$static.toLowerCase(), other.toLowerCase());
}

function $getChars0(srcBegin, srcEnd, dst, dstBegin){
  while (srcBegin < srcEnd) {
    dst[dstBegin++] = $charAt('123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz', srcBegin++);
  }
}

function $indexOf_0(this$static, str){
  return this$static.indexOf(str);
}

function $isInstance_4(instance){
  return $equals('string', typeof(instance));
}

function $lastIndexOf(this$static, str){
  return this$static.lastIndexOf(str);
}

function $lastIndexOf_0(this$static, str, start_0){
  return this$static.lastIndexOf(str, start_0);
}

function $replace(this$static, from, to){
  var regex, replacement;
  regex = $replaceAll(from, '([/\\\\\\.\\*\\+\\?\\|\\(\\)\\[\\]\\{\\}$^])', '\\\\$1');
  replacement = $replaceAll($replaceAll(to, '\\\\', '\\\\\\\\'), '\\$', '\\\\$');
  return $replaceAll(this$static, regex, replacement);
}

function $replaceAll(this$static, regex, replace){
  replace = translateReplaceString(replace);
  return this$static.replace(new RegExp(regex, 'g'), replace);
}

function $split(this$static, regex, maxMatch){
  var compiled, count, lastNonEmpty, lastTrail, matchIndex, matchObj, out, trail;
  compiled = new RegExp(regex, 'g');
  out = initUnidimensionalArray(Ljava_lang_String_2_classLit, $intern_5, 2, 0, 6, 1);
  count = 0;
  trail = this$static;
  lastTrail = null;
  while (true) {
    matchObj = compiled.exec(trail);
    if (matchObj == null || trail == '' || count == maxMatch - 1 && maxMatch > 0) {
      out[count] = trail;
      break;
    }
     else {
      matchIndex = matchObj.index;
      out[count] = trail.substr(0, matchIndex);
      trail = $substring_0(trail, matchIndex + matchObj[0].length, trail.length);
      compiled.lastIndex = 0;
      if (lastTrail == trail) {
        out[count] = trail.substr(0, 1);
        trail = trail.substr(1);
      }
      lastTrail = trail;
      ++count;
    }
  }
  if (maxMatch == 0 && this$static.length > 0) {
    lastNonEmpty = out.length;
    while (lastNonEmpty > 0 && out[lastNonEmpty - 1] == '') {
      --lastNonEmpty;
    }
    lastNonEmpty < out.length && (out.length = lastNonEmpty);
  }
  return out;
}

function $substring(this$static, beginIndex){
  return this$static.substr(beginIndex);
}

function $substring_0(this$static, beginIndex, endIndex){
  return this$static.substr(beginIndex, endIndex - beginIndex);
}

function $toString_2(this$static){
  return checkCriticalNotNull(this$static) , this$static;
}

function $toUpperCase(this$static, locale){
  return locale == getDefault()?this$static.toLocaleUpperCase():this$static.toUpperCase();
}

function $trim(this$static){
  var end, length_0, start_0;
  length_0 = this$static.length;
  start_0 = 0;
  while (start_0 < length_0 && this$static.charCodeAt(start_0) <= 32) {
    ++start_0;
  }
  end = length_0;
  while (end > start_0 && this$static.charCodeAt(end - 1) <= 32) {
    --end;
  }
  return start_0 > 0 || end < length_0?this$static.substr(start_0, end - start_0):this$static;
}

function fromCharCode(array){
  return String.fromCharCode.apply(null, array);
}

function fromCodePoint(codePoint){
  var hiSurrogate, loSurrogate;
  if (codePoint >= $intern_6) {
    hiSurrogate = 55296 + (codePoint - $intern_6 >> 10 & 1023) & $intern_7;
    loSurrogate = 56320 + (codePoint - $intern_6 & 1023) & $intern_7;
    return String.fromCharCode(hiSurrogate) + ('' + String.fromCharCode(loSurrogate));
  }
   else {
    return String.fromCharCode(codePoint & $intern_7);
  }
}

function translateReplaceString(replaceStr){
  var pos;
  pos = 0;
  while (0 <= (pos = replaceStr.indexOf('\\', pos))) {
    replaceStr.charCodeAt(pos + 1) == 36?(replaceStr = replaceStr.substr(0, pos) + '$' + $substring(replaceStr, ++pos)):(replaceStr = replaceStr.substr(0, pos) + ('' + $substring(replaceStr, ++pos)));
  }
  return replaceStr;
}

function valueOf_0(x_0){
  return valueOf_1(x_0, x_0.length);
}

function valueOf_1(x_0, count){
  var batchEnd, batchStart, s;
  checkCriticalStringBounds(count, x_0.length);
  s = '';
  for (batchStart = 0; batchStart < count;) {
    batchEnd = $wnd.Math.min(batchStart + 10000, count);
    s += fromCharCode(x_0.slice(batchStart, batchEnd));
    batchStart = batchEnd;
  }
  return s;
}

stringCastMap = {3:1, 86:1, 6:1, 2:1};
function checkCriticalArgument(expression){
  if (!expression) {
    throw toJs(new IllegalArgumentException);
  }
}

function checkCriticalArgument_0(expression, errorMessage){
  if (!expression) {
    throw toJs(new IllegalArgumentException_0(errorMessage));
  }
}

function checkCriticalArrayType(expression){
  if (!expression) {
    throw toJs(new ArrayStoreException);
  }
}

function checkCriticalArrayType_0(expression, errorMessage){
  if (!expression) {
    throw toJs(new ArrayStoreException_0(errorMessage));
  }
}

function checkCriticalElement(expression){
  if (!expression) {
    throw toJs(new NoSuchElementException);
  }
}

function checkCriticalElementIndex(index_0, size_0){
  if (index_0 < 0 || index_0 >= size_0) {
    throw toJs(new IndexOutOfBoundsException_0('Index: ' + index_0 + ', Size: ' + size_0));
  }
}

function checkCriticalNotNull(reference){
  if (reference == null) {
    throw toJs(new NullPointerException);
  }
  return reference;
}

function checkCriticalNotNull_0(reference, errorMessage){
  if (reference == null) {
    throw toJs(new NullPointerException_1(errorMessage));
  }
}

function checkCriticalPositionIndex(index_0, size_0){
  if (index_0 < 0 || index_0 > size_0) {
    throw toJs(new IndexOutOfBoundsException_0('Index: ' + index_0 + ', Size: ' + size_0));
  }
}

function checkCriticalPositionIndexes(start_0, end, size_0){
  if (start_0 < 0 || end > size_0) {
    throw toJs(new IndexOutOfBoundsException_0('fromIndex: ' + start_0 + ', toIndex: ' + end + ', size: ' + size_0));
  }
  if (start_0 > end) {
    throw toJs(new IllegalArgumentException_0('fromIndex: ' + start_0 + ' > toIndex: ' + end));
  }
}

function checkCriticalState(expression){
  if (!expression) {
    throw toJs(new IllegalStateException);
  }
}

function checkCriticalStringBounds(end, length_0){
  if (end > length_0 || end < 0) {
    throw toJs(new StringIndexOutOfBoundsException('fromIndex: 0, toIndex: ' + end + ', length: ' + length_0));
  }
}

function checkCriticalType(expression){
  if (!expression) {
    throw toJs(new ClassCastException);
  }
}

function setPropertySafe(map_0, key, value_0){
  try {
    map_0[key] = value_0;
  }
   catch (ignored) {
  }
}

defineClass(551, 1, {});
function getHashCode_0(o){
  return o.$H || (o.$H = ++nextHashId);
}

var nextHashId = 0;
function $clinit_StringHashCache(){
  $clinit_StringHashCache = emptyMethod;
  back_1 = new Object_0;
  front = new Object_0;
}

function compute(str){
  var hashCode, i, n, nBatch;
  hashCode = 0;
  n = str.length;
  nBatch = n - 4;
  i = 0;
  while (i < nBatch) {
    hashCode = str.charCodeAt(i + 3) + 31 * (str.charCodeAt(i + 2) + 31 * (str.charCodeAt(i + 1) + 31 * (str.charCodeAt(i) + 31 * hashCode)));
    hashCode = hashCode | 0;
    i += 4;
  }
  while (i < n) {
    hashCode = hashCode * 31 + $charAt(str, i++);
  }
  hashCode = hashCode | 0;
  return hashCode;
}

function getHashCode_1(str){
  $clinit_StringHashCache();
  var hashCode, key, result;
  key = ':' + str;
  result = front[key];
  if (result != null) {
    return round_int((checkCriticalNotNull(result) , result));
  }
  result = back_1[key];
  hashCode = result == null?compute(str):round_int((checkCriticalNotNull(result) , result));
  increment();
  front[key] = hashCode;
  return hashCode;
}

function increment(){
  if (count_0 == 256) {
    back_1 = front;
    front = new Object_0;
    count_0 = 0;
  }
  ++count_0;
}

var back_1, count_0 = 0, front;
var Ljava_lang_Object_2_classLit = createForClass('java.lang', 'Object', 1);
var Lcom_google_gwt_core_client_JavaScriptObject_2_classLit = createForClass('com.google.gwt.core.client', 'JavaScriptObject$', 0);
var Lcom_google_gwt_core_client_impl_StackTraceCreator$Collector_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/Collector', 475);
var Lcom_google_gwt_core_client_impl_StackTraceCreator$CollectorLegacy_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/CollectorLegacy', 240);
var Lcom_google_gwt_core_client_impl_StackTraceCreator$CollectorModern_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/CollectorModern', 476);
var Lcom_google_gwt_core_client_impl_StackTraceCreator$CollectorModernNoSourceMap_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/CollectorModernNoSourceMap', 241);
var Ljava_lang_Boolean_2_classLit = createForClass('java.lang', 'Boolean', 473);
var Ljava_lang_Class_2_classLit = createForClass('java.lang', 'Class', 156);
var Ljava_lang_Number_2_classLit = createForClass('java.lang', 'Number', 109);
var Ljava_lang_Double_2_classLit = createForClass('java.lang', 'Double', 474);
var Ljava_lang_Throwable_2_classLit = createForClass('java.lang', 'Throwable', 7);
var Ljava_lang_Exception_2_classLit = createForClass('java.lang', 'Exception', 8);
var Ljava_lang_Integer_2_classLit = createForClass('java.lang', 'Integer', 65);
var Ljava_lang_RuntimeException_2_classLit = createForClass('java.lang', 'RuntimeException', 17);
var Ljava_lang_JsException_2_classLit = createForClass('java.lang', 'JsException', 85);
var Ljava_lang_NullPointerException_2_classLit = createForClass('java.lang', 'NullPointerException', 46);
var Ljava_lang_String_2_classLit = createForClass('java.lang', 'String', 2);
function $clinit_AndroidManifest(){
  $clinit_AndroidManifest = emptyMethod;
  TAG = ($ensureNamesAreInitialized(Landroid_AndroidManifest_2_classLit) , Landroid_AndroidManifest_2_classLit.simpleName);
}

var TAG;
var Landroid_AndroidManifest_2_classLit = createForClass('android', 'AndroidManifest', null);
var style_0;
function $ensureInjected(this$static){
  if (!this$static.injected) {
    this$static.injected = true;
    $clinit_StyleInjector();
    inject('.controlHighlight{transition:background .5s ease;background:transparent}.controlHighlight:hover{background:' + colorControlHighlight50 + '}@media (hover:on-demand){.controlHighlight:hover{background:transparent}}.controlHighlight:active{background:' + colorControlHighlight75 + ';transition:background 0s ease}.AA5FT6-a-a{color:' + colorForeground + ';background:' + colorPrimary + ';height:3.4rem;line-height:3.4rem;position:fixed;top:0;width:100%;overflow:hidden;font-size:1.4rem}.AA5FT6-a-c{float:left;margin:0;padding:.6rem;width:2.2rem;height:2.2rem;transition:all .3s ease-in-out;cursor:pointer;user-drag:none;user-select:none;-moz-user-select:none;-webkit-user-drag:none;-webkit-user-select:none;-ms-user-select:none}.AA5FT6-a-d{transform:rotate(90deg)}.AA5FT6-a-e{padding-left:.85rem;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.actionbarButton{margin:0;padding:.6rem;width:2.2rem;height:2.2rem;outline:none;cursor:pointer;user-drag:none;user-select:none;-moz-user-select:none;-webkit-user-drag:none;-webkit-user-select:none;-ms-user-select:none}.AA5FT6-a-z{color:' + colorForeground + ';background:' + colorBackground + ';display:block;font-size:1.2rem;margin:0 auto;padding:.9rem;min-width:20rem;text-align:left;border:0;outline:none;cursor:pointer;user-drag:none;user-select:none;-moz-user-select:none;-webkit-user-drag:none;-webkit-user-select:none;-ms-user-select:none}.pagerTitle{display:table;width:100%}.pagerTitleElement{color:' + colorForeground + ';background:' + colorPrimary + ';display:table-cell;height:3.1rem;text-align:center;vertical-align:middle;border-bottom:.3rem solid ' + colorPrimary + ';cursor:pointer;user-drag:none;user-select:none;-moz-user-select:none;-webkit-user-drag:none;-webkit-user-select:none;-ms-user-select:none}.pagerTitleElementSelected{color:' + colorForeground + ';background:' + (colorPrimary + ';display:table-cell;height:3.1rem;text-align:center;vertical-align:middle;border-bottom:.3rem solid ' + colorAccent + ';cursor:pointer;user-drag:none;user-select:none;-moz-user-select:none;-webkit-user-drag:none;-webkit-user-select:none;-ms-user-select:none}.AA5FT6-a-N{color:' + colorForeground + ';background:' + colorBackground + ';font-size:1.2rem;border:none;border-radius:0;margin:0;padding:1rem;box-shadow:0 1rem 5rem rgba(0,0,0,1)}.AA5FT6-a-g{color:' + colorForeground + ';background:' + colorBackground + ';min-width:20rem;max-width:95%;overflow:auto;border:none;border-radius:0;margin:0;padding:0;box-shadow:0 1rem 5rem rgba(0,0,0,1)}.AA5FT6-a-m{color:' + colorAccent + ';font-size:1.4rem;margin:0 auto;padding:.8rem}.AA5FT6-a-j{overflow:auto}.AA5FT6-a-l{color:' + colorForeground + ';font-size:1.2rem;padding:1rem;text-align:left}.AA5FT6-a-k{color:' + colorForeground + ';display:block;font-size:1.1rem;margin:0 auto;padding:.6rem;min-width:22rem;width:100%;text-align:center;border-top:1px solid rgba(255,255,255,0.34);border-right:0;border-bottom:0;border-left:0;border-radius:0;cursor:pointer;user-drag:none;user-select:none;-moz-user-select:none;-webkit-user-drag:none;-webkit-user-select:none;-ms-user-select:none}.AA5FT6-a-i{text-align:right}.AA5FT6-a-h{color:' + colorAccent + ';text-transform:uppercase;text-align:center;font-size:1rem;margin:.4rem .4rem .4rem 0;padding:.5rem 1rem;min-width:4rem;border:0;outline:none;cursor:pointer;user-drag:none;user-select:none;-moz-user-select:none;-webkit-user-drag:none;-webkit-user-select:none;-ms-user-select:none}.AA5FT6-a-K{background:' + colorBackground) + (';box-shadow:0 1rem 5rem rgba(0,0,0,1)}.AA5FT6-a-M{color:' + colorForeground + ';font-size:1.2rem;margin:1rem}.AA5FT6-a-L{color:' + colorAccent + ';text-transform:uppercase;text-align:center;font-size:1rem;margin:.4rem .4rem .4rem 0;padding:.5rem 1rem;float:right;border:0;outline:none;cursor:pointer;user-drag:none;user-select:none;-moz-user-select:none;-webkit-user-drag:none;-webkit-user-select:none;-ms-user-select:none}.AA5FT6-a-F{color:' + colorForeground + ';background:' + colorBackground + ';overflow:auto;border:none;border-radius:0;margin:0;padding:1rem;text-align:center}.AA5FT6-a-G{display:inline-block;text-align:left;min-width:50%}.AA5FT6-a-E{display:block;padding:.3rem;border-bottom:1px solid rgba(255,255,255,0.34)}.AA5FT6-a-H{font-size:1.3rem;margin-top:.7rem;margin-bottom:.7rem;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.AA5FT6-a-J{font-size:1rem}.AA5FT6-a-I{float:right;font-size:1rem}.AA5FT6-a-D{float:right}.invisible{visibility:hidden}.gone{display:none}.drawer{background:rgba(255,255,255,1);position:fixed;top:0;left:-20rem;overflow:auto;width:20rem;height:100%;transition:all .3s ease-in-out}.AA5FT6-a-o{left:0}.drawerOverlay{display:none;position:fixed;top:0;left:0;bottom:0;right:0;opacity:0;background:black}.AA5FT6-a-q{opacity:.5;display:block}.materialButton{color:' + colorAccent + ';font-size:1rem;padding:.5rem 1rem;text-transform:uppercase;min-width:10rem;margin:0;border:0;outline:none;cursor:pointer;user-drag:none;user-select:none;-moz-user-select:none;-webkit-user-drag:none;-webkit-user-select:none;-ms-user-select:none}.materialLabel{padding:.3rem;cursor:pointer;user-drag:none;user-select:none;-moz-user-select:none;-webkit-user-drag:none;-webkit-user-select:none;-ms-user-select:none}.materialInput{color:#fff;font-size:1.3rem;margin:.2rem;padding:.25rem .25rem .25rem .2rem;background:transparent;border:none;border-bottom:.2rem solid #888;box-shadow:none}.materialInput:focus{outline:none;border-bottom:.2rem solid ' + colorAccent + '}.materialInput:disabled{color:#ccc}.materialSelect{color:#fff;-webkit-appearance:none;-moz-appearance:none;font-size:1.1rem;background:transparent url("img/ic_spinner_vector.svg") no-repeat center right;margin:.2rem;padding:.5rem 1.5rem .5rem .25rem;border:none;border-bottom:2px solid #888;box-shadow:none}.materialSelect:focus{outline:none;border-bottom:2px solid ' + colorAccent + '}.materialSelect:disabled{color:#ccc}.materialSelect option{background-color:#444}.materialLabel input[type="checkbox"]{display:none}.materialLabel .materialCheckbox{position:relative;top:.5rem;height:1.1rem;width:1.1rem;margin:.2rem;border:.2rem solid ' + colorAccent + ';border-radius:.3rem;display:inline-block;text-align:left;transition:background .3s ease}.materialLabel :checked+.materialCheckbox{background:' + colorAccent + '}.materialLabel :disabled+.materialCheckbox{border:.2rem solid #ccc}.materialLabel :checked:disabled+.materialCheckbox{background:#ccc}.materialLabel :checked+.materialCheckbox:after{-webkit-transform:rotate(45deg);transform:rotate(45deg);position:relative;left:.25rem;top:-0.2rem;display:block;width:.5rem;height:1rem;border:.2rem solid #111;border-top:0;border-left:0;content:\'\'}.materialLabel input[type="radio"]{display:none}.materialLabel .materialRadio{position:relative;top:.5rem;height:1.1rem;width:1.1rem;margin:.2rem;border:.2rem solid ' + colorAccent + ";border-radius:50%;display:inline-block;text-align:left}.materialLabel :disabled+.materialRadio{border:.2rem solid #ccc}.materialLabel .materialRadio:after{position:relative;margin-top:15%;margin-left:15%;display:block;width:70%;height:70%;border-radius:50%;transition:background .3s ease;content:''}.materialLabel :checked+.materialRadio:after{background:") + (colorAccent + '}.materialLabel :checked:disabled+.materialRadio:after{background:#ccc}'));
    return true;
  }
  return false;
}

function Res_default_InlineClientBundleGenerator$1(){
}

defineClass(324, 1, {}, Res_default_InlineClientBundleGenerator$1);
_.injected = false;
var Landroid_Res_1default_1InlineClientBundleGenerator$1_2_classLit = createForClass('android', 'Res_default_InlineClientBundleGenerator/1', 324);
function $clinit_Res_default_InlineClientBundleGenerator$styleInitializer(){
  $clinit_Res_default_InlineClientBundleGenerator$styleInitializer = emptyMethod;
  style_0 = new Res_default_InlineClientBundleGenerator$1;
}

var colorAccent = '#33b5e5', colorBackground = 'rgba(50, 50, 50, 1)', colorControlHighlight50 = 'rgba(50, 165, 207, 0.5)', colorControlHighlight75 = 'rgba(50, 165, 207, 0.75)', colorForeground = '#ffffff', colorPrimary = 'rgba(40, 40, 40, 1)';
defineClass(464, 1, {});
var icon_0 = 0;
var Landroid_content_Context_2_classLit = createForClass('android.content', 'Context', 464);
function $clinit_Activity(){
  $clinit_Activity = emptyMethod;
  WINDOW = new Window_0;
}

function $createMenu(this$static){
  var actionBarRight, b, item_0, item$iterator, menuButton;
  actionBarRight = new LinearLayout_0(findViewById(WINDOW.mDecorView.element, 'MenuItems'));
  if (!actionBarRight.element) {
    e_0('Activity', 'MenuItems div not found');
    return;
  }
  $removeAllChildren(actionBarRight.element);
  if (this$static.menu.menuItems.array.length > 0) {
    this$static.popupMenu = null;
    menuButton = null;
    for (item$iterator = new ArrayList$1(this$static.menu.menuItems); item$iterator.i < item$iterator.this$01.array.length;) {
      item_0 = castTo($next_1(item$iterator), 76);
      if (item_0.titleId != 0 || item_0.icon != 0) {
        if (item_0.showAsAction == 2) {
          b = new ImageButton;
          if (item_0.icon != 0) {
            $setImageResource(b, item_0.icon);
            $setOnClickListener(b, new Activity$1(this$static, item_0));
            $addClassName(b.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'actionbarButton'));
            $addClassName(b.element, 'controlHighlight');
            $appendChild(actionBarRight.element, b.element);
            $add_9(actionBarRight.childViews, b);
          }
        }
         else {
          if (!this$static.popupMenu) {
            menuButton = new ImageButton;
            $addClassName(menuButton.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'actionbarButton'));
            $addClassName(menuButton.element, 'controlHighlight');
            $setAttribute(menuButton.element, 'src', 'img/' + $getDrawable(1048577));
            $setOnClickListener(menuButton, new Activity$2(this$static));
            this$static.popupMenu = new PopupMenu(menuButton);
            $setOnMenuItemClickListener(this$static.popupMenu, new Activity$3(this$static));
          }
          item_0.titleString != null?$add_0(this$static.popupMenu.menu, item_0.groupId, item_0.itemId, item_0.order, item_0.titleString):item_0.titleId != 0 && $add(this$static.popupMenu.menu, item_0.groupId, item_0.itemId, item_0.order, item_0.titleId);
        }
      }
    }
    !!menuButton && ($appendChild(actionBarRight.element, menuButton.element) , $add_9(actionBarRight.childViews, menuButton));
  }
}

function $getSystemService(name_0){
  if ($equals('vibrator', name_0)) {
    return new Vibrator;
  }
  return null;
}

defineClass(35, 464, {35:1});
_.onActivityResult = function onActivityResult(requestCode, resultCode, data_0){
}
;
_.onBackPressed = function onBackPressed(){
  finish(this);
}
;
_.onCreate = function onCreate(savedInstanceState){
}
;
_.onCreateOptionsMenu = function onCreateOptionsMenu(menu){
  return false;
}
;
_.onDestroy = function onDestroy(){
  !!this.popupMenu && $destroy(this.popupMenu);
  !!this.view && $removeFromParent(this.view.element);
}
;
_.onOptionsItemSelected = function onOptionsItemSelected(item_0){
  return false;
}
;
_.onPause = function onPause(){
  !!this.view && $setVisibility(this.view, 8);
}
;
_.onPostCreate = function onPostCreate(savedInstanceState){
}
;
_.onPostResume = function onPostResume(){
}
;
_.onResume = function onResume(){
  !!this.view && $setVisibility(this.view, 0);
}
;
_.onStop = function onStop(){
}
;
_.resultCode = -1;
_.returnResultCode = 0;
_.status_0 = 0;
_.targetStatus = 0;
var WINDOW;
var Landroid_app_Activity_2_classLit = createForClass('android.app', 'Activity', 35);
function Activity$1(this$0, val$item){
  this.this$01 = this$0;
  this.val$item2 = val$item;
}

defineClass(233, 1, {}, Activity$1);
_.onClick = function onClick(v){
  this.this$01.onOptionsItemSelected(this.val$item2);
}
;
var Landroid_app_Activity$1_2_classLit = createForClass('android.app', 'Activity/1', 233);
function Activity$2(this$0){
  this.this$01 = this$0;
}

defineClass(234, 1, {}, Activity$2);
_.onClick = function onClick_0(v){
  $toggle(this.this$01.popupMenu);
}
;
var Landroid_app_Activity$2_2_classLit = createForClass('android.app', 'Activity/2', 234);
function $onMenuItemClick(this$static, item_0){
  return this$static.this$01.onOptionsItemSelected(item_0);
}

function Activity$3(this$0){
  this.this$01 = this$0;
}

defineClass(235, 1, {}, Activity$3);
var Landroid_app_Activity$3_2_classLit = createForClass('android.app', 'Activity/3', 235);
function $clinit_ActivityManager(){
  $clinit_ActivityManager = emptyMethod;
  TAG_0 = ($ensureNamesAreInitialized(Landroid_app_ActivityManager_2_classLit) , Landroid_app_ActivityManager_2_classLit.typeName_0);
  activityStack = new Stack;
}

function advanceStatus(activity){
  while (activity.status_0 < activity.targetStatus) {
    switch (activity.status_0) {
      case 0:
        activity.onCreate(null);
        activity.onPostCreate(null);
        activity.status_0 = 1;
        break;
      case 1:
        activity.onResume();
        !!activity.popupMenu && $destroy(activity.popupMenu);
        activity.menu = new Menu;
        activity.onCreateOptionsMenu(activity.menu);
        $createMenu(activity);
        activity.onPostResume();
        activity.status_0 = 2;
        break;
      case 2:
        !!activity.popupMenu && $dismiss(activity.popupMenu);
        activity.onPause();
        activity.onStop();
        activity.status_0 = 3;
        break;
      case 3:
        activity.onDestroy();
        activity.status_0 = 4;
        $advanceToFind(activityStack, activity, true);
    }
  }
  while (activity.status_0 > activity.targetStatus) {
    switch (activity.status_0) {
      case 3:
        !!activity.returnRequestCode && activity.onActivityResult(activity.returnRequestCode.value_0, activity.returnResultCode, activity.returnResultData);
        activity.onResume();
        activity.onPostResume();
        activity.status_0 = 2;
    }
  }
}

function checkActivityStack(){
  $clinit_ActivityManager();
  var act, activityToShow, callerActivity, i, i0;
  for (i0 = 0; i0 < activityStack.arrayList.array.length; i0++) {
    act = castTo($get_2(activityStack, i0), 35);
    if (act.targetStatus == 4) {
      if (i0 - 1 >= 0) {
        callerActivity = castTo($get_2(activityStack, i0 - 1), 35);
        callerActivity.returnRequestCode = act.requestCode;
        callerActivity.returnResultCode = act.resultCode;
        callerActivity.returnResultData = act.resultData;
      }
      advanceStatus(act);
    }
  }
  for (i = 0; i < activityStack.arrayList.array.length - 1; i++) {
    act = castTo($get_2(activityStack, i), 35);
    if (act.status_0 != 3) {
      act.targetStatus = 3;
      advanceStatus(act);
    }
  }
  activityToShow = castTo($peek(activityStack), 35);
  if (activityToShow.status_0 != 2) {
    activityToShow.targetStatus = 2;
    advanceStatus(activityToShow);
  }
}

function finish(activity){
  $clinit_ActivityManager();
  if (activityStack.arrayList.array.length <= 1) {
    exitApp = true;
    back_0();
    back_0();
    back_0();
    return;
  }
  d_0(TAG_0, 'Finish activity ' + $getName(activity.___clazz));
  activity.targetStatus = 4;
  $scheduleDeferred(($clinit_SchedulerImpl() , INSTANCE), new ActivityManager$2);
}

function startActivity(intent, requestCode){
  $clinit_ActivityManager();
  var activity;
  if ($equals('android.intent.action.VIEW', intent.action)) {
    assign(null.$_nullMethod());
  }
   else {
    activity = $getActivity(($clinit_AndroidManifest() , intent.intentClass));
    if (!activity) {
      e_0(TAG_0, 'Activity class not defined in Manifest');
      return;
    }
    d_0(TAG_0, 'Start activity ' + $getName(activity.___clazz));
    activity.intent = intent;
    $push_0(activityStack, activity);
    activity.requestCode = requestCode;
    $scheduleDeferred(($clinit_SchedulerImpl() , INSTANCE), new ActivityManager$2);
  }
}

var TAG_0, activityStack, exitApp = false;
var Landroid_app_ActivityManager_2_classLit = createForClass('android.app', 'ActivityManager', null);
function ActivityManager$1(){
}

defineClass(277, 1, $intern_8, ActivityManager$1);
_.onValueChange = function onValueChange(stringValueChangeEvent){
  if (!($clinit_ActivityManager() , exitApp) && $equals('start', stringValueChangeEvent.value_0)) {
    $clinit_History();
    newItem('run');
    castTo($peek(activityStack), 35).onBackPressed();
  }
}
;
var Landroid_app_ActivityManager$1_2_classLit = createForClass('android.app', 'ActivityManager/1', 277);
function ActivityManager$2(){
}

defineClass(176, 1, {}, ActivityManager$2);
_.execute = function execute(){
  var e, i, stb;
  try {
    checkActivityStack();
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 7)) {
      e = $e0;
      e_0(($clinit_ActivityManager() , TAG_0), e.getMessage());
      stb = new StringBuffer;
      $append($append(stb, e.getMessage()), '\n\nStack trace:\n');
      for (i = 0; i < (e.stackTrace == null && (e.stackTrace = $constructJavaStackTrace(e)) , e.stackTrace).length; i++) {
        $append($append(stb, $toString_1((e.stackTrace == null && (e.stackTrace = $constructJavaStackTrace(e)) , e.stackTrace)[i])), '\n');
      }
      e_0(TAG_0, stb.string);
    }
     else 
      throw toJs($e0);
  }
}
;
var Landroid_app_ActivityManager$2_2_classLit = createForClass('android.app', 'ActivityManager/2', 176);
function Dialog(cancelable){
  this.popupPanel = new PopupPanel_0(cancelable);
  $setStyleName(this.popupPanel, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'AA5FT6-a-g'));
}

defineClass(184, 1, {});
var Landroid_app_Dialog_2_classLit = createForClass('android.app', 'Dialog', 184);
function $setMessage(this$static, message){
  var number;
  if (!this$static.messageLabel && !!message && !$equals('', message)) {
    this$static.messageLabel = new TextView;
    $addClassName(this$static.messageLabel.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'AA5FT6-a-l'));
    $addView(this$static.contentPanel, this$static.messageLabel);
  }
  !!this$static.messageLabel && $setText(this$static.messageLabel, $replace(($ensureNamesAreInitialized(Landroid_text_SpannableString_2_classLit) , Landroid_text_SpannableString_2_classLit.typeName_0 + '@' + (number = getHashCode_0(message) >>> 0 , number.toString(16))), '\n', '<br/>'));
  this$static.popupPanel.showing && $center(this$static.popupPanel);
}

function $setTitle(this$static, title_0){
  if (!this$static.titleLabel && title_0 != null && title_0.length != 0) {
    this$static.titleLabel = new TextView;
    $addClassName(this$static.titleLabel.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'AA5FT6-a-m'));
    $addView(this$static.titleLabelContainer, this$static.titleLabel);
  }
  !!this$static.titleLabel && $setText(this$static.titleLabel, title_0);
  this$static.popupPanel.showing && $center(this$static.popupPanel);
}

function $setView(this$static, view){
  if (view.element) {
    $removeAllChildren(this$static.contentPanel.element);
    $addView(this$static.contentPanel, view);
  }
}

function AlertDialog(builder){
  var dialogLayout;
  Dialog.call(this, builder.cancelable);
  dialogLayout = new LinearLayout;
  this.titleLabelContainer = new LinearLayout;
  $addView(dialogLayout, this.titleLabelContainer);
  this.contentPanel = new LinearLayout;
  $addClassName(this.contentPanel.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'AA5FT6-a-j'));
  $addView(dialogLayout, this.contentPanel);
  $setTitle(this, builder.title_0);
  $setMessage(this, builder.message_0);
  $appendChild($getElement(this.popupPanel), dialogLayout.element);
}

defineClass(146, 184, {}, AlertDialog);
var Landroid_app_AlertDialog_2_classLit = createForClass('android.app', 'AlertDialog', 146);
function AlertDialog$Builder(){
}

defineClass(147, 1, {}, AlertDialog$Builder);
_.cancelable = true;
var Landroid_app_AlertDialog$Builder_2_classLit = createForClass('android.app', 'AlertDialog/Builder', 147);
function $setMessage_0(this$static, message){
  if (!this$static.messageLabel && message != null && !$equals('', message)) {
    this$static.messageLabel = new Label_0;
    $setStyleName(this$static.messageLabel, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'AA5FT6-a-l'));
    $add_5(this$static.messageLabelContainer, this$static.messageLabel);
  }
  !!this$static.messageLabel && $setText_2(this$static.messageLabel, (checkCriticalNotNull(message) , message));
  this$static.popupPanel.showing && $center(this$static.popupPanel);
}

function $setTitle_0(this$static, title_0){
  if (!this$static.titleLabel && title_0 != null && !$equals('', title_0)) {
    this$static.titleLabel = new Label_0;
    $setStyleName(this$static.titleLabel, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'AA5FT6-a-m'));
    $add_5(this$static.titleLabelContainer, this$static.titleLabel);
  }
  !!this$static.titleLabel && $setText_2(this$static.titleLabel, (checkCriticalNotNull(title_0) , title_0));
  this$static.popupPanel.showing && $center(this$static.popupPanel);
}

function ProgressDialog(title_0, message){
  var vp;
  Dialog.call(this, false);
  vp = new VerticalPanel;
  this.titleLabelContainer = new SimplePanel;
  this.messageLabelContainer = new SimplePanel;
  $add_6(vp, this.titleLabelContainer);
  $add_6(vp, this.messageLabelContainer);
  $setTitle_0(this, title_0);
  $setMessage_0(this, message);
  $add_5(this.popupPanel, vp);
}

defineClass(380, 184, {}, ProgressDialog);
var Landroid_app_ProgressDialog_2_classLit = createForClass('android.app', 'ProgressDialog', 380);
function ComponentName(cls){
  if (cls == null)
    throw toJs(new NullPointerException_1('class name is null'));
  this.mPackage = '';
  this.mClass = cls;
}

defineClass(149, 1, {149:1, 6:1}, ComponentName);
_.equals_0 = function equals_0(obj){
  var other;
  try {
    if (obj != null) {
      other = castTo(obj, 149);
      return $equals(this.mPackage, other.mPackage) && $equals(this.mClass, other.mClass);
    }
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 133))
      throw toJs($e0);
  }
  return false;
}
;
_.hashCode_0 = function hashCode_1(){
  return getHashCode_1(this.mPackage) + getHashCode_1(this.mClass);
}
;
_.toString_0 = function toString_1(){
  return 'ComponentInfo{' + this.mPackage + '/' + this.mClass + '}';
}
;
var Landroid_content_ComponentName_2_classLit = createForClass('android.content', 'ComponentName', 149);
function $getIntExtra(this$static, key, defaultValue){
  if (!this$static.extras) {
    return 0;
  }
  return $getInt(this$static.extras, key, defaultValue);
}

function $getStringArrayExtra(this$static, key){
  if (!this$static.extras) {
    return null;
  }
  return $getStringArray(this$static.extras, key);
}

function $getStringExtra(this$static, key){
  if (!this$static.extras) {
    return null;
  }
  return $getString_0(this$static.extras, key);
}

function $hasExtra(this$static, key){
  if (!this$static.extras) {
    return false;
  }
  return $containsKey(this$static.extras, key);
}

function $putExtra(this$static, key, value_0){
  !this$static.extras && (this$static.extras = new Bundle);
  $put(this$static.extras, key, !value_0?'null':'' + value_0.value_0);
}

function $putExtra_0(this$static, key, value_0){
  !this$static.extras && (this$static.extras = new Bundle);
  $put(this$static.extras, key, value_0);
}

function $putExtra_1(this$static){
  !this$static.extras && (this$static.extras = new Bundle);
  $put(this$static.extras, 'android.speech.extra.PARTIAL_RESULTS', 'true');
}

function $putExtra_2(this$static, key, value_0){
  !this$static.extras && (this$static.extras = new Bundle);
  $put_0(this$static.extras, key, value_0);
}

function $removeExtra(this$static){
  !!this$static.extras && $removeStringValue(this$static.extras.values_0, 'android.speech.extra.LANGUAGE');
}

function $setClassName(this$static, className){
  new ComponentName(className);
  className == 'com.google.appinventor.components.runtime.ListPickerActivity' && (this$static.intentClass = Lcom_google_appinventor_components_runtime_ListPickerActivity_2_classLit);
  return this$static;
}

function Intent(){
}

function Intent_0(intentClass){
  this.intentClass = intentClass;
}

function Intent_1(){
  this.action = 'android.speech.action.RECOGNIZE_SPEECH';
}

defineClass(103, 1, {}, Intent, Intent_0, Intent_1);
var Landroid_content_Intent_2_classLit = createForClass('android.content', 'Intent', 103);
function $computeDisplayMetrics(dm){
  dm.density = $wnd.devicePixelRatio;
  dm.widthPixels = $wnd.innerWidth;
  dm.heightPixels = $wnd.innerHeight;
  return dm;
}

function $getDrawable(id_0){
  switch (id_0) {
    case 1048577:
      return 'ic_menu.svg';
    case 1048578:
      return 'ic_indicator_back.svg';
    case 1048579:
      return 'ic_drawer.svg';
  }
  return null;
}

function $getIdAsString(id_0){
  switch (id_0) {
    case 1048577:
      return 'list';
    case $intern_9:
      return 'title';
  }
  return null;
}

function $getString(id_0){
  if (id_0 == $intern_10) {
    return 'Cancel';
  }
  return null;
}

defineClass(488, 1, {});
var Landroid_database_DataSetObserver_2_classLit = createForClass('android.database', 'DataSetObserver', 488);
function getHtmlColor(color_0){
  var alpha_0, blue, green, red;
  blue = color_0 & 255;
  green = color_0 >> 8 & 255;
  red = color_0 >> 16 & 255;
  alpha_0 = color_0 >> 24 & 255;
  return 'rgba(' + red + ', ' + green + ', ' + blue + ', ' + alpha_0 / 255 + ')';
}

defineClass(494, 1, {});
var Landroid_graphics_ColorFilter_2_classLit = createForClass('android.graphics', 'ColorFilter', 494);
function $$init(this$static){
  this$static.mArray = initUnidimensionalArray(F_classLit, $intern_11, 18, 20, 15, 1);
}

function $set(this$static, src_0){
  arraycopy(src_0.mArray, 0, this$static.mArray, 0, 20);
}

function ColorMatrix(){
  var a;
  $$init(this);
  a = this.mArray;
  fill0(a, a.length);
  a[0] = a[6] = a[12] = a[18] = 1;
}

function ColorMatrix_0(src_0){
  $$init(this);
  arraycopy(src_0, 0, this.mArray, 0, 20);
}

defineClass(98, 1, {98:1}, ColorMatrix, ColorMatrix_0);
_.equals_0 = function equals_1(obj){
  var i, other;
  if (!instanceOf(obj, 98)) {
    return false;
  }
  other = castTo(obj, 98).mArray;
  for (i = 0; i < 20; i++) {
    if (other[i] !== this.mArray[i]) {
      return false;
    }
  }
  return true;
}
;
var Landroid_graphics_ColorMatrix_2_classLit = createForClass('android.graphics', 'ColorMatrix', 98);
function ColorMatrixColorFilter(matrix){
  this.mMatrix = new ColorMatrix;
  $set(this.mMatrix, matrix);
}

defineClass(398, 494, {}, ColorMatrixColorFilter);
var Landroid_graphics_ColorMatrixColorFilter_2_classLit = createForClass('android.graphics', 'ColorMatrixColorFilter', 398);
function Paint(){
}

defineClass(397, 1, {}, Paint);
var Landroid_graphics_Paint_2_classLit = createForClass('android.graphics', 'Paint', 397);
function $clinit_Typeface(){
  $clinit_Typeface = emptyMethod;
  SANS_SERIF = new Typeface;
}

function Typeface(){
  this.familyName = 'sans-serif';
  this.bold_0 = false;
  this.italic = false;
}

function create(familyName){
  $clinit_Typeface();
  var tf;
  tf = new Typeface;
  tf.familyName = familyName.familyName;
  tf.bold_0 = false;
  tf.italic = false;
  return tf;
}

defineClass(194, 1, {}, Typeface);
_.bold_0 = false;
_.italic = false;
var SANS_SERIF;
var Landroid_graphics_Typeface_2_classLit = createForClass('android.graphics', 'Typeface', 194);
defineClass(480, 1, {});
var Landroid_graphics_drawable_Drawable_2_classLit = createForClass('android.graphics.drawable', 'Drawable', 480);
function $$init_0(this$static){
}

function BitmapDrawable(){
  $$init_0(this);
  this.mBitmap = null;
  this.mDataUrl = null;
}

function BitmapDrawable_0(dataUrl){
  $$init_0(this);
  this.mDataUrl = dataUrl;
}

defineClass(77, 480, {77:1}, BitmapDrawable, BitmapDrawable_0);
_.mBitmap = null;
var Landroid_graphics_drawable_BitmapDrawable_2_classLit = createForClass('android.graphics.drawable', 'BitmapDrawable', 77);
function ColorDrawable(argb){
  this.color_0 = argb;
}

defineClass(78, 480, {78:1}, ColorDrawable);
_.color_0 = 0;
var Landroid_graphics_drawable_ColorDrawable_2_classLit = createForClass('android.graphics.drawable', 'ColorDrawable', 78);
defineClass(498, 1, {});
var Landroid_graphics_drawable_Drawable$ConstantState_2_classLit = createForClass('android.graphics.drawable', 'Drawable/ConstantState', 498);
defineClass(500, 480, {});
var Landroid_graphics_drawable_LayerDrawable_2_classLit = createForClass('android.graphics.drawable', 'LayerDrawable', 500);
function RippleDrawable(){
}

defineClass(410, 500, {}, RippleDrawable);
var Landroid_graphics_drawable_RippleDrawable_2_classLit = createForClass('android.graphics.drawable', 'RippleDrawable', 410);
function ShapeDrawable(){
  ShapeDrawable_0.call(this, new ShapeDrawable$ShapeState);
}

function ShapeDrawable_0(state){
  this.mShapeState = state;
}

defineClass(191, 480, {}, ShapeDrawable);
var Landroid_graphics_drawable_ShapeDrawable_2_classLit = createForClass('android.graphics.drawable', 'ShapeDrawable', 191);
function ShapeDrawable$ShapeState(){
  this.mPaint = new Paint;
}

defineClass(408, 498, {}, ShapeDrawable$ShapeState);
var Landroid_graphics_drawable_ShapeDrawable$ShapeState_2_classLit = createForClass('android.graphics.drawable', 'ShapeDrawable/ShapeState', 408);
defineClass(118, 1, {118:1});
_.equals_0 = function equals_2(o){
  var shape_0;
  if (this === o) {
    return true;
  }
  if (o == null || this.___clazz != getClass__Ljava_lang_Class___devirtual$(o)) {
    return false;
  }
  shape_0 = castTo(o, 118);
  return compare_1(shape_0.mWidth, this.mWidth) == 0 && compare_1(shape_0.mHeight, this.mHeight) == 0;
}
;
_.hashCode_0 = function hashCode_2(){
  return hashCode_15(stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_Object_2_classLit, 1), $intern_0, 1, 5, [new Float(this.mWidth), new Float(this.mHeight)]));
}
;
_.mHeight = 0;
_.mWidth = 0;
var Landroid_graphics_drawable_shapes_Shape_2_classLit = createForClass('android.graphics.drawable.shapes', 'Shape', 118);
defineClass(499, 118, {118:1});
var Landroid_graphics_drawable_shapes_RectShape_2_classLit = createForClass('android.graphics.drawable.shapes', 'RectShape', 499);
function RoundRectShape(outerRadii){
  if (outerRadii != null && outerRadii.length < 8) {
    throw toJs(new ArrayIndexOutOfBoundsException_0);
  }
}

defineClass(409, 499, {118:1}, RoundRectShape);
var Landroid_graphics_drawable_shapes_RoundRectShape_2_classLit = createForClass('android.graphics.drawable.shapes', 'RoundRectShape', 409);
function $createAudioElement(this$static){
  var el = $doc.createElement('audio');
  var self_0 = this$static;
  el.addEventListener('loadedmetadata', function(e){
    setTimeout(function(){
      self_0.onLoadedMetadata();
    }
    , 0);
  }
  );
  el.addEventListener('ended', function(e){
    self_0.onEnded();
  }
  );
  $doc.body.appendChild(el);
  return el;
}

function $isPlaying(this$static){
  return !!this$static.audio && !this$static.audio.paused;
}

function $load(this$static, path){
  var e;
  $clinit_System();
  try {
    $setSrc(this$static.audio, $wnd.AssetFetcher.getLoadedAsset(path));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 8)) {
      e = $e0;
      'Error loading sound: ' + e.getMessage();
      $setSrc(this$static.audio, path);
    }
     else 
      throw toJs($e0);
  }
}

function $pause(this$static){
  !!this$static.audio && (this$static.audio.pause() , undefined);
}

function $prepare(this$static){
  !!this$static.audio && (this$static.audio.load() , undefined);
}

function $release(this$static){
  if (this$static.audio) {
    this$static.audio.pause();
    $removeFromParent(this$static.audio);
    this$static.audio = null;
  }
  this$static.completionListener = null;
}

function $seekTo(this$static){
  !!this$static.audio && (this$static.audio.currentTime = 0 , undefined);
}

function $setLooping(this$static, loop){
  !!this$static.audio && $setLoop(this$static.audio, loop);
}

function $setOnCompletionListener(this$static, listener){
  this$static.completionListener = listener;
}

function $setVolume(this$static, left){
  !!this$static.audio && $setVolume_0(this$static.audio, left);
}

function $start(this$static){
  !!this$static.audio && (this$static.audio.play() , undefined);
}

function $stop(this$static){
  !!this$static.audio && (this$static.audio.pause() , undefined);
}

function MediaPlayer(){
  this.audio = $createAudioElement(this);
}

defineClass(310, 1, {}, MediaPlayer);
_.onEnded = function onEnded(){
  !!this.completionListener && $onCompletion(this.completionListener);
}
;
_.onLoadedMetadata = function onLoadedMetadata(){
}
;
var Landroid_media_MediaPlayer_2_classLit = createForClass('android.media', 'MediaPlayer', 310);
function $createAudioElement_0(this$static){
  var el = $doc.createElement('audio');
  var self_0 = this$static;
  el.addEventListener('loadedmetadata', function(e){
    setTimeout(function(){
      self_0.onLoadedMetadata_0(e.target);
    }
    , 0);
  }
  );
  $doc.body.appendChild(el);
  return el;
}

function $load_0(this$static, path){
  var audioElement, e;
  $clinit_System();
  audioElement = $createAudioElement_0(this$static);
  try {
    $setSrc(audioElement, $wnd.AssetFetcher.getLoadedAsset(path));
    $add_9(this$static.elements, audioElement);
    return this$static.elements.array.length;
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 8)) {
      e = $e0;
      'Error loading sound: ' + e.getMessage();
    }
     else 
      throw toJs($e0);
  }
  return -1;
}

function $pause_0(this$static, soundID){
  if (soundID < 1 || soundID > this$static.elements.array.length) {
    throw toJs(new IllegalArgumentException_0('Invalid sound ID: ' + soundID));
  }
  castToJso($get_0(this$static.elements, soundID - 1)).pause();
}

function $play(this$static, soundID){
  if (soundID < 1) {
    return 0;
  }
   else if (soundID > this$static.elements.array.length) {
    return 0;
  }
  castToJso($get_0(this$static.elements, soundID - 1)).play();
  return soundID;
}

function $release_0(this$static){
  var element, element$iterator, parent_0;
  $clinit_System();
  for (element$iterator = new ArrayList$1(this$static.elements); element$iterator.i < element$iterator.this$01.array.length;) {
    element = castToJso($next_1(element$iterator));
    if (element) {
      element.pause();
      parent_0 = $getParentElement(($clinit_DOMImpl() , element));
      !!parent_0 && parent_0.removeChild(element);
    }
  }
  this$static.elements.array = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_0, 1, 0, 5, 1);
}

function $resume(this$static, soundID){
  if (soundID < 1 || soundID > this$static.elements.array.length) {
    throw toJs(new IllegalArgumentException_0('Invalid sound ID: ' + soundID));
  }
  castToJso($get_0(this$static.elements, soundID)).play();
}

function $setOnLoadCompleteListener(this$static, listener){
  this$static.onLoadCompleteListener = listener;
}

function $stop_0(this$static, soundID){
  if (soundID < 1 || soundID > this$static.elements.array.length) {
    throw toJs(new IllegalArgumentException_0('Invalid sound ID: ' + soundID));
  }
  castToJso($get_0(this$static.elements, soundID - 1)).pause();
}

function $unload(this$static, soundID){
  var element, parent_0;
  if (soundID < 1 || soundID > this$static.elements.array.length) {
    throw toJs(new IllegalArgumentException_0('Invalid sound ID: ' + soundID));
  }
  element = castToJso($get_0(this$static.elements, soundID - 1));
  if (element) {
    element.pause();
    parent_0 = $getParentElement(($clinit_DOMImpl() , element));
    !!parent_0 && parent_0.removeChild(element);
    $set_0(this$static.elements, soundID, null);
  }
}

function SoundPool(){
  this.elements = new ArrayList_0;
}

defineClass(316, 1, {}, SoundPool);
_.onLoadedMetadata_0 = function onLoadedMetadata_0(element){
  var lastArg;
  !!this.onLoadCompleteListener && ((lastArg = this.onLoadCompleteListener , $indexOf_2(this.elements, element, 0) + 1 , lastArg).this$11.this$01.loadComplete = true);
}
;
var Landroid_media_SoundPool_2_classLit = createForClass('android.media', 'SoundPool', 316);
function Uri(data_0){
  this.data_0 = data_0;
}

defineClass(377, 1, {}, Uri);
_.toString_0 = function toString_2(){
  return this.data_0;
}
;
var Landroid_net_Uri_2_classLit = createForClass('android.net', 'Uri', 377);
function $containsKey(this$static, key){
  return $hasStringValue(this$static.values_0, key);
}

function $getInt(this$static, key, defaultValue){
  return $hasStringValue(this$static.values_0, key)?valueOf(__parseAndValidateInt(castToString($getStringValue(this$static.values_0, key)))).value_0:defaultValue;
}

function $getString_0(this$static, key){
  return castToString($getStringValue(this$static.values_0, key));
}

function $getStringArray(this$static, key){
  return castTo($getStringValue(this$static.arrayValues, key), 38);
}

function $put(this$static, key, value_0){
  $putStringValue(this$static.values_0, key, value_0);
}

function $put_0(this$static, key, value_0){
  $putStringValue(this$static.arrayValues, key, value_0);
}

function Bundle(){
  this.values_0 = new HashMap;
  this.arrayValues = new HashMap;
}

defineClass(115, 1, {}, Bundle);
var Landroid_os_Bundle_2_classLit = createForClass('android.os', 'Bundle', 115);
function $post(runnable){
  runnable.$internal$timeout$id = $wnd.setTimeout(function(){
    runnable.run.call(runnable);
  }
  , 0);
}

function $postDelayed(runnable, delayMillis){
  runnable.$internal$timeout$id = $wnd.setTimeout(function(){
    runnable.run.call(runnable);
  }
  , delayMillis);
}

function $removeCallbacks(runnable){
  if (runnable.$internal$timeout$id) {
    $wnd.clearTimeout(runnable.$internal$timeout$id);
    runnable.$internal$timeout$id = undefined;
  }
}

function Vibrator(){
}

defineClass(260, 1, {}, Vibrator);
var Landroid_os_Vibrator_2_classLit = createForClass('android.os', 'Vibrator', 260);
function $$init_1(this$static){
}

function $findViewById(this$static){
  var view;
  view = findViewById(this$static.element, $getIdAsString($intern_9));
  !!view && (view.id_0 = $intern_9);
  return view;
}

function $getLocationOnScreen(this$static, location_0){
  location_0[0] = $getAbsoluteLeft(this$static.element) - ($clinit_Window() , $getScrollLeft_1($doc));
  location_0[1] = $getAbsoluteTop(this$static.element) - $getScrollTop_0($doc);
}

function $getViewTreeObserver(this$static){
  !this$static.mFloatingTreeObserver && (this$static.mFloatingTreeObserver = ($clinit_AndroidManifest() , new ViewTreeObserver));
  return this$static.mFloatingTreeObserver;
}

function $nativeSetBackgroundDrawable(this$static, dataUrl){
  var img;
  var el = this$static.element;
  if (el.querySelector('.background-image')) {
    img = el.querySelector('.background-image');
  }
   else {
    img = $doc.createElement('img');
    img.className = 'background-image';
    el.appendChild(img);
    img.style.visibility = 'hidden';
  }
  img.src = dataUrl;
  el.style.backgroundImage = "url('" + img.src + "')";
  el.style.backgroundSize = 'cover';
  el.style.backgroundRepeat = 'no-repeat';
  el.style.backgroundPosition = 'center center';
  el.style.backgroundColor = 'transparent';
  el.style.backgroundAttachment = 'fixed';
  el.style.backgroundClip = 'padding-box';
  el.style.backgroundOrigin = 'padding-box';
  el.style.backgroundBlendMode = 'normal';
  el.classList.add('has-bg-image');
}

function $setBackgroundColor(this$static, color_0){
  this$static.element.style['background'] = getHtmlColor(color_0);
}

function $setBackgroundDrawable(this$static, background){
  if (instanceOf(background, 77)) {
    this$static.element.style['background'] = getHtmlColor(0);
    $nativeSetBackgroundDrawable(this$static, castTo(background, 77).mDataUrl);
  }
   else 
    instanceOf(background, 78)?$setBackgroundColor(this$static, castTo(background, 78).color_0):!!background && w_0('View', 'Unsupported background drawable type: ' + $getName(background.___clazz));
}

function $setClickable(this$static, clickable){
  if (this$static.nativeClickListener != null) {
    this$static.element.removeEventListener('click', this$static.nativeClickListener);
    this$static.nativeClickListener = null;
  }
  if (clickable) {
    this$static.element.setAttribute('role', 'button');
    this$static.nativeClickListener = $entry(function(event_0){
      this.mOnClickListener != null && this.mOnClickListener.onClick(this);
    }
    );
  }
   else {
    this$static.element.removeAttribute('role');
  }
}

function $setEnabled(this$static, enabled){
  enabled?(this$static.element.removeAttribute('disabled') , undefined):(this$static.element.setAttribute('disabled', 'disabled') , undefined);
}

function $setFocusable(this$static, focusable){
  focusable?this$static.element.setAttribute('tabindex', '0'):this$static.element.removeAttribute('tabindex');
}

function $setOnClickListener(this$static, listener){
  $clinit_DOM();
  setEventListener_0(this$static.element, new View$1(this$static, listener));
  sinkEvents_0(this$static.element, 1);
}

function $setRotation(this$static, rotation){
  this$static.element.style.transform = 'rotate(' + rotation + 'deg)';
}

function $setVisibility(this$static, visibility){
  (visibility & 4) != 0?$addClassName(this$static.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'invisible')):$removeClassName(this$static.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'invisible'));
  (visibility & 8) != 0?$addClassName(this$static.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'gone')):$removeClassName(this$static.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'gone'));
}

function View(element){
  $$init_1(this);
  this.element = element;
}

function View_0(widget){
  $$init_1(this);
  this.element = ($clinit_DOM() , widget.element);
}

defineClass(11, 1, $intern_12, View, View_0);
_.equals_0 = function equals_3(v){
  if (!instanceOf(v, 11)) {
    return false;
  }
  return castTo(v, 11).id_0 == this.id_0;
}
;
_.element = null;
_.id_0 = 0;
var Landroid_view_View_2_classLit = createForClass('android.view', 'View', 11);
function $addView(this$static, v){
  $appendChild(this$static.element, v.element);
  $add_9(this$static.childViews, v);
}

function $addView_0(this$static, v, params){
  $appendChild(this$static.element, v.element);
  $add_9(this$static.childViews, v);
  params.width_0 == -2?(v.element.style['width'] = '' , undefined):params.width_0 == -1?(v.element.style['width'] = ($clinit_Style$Unit() , '100.0%') , undefined):(v.element.style['width'] = params.width_0 + ($clinit_Style$Unit() , 'px') , undefined);
  params.height == -2?(v.element.style['height'] = '' , undefined):params.height == -1?(v.element.style['height'] = ($clinit_Style$Unit() , '100.0%') , undefined):(v.element.style['height'] = params.height + ($clinit_Style$Unit() , 'px') , undefined);
}

function ViewGroup(element){
  View.call(this, element);
  this.childViews = new ArrayList;
}

defineClass(58, 11, $intern_12, ViewGroup);
var Landroid_view_ViewGroup_2_classLit = createForClass('android.view', 'ViewGroup', 58);
function ViewPager(el){
  ViewGroup.call(this, el);
  new ArrayList;
}

defineClass(449, 58, $intern_12, ViewPager);
var Landroid_support_v4_view_ViewPager_2_classLit = createForClass('android.support.v4.view', 'ViewPager', 449);
function $clinit_DrawerLayout(){
  $clinit_DrawerLayout = emptyMethod;
  $ensureNamesAreInitialized(Landroid_support_v4_widget_DrawerLayout_2_classLit);
}

function $closeDrawer(this$static){
  $removeClassName(this$static.drawerOverlay.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'AA5FT6-a-q'));
  $removeClassName(this$static.drawer.element, 'AA5FT6-a-o');
}

function DrawerLayout(element){
  $clinit_DrawerLayout();
  var child, i;
  ViewGroup.call(this, element);
  for (i = 0; i < element.childNodes.length; i++) {
    if (element.childNodes[i]) {
      child = element.childNodes[i];
      $equals('DrawerOverLay', child.id)?(this.drawerOverlay = new View(child)):$equals('Drawer', child.id) && (this.drawer = new View(child));
    }
  }
  $setOnClickListener(this.drawerOverlay, new DrawerLayout$1(this));
  $removeClassName(this.drawerOverlay.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'AA5FT6-a-q'));
  $removeClassName(this.drawer.element, 'AA5FT6-a-o');
}

defineClass(447, 58, $intern_12, DrawerLayout);
var Landroid_support_v4_widget_DrawerLayout_2_classLit = createForClass('android.support.v4.widget', 'DrawerLayout', 447);
function DrawerLayout$1(this$0){
  this.this$01 = this$0;
}

defineClass(448, 1, {}, DrawerLayout$1);
_.onClick = function onClick_1(v){
  $closeDrawer(this.this$01);
}
;
var Landroid_support_v4_widget_DrawerLayout$1_2_classLit = createForClass('android.support.v4.widget', 'DrawerLayout/1', 448);
function $destroy(this$static){
  !!this$static.menuLayout && $removeFromParent(this$static.menuLayout.element);
}

function $dismiss(this$static){
  !!this$static.menuLayout && !$hasClassName(this$static.menuLayout.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'gone')) && $addClassName(this$static.menuLayout.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'gone'));
  this$static.isShowing = false;
}

function $setOnMenuItemClickListener(this$static, listener){
  this$static.mMenuItemClickListener = listener;
}

function $show(this$static){
  var anchorlocation, b, item_0, item$iterator;
  if (!this$static.menuLayout) {
    this$static.menuLayout = new LinearLayout;
    $addClassName(this$static.menuLayout.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'AA5FT6-a-g'));
    $addClassName(this$static.menuLayout.element, 'gone');
    for (item$iterator = new ArrayList$1(this$static.menu.menuItems); item$iterator.i < item$iterator.this$01.array.length;) {
      item_0 = castTo($next_1(item$iterator), 76);
      b = new Button;
      item_0.itemId != 0 && $setId(b.element, $getIdAsString(item_0.itemId));
      item_0.titleId != 0 && $setText_0(b, $getString(item_0.titleId));
      item_0.titleString != null && $setText_0(b, item_0.titleString);
      $setOnClickListener(b, new PopupMenu$1(this$static, item_0));
      $addClassName(b.element, 'AA5FT6-a-z');
      $addClassName(b.element, 'controlHighlight');
      $addView(this$static.menuLayout, b);
    }
    $appendChild(($clinit_RootPanel() , $doc.body), this$static.menuLayout.element);
  }
  $hasClassName(this$static.menuLayout.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'gone')) && $removeClassName(this$static.menuLayout.element, 'gone');
  anchorlocation = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_11, 18, 15, [0, 0]);
  $getLocationOnScreen(this$static.anchor, anchorlocation);
  this$static.menuLayout.element.style['position'] = 'fixed';
  this$static.menuLayout.element.style['left'] = anchorlocation[0] + (this$static.anchor.element.clientWidth | 0) - (this$static.menuLayout.element.clientWidth | 0) + ($clinit_Style$Unit() , 'px');
  this$static.menuLayout.element.style['top'] = anchorlocation[1] + (this$static.anchor.element.clientHeight | 0) + 'px';
  this$static.isShowing = true;
}

function $toggle(this$static){
  this$static.isShowing?(!!this$static.menuLayout && !$hasClassName(this$static.menuLayout.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'gone')) && $addClassName(this$static.menuLayout.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'gone')) , this$static.isShowing = false):$show(this$static);
}

function PopupMenu(anchor){
  this.anchor = anchor;
  this.menu = new Menu;
}

defineClass(161, 1, {}, PopupMenu);
_.isShowing = false;
var Landroid_support_v7_widget_PopupMenu_2_classLit = createForClass('android.support.v7.widget', 'PopupMenu', 161);
function PopupMenu$1(this$0, val$item){
  this.this$01 = this$0;
  this.val$item2 = val$item;
}

defineClass(237, 1, {}, PopupMenu$1);
_.onClick = function onClick_2(v){
  $dismiss(this.this$01);
  !!this.this$01.mMenuItemClickListener && $onMenuItemClick(this.this$01.mMenuItemClickListener, this.val$item2);
}
;
var Landroid_support_v7_widget_PopupMenu$1_2_classLit = createForClass('android.support.v7.widget', 'PopupMenu/1', 237);
function RecyclerView(element){
  ViewGroup.call(this, element);
  new ViewGroup(element);
}

defineClass(446, 58, $intern_12, RecyclerView);
var Landroid_support_v7_widget_RecyclerView_2_classLit = createForClass('android.support.v7.widget', 'RecyclerView', 446);
function SpannableString(){
}

defineClass(148, 1, $intern_13, SpannableString);
_.toString_0 = function toString_3(){
  var number;
  return $ensureNamesAreInitialized(Landroid_text_SpannableString_2_classLit) , Landroid_text_SpannableString_2_classLit.typeName_0 + '@' + (number = hashCode__I__devirtual$(this) >>> 0 , number.toString(16));
}
;
var Landroid_text_SpannableString_2_classLit = createForClass('android.text', 'SpannableString', 148);
function Spanned(source){
  this.value_0 = source;
}

defineClass(137, 1, $intern_13, Spanned);
_.toString_0 = function toString_4(){
  return this.value_0;
}
;
var Landroid_text_Spanned_2_classLit = createForClass('android.text', 'Spanned', 137);
function DisplayMetrics(){
}

defineClass(93, 1, {}, DisplayMetrics);
_.density_0 = 0;
_.heightPixels_0 = 0;
_.widthPixels_0 = 0;
var Landroid_util_DisplayMetrics_2_classLit = createForClass('android.util', 'DisplayMetrics', 93);
function d_0(tag, message){
  console.debug(tag + ': ' + message);
}

function e_0(tag, message){
  console.error(tag + ': ' + message);
}

function e_1(tag, message, e){
  console.error(tag + ': ' + message, e);
}

function i_0(tag, message){
  console.info(tag + ': ' + message);
}

function w_0(tag, message){
  console.warn(tag + ': ' + message);
}

function $add(this$static, groupId, itemId, order, title_0){
  var item_0;
  item_0 = new MenuItem;
  item_0.groupId = groupId;
  item_0.itemId = itemId;
  item_0.order = order;
  item_0.titleId = title_0;
  $add_9(this$static.menuItems, item_0);
  return item_0;
}

function $add_0(this$static, groupId, itemId, order, title_0){
  var item_0;
  item_0 = new MenuItem;
  item_0.groupId = groupId;
  item_0.itemId = itemId;
  item_0.order = order;
  item_0.titleString = title_0;
  $add_9(this$static.menuItems, item_0);
  return item_0;
}

function Menu(){
  this.menuItems = new ArrayList;
}

defineClass(196, 1, {}, Menu);
var Landroid_view_Menu_2_classLit = createForClass('android.view', 'Menu', 196);
function $setIcon(this$static, icon){
  this$static.icon = icon;
}

function MenuItem(){
}

defineClass(76, 1, {76:1}, MenuItem);
_.groupId = 0;
_.icon = 0;
_.itemId = 0;
_.order = 0;
_.showAsAction = 0;
_.titleId = 0;
var Landroid_view_MenuItem_2_classLit = createForClass('android.view', 'MenuItem', 76);
function View$1(this$0, val$listener){
  this.this$01 = this$0;
  this.val$listener2 = val$listener;
}

defineClass(236, 1, {30:1}, View$1);
_.onBrowserEvent = function onBrowserEvent(event_0){
  this.val$listener2.onClick(this.this$01);
}
;
var Landroid_view_View$1_2_classLit = createForClass('android.view', 'View/1', 236);
function createViewFromElement(element){
  var className, type_0;
  if (element.nodeName == 'LABEL') {
    return new TextView_0(element);
  }
   else if (element.nodeName == 'DIV') {
    className = (($clinit_DOMImpl() , element).getAttribute('class') || '').toUpperCase();
    if (className != null) {
      if (className.indexOf('LISTVIEW') != -1) {
        return new ListView_0(element);
      }
       else if (className.indexOf('RECYCLERVIEW') != -1) {
        return new RecyclerView(element);
      }
       else if (className.indexOf('SCROLLVIEW') != -1) {
        return new ScrollView_0(element);
      }
       else if (className.indexOf('LINEARLAYOUT') != -1) {
        return new LinearLayout_1(element);
      }
       else if (className.indexOf('DRAWERLAYOUT') != -1) {
        return new DrawerLayout(element);
      }
       else if (className.indexOf('VIEWPAGER') != -1) {
        return new ViewPager(element);
      }
       else if (className.indexOf('TITLEPAGEINDICATOR') != -1) {
        return new TitlePageIndicator(element);
      }
      return new TextView_0(element);
    }
  }
   else if (element.nodeName == 'BUTTON') {
    return new Button_0(element);
  }
   else if (element.nodeName == 'TEXTAREA') {
    return new EditText_0(element, true);
  }
   else if (element.nodeName == 'INPUT') {
    type_0 = (($clinit_DOMImpl() , element).getAttribute('type') || '').toUpperCase();
    if ($equals(type_0, 'TEXT')) {
      return new EditText_0(element, false);
    }
     else if ($equals(type_0, 'NUMBER')) {
      return new EditText_0(element, false);
    }
     else if ($equals(type_0, 'PASSWORD')) {
      return new EditText_0(element, false);
    }
     else if ($equals(type_0, 'BUTTON')) {
      return new Button_0(element);
    }
     else if ($equals(type_0, 'RADIO')) {
      return new RadioButton(element);
    }
     else if ($equals(type_0, 'CHECKBOX')) {
      return new CheckBox_0(element);
    }
     else if ($equals(type_0, 'IMAGE')) {
      return new ImageButton_0(element);
    }
     else {
      d_0('ViewFactory', 'Not found an specific view for input type ' + type_0);
    }
  }
   else if (element.nodeName == 'SELECT') {
    return new Spinner(element);
  }
   else if (element.nodeName == 'IMG') {
    return new ImageView_0(element);
  }
   else {
    d_0('ViewFactory', 'Not found an specific view: ' + element.nodeName);
  }
  return new View(element);
}

function findViewById(element, id_0){
  var elementFound;
  elementFound = getElementById(element, id_0);
  if (!elementFound) {
    e_0('ViewFactory', 'View not found: ' + id_0);
    return null;
  }
  return createViewFromElement(elementFound);
}

function getElementById(element, id_0){
  var child, next, out;
  if ($equals(id_0, element.id)) {
    return element;
  }
  child = $getFirstChildElement_0(($clinit_DOMImpl() , element));
  if (child) {
    out = getElementById(child, id_0);
    if (out) {
      return out;
    }
  }
  next = $getNextSiblingElement(element);
  if (next) {
    out = getElementById(next, id_0);
    if (out) {
      return out;
    }
  }
  return null;
}

function ViewGroup$LayoutParams(width_0, height){
  this.width_0 = width_0;
  this.height = height;
}

defineClass(66, 1, {}, ViewGroup$LayoutParams);
_.height = 0;
_.width_0 = 0;
var Landroid_view_ViewGroup$LayoutParams_2_classLit = createForClass('android.view', 'ViewGroup/LayoutParams', 66);
function $setMargins(this$static){
  this$static.mMarginFlags = (this$static.mMarginFlags & -5) << 24 >> 24;
  this$static.mMarginFlags = (this$static.mMarginFlags & -9) << 24 >> 24;
  this$static.startMargin != $intern_2 || this$static.endMargin != $intern_2?(this$static.mMarginFlags = (this$static.mMarginFlags | 32) << 24 >> 24):(this$static.mMarginFlags = (this$static.mMarginFlags & -33) << 24 >> 24);
}

function ViewGroup$MarginLayoutParams(width_0, height){
  ViewGroup$LayoutParams.call(this, width_0, height);
}

defineClass(136, 66, {});
_.endMargin = $intern_2;
_.mMarginFlags = 0;
_.startMargin = $intern_2;
var Landroid_view_ViewGroup$MarginLayoutParams_2_classLit = createForClass('android.view', 'ViewGroup/MarginLayoutParams', 136);
function $addOnGlobalLayoutListener(this$static, listener){
  $checkIsAlive(this$static);
  !this$static.mOnGlobalLayoutListeners && (this$static.mOnGlobalLayoutListeners = new ArrayList);
  $add_9(this$static.mOnGlobalLayoutListeners, listener);
}

function $checkIsAlive(this$static){
  if (!this$static.mAlive) {
    throw toJs(new IllegalStateException_0('This ViewTreeObserver is not alive, call getViewTreeObserver() again'));
  }
}

function ViewTreeObserver(){
}

defineClass(238, 1, {}, ViewTreeObserver);
_.mAlive = true;
var Landroid_view_ViewTreeObserver_2_classLit = createForClass('android.view', 'ViewTreeObserver', 238);
function $addFlags(this$static, flags){
  $setFlags(this$static, flags, flags);
}

function $requestFeature(this$static){
  this$static.mFeatures |= 256;
  this$static.mLocalFeatures |= 256;
  return (this$static.mFeatures & 256) != 0;
}

function $setFlags(this$static, flags, mask){
  var attrs;
  attrs = this$static.mWindowAttributes;
  attrs.flags = attrs.flags & ~mask | flags & mask;
  this$static.mForcedWindowFlags |= mask;
}

function $setSoftInputMode(this$static, mode){
  var attrs;
  attrs = this$static.mWindowAttributes;
  mode != 0 && (attrs.softInputMode = mode);
}

function Window_0(){
  new Window$1;
  this.mWindowAttributes = new WindowManager$LayoutParams;
  this.mDecorView = new View($doc.getElementById('activity'));
}

defineClass(245, 1, {}, Window_0);
_.mFeatures = 0;
_.mForcedWindowFlags = 0;
_.mLocalFeatures = 0;
var Landroid_view_Window_2_classLit = createForClass('android.view', 'Window', 245);
function Window$1(){
}

defineClass(246, 1, {}, Window$1);
var Landroid_view_Window$1_2_classLit = createForClass('android.view', 'Window/1', 246);
function WindowManager$LayoutParams(){
  ViewGroup$LayoutParams.call(this, -1, -1);
}

defineClass(323, 66, {}, WindowManager$LayoutParams);
_.flags = 0;
_.softInputMode = 0;
var Landroid_view_WindowManager$LayoutParams_2_classLit = createForClass('android.view', 'WindowManager/LayoutParams', 323);
function $notifyDataSetChanged(this$static){
  !!this$static.mObserver && $draw(this$static.mObserver.this$01);
}

function $registerDataSetObserver(this$static, observer){
  this$static.mObserver = observer;
}

function $unregisterDataSetObserver(this$static, observer){
  this$static.mObserver == observer && (this$static.mObserver = null);
}

function ArrayAdapter(objects){
  this.mObjects = new ArrayList;
  addAll_5(this.mObjects, objects);
}

defineClass(143, 1, {}, ArrayAdapter);
_.getItemId = function getItemId(position){
  return position;
}
;
_.getView = function getView(position, convertView, parent_0){
  var label_0;
  label_0 = new Label_2('Item ' + position);
  return new View_0(label_0);
}
;
var Landroid_widget_ArrayAdapter_2_classLit = createForClass('android.widget', 'ArrayAdapter', 143);
function $setText(this$static, text_0){
  text_0 == null?(this$static.element.innerHTML = '' , undefined):$setInnerHTML(this$static.element, $replace((checkCriticalNotNull(text_0) , text_0), '\n', '<br/>'));
}

function $setTextColor(this$static, color_0){
  this$static.element.style['color'] = getHtmlColor(color_0);
}

function TextView(){
  TextView_0.call(this, ($clinit_DOM() , $createDivElement($doc)));
}

function TextView_0(element){
  View.call(this, element);
  this.mLayoutParams = new LinearLayout$LayoutParams;
}

defineClass(19, 11, $intern_14, TextView, TextView_0);
_.setText = function setText(text_0){
  $setText(this, text_0);
}
;
var Landroid_widget_TextView_2_classLit = createForClass('android.widget', 'TextView', 19);
function $setText_0(this$static, string){
  $setInnerHTML(this$static.element, string != null?$replace(string, '\n', '<br/>'):'');
}

function Button(){
  TextView_0.call(this, ($clinit_DOM() , $createButtonElement($doc)));
}

function Button_0(element){
  TextView_0.call(this, element);
}

defineClass(95, 19, $intern_14, Button, Button_0);
var Landroid_widget_Button_2_classLit = createForClass('android.widget', 'Button', 95);
function $setChecked(this$static, checked){
  $setChecked_0(this$static.element, checked);
}

function $setOnCheckedChangeListener(this$static, listener){
  setEventListener(this$static.element, new CompoundButton$1(this$static, listener));
  sinkEvents_0(this$static.element, 1024);
}

function CompoundButton(element){
  Button_0.call(this, element);
}

defineClass(141, 95, $intern_14);
var Landroid_widget_CompoundButton_2_classLit = createForClass('android.widget', 'CompoundButton', 141);
function CheckBox(){
  CompoundButton.call(this, ($clinit_DOM() , $createCheckInputElement($doc)));
}

function CheckBox_0(element){
  CompoundButton.call(this, element);
}

defineClass(183, 141, $intern_14, CheckBox, CheckBox_0);
var Landroid_widget_CheckBox_2_classLit = createForClass('android.widget', 'CheckBox', 183);
function CompoundButton$1(this$0, val$listener){
  this.this$01 = this$0;
  this.val$listener2 = val$listener;
}

defineClass(287, 1, {30:1}, CompoundButton$1);
_.onBrowserEvent = function onBrowserEvent_0(event_0){
  var lastArg;
  dispatchEvent_0((lastArg = this.val$listener2 , !!this.this$01.element.checked , lastArg), 'Changed');
}
;
var Landroid_widget_CompoundButton$1_2_classLit = createForClass('android.widget', 'CompoundButton/1', 287);
function $getText(this$static){
  return this$static.isTextArea?this$static.element.value:this$static.element.value;
}

function $setText_1(this$static, text_0){
  this$static.isTextArea?$setValue_1(this$static.element, (checkCriticalNotNull(text_0) , text_0)):$setValue_0(this$static.element, (checkCriticalNotNull(text_0) , text_0));
}

function $setTransformationMethod(this$static){
  this$static.isTextArea || (this$static.element.setAttribute('type', 'password') , undefined);
}

function EditText(){
  TextView_0.call(this, ($clinit_DOM() , $createTextInputElement($doc)));
  this.isTextArea = false;
}

function EditText_0(element, isTextArea){
  TextView_0.call(this, element);
  this.isTextArea = false;
  this.isTextArea = isTextArea;
}

defineClass(61, 19, $intern_14, EditText, EditText_0);
_.setText = function setText_0(text_0){
  $setText_1(this, text_0);
}
;
_.isTextArea = false;
var Landroid_widget_EditText_2_classLit = createForClass('android.widget', 'EditText', 61);
function FrameLayout(){
  FrameLayout_1.call(this, $createDivElement($doc));
}

function FrameLayout_0(){
  FrameLayout.call(this);
}

function FrameLayout_1(el){
  ViewGroup.call(this, el);
  el.className = 'FrameLayout';
}

defineClass(92, 58, $intern_12, FrameLayout_0);
var Landroid_widget_FrameLayout_2_classLit = createForClass('android.widget', 'FrameLayout', 92);
function FrameLayout$LayoutParams(){
  ViewGroup$MarginLayoutParams.call(this, -1, -1);
}

defineClass(248, 136, {}, FrameLayout$LayoutParams);
var Landroid_widget_FrameLayout$LayoutParams_2_classLit = createForClass('android.widget', 'FrameLayout/LayoutParams', 248);
function $nativeSetImageDrawable(this$static, dataUrl){
  this$static.element.src = dataUrl;
}

function $setContentDescription(this$static, contentDescription){
  $setAttribute(this$static.element, 'alt', (checkCriticalNotNull(contentDescription) , contentDescription));
}

function $setImageDrawable(this$static, drawable){
  if (!drawable) {
    this$static.element.removeAttribute('src');
  }
   else if (drawable) {
    $nativeSetImageDrawable(this$static, drawable.mDataUrl);
  }
   else {
    throw toJs(new IllegalArgumentException_0('ImageView only supports BitmapDrawable for now.'));
  }
}

function $setImageResource(this$static, imageId){
  $setAttribute(this$static.element, 'src', 'img/' + $getDrawable(imageId));
}

function $setScaleType(this$static, scaleType){
  if (!scaleType) {
    throw toJs(new NullPointerException);
  }
  this$static.mScaleType != scaleType && (this$static.mScaleType = scaleType);
}

function ImageView(){
  View.call(this, ($clinit_DOM() , $createImageElement($doc)));
}

function ImageView_0(element){
  View.call(this, element);
}

defineClass(96, 11, $intern_12, ImageView, ImageView_0);
var Landroid_widget_ImageView_2_classLit = createForClass('android.widget', 'ImageView', 96);
function ImageButton(){
  ImageView_0.call(this, ($clinit_DOM() , $createElement($doc)));
  this.element.setAttribute('type', 'image');
}

function ImageButton_0(element){
  ImageView_0.call(this, element);
}

defineClass(152, 96, $intern_12, ImageButton, ImageButton_0);
var Landroid_widget_ImageButton_2_classLit = createForClass('android.widget', 'ImageButton', 152);
function Enum(name_0, ordinal){
  this.name_0 = name_0;
  this.ordinal_0 = ordinal;
}

defineClass(5, 1, {3:1, 6:1, 5:1});
_.compareTo = function compareTo(other){
  return this.ordinal_0 - other.ordinal_0;
}
;
_.equals = function equals_4(other){
  return this === other;
}
;
_.equals_0 = function(other){
  return this.equals(other);
}
;
_.hashCode = function hashCode_3(){
  return getHashCode_0(this);
}
;
_.hashCode_0 = function(){
  return this.hashCode();
}
;
_.name = function name_2(){
  return this.name_0 != null?this.name_0:'' + this.ordinal_0;
}
;
_.ordinal = function ordinal_0(){
  return this.ordinal_0;
}
;
_.toString = function toString_5(){
  return this.name_0 != null?this.name_0:'' + this.ordinal_0;
}
;
_.toString_0 = function(){
  return this.toString();
}
;
_.ordinal_0 = 0;
var Ljava_lang_Enum_2_classLit = createForClass('java.lang', 'Enum', 5);
function $clinit_ImageView$ScaleType(){
  $clinit_ImageView$ScaleType = emptyMethod;
  MATRIX = new ImageView$ScaleType('MATRIX', 0);
  FIT_XY = new ImageView$ScaleType('FIT_XY', 1);
  FIT_START = new ImageView$ScaleType('FIT_START', 2);
  FIT_CENTER = new ImageView$ScaleType('FIT_CENTER', 3);
  FIT_END = new ImageView$ScaleType('FIT_END', 4);
  CENTER = new ImageView$ScaleType('CENTER', 5);
  CENTER_CROP = new ImageView$ScaleType('CENTER_CROP', 6);
  CENTER_INSIDE = new ImageView$ScaleType('CENTER_INSIDE', 7);
}

function ImageView$ScaleType(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_0(){
  $clinit_ImageView$ScaleType();
  return stampJavaTypeInfo(getClassLiteralForArray(Landroid_widget_ImageView$ScaleType_2_classLit, 1), $intern_0, 49, 0, [MATRIX, FIT_XY, FIT_START, FIT_CENTER, FIT_END, CENTER, CENTER_CROP, CENTER_INSIDE]);
}

defineClass(49, 5, {49:1, 3:1, 6:1, 5:1}, ImageView$ScaleType);
var CENTER, CENTER_CROP, CENTER_INSIDE, FIT_CENTER, FIT_END, FIT_START, FIT_XY, MATRIX;
var Landroid_widget_ImageView$ScaleType_2_classLit = createForEnum('android.widget', 'ImageView/ScaleType', 49, values_0);
function $setHorizontalGravity(this$static, horizontalGravity){
  var gravity;
  gravity = horizontalGravity & 8388615;
  (this$static.mGravity & 8388615) != gravity && (this$static.mGravity = this$static.mGravity & -8388616 | gravity);
  switch (horizontalGravity) {
    case 3:
      $removeClassName(this$static.element, 'center_horizontal');
      $removeClassName(this$static.element, 'right');
      $addClassName(this$static.element, 'left');
      break;
    case 1:
      $removeClassName(this$static.element, 'left');
      $removeClassName(this$static.element, 'right');
      $addClassName(this$static.element, 'center_horizontal');
      break;
    case 5:
      $removeClassName(this$static.element, 'left');
      $removeClassName(this$static.element, 'center_horizontal');
      $addClassName(this$static.element, 'right');
      break;
    default:e_0('LinearLayout', 'Bad value to setHorizontalGravity: ' + horizontalGravity);
  }
}

function $setOrientation(this$static){
  $removeClassName(this$static.element, 'horizontal');
  $addClassName(this$static.element, 'vertical');
}

function $setVerticalGravity(this$static, verticalGravity){
  var gravity;
  gravity = verticalGravity & 112;
  (this$static.mGravity & 112) != gravity && (this$static.mGravity = this$static.mGravity & -113 | gravity);
  switch (verticalGravity) {
    case 48:
      $removeClassName(this$static.element, 'center_vertical');
      $removeClassName(this$static.element, 'bottom');
      $addClassName(this$static.element, 'top');
      break;
    case 16:
      $removeClassName(this$static.element, 'top');
      $removeClassName(this$static.element, 'bottom');
      $addClassName(this$static.element, 'center_vertical');
      break;
    case 80:
      $removeClassName(this$static.element, 'top');
      $removeClassName(this$static.element, 'center_vertical');
      $addClassName(this$static.element, 'bottom');
      break;
    default:e_0('LinearLayout', 'Bad value to setVerticalGravity: ' + verticalGravity);
  }
}

function LinearLayout(){
  LinearLayout_1.call(this, ($clinit_DOM() , $createDivElement($doc)));
}

function LinearLayout_0(view){
  LinearLayout_1.call(this, ($clinit_DOM() , $createDivElement($doc)));
  $appendChild(this.element, view.element);
}

function LinearLayout_1(element){
  ViewGroup.call(this, element);
  $removeClassName(this.element, 'vertical');
  $addClassName(this.element, 'horizontal');
  element.className = 'LinearLayout';
}

defineClass(31, 58, $intern_12, LinearLayout, LinearLayout_0, LinearLayout_1);
_.mGravity = 8388659;
var Landroid_widget_LinearLayout_2_classLit = createForClass('android.widget', 'LinearLayout', 31);
function LinearLayout$LayoutParams(){
  ViewGroup$MarginLayoutParams.call(this, -2, -2);
}

function LinearLayout$LayoutParams_0(){
  ViewGroup$MarginLayoutParams.call(this, -2, -2);
}

defineClass(167, 136, {}, LinearLayout$LayoutParams, LinearLayout$LayoutParams_0);
var Landroid_widget_LinearLayout$LayoutParams_2_classLit = createForClass('android.widget', 'LinearLayout/LayoutParams', 167);
function $draw(this$static){
  var i, v;
  while (this$static.element.firstChild) {
    $removeChild(this$static.element, this$static.element.firstChild);
  }
  for (i = 0; i < this$static.mAdapter.mObjects.array.length; i++) {
    v = this$static.mAdapter.getView(i, null, null);
    this$static.mAdapter.getItemId(i);
    setEventListener(v.element, new ListView$2(this$static, i));
    sinkEvents_0(v.element, 1);
    $appendChild(this$static.element, v.element);
  }
}

function $setAdapter(this$static, adapter){
  !!this$static.mAdapter && !!this$static.mDataSetObserver && $unregisterDataSetObserver(this$static.mAdapter, this$static.mDataSetObserver);
  this$static.mAdapter = adapter;
  $registerDataSetObserver(this$static.mAdapter, this$static.mDataSetObserver);
  $draw(this$static.mDataSetObserver.this$01);
}

function ListView(){
  ListView_0.call(this, $createDivElement($doc));
  this.element.className = 'ListView';
}

function ListView_0(element){
  View.call(this, element);
  this.mDataSetObserver = new ListView$1(this);
}

defineClass(112, 11, $intern_12, ListView, ListView_0);
var Landroid_widget_ListView_2_classLit = createForClass('android.widget', 'ListView', 112);
function ListView$1(this$0){
  this.this$01 = this$0;
}

defineClass(378, 488, {}, ListView$1);
var Landroid_widget_ListView$1_2_classLit = createForClass('android.widget', 'ListView/1', 378);
function ListView$2(this$0, val$index){
  this.this$01 = this$0;
  this.val$index3 = val$index;
}

defineClass(379, 1, {30:1}, ListView$2);
_.onBrowserEvent = function onBrowserEvent_1(event_0){
  !!this.this$01.listener && $onItemClick(this.this$01.listener, this.val$index3);
}
;
_.val$index3 = 0;
var Landroid_widget_ListView$2_2_classLit = createForClass('android.widget', 'ListView/2', 379);
function RadioButton(element){
  CompoundButton.call(this, element);
}

defineClass(451, 141, $intern_14, RadioButton);
var Landroid_widget_RadioButton_2_classLit = createForClass('android.widget', 'RadioButton', 451);
function $setFillViewport(this$static){
  if (!this$static.mFillViewport) {
    $addClassName(this$static.element, 'fillViewport');
    this$static.mFillViewport = true;
  }
}

function ScrollView(){
  var el;
  FrameLayout.call(this);
  el = this.element;
  $addClassName(el, 'ScrollView');
}

function ScrollView_0(element){
  FrameLayout_1.call(this, element);
}

defineClass(94, 92, {11:1, 94:1}, ScrollView, ScrollView_0);
_.mFillViewport = false;
var Landroid_widget_ScrollView_2_classLit = createForClass('android.widget', 'ScrollView', 94);
function Spinner(element){
  View.call(this, element);
}

defineClass(452, 11, $intern_12, Spinner);
var Landroid_widget_Spinner_2_classLit = createForClass('android.widget', 'Spinner', 452);
function $show_0(this$static){
  var label_0, panel, t;
  panel = new PopupPanel;
  $setStyleName(panel, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'AA5FT6-a-N'));
  if (this$static.view) {
    label_0 = new HTML;
    $appendChild(($clinit_DOM() , label_0.element), this$static.view.element);
    $setWidget(panel, label_0);
    $maybeUpdateSize(panel);
  }
   else {
    label_0 = new HTML_0($replace(this$static.message_0, '\n', '<br/>'));
  }
  $setWidget(panel, label_0);
  $maybeUpdateSize(panel);
  $setPopupPositionAndShow(panel, new Toast$1(this$static, panel));
  t = new Toast$2(panel);
  this$static.duration == 0?$schedule(t, 2500):$schedule(t, 4000);
}

function Toast(){
}

function makeText(message, duration){
  var toast;
  toast = new Toast;
  toast.message_0 = message;
  toast.duration = duration;
  return toast;
}

defineClass(422, 1, {}, Toast);
_.duration = 0;
_.gravity = 80;
var Landroid_widget_Toast_2_classLit = createForClass('android.widget', 'Toast', 422);
function $setPosition(this$static, offsetWidth, offsetHeight){
  var left, top_0;
  left = ($clinit_Window() , ($getClientWidth($doc) - offsetWidth) / 2 | 0);
  top_0 = 0;
  switch (this$static.this$01.gravity) {
    case 48:
      top_0 = ($getClientHeight($doc) - offsetHeight) / 10 | 0;
      break;
    case 17:
      top_0 = ($getClientHeight($doc) - offsetHeight) / 2 | 0;
      break;
    case 80:
      top_0 = 9 * ($getClientHeight($doc) - offsetHeight) / 10 | 0;
  }
  $setPopupPosition(this$static.val$panel2, left, top_0);
}

function Toast$1(this$0, val$panel){
  this.this$01 = this$0;
  this.val$panel2 = val$panel;
}

defineClass(423, 1, {}, Toast$1);
var Landroid_widget_Toast$1_2_classLit = createForClass('android.widget', 'Toast/1', 423);
function $cancel(this$static){
  if (!this$static.timerId) {
    return;
  }
  ++this$static.cancelCounter;
  this$static.isRepeating?clearInterval_0(this$static.timerId.value_0):clearTimeout_0(this$static.timerId.value_0);
  this$static.timerId = null;
}

function $schedule(this$static, delayMillis){
  if (delayMillis < 0) {
    throw toJs(new IllegalArgumentException_0('must be non-negative'));
  }
  !!this$static.timerId && $cancel(this$static);
  this$static.isRepeating = false;
  this$static.timerId = valueOf(setTimeout_0(createCallback(this$static, this$static.cancelCounter), delayMillis));
}

function Timer(){
}

function clearInterval_0(timerId){
  $wnd.clearInterval(timerId);
}

function clearTimeout_0(timerId){
  $wnd.clearTimeout(timerId);
}

function createCallback(timer, cancelCounter){
  return $entry(function(){
    timer.fire(cancelCounter);
  }
  );
}

function setTimeout_0(func, time){
  return $wnd.setTimeout(func, time);
}

defineClass(145, 1, {});
_.fire = function fire(scheduleCancelCounter){
  if (scheduleCancelCounter != this.cancelCounter) {
    return;
  }
  this.isRepeating || (this.timerId = null);
  this.run();
}
;
_.cancelCounter = 0;
_.isRepeating = false;
_.timerId = null;
var Lcom_google_gwt_user_client_Timer_2_classLit = createForClass('com.google.gwt.user.client', 'Timer', 145);
function Toast$2(val$panel){
  this.val$panel2 = val$panel;
  Timer.call(this);
}

defineClass(424, 145, {}, Toast$2);
_.run = function run(){
  $hide(this.val$panel2);
}
;
var Landroid_widget_Toast$2_2_classLit = createForClass('android.widget', 'Toast/2', 424);
function $onHomeAction(this$static){
  this$static.activity.onOptionsItemSelected(this$static.homeItem);
}

function $setTitle_1(this$static, var1){
  $setText(this$static.titleView, var1);
}

function ActionBar(activity){
  var lastArg;
  this.activity = activity;
  this.view = new LinearLayout;
  this.view.element.id = 'ActionBar';
  $addClassName(this.view.element, ($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , 'AA5FT6-a-a'));
  this.actionBarHome = new ImageView;
  $addView(this.view, this.actionBarHome);
  this.menuItems = new LinearLayout;
  this.menuItems.element.id = 'MenuItems';
  (lastArg = this.menuItems.element.style , $clinit_Style$Float() , lastArg)[$clinit_DOMImpl() , 'cssFloat'] = 'right';
  $addView(this.view, this.menuItems);
  this.homeItem = new MenuItem;
  $setIcon(this.homeItem, icon_0);
  this.homeItem.itemId = 1048578;
  $addClassName(this.actionBarHome.element, 'AA5FT6-a-c');
  $addClassName(this.actionBarHome.element, 'controlHighlight');
  $setOnClickListener(this.actionBarHome, new ActionBar$1(this));
  $setVisibility(this.actionBarHome, 8);
  this.titleView = new TextView;
  $addClassName(this.titleView.element, 'AA5FT6-a-e');
  this.titleView.element.id = 'title';
  $addView(this.view, this.titleView);
}

defineClass(258, 1, {}, ActionBar);
var Landroidx_appcompat_app_ActionBar_2_classLit = createForClass('androidx.appcompat.app', 'ActionBar', 258);
function ActionBar$1(this$0){
  this.this$01 = this$0;
}

defineClass(259, 1, {}, ActionBar$1);
_.onClick = function onClick_3(v){
  $onHomeAction(this.this$01);
}
;
var Landroidx_appcompat_app_ActionBar$1_2_classLit = createForClass('androidx.appcompat.app', 'ActionBar/1', 259);
function $setContentView(this$static, var1){
  var el, id_0;
  id_0 = $createUniqueId($doc);
  this$static.view = new LinearLayout;
  $addView(this$static.view, this$static.actionBar.view);
  $addView(this$static.view, var1);
  var1.element.className = 'ContentView';
  el = this$static.view.element;
  $appendChild(($clinit_DOM() , $doc.getElementById('activity')), el);
  el.id = id_0;
}

function $setTitle_2(this$static, var1){
  $setTitle_1(this$static.actionBar, var1);
}

function AppCompatDelegate(activity){
  this.actionBar = new ActionBar(activity);
}

defineClass(247, 1, {}, AppCompatDelegate);
var Landroidx_appcompat_app_AppCompatDelegate_2_classLit = createForClass('androidx.appcompat.app', 'AppCompatDelegate', 247);
function $clinit_FileScope(){
  $clinit_FileScope = emptyMethod;
  var scope_0, scope$array, scope$index, scope$max;
  App = new FileScope('App', 0);
  Asset = new FileScope('Asset', 1);
  Cache_0 = new FileScope('Cache', 2);
  Legacy = new FileScope('Legacy', 3);
  Private = new FileScope('Private', 4);
  Shared = new FileScope('Shared', 5);
  LOOKUP = new HashMap;
  for (scope$array = stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_common_FileScope_2_classLit, 1), $intern_0, 54, 0, [App, Asset, Cache_0, Legacy, Private, Shared]) , scope$index = 0 , scope$max = scope$array.length; scope$index < scope$max; ++scope$index) {
    scope_0 = scope$array[scope$index];
    $putStringValue(LOOKUP, scope_0.name_0 != null?scope_0.name_0:'' + scope_0.ordinal_0, scope_0);
  }
}

function FileScope(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_1(){
  $clinit_FileScope();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_common_FileScope_2_classLit, 1), $intern_0, 54, 0, [App, Asset, Cache_0, Legacy, Private, Shared]);
}

defineClass(54, 5, {54:1, 155:1, 3:1, 6:1, 5:1}, FileScope);
var App, Asset, Cache_0, LOOKUP, Legacy, Private, Shared;
var Lcom_google_appinventor_components_common_FileScope_2_classLit = createForEnum('com.google.appinventor.components.common', 'FileScope', 54, values_1);
function $clinit_HorizontalAlignment(){
  $clinit_HorizontalAlignment = emptyMethod;
  var alignment, alignment$array, alignment$index, alignment$max;
  Left = new HorizontalAlignment('Left', 0, 1);
  Center = new HorizontalAlignment('Center', 1, 3);
  Right = new HorizontalAlignment('Right', 2, 2);
  lookup = new HashMap;
  for (alignment$array = stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_common_HorizontalAlignment_2_classLit, 1), $intern_0, 67, 0, [Left, Center, Right]) , alignment$index = 0 , alignment$max = alignment$array.length; alignment$index < alignment$max; ++alignment$index) {
    alignment = alignment$array[alignment$index];
    $put_1(lookup, valueOf(alignment.value_0), alignment);
  }
}

function HorizontalAlignment(enum$name, enum$ordinal, value_0){
  Enum.call(this, enum$name, enum$ordinal);
  this.value_0 = value_0;
}

function fromUnderlyingValue(alignment){
  $clinit_HorizontalAlignment();
  return castTo($get(lookup, alignment), 67);
}

function values_2(){
  $clinit_HorizontalAlignment();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_common_HorizontalAlignment_2_classLit, 1), $intern_0, 67, 0, [Left, Center, Right]);
}

defineClass(67, 5, {67:1, 155:1, 3:1, 6:1, 5:1}, HorizontalAlignment);
_.value_0 = 0;
var Center, Left, Right, lookup;
var Lcom_google_appinventor_components_common_HorizontalAlignment_2_classLit = createForEnum('com.google.appinventor.components.common', 'HorizontalAlignment', 67, values_2);
function $clinit_ScreenAnimation(){
  $clinit_ScreenAnimation = emptyMethod;
  var anim, anim$array, anim$index, anim$max;
  Default = new ScreenAnimation('Default', 0, 'default');
  Fade = new ScreenAnimation('Fade', 1, 'fade');
  Zoom = new ScreenAnimation('Zoom', 2, 'zoom');
  SlideHorizontal = new ScreenAnimation('SlideHorizontal', 3, 'slidehorizontal');
  SlideVertical = new ScreenAnimation('SlideVertical', 4, 'slidevertical');
  None = new ScreenAnimation('None', 5, 'none');
  lookup_0 = new HashMap;
  for (anim$array = stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_common_ScreenAnimation_2_classLit, 1), $intern_0, 34, 0, [Default, Fade, Zoom, SlideHorizontal, SlideVertical, None]) , anim$index = 0 , anim$max = anim$array.length; anim$index < anim$max; ++anim$index) {
    anim = anim$array[anim$index];
    $putStringValue(lookup_0, anim.value_0, anim);
  }
}

function ScreenAnimation(enum$name, enum$ordinal, anim){
  Enum.call(this, enum$name, enum$ordinal);
  this.value_0 = anim;
}

function values_3(){
  $clinit_ScreenAnimation();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_common_ScreenAnimation_2_classLit, 1), $intern_0, 34, 0, [Default, Fade, Zoom, SlideHorizontal, SlideVertical, None]);
}

defineClass(34, 5, {155:1, 34:1, 3:1, 6:1, 5:1}, ScreenAnimation);
var Default, Fade, None, SlideHorizontal, SlideVertical, Zoom, lookup_0;
var Lcom_google_appinventor_components_common_ScreenAnimation_2_classLit = createForEnum('com.google.appinventor.components.common', 'ScreenAnimation', 34, values_3);
function $clinit_ScreenOrientation(){
  $clinit_ScreenOrientation = emptyMethod;
  var orientation, orientation$array, orientation$index, orientation$max;
  Unspecified = new ScreenOrientation_0('Unspecified', 0, 'unspecified', 4);
  Landscape = new ScreenOrientation_0('Landscape', 1, 'landscape', 0);
  Portrait = new ScreenOrientation_0('Portrait', 2, 'portrait', 1);
  Sensor = new ScreenOrientation_0('Sensor', 3, 'sensor', 4);
  User = new ScreenOrientation_0('User', 4, 'user', 2);
  Behind = new ScreenOrientation_0('Behind', 5, 'behind', 3);
  NoSensor = new ScreenOrientation_0('NoSensor', 6, 'nosensor', 5);
  FullSensor = new ScreenOrientation_0('FullSensor', 7, 'fullSensor', 10);
  ReverseLandscape = new ScreenOrientation_0('ReverseLandscape', 8, 'reverseLandscape', 8);
  ReversePortrait = new ScreenOrientation_0('ReversePortrait', 9, 'reversePortrait', 9);
  SensorLandscape = new ScreenOrientation_0('SensorLandscape', 10, 'sensorLandscape', 6);
  SensorPortrait = new ScreenOrientation_0('SensorPortrait', 11, 'sensorPortrait', 7);
  lookup_1 = new HashMap;
  for (orientation$array = values_4() , orientation$index = 0 , orientation$max = orientation$array.length; orientation$index < orientation$max; ++orientation$index) {
    orientation = orientation$array[orientation$index];
    $putStringValue(lookup_1, orientation.value_0.toLowerCase(), orientation);
  }
}

function ScreenOrientation_0(enum$name, enum$ordinal, val, orientation){
  Enum.call(this, enum$name, enum$ordinal);
  this.value_0 = val;
  this.orientationConst = orientation;
}

function values_4(){
  $clinit_ScreenOrientation();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_common_ScreenOrientation_2_classLit, 1), $intern_0, 27, 0, [Unspecified, Landscape, Portrait, Sensor, User, Behind, NoSensor, FullSensor, ReverseLandscape, ReversePortrait, SensorLandscape, SensorPortrait]);
}

defineClass(27, 5, {155:1, 27:1, 3:1, 6:1, 5:1}, ScreenOrientation_0);
_.orientationConst = 0;
var Behind, FullSensor, Landscape, NoSensor, Portrait, ReverseLandscape, ReversePortrait, Sensor, SensorLandscape, SensorPortrait, Unspecified, User, lookup_1;
var Lcom_google_appinventor_components_common_ScreenOrientation_2_classLit = createForEnum('com.google.appinventor.components.common', 'ScreenOrientation', 27, values_4);
function $clinit_VerticalAlignment(){
  $clinit_VerticalAlignment = emptyMethod;
  var alignment, alignment$array, alignment$index, alignment$max;
  Top = new VerticalAlignment('Top', 0, 1);
  Center_0 = new VerticalAlignment('Center', 1, 2);
  Bottom = new VerticalAlignment('Bottom', 2, 3);
  lookup_2 = new HashMap;
  for (alignment$array = stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_common_VerticalAlignment_2_classLit, 1), $intern_0, 68, 0, [Top, Center_0, Bottom]) , alignment$index = 0 , alignment$max = alignment$array.length; alignment$index < alignment$max; ++alignment$index) {
    alignment = alignment$array[alignment$index];
    $put_1(lookup_2, valueOf(alignment.value_0), alignment);
  }
}

function VerticalAlignment(enum$name, enum$ordinal, value_0){
  Enum.call(this, enum$name, enum$ordinal);
  this.value_0 = value_0;
}

function fromUnderlyingValue_0(alignment){
  $clinit_VerticalAlignment();
  return castTo($get(lookup_2, alignment), 68);
}

function values_5(){
  $clinit_VerticalAlignment();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_common_VerticalAlignment_2_classLit, 1), $intern_0, 68, 0, [Top, Center_0, Bottom]);
}

defineClass(68, 5, {155:1, 68:1, 3:1, 6:1, 5:1}, VerticalAlignment);
_.value_0 = 0;
var Bottom, Center_0, Top, lookup_2;
var Lcom_google_appinventor_components_common_VerticalAlignment_2_classLit = createForEnum('com.google.appinventor.components.common', 'VerticalAlignment', 68, values_5);
var Lcom_google_appinventor_components_runtime_ActivityResultListener_2_classLit = createForInterface('com.google.appinventor.components.runtime', 'ActivityResultListener');
function AndroidNonvisibleComponent(form_0){
  this.form_0 = form_0;
}

defineClass(55, 1, $intern_15);
_.getDispatchDelegate = function getDispatchDelegate(){
  return this.form_0;
}
;
var Lcom_google_appinventor_components_runtime_AndroidNonvisibleComponent_2_classLit = createForClass('com.google.appinventor.components.runtime', 'AndroidNonvisibleComponent', 55);
defineClass(484, 1, $intern_15);
var Lcom_google_appinventor_components_runtime_VisibleComponent_2_classLit = createForClass('com.google.appinventor.components.runtime', 'VisibleComponent', 484);
defineClass(79, 484, $intern_15);
_.getDispatchDelegate = function getDispatchDelegate_0(){
  return this.container_0.$form();
}
;
var Lcom_google_appinventor_components_runtime_AndroidViewComponent_2_classLit = createForClass('com.google.appinventor.components.runtime', 'AndroidViewComponent', 79);
function $clinit_AppInventorCompatActivity(){
  $clinit_AppInventorCompatActivity = emptyMethod;
  $clinit_Activity();
  LOG_TAG = ($ensureNamesAreInitialized(Lcom_google_appinventor_components_runtime_AppInventorCompatActivity_2_classLit) , Lcom_google_appinventor_components_runtime_AppInventorCompatActivity_2_classLit.simpleName);
  DEFAULT_PRIMARY_COLOR = hexStringToInt('&HFF3F51B5');
  currentTheme = ($clinit_AppInventorCompatActivity$Theme() , PACKAGED);
}

function $applyTheme(this$static){
  d_0(LOG_TAG, 'applyTheme ' + currentTheme);
  this$static.isRepl() && __parseAndValidateInt('34') >= 11 && (classicMode = false);
  currentTheme.ordinal_0 == 1 && this$static.isRepl() && __parseAndValidateInt('34') >= 11 && (classicMode = true);
}

function $getSupportActionBar(this$static){
  try {
    return !this$static.appCompatDelegate?null:this$static.appCompatDelegate.actionBar;
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 42))
      throw toJs($e0);
  }
}

function $maybeShowTitleBar(this$static){
  if (this$static.titleBar) {
    $setVisibility(this$static.titleBar, 0);
    d_0(LOG_TAG, 'titleBar visible');
  }
}

function $onCreate(this$static){
  classicMode = classicMode || __parseAndValidateInt('34') < 11;
  if (classicMode) {
    this$static.themeHelper = new ClassicThemeHelper;
  }
   else if (__parseAndValidateInt('34') < 14) {
    this$static.themeHelper = new HoneycombThemeHelper;
    this$static.themeHelper.requestActionBar();
    actionBarEnabled = true;
  }
   else {
    this$static.themeHelper = new IceCreamSandwichThemeHelper(this$static);
    currentTheme != ($clinit_AppInventorCompatActivity$Theme() , PACKAGED) && $applyTheme(this$static);
    this$static.appCompatDelegate = new AppCompatDelegate(this$static);
  }
  this$static.frameWithTitle = new LinearLayout;
  $setOrientation(this$static.frameWithTitle);
  $setContentView_0(this$static, this$static.frameWithTitle);
  actionBarEnabled = this$static.themeHelper.hasActionBar();
  this$static.titleBar = castTo($findViewById(($clinit_Activity() , WINDOW).mDecorView), 19);
  if ($shouldCreateTitleBar(this$static)) {
    this$static.titleBar = new TextView;
    $setBackgroundColor(this$static.titleBar, 0);
    (!classicMode || __parseAndValidateInt('34') < 11) && $addView_0(this$static.frameWithTitle, this$static.titleBar, new ViewGroup$LayoutParams(-1, -2));
  }
   else {
    d_0(LOG_TAG, 'Already have a title bar (classic mode): ' + this$static.titleBar);
  }
}

function $setAppInventorTheme(this$static, theme){
  if (!($clinit_Form() , $clinit_Form() , activeForm).isRepl()) {
    return;
  }
  if (theme == currentTheme) {
    return;
  }
  currentTheme = theme;
  $applyTheme(this$static);
}

function $setContentView_0(this$static, view){
  if (view != this$static.frameWithTitle) {
    $addView_0(this$static.frameWithTitle, view, new FrameLayout$LayoutParams);
    view = this$static.frameWithTitle;
  }
  this$static.appCompatDelegate?$setContentView(this$static.appCompatDelegate, view):(this$static.view = view , $createUniqueId($doc));
}

function $setPrimaryColor(this$static, color_0){
  var actionBar, newColor;
  actionBar = $getSupportActionBar(this$static);
  newColor = color_0 == 0?DEFAULT_PRIMARY_COLOR:color_0;
  if (!!actionBar && newColor != primaryColor) {
    primaryColor = newColor;
    new ColorDrawable(color_0);
  }
}

function $shouldCreateTitleBar(this$static){
  if (!!this$static.appCompatDelegate && (!this$static.themeHelper.hasActionBar() || !actionBarEnabled)) {
    return true;
  }
   else if (!this$static.titleBar && (this$static.isRepl() || classicMode)) {
    return true;
  }
  return false;
}

function $styleTitleBar(this$static){
  var actionBar;
  actionBar = $getSupportActionBar(this$static);
  d_0(LOG_TAG, 'actionBarEnabled = ' + actionBarEnabled);
  d_0(LOG_TAG, '!classicMode = ' + !classicMode);
  d_0(LOG_TAG, 'actionBar = ' + actionBar);
  if (actionBar) {
    new ColorDrawable(primaryColor);
    if (actionBarEnabled) {
      !!this$static.titleBar && (this$static.frameWithTitle?null:$setVisibility(this$static.titleBar, 8));
      return;
    }
  }
  $maybeShowTitleBar(this$static);
}

defineClass(159, 35, {35:1});
_.isRepl = function isRepl(){
  return false;
}
;
_.onCreate = function onCreate_0(icicle){
  $onCreate(this);
}
;
_.onDestroy = function onDestroy_0(){
  !!this.popupMenu && $destroy(this.popupMenu);
  !!this.view && $removeFromParent(this.view.element);
}
;
_.onPostCreate = function onPostCreate_0(savedInstanceState){
}
;
_.onPostResume = function onPostResume_0(){
}
;
_.onStop = function onStop_0(){
}
;
var DEFAULT_PRIMARY_COLOR = 0, LOG_TAG, actionBarEnabled = false, classicMode = false, currentTheme, primaryColor = 0;
var Lcom_google_appinventor_components_runtime_AppInventorCompatActivity_2_classLit = createForClass('com.google.appinventor.components.runtime', 'AppInventorCompatActivity', 159);
function $clinit_AppInventorCompatActivity$Theme(){
  $clinit_AppInventorCompatActivity$Theme = emptyMethod;
  PACKAGED = new AppInventorCompatActivity$Theme('PACKAGED', 0);
  CLASSIC = new AppInventorCompatActivity$Theme('CLASSIC', 1);
  DEVICE_DEFAULT = new AppInventorCompatActivity$Theme('DEVICE_DEFAULT', 2);
  BLACK_TITLE_TEXT = new AppInventorCompatActivity$Theme('BLACK_TITLE_TEXT', 3);
  DARK = new AppInventorCompatActivity$Theme('DARK', 4);
}

function AppInventorCompatActivity$Theme(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_6(){
  $clinit_AppInventorCompatActivity$Theme();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_runtime_AppInventorCompatActivity$Theme_2_classLit, 1), $intern_0, 64, 0, [PACKAGED, CLASSIC, DEVICE_DEFAULT, BLACK_TITLE_TEXT, DARK]);
}

defineClass(64, 5, {64:1, 3:1, 6:1, 5:1}, AppInventorCompatActivity$Theme);
var BLACK_TITLE_TEXT, CLASSIC, DARK, DEVICE_DEFAULT, PACKAGED;
var Lcom_google_appinventor_components_runtime_AppInventorCompatActivity$Theme_2_classLit = createForEnum('com.google.appinventor.components.runtime', 'AppInventorCompatActivity/Theme', 64, values_6);
function $clinit_ButtonBase(){
  $clinit_ButtonBase = emptyMethod;
  ROUNDED_CORNERS_ARRAY = stampJavaTypeInfo(getClassLiteralForArray(F_classLit, 1), $intern_11, 18, 15, [10, 10, 10, 10, 10, 10, 10, 10]);
}

function $Image(this$static, path){
  if ($equals(path, this$static.imagePath) && !!this$static.backgroundImageDrawable) {
    return;
  }
  this$static.imagePath = path == null?'':path;
  this$static.backgroundImageDrawable = null;
  if (this$static.imagePath.length > 0) {
    try {
      this$static.backgroundImageDrawable = getBitmapDrawable((this$static.container_0.$form() , this$static.imagePath));
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (instanceOf($e0, 23)) {
        e_0('ButtonBase', 'Unable to load ' + this$static.imagePath);
      }
       else 
        throw toJs($e0);
    }
  }
  $updateAppearance(this$static);
}

function $getSafeBackgroundDrawable(this$static){
  null.$_nullMethod();
  this$static.myBackgroundDrawable = this$static.defaultButtonDrawable;
  return this$static.myBackgroundDrawable;
}

function $setShape(this$static){
  var drawable;
  drawable = new ShapeDrawable;
  switch (this$static.shape_0) {
    case 1:
      new RoundRectShape(ROUNDED_CORNERS_ARRAY);
      break;
    case 3:
    case 2:
      break;
    default:throw toJs(new IllegalArgumentException);
  }
  this$static.backgroundColor_0 != 0 && !this$static.container_0.$form().highContrast && drawable.mShapeState.mPaint;
  $clinit_AppInventorCompatActivity();
  classicMode?($setBackgroundDrawable(this$static.view, drawable) , undefined):($setBackgroundDrawable(this$static.view, (null.$_nullMethod() , new RippleDrawable)) , undefined);
  this$static.backgroundColor_0 == $intern_16?null.$_nullMethod():this$static.backgroundColor_0 == 0?this$static.container_0.$form().highContrast?null.$_nullMethod():null.$_nullMethod():null.$_nullMethod();
}

function $updateAppearance(this$static){
  if (!this$static.backgroundImageDrawable) {
    if (this$static.shape_0 == 0) {
      if (this$static.backgroundColor_0 == 0) {
        if (this$static.container_0.$form().highContrast) {
          $setBackgroundDrawable(this$static.view, null);
          $setBackgroundDrawable(this$static.view, $getSafeBackgroundDrawable(this$static));
          null.$_nullMethod();
        }
         else {
          $setBackgroundDrawable(this$static.view, this$static.defaultButtonDrawable);
        }
      }
       else if (this$static.backgroundColor_0 == $intern_16) {
        $setBackgroundDrawable(this$static.view, null);
        $setBackgroundDrawable(this$static.view, $getSafeBackgroundDrawable(this$static));
        null.$_nullMethod();
      }
       else {
        null.$_nullMethod();
      }
    }
     else {
      $setShape(this$static);
    }
  }
   else {
    if (this$static.shape_0 == 0) {
      $setBackgroundDrawable(this$static.view, this$static.backgroundImageDrawable);
    }
     else {
      $computeDisplayMetrics(($clinit_AndroidManifest() , new DisplayMetrics));
      round_int($wnd.Math.round(0));
      round_int($wnd.Math.round(0));
      switch (this$static.shape_0) {
        case 2:
        case 3:
        case 1:
          break;
        default:throw toJs(new IllegalArgumentException);
      }
      $setBackgroundDrawable(this$static.view, new BitmapDrawable);
    }
  }
}

function ButtonBase(container){
  this.container_0 = container;
  this.view = (container.$context() , new Button);
  this.defaultButtonDrawable = null;
  container.$add(this);
  $setOnClickListener(this.view, this);
  this.textAlignment = 1;
  this.backgroundColor_0 = 0;
  $updateAppearance(this);
  $Image(this, '');
  $setEnabled(this.view, true);
  this.fontTypeface = '0';
  container.$form();
  this.container_0.$form().bigDefaultText?undefined:undefined;
  $setText(this.view, '');
  this.textColor = 0;
  this.container_0.$form().highContrast?undefined:undefined;
  this.shape_0 = 0;
  $updateAppearance(this);
}

defineClass(178, 79, $intern_17);
defineProperties(_, {BackgroundColor:{'get':function BackgroundColor(){
  return this.backgroundColor_0;
}
}});
defineProperties(_, {BackgroundColor:{'set':function BackgroundColor_0(argb){
  this.backgroundColor_0 = argb;
  $updateAppearance(this);
}
}});
defineProperties(_, {Enabled:{'get':function Enabled(){
  return !$hasAttribute(this.view.element);
}
}});
defineProperties(_, {Enabled:{'set':function Enabled_0(enabled){
  $setEnabled(this.view, enabled);
}
}});
defineProperties(_, {FontBold:{'get':function FontBold(){
  return this.bold_0;
}
}});
defineProperties(_, {FontBold:{'set':function FontBold_0(bold_0){
  this.bold_0 = bold_0;
  this.container_0.$form();
}
}});
defineProperties(_, {FontItalic:{'get':function FontItalic(){
  return this.italic;
}
}});
defineProperties(_, {FontItalic:{'set':function FontItalic_0(italic){
  this.italic = italic;
  this.container_0.$form();
}
}});
defineProperties(_, {FontSize:{'get':function FontSize(){
  return this.container_0.$context() , 14;
}
}});
defineProperties(_, {FontSize:{'set':function FontSize_0(size_0){
  size_0 == 14 && this.container_0.$form().bigDefaultText?undefined:undefined;
}
}});
defineProperties(_, {FontTypeface:{'get':function FontTypeface(){
  return this.fontTypeface;
}
}});
defineProperties(_, {FontTypeface:{'set':function FontTypeface_0(typeface){
  this.fontTypeface = typeface;
  this.container_0.$form();
}
}});
defineProperties(_, {Image:{'get':function Image_0(){
  return this.imagePath;
}
}});
defineProperties(_, {Image:{'set':function Image_1(path){
  $Image(this, path);
}
}});
defineProperties(_, {Shape:{'get':function Shape(){
  return this.shape_0;
}
}});
defineProperties(_, {Shape:{'set':function Shape_0(shape_0){
  this.shape_0 = shape_0;
  $updateAppearance(this);
}
}});
defineProperties(_, {ShowFeedback:{'get':function ShowFeedback(){
  return this.showFeedback;
}
}});
defineProperties(_, {ShowFeedback:{'set':function ShowFeedback_0(showFeedback){
  this.showFeedback = showFeedback;
}
}});
defineProperties(_, {Text:{'get':function Text_0(){
  return $getInnerText(this.view.element);
}
}});
defineProperties(_, {Text:{'set':function Text_1(text_0){
  $setText(this.view, text_0);
}
}});
defineProperties(_, {TextAlignment:{'get':function TextAlignment(){
  return this.textAlignment;
}
}});
defineProperties(_, {TextAlignment:{'set':function TextAlignment_0(alignment){
  this.textAlignment = alignment;
}
}});
defineProperties(_, {TextColor:{'get':function TextColor(){
  return this.textColor;
}
}});
defineProperties(_, {TextColor:{'set':function TextColor_0(argb){
  this.textColor = argb;
  argb != 0?undefined:this.container_0.$form().highContrast?undefined:undefined;
}
}});
_.getView_0 = function getView_0(){
  return this.view;
}
;
_.onClick = function onClick_4(view){
  this.click_0();
}
;
_.setHighContrast = function setHighContrast(isHighContrast){
  if (!this.backgroundImageDrawable && this.shape_0 == 0 && this.backgroundColor_0 == 0) {
    if (isHighContrast) {
      $setBackgroundDrawable(this.view, null);
      $setBackgroundDrawable(this.view, $getSafeBackgroundDrawable(this));
      null.$_nullMethod();
    }
     else {
      $setBackgroundDrawable(this.view, this.defaultButtonDrawable);
    }
  }
}
;
_.setLargeFont = function setLargeFont(isLargeFont){
  this.container_0.$context();
  this.container_0.$context();
}
;
_.backgroundColor_0 = 0;
_.bold_0 = false;
_.imagePath = '';
_.italic = false;
_.myBackgroundDrawable = null;
_.shape_0 = 0;
_.showFeedback = true;
_.textAlignment = 0;
_.textColor = 0;
var ROUNDED_CORNERS_ARRAY;
var Lcom_google_appinventor_components_runtime_ButtonBase_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ButtonBase', 178);
function Button_1(container){
  $clinit_ButtonBase();
  ButtonBase.call(this, container);
}

defineClass(279, 178, $intern_17, Button_1);
_.click_0 = function click_0(){
  dispatchEvent_0(this, 'Click');
}
;
var Lcom_google_appinventor_components_runtime_Button_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Button', 279);
function $loadImage(source){
  var bitmap, sourceStr;
  d_0('ChatBot', 'loadImage source = ' + source);
  if (instanceOf(source, 80)) {
    bitmap = (castTo(source, 80) , null).$_nullMethod();
  }
   else {
    sourceStr = toString_13(source);
    bitmap = getBitmapDrawable(sourceStr).mBitmap;
  }
  return bitmap;
}

function $performRequest(this$static, uuid, question){
  var builder, decodedToken, iToken, request, token;
  try {
    d_0('ChatBot', 'performRequest: apiKey = ' + this$static.apiKey);
    !$equals(this$static.token_0, '') && $equals(this$static.token_0.substr(0, 1), '%')?(iToken = this$static.token_0.substr(1)):(iToken = this$static.token_0);
    decodedToken = decode(iToken);
    token = $wnd.$root.token.decode(decodedToken);
    builder = $setQuestion($setProvider($setUuid($setToken(new ChatBotToken$request$Builder, token), uuid), this$static.provider), question);
    !$equals(this$static.system, '') && $equals(uuid, '') && (builder = $setSystem(builder, this$static.system));
    this$static.apiKey != null && !$equals(this$static.apiKey, '') && (builder = $setApikey(builder, this$static.apiKey));
    this$static.model.length == 0 || $setModel(builder, this$static.model);
    request = top.$root.request.encode(builder.buffer_0);
    post('https://chatbot.appinventor.mit.edu/chat/v1', request.finish(), new ChatBot$2(this$static));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 8)) {
      $run_0(new ChatBot$6(this$static, -1, 'Error talking to ChatBot proxy'));
    }
     else 
      throw toJs($e0);
  }
}

function ChatBot(container){
  AndroidNonvisibleComponent.call(this, container.$form());
}

defineClass(280, 55, $intern_15, ChatBot);
defineProperties(_, {ApiKey:{'get':function ApiKey(){
  return this.apiKey;
}
}});
defineProperties(_, {ApiKey:{'set':function ApiKey_0(apikey){
  this.apiKey = apikey;
}
}});
_.Converse = function Converse(question){
  runAsynchronously(new ChatBot$1(this, question));
}
;
_.ConverseWithImage = function ConverseWithImage(question, source){
  var e;
  try {
    $loadImage(source);
    $postDelayed(new ChatBot$4(this), 0);
    throw toJs(new StopBlocksExecution);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 23)) {
      e = $e0;
      e_1('ChatBot', 'Unable to read image', e);
    }
     else 
      throw toJs($e0);
  }
}
;
defineProperties(_, {Model:{'get':function Model(){
  return this.model;
}
}});
defineProperties(_, {Model:{'set':function Model_0(model){
  this.model = model;
}
}});
defineProperties(_, {Provider:{'get':function Provider(){
  return this.provider;
}
}});
defineProperties(_, {Provider:{'set':function Provider_0(provider){
  this.provider = provider;
}
}});
_.ResetConversation = function ResetConversation(){
  this.uuid_0 = '';
}
;
defineProperties(_, {System:{'get':function System(){
  return this.system;
}
}});
defineProperties(_, {System:{'set':function System_0(system){
  this.system = system;
}
}});
defineProperties(_, {Token:{'set':function Token(token){
  this.token_0 = token;
}
}});
_.model = '';
_.provider = 'chatgpt';
_.system = '';
_.token_0 = '';
_.uuid_0 = '';
var Lcom_google_appinventor_components_runtime_ChatBot_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ChatBot', 280);
function ChatBot$1(this$0, val$question){
  this.this$01 = this$0;
  this.val$question2 = val$question;
}

defineClass(281, 1, {}, ChatBot$1);
_.run = function run_0(){
  $performRequest(this.this$01, this.this$01.uuid_0, this.val$question2);
}
;
var Lcom_google_appinventor_components_runtime_ChatBot$1_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ChatBot/1', 281);
function ChatBot$2(this$0){
  this.this$01 = this$0;
}

defineClass(282, 1, {}, ChatBot$2);
_.onResponse = function onResponse(responseCode, content_0, error){
  var e, response, returnText;
  if (error != null) {
    $run_0(new ChatBot$6(this.this$01, responseCode, error));
    return;
  }
  try {
    response = $wnd.$root.response.decode(new $wnd.$Reader(content_0));
    if (responseCode == 200) {
      returnText = response.answer;
      this.this$01.uuid_0 = response.uuid;
      $run(new ChatBot$5(this.this$01, returnText));
    }
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 8)) {
      e = $e0;
      e_1('ChatBot', 'Error parsing response from ChatBot', e);
      $run_0(new ChatBot$6(this.this$01, responseCode, 'Error parsing response from ChatBot'));
    }
     else 
      throw toJs($e0);
  }
}
;
var Lcom_google_appinventor_components_runtime_ChatBot$2_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ChatBot/2', 282);
function ChatBot$4(this$0){
  this.this$01 = this$0;
}

defineClass(283, 1, {}, ChatBot$4);
_.run = function run_1(){
  $run_0(new ChatBot$6(this.this$01, -1, 'Invalid input to ChatBot'));
}
;
var Lcom_google_appinventor_components_runtime_ChatBot$4_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ChatBot/4', 283);
function $run(this$static){
  dispatchEvent_0(this$static.this$01, 'GotResponse', this$static.val$responseText2);
}

function ChatBot$5(this$0, val$responseText){
  this.this$01 = this$0;
  this.val$responseText2 = val$responseText;
}

defineClass(284, 1, {}, ChatBot$5);
_.run = function run_2(){
  $run(this);
}
;
var Lcom_google_appinventor_components_runtime_ChatBot$5_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ChatBot/5', 284);
function $run_0(this$static){
  dispatchEvent_0(this$static.this$01, 'ErrorOccurred', valueOf(this$static.val$responseCode2), this$static.val$responseText3) || $dispatchErrorOccurredEvent(this$static.this$01.form_0, this$static.this$01, 'ErrorOccurred', (stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_Object_2_classLit, 1), $intern_0, 1, 5, [valueOf(this$static.val$responseCode2), this$static.val$responseText3]) , 4200));
}

function ChatBot$6(this$0, val$responseCode, val$responseText){
  this.this$01 = this$0;
  this.val$responseCode2 = val$responseCode;
  this.val$responseText3 = val$responseText;
}

defineClass(110, 1, {}, ChatBot$6);
_.run = function run_3(){
  $run_0(this);
}
;
_.val$responseCode2 = 0;
var Lcom_google_appinventor_components_runtime_ChatBot$6_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ChatBot/6', 110);
function $TextColor(this$static, argb){
  this$static.textColor = argb;
  if (argb != 0)
  ;
  else {
    this$static.container_0.$form().usesDarkTheme?-1:$intern_18;
  }
}

defineClass(285, 79, $intern_17);
defineProperties(_, {BackgroundColor:{'get':function BackgroundColor_1(){
  return this.backgroundColor_0;
}
}});
defineProperties(_, {BackgroundColor:{'set':function BackgroundColor_2(argb){
  this.backgroundColor_0 = argb;
}
}});
defineProperties(_, {Enabled:{'get':function Enabled_1(){
  return !$hasAttribute(this.view.element);
}
}});
defineProperties(_, {Enabled:{'set':function Enabled_2(enabled){
  setEnabled(this.view, enabled);
}
}});
defineProperties(_, {FontBold:{'get':function FontBold_1(){
  return this.bold_0;
}
}});
defineProperties(_, {FontBold:{'set':function FontBold_2(bold_0){
  this.bold_0 = bold_0;
  this.container_0.$form();
}
}});
defineProperties(_, {FontItalic:{'get':function FontItalic_1(){
  return this.italic;
}
}});
defineProperties(_, {FontItalic:{'set':function FontItalic_2(italic){
  this.italic = italic;
  this.container_0.$form();
}
}});
defineProperties(_, {FontSize:{'get':function FontSize_1(){
  return this.container_0.$context() , 14;
}
}});
defineProperties(_, {FontSize:{'set':function FontSize_2(size_0){
  $wnd.Math.abs(size_0 - 14) < 0.01 || $wnd.Math.abs(size_0 - 24) < 0.01?this.container_0.$form().bigDefaultText?undefined:undefined:undefined;
}
}});
defineProperties(_, {FontTypeface:{'get':function FontTypeface_1(){
  return this.fontTypeface;
}
}});
defineProperties(_, {FontTypeface:{'set':function FontTypeface_2(typeface){
  this.fontTypeface = typeface;
  this.container_0.$form();
}
}});
defineProperties(_, {Text:{'get':function Text_2(){
  return $getInnerText(this.view.element);
}
}});
defineProperties(_, {Text:{'set':function Text_3(text_0){
  $setText(this.view, text_0);
}
}});
defineProperties(_, {TextColor:{'get':function TextColor_1(){
  return this.textColor;
}
}});
defineProperties(_, {TextColor:{'set':function TextColor_2(argb){
  $TextColor(this, argb);
}
}});
_.getView_0 = function getView_1(){
  return this.view;
}
;
_.setHighContrast = function setHighContrast_0(isHighContrast){
}
;
_.setLargeFont = function setLargeFont_0(isLargeFont){
  this.container_0.$context();
  this.container_0.$context();
}
;
_.backgroundColor_0 = 0;
_.bold_0 = false;
_.italic = false;
_.textColor = 0;
var Lcom_google_appinventor_components_runtime_ToggleBase_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ToggleBase', 285);
function CheckBox_1(container){
  this.container_0 = container;
  this.view = (container.$context() , new CheckBox);
  $setChecked(this.view, false);
  $setOnCheckedChangeListener(this.view, this);
  this.container_0.$add(this);
  this.backgroundColor_0 = $intern_16;
  setEnabled(this.view, true);
  this.fontTypeface = '0';
  this.container_0.$form();
  $wnd.Math.abs(0) < 0.01 || $wnd.Math.abs(-10) < 0.01?this.container_0.$form().bigDefaultText?undefined:undefined:undefined;
  $setText(this.view, '');
  $TextColor(this, 0);
}

defineClass(286, 285, $intern_17, CheckBox_1);
defineProperties(_, {Checked:{'get':function Checked(){
  return !!this.view.element.checked;
}
}});
defineProperties(_, {Checked:{'set':function Checked_0(value_0){
  $setChecked(this.view, value_0);
}
}});
var Lcom_google_appinventor_components_runtime_CheckBox_2_classLit = createForClass('com.google.appinventor.components.runtime', 'CheckBox', 286);
function $alarm(this$static){
  (this$static.timerAlwaysFires || this$static.onScreen) && dispatchEvent_0(this$static, 'Timer');
}

function AddDays(instant, quantity){
  var newInstant;
  newInstant = $clone(instant);
  DateAdd(5);
  return newInstant;
}

function AddDuration(instant, quantity){
  var dateInMillis, newInstant;
  newInstant = $clone(instant);
  dateInMillis = newInstant.dateTime.getTime();
  $setTimeInMillisNative(newInstant, toInt_0(add_3(dateInMillis, quantity)));
  return newInstant;
}

function AddHours(instant, quantity){
  var newInstant;
  newInstant = $clone(instant);
  DateAdd(11);
  return newInstant;
}

function AddMinutes(instant, quantity){
  var newInstant;
  newInstant = $clone(instant);
  DateAdd(12);
  return newInstant;
}

function AddMonths(instant, quantity){
  var newInstant;
  newInstant = $clone(instant);
  DateAdd(2);
  return newInstant;
}

function AddSeconds(instant, quantity){
  var newInstant;
  newInstant = $clone(instant);
  DateAdd(13);
  return newInstant;
}

function AddWeeks(instant, quantity){
  var newInstant;
  newInstant = $clone(instant);
  DateAdd(3);
  return newInstant;
}

function AddYears(instant, quantity){
  var newInstant;
  newInstant = $clone(instant);
  DateAdd(1);
  return newInstant;
}

function Clock(container){
  AndroidNonvisibleComponent.call(this, container.$form());
  this.timerInternal = new TimerInternal(this);
  $registerForOnResume(this.form_0, this);
  $registerForOnStop(this.form_0, this);
  $registerForOnDestroy(this.form_0, this);
  instanceOf(this.form_0, 56) && (this.onScreen = true);
}

function DayOfMonth(instant){
  return 0;
}

function Duration(start_0, end){
  return end.dateTime.getTime() - start_0.dateTime.getTime();
}

function DurationToDays(duration){
  return ConvertDuration(duration, 5);
}

function DurationToHours(duration){
  return ConvertDuration(duration, 11);
}

function DurationToMinutes(duration){
  return ConvertDuration(duration, 12);
}

function DurationToSeconds(duration){
  return ConvertDuration(duration, 13);
}

function DurationToWeeks(duration){
  return ConvertDuration(duration, 3);
}

function FormatDate(instant, pattern){
  try {
    return (new Date_1(instant.dateTime.getTime())).toString();
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 12)) {
      throw toJs(new YailRuntimeError('Illegal argument for pattern in Clock.FormatDate. Acceptable values are empty string, MM/dd/YYYY, or MMM d, yyyy. For all possible patterns, see https://docs.oracle.com/javase/7/docs/api/java/text/SimpleDateFormat.html'));
    }
     else 
      throw toJs($e0);
  }
}

function FormatDateTime(instant, pattern){
  try {
    return (new Date_1(instant.dateTime.getTime())).toString();
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 12)) {
      throw toJs(new YailRuntimeError('Illegal argument for pattern in Clock.FormatDateTime. Acceptable values are empty string, MM/dd/YYYY hh:mm:ss a, MMM d, yyyy HH:mm For all possible patterns, see https://docs.oracle.com/javase/7/docs/api/java/text/SimpleDateFormat.html'));
    }
     else 
      throw toJs($e0);
  }
}

function FormatTime(instant){
  return (new Date_1(instant.dateTime.getTime())).toString();
}

function GetMillis(instant){
  return instant.dateTime.getTime();
}

function Hour(instant){
  return 0;
}

function MakeInstant(from){
  try {
    return DateValue(from);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 12)) {
      throw toJs(new YailRuntimeError('Argument to MakeInstant should have form MM/dd/YYYY hh:mm:ss, or MM/dd/YYYY or hh:mm'));
    }
     else 
      throw toJs($e0);
  }
}

function MakeInstantFromMillis(millis){
  var instant;
  instant = new GregorianCalendar;
  $setTimeInMillisNative(instant, toInt_0(millis));
  return instant;
}

function Minute(instant){
  return 0;
}

function Month(instant){
  return 1;
}

function MonthName(instant){
  return '%1$tB';
}

function Now(){
  return new GregorianCalendar;
}

function Second(instant){
  return 0;
}

function SystemTime(){
  return $clinit_System() , fromDouble_0(Date.now());
}

function Weekday(instant){
  return 0;
}

function WeekdayName(instant){
  return '%1$tA';
}

function Year(instant){
  return 0;
}

defineClass(211, 55, $intern_19, Clock);
_.MakeDate = function MakeDate(year, month, day){
  var cal, instant, jMonth;
  jMonth = month - 1;
  try {
    cal = new GregorianCalendar_0(year, jMonth, day);
    new Date_1(cal.dateTime.getTime());
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 12)) {
      $dispatchErrorOccurredEvent(this.form_0, this, 'MakeDate', 2401);
    }
     else 
      throw toJs($e0);
  }
  instant = DateInstant(year, month, day);
  return instant;
}
;
_.MakeInstantFromParts = function MakeInstantFromParts(year, month, day, hour, minute, second){
  var instant, jMonth;
  jMonth = month - 1;
  instant = null;
  try {
    instant = new GregorianCalendar_0(year, jMonth, day);
    new Date_1(instant.dateTime.getTime());
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 12)) {
      $dispatchErrorOccurredEvent(this.form_0, this, 'MakeInstantFromParts', 2401);
    }
     else 
      throw toJs($e0);
  }
  instant = DateInstant(year, month, day);
  try {
    $set_1(11, hour);
    $set_1(12, minute);
    $set_1(13, second);
  }
   catch ($e1) {
    $e1 = toJava($e1);
    if (instanceOf($e1, 12)) {
      $dispatchErrorOccurredEvent(this.form_0, this, 'MakeInstantFromParts', 2401);
    }
     else 
      throw toJs($e1);
  }
  return instant;
}
;
_.MakeTime = function MakeTime(hour, minute, second){
  var instant;
  instant = new GregorianCalendar;
  try {
    $set_1(11, hour);
    $set_1(12, minute);
    $set_1(13, second);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 12)) {
      $dispatchErrorOccurredEvent(this.form_0, this, 'MakeTime', 2401);
    }
     else 
      throw toJs($e0);
  }
  return instant;
}
;
defineProperties(_, {TimerAlwaysFires:{'get':function TimerAlwaysFires(){
  return this.timerAlwaysFires;
}
}});
defineProperties(_, {TimerAlwaysFires:{'set':function TimerAlwaysFires_0(always){
  this.timerAlwaysFires = always;
}
}});
defineProperties(_, {TimerEnabled:{'get':function TimerEnabled(){
  return this.timerInternal.enabled;
}
}});
defineProperties(_, {TimerEnabled:{'set':function TimerEnabled_0(enabled){
  $Enabled(this.timerInternal, enabled);
}
}});
defineProperties(_, {TimerInterval:{'get':function TimerInterval(){
  return this.timerInternal.interval;
}
}});
defineProperties(_, {TimerInterval:{'set':function TimerInterval_0(interval){
  $Interval(this.timerInternal, interval);
}
}});
_.onDestroy = function onDestroy_1(){
  $Enabled(this.timerInternal, false);
}
;
_.onResume = function onResume_0(){
  this.onScreen = true;
}
;
_.onStop = function onStop_1(){
  this.onScreen = false;
}
;
_.onScreen = false;
_.timerAlwaysFires = true;
var Lcom_google_appinventor_components_runtime_Clock_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Clock', 211);
function $clinit_EventDispatcher(){
  $clinit_EventDispatcher = emptyMethod;
  mapDispatchDelegateToEventRegistry = new HashMap;
}

function delegateDispatchEvent(dispatchDelegate, eventClosures, component, args){
  var dispatched, eventClosure, eventClosure$iterator;
  dispatched = false;
  for (eventClosure$iterator = eventClosures.iterator(); eventClosure$iterator.hasNext_0();) {
    eventClosure = castTo(eventClosure$iterator.next_1(), 88);
    dispatchDelegate.dispatchEvent_0(component, eventClosure.componentId, eventClosure.eventName, args) && (dispatched = true);
  }
  return dispatched;
}

function dispatchEvent_0(component, eventName){
  $clinit_EventDispatcher();
  var $i, args;
  args = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_0, 1, arguments.length - 2, 5, 1);
  for ($i = 0; $i < arguments.length - 2; $i++) {
    setCheck(args, $i, arguments[$i + 2]);
  }
  return maskUndefined(($clinit_Boolean() , TRUE)) === maskUndefined(dispatchFallibleEvent.apply(null, [component, eventName].concat(args)));
}

function dispatchFallibleEvent(component, eventName){
  var canDispatch;
  $clinit_EventDispatcher();
  var $i, args, dispatchDelegate, dispatched, e, er, eventClosures;
  args = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_0, 1, arguments.length - 2, 5, 1);
  for ($i = 0; $i < arguments.length - 2; $i++) {
    setCheck(args, $i, arguments[$i + 2]);
  }
  dispatched = false;
  try {
    args = args;
    dispatchDelegate = component.getDispatchDelegate();
    if (canDispatch = dispatchDelegate.screenInitialized || component == dispatchDelegate && $equals(eventName, 'Initialize') , canDispatch && (activeForm = dispatchDelegate) , canDispatch) {
      er = getEventRegistry(dispatchDelegate);
      eventClosures = castTo($getStringValue(er.eventClosuresMap, eventName), 40);
      !!eventClosures && eventClosures.size() > 0 && (dispatched = delegateDispatchEvent(dispatchDelegate, eventClosures, component, args));
      dispatchDelegate.dispatchGenericEvent_0(component, eventName, !dispatched, args);
    }
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 8)) {
      e = $e0;
      return e;
    }
     else 
      throw toJs($e0);
  }
  return $clinit_Boolean() , dispatched?true:false;
}

function getEventRegistry(dispatchDelegate){
  var er;
  er = castTo($get(mapDispatchDelegateToEventRegistry, dispatchDelegate), 73);
  if (!er) {
    er = new EventDispatcher$EventRegistry;
    $put_1(mapDispatchDelegateToEventRegistry, dispatchDelegate, er);
  }
  return er;
}

function makeFullEventName(componentId, eventName){
  $clinit_EventDispatcher();
  return componentId + '$' + eventName;
}

function registerEventForDelegation(dispatchDelegate, componentId, eventName){
  $clinit_EventDispatcher();
  var er, eventClosures, newEventClosures;
  er = getEventRegistry(dispatchDelegate);
  eventClosures = castTo($getStringValue(er.eventClosuresMap, eventName), 40);
  newEventClosures = !eventClosures?new HashSet:new HashSet_0(eventClosures);
  $add_10(newEventClosures, new EventDispatcher$EventClosure(componentId, eventName));
  $putStringValue(er.eventClosuresMap, eventName, newEventClosures);
}

function removeDispatchDelegate(dispatchDelegate){
  $clinit_EventDispatcher();
  var er;
  er = castTo($remove_4(mapDispatchDelegateToEventRegistry, dispatchDelegate), 73);
  !!er && $reset(er.eventClosuresMap);
}

function unregisterAllEventsForDelegation(){
  $clinit_EventDispatcher();
  var entry, er, er$iterator, outerIter;
  for (er$iterator = (outerIter = (new AbstractMap$2(mapDispatchDelegateToEventRegistry)).this$01.entrySet_0().iterator() , new AbstractMap$2$1(outerIter)); er$iterator.val$outerIter2.hasNext_0();) {
    er = (entry = castTo(er$iterator.val$outerIter2.next_1(), 10) , castTo(entry.getValue(), 73));
    $reset(er.eventClosuresMap);
  }
}

function unregisterEventForDelegation(dispatchDelegate, componentId, eventName){
  $clinit_EventDispatcher();
  var er, eventClosure, eventClosure$iterator, eventClosures, updated;
  er = getEventRegistry(dispatchDelegate);
  eventClosures = castTo($getStringValue(er.eventClosuresMap, eventName), 40);
  if (!eventClosures || eventClosures.isEmpty()) {
    return;
  }
  updated = new HashSet;
  for (eventClosure$iterator = eventClosures.iterator(); eventClosure$iterator.hasNext_0();) {
    eventClosure = castTo(eventClosure$iterator.next_1(), 88);
    if ($equals(eventClosure.componentId, componentId))
    ;
    else {
      $put_1(updated.map_0, eventClosure, updated);
    }
  }
  $putStringValue(er.eventClosuresMap, eventName, updated);
}

defineClass(460, 1, {});
var mapDispatchDelegateToEventRegistry;
var Lcom_google_appinventor_components_runtime_EventDispatcher_2_classLit = createForClass('com.google.appinventor.components.runtime', 'EventDispatcher', 460);
function EventDispatcher$EventClosure(componentId, eventName){
  this.componentId = componentId;
  this.eventName = eventName;
}

defineClass(88, 1, {88:1}, EventDispatcher$EventClosure);
_.equals_0 = function equals_5(o){
  var that;
  if (this === o) {
    return true;
  }
  if (o == null || Lcom_google_appinventor_components_runtime_EventDispatcher$EventClosure_2_classLit != getClass__Ljava_lang_Class___devirtual$(o)) {
    return false;
  }
  that = castTo(o, 88);
  if (!$equals(this.componentId, that.componentId)) {
    return false;
  }
  if (!$equals(this.eventName, that.eventName)) {
    return false;
  }
  return true;
}
;
_.hashCode_0 = function hashCode_4(){
  return 31 * getHashCode_1(this.eventName) + getHashCode_1(this.componentId);
}
;
var Lcom_google_appinventor_components_runtime_EventDispatcher$EventClosure_2_classLit = createForClass('com.google.appinventor.components.runtime', 'EventDispatcher/EventClosure', 88);
function EventDispatcher$EventRegistry(){
  this.eventClosuresMap = new HashMap;
}

defineClass(73, 1, {73:1}, EventDispatcher$EventRegistry);
var Lcom_google_appinventor_components_runtime_EventDispatcher$EventRegistry_2_classLit = createForClass('com.google.appinventor.components.runtime', 'EventDispatcher/EventRegistry', 73);
function $clinit_Form(){
  $clinit_Form = emptyMethod;
  $clinit_AppInventorCompatActivity();
  DEFAULT_PRIMARY_COLOR_DARK = hexStringToInt('&HFF303F9F');
  DEFAULT_ACCENT_COLOR = hexStringToInt('&HFFFF4081');
}

function $AccentColor(this$static, color_0){
  this$static.accentColor = color_0;
}

function $ActionBar(this$static, enabled){
  if (__parseAndValidateInt('34') < 11) {
    return;
  }
  if (this$static.actionBarEnabled != enabled) {
    $clinit_AppInventorCompatActivity();
    actionBarEnabled = enabled;
    if (enabled) {
      !!this$static.titleBar && (this$static.frameWithTitle?null:$setVisibility(this$static.titleBar, 8));
      this$static.actionBarEnabled = this$static.themeHelper.setActionBarVisible(this$static.showTitle);
    }
     else {
      this$static.showTitle?$maybeShowTitleBar(this$static):!!this$static.titleBar && (this$static.frameWithTitle?null:$setVisibility(this$static.titleBar, 8));
      this$static.actionBarEnabled = this$static.themeHelper.setActionBarVisible(false);
    }
    this$static.actionBarEnabled = enabled;
  }
}

function $AlignHorizontal(this$static, alignment){
  var align_0;
  align_0 = fromUnderlyingValue(valueOf(alignment));
  if (!align_0) {
    $dispatchErrorOccurredEvent(this$static, this$static, 'HorizontalAlignment', (stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_Object_2_classLit, 1), $intern_0, 1, 5, [valueOf(alignment)]) , 1401));
    return;
  }
  $setHorizontalAlignment(this$static.alignmentSetter, align_0);
  this$static.horizontalAlignment = align_0;
}

function $AlignVertical(this$static, alignment){
  var align_0;
  align_0 = fromUnderlyingValue_0(valueOf(alignment));
  if (!align_0) {
    $dispatchErrorOccurredEvent(this$static, this$static, 'VerticalAlignment', (stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_Object_2_classLit, 1), $intern_0, 1, 5, [valueOf(alignment)]) , 1402));
    return;
  }
  $setVerticalAlignment(this$static.alignmentSetter, align_0);
  this$static.verticalAlignment = align_0;
}

function $BackgroundColor(this$static, argb){
  if (argb == 0) {
    this$static.usesDefaultBackground = true;
  }
   else {
    this$static.usesDefaultBackground = false;
    this$static.backgroundColor_0 = argb;
  }
  $setBackground(this$static, this$static.frameLayout);
}

function $BackgroundImage(this$static, path){
  this$static.backgroundImagePath = path == null?'':path;
  try {
    this$static.backgroundDrawable = getBitmapDrawable(this$static.backgroundImagePath);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 23)) {
      e_0('Form', 'Unable to load ' + this$static.backgroundImagePath);
      this$static.backgroundDrawable = null;
    }
     else 
      throw toJs($e0);
  }
  $setBackground(this$static, this$static.frameLayout);
}

function $BigDefaultText(this$static, bigDefaultText){
  this$static.bigDefaultText = bigDefaultText;
  setBigDefaultTextRecursive(this$static, bigDefaultText);
  $recomputeLayout(this$static);
}

function $CloseScreenAnimationAbstract(this$static, animType){
  this$static.closeAnimType = animType;
}

function $DefaultFileScope(this$static, scope_0){
  this$static.defaultFileScope = scope_0;
}

function $ErrorOccurred(this$static, component, functionName, errorNumber, message){
  var componentType;
  componentType = $getName(getClass__Ljava_lang_Class___devirtual$(component));
  componentType = $substring(componentType, componentType.lastIndexOf('.') + 1);
  e_0('Form', 'Form ' + this$static.formName + ' ErrorOccurred, errorNumber = ' + errorNumber + ', componentType = ' + componentType + ', functionName = ' + functionName + ', messages = ' + message);
  !dispatchEvent_0(this$static, 'ErrorOccurred', component, functionName, valueOf(errorNumber), message) && this$static.screenInitialized && $post(new Notifier$10(new Notifier(this$static), 'Error ' + errorNumber + ': ' + message));
}

function $HighContrast(this$static, highContrast){
  this$static.highContrast = highContrast;
  setHighContrastRecursive(this$static, highContrast);
  $recomputeLayout(this$static);
}

function $OpenScreenAnimation(this$static){
  if (this$static.openAnimType) {
    return this$static.openAnimType.value_0;
  }
  return null;
}

function $OpenScreenAnimationAbstract(this$static, animType){
  this$static.openAnimType = animType;
}

function $OtherScreenClosed(this$static, otherScreenName, result){
  i_0('Form', 'Form ' + this$static.formName + ' OtherScreenClosed, otherScreenName = ' + otherScreenName + ', result = ' + toString_13(result));
  dispatchEvent_0(this$static, 'OtherScreenClosed', otherScreenName, result);
}

function $PermissionDenied(this$static, component, functionName, permissionName){
  $equals(permissionName.substr(0, 19), 'android.permission.') && (permissionName = $replace(permissionName, 'android.permission.', ''));
  dispatchEvent_0(this$static, 'PermissionDenied', component, functionName, permissionName) || $run_2(new Form$5(this$static, 908, component, functionName));
}

function $PermissionGranted(this$static, permissionName){
  $equals(permissionName.substr(0, 19), 'android.permission.') && (permissionName = $replace(permissionName, 'android.permission.', ''));
  dispatchEvent_0(this$static, 'PermissionGranted', permissionName);
}

function $PrimaryColorDark(this$static, color_0){
  this$static.primaryColorDark = color_0;
}

function $ReplayFormOrientation(this$static){
  var entry, outerIter, r$iterator, temp;
  d_0('Form', 'ReplayFormOrientation()');
  temp = new LinkedHashMap_0(this$static.dimChanges);
  $clear_0(this$static.dimChanges);
  for (r$iterator = (outerIter = (new AbstractMap$2(temp)).this$01.entrySet_0().iterator() , new AbstractMap$2$1(outerIter)); r$iterator.val$outerIter2.hasNext_0();) {
    entry = castTo(r$iterator.val$outerIter2.next_1(), 10);
    throwClassCastExceptionUnlessNull(entry.getValue());
    null.$_nullField == ($clinit_Form$PercentStorageRecord$Dim() , HEIGHT)?null.$_nullMethod():null.$_nullMethod();
  }
}

function $ScreenOrientationAbstract(this$static, orientation){
  var orientationConst;
  orientationConst = orientation.orientationConst;
  if (orientationConst > 5 && __parseAndValidateInt('34') < 9) {
    $run_2(new Form$5(this$static, 901, this$static, 'ScreenOrientation'));
    return;
  }
}

function $Scrollable(this$static, scrollable){
  if (this$static.scrollable == scrollable && !!this$static.frameLayout) {
    return;
  }
  this$static.scrollable = scrollable;
  $recomputeLayout(this$static);
}

function $ShowStatusBar(this$static, show){
  if (show != this$static.showStatusBar) {
    if (show) {
      $addFlags(($clinit_Activity() , WINDOW), 2048);
      $setFlags(WINDOW, 0, 1024);
    }
     else {
      $addFlags(($clinit_Activity() , WINDOW), 1024);
      $setFlags(WINDOW, 0, 2048);
    }
    this$static.showStatusBar = show;
  }
}

function $Sizing(this$static, value_0){
  d_0('Form', 'Sizing(' + value_0 + ')');
  this$static.formWidth = round_int($computeDisplayMetrics(new DisplayMetrics).widthPixels_0 / this$static.deviceDensity);
  this$static.formHeight = round_int($computeDisplayMetrics(new DisplayMetrics).heightPixels_0 / this$static.deviceDensity);
  if ($equals(value_0, 'Fixed')) {
    sCompatibilityMode = true;
    this$static.formWidth = round_int(this$static.formWidth / this$static.compatScalingFactor);
    this$static.formHeight = round_int(this$static.formHeight / this$static.compatScalingFactor);
  }
   else {
    sCompatibilityMode = false;
  }
  $setScale(this$static.scaleLayout, sCompatibilityMode?this$static.compatScalingFactor:1);
  d_0('Form', 'formWidth = ' + this$static.formWidth + ' formHeight = ' + this$static.formHeight);
}

function $Title(this$static, title_0){
  this$static.title_0 = title_0;
  !!this$static.titleBar && this$static.titleBar.setText(title_0);
  this$static.title_1 = title_0;
  this$static.appCompatDelegate?$setTitle_2(this$static.appCompatDelegate, title_0):!!this$static.titleBar && this$static.titleBar.setText(title_0);
  this$static.themeHelper.setTitle(this$static.title_0);
}

function $TitleVisible(this$static, show){
  if (show != this$static.showTitle) {
    this$static.showTitle = show;
    this$static.actionBarEnabled?(this$static.actionBarEnabled = this$static.themeHelper.setActionBarVisible(show)):this$static.showTitle?$maybeShowTitleBar(this$static):!!this$static.titleBar && (this$static.frameWithTitle?null:$setVisibility(this$static.titleBar, 8));
  }
}

function $askPermission(this$static, permission, responseRequestor){
  if (!this$static.isDeniedPermission_0(permission)) {
    responseRequestor.HandlePermissionResponse(permission, true);
    return;
  }
  $post(new Form$15(this$static, permission, responseRequestor));
}

function $clear(this$static){
  var entry, onClearListener, onClearListener$iterator, outerIter;
  d_0('Form', 'Form ' + this$static.formName + ' clear called');
  $removeAllChildren(this$static.viewLayout.layoutManager.element);
  if (this$static.frameLayout) {
    $removeAllChildren(this$static.frameLayout.element);
    this$static.frameLayout = null;
  }
  $defaultPropertyValues(this$static);
  $reset(this$static.onStopListeners.map_0);
  $reset(this$static.onNewIntentListeners.map_0);
  $reset(this$static.onResumeListeners.map_0);
  $reset(this$static.onOrientationChangeListeners.map_0);
  $reset(this$static.onPauseListeners.map_0);
  $reset(this$static.onDestroyListeners.map_0);
  $reset(this$static.onInitializeListeners.map_0);
  $reset(this$static.onCreateOptionsMenuListeners.map_0);
  $reset(this$static.onOptionsItemSelectedListeners.map_0);
  this$static.screenInitialized = false;
  for (onClearListener$iterator = (outerIter = (new AbstractMap$1(this$static.onClearListeners.map_0)).this$01.entrySet_0().iterator() , new AbstractMap$1$1(outerIter)); onClearListener$iterator.val$outerIter2.hasNext_0();) {
    onClearListener = (entry = castTo(onClearListener$iterator.val$outerIter2.next_1(), 10) , castTo(entry.getKey(), 454));
    onClearListener.onClear();
  }
  $reset(this$static.onClearListeners.map_0);
  $clinit_System();
  $clear_0(this$static.dimChanges);
}

function $defaultPropertyValues(this$static){
  this$static.isRepl()?$ActionBar(this$static, this$static.actionBarEnabled):$ActionBar(this$static, this$static.themeHelper.hasActionBar());
  $Scrollable(this$static, false);
  $HighContrast(this$static, false);
  $BigDefaultText(this$static, false);
  $Sizing(this$static, 'Responsive');
  this$static.aboutScreen = '';
  $BackgroundImage(this$static, '');
  $AlignHorizontal(this$static, 1);
  $AlignVertical(this$static, 1);
  $Title(this$static, '');
  $ShowStatusBar(this$static, true);
  $TitleVisible(this$static, true);
  showListsAsJson = true;
  $ActionBar(this$static, false);
  $AccentColor(this$static, DEFAULT_ACCENT_COLOR);
  $setPrimaryColor(this$static, ($clinit_AppInventorCompatActivity() , DEFAULT_PRIMARY_COLOR));
  $PrimaryColorDark(this$static, DEFAULT_PRIMARY_COLOR_DARK);
  $BackgroundColor(this$static, 0);
  $OpenScreenAnimationAbstract(this$static, ($clinit_ScreenAnimation() , Default));
  $CloseScreenAnimationAbstract(this$static, Default);
  $DefaultFileScope(this$static, ($clinit_FileScope() , App));
}

function $dispatchErrorOccurredEvent(this$static, component, functionName, errorNumber){
  $run_2(new Form$5(this$static, errorNumber, component, functionName));
}

function $onCreateFinish(this$static){
  var params, softInputMode, startIntent;
  d_0('Form', ($clinit_System() , 'onCreateFinish called ' + toString_12(fromDouble_0(Date.now()))));
  addAll_5(this$static.permissions, stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_5, 2, 6, []));
  $defaultPropertyValues(this$static);
  startIntent = this$static.intent;
  !!startIntent && $hasExtra(startIntent, 'APP_INVENTOR_START') && $getStringExtra(startIntent, 'APP_INVENTOR_START');
  params = ($clinit_Activity() , WINDOW).mWindowAttributes;
  softInputMode = params.softInputMode;
  $setSoftInputMode(WINDOW, softInputMode | 16);
  this$static.$define();
  this$static.Initialize_0();
}

function $recomputeLayout(this$static){
  var needsTitleBar;
  d_0('Form', 'recomputeLayout called');
  !!this$static.frameLayout && $removeAllChildren(this$static.frameLayout.element);
  needsTitleBar = !!this$static.titleBar && !this$static.frameWithTitle;
  $removeAllChildren(this$static.frameWithTitle.element);
  needsTitleBar && $addView_0(this$static.frameWithTitle, this$static.titleBar, new ViewGroup$LayoutParams(-1, -2));
  if (this$static.scrollable) {
    this$static.frameLayout = new ScrollView;
    $setFillViewport(castTo(this$static.frameLayout, 94));
  }
   else {
    this$static.frameLayout = new FrameLayout_0;
  }
  $addView_0(this$static.frameLayout, this$static.viewLayout.layoutManager, new ViewGroup$LayoutParams(-1, -1));
  $setBackground(this$static, this$static.frameLayout);
  d_0('Form', 'About to create a new ScaledFrameLayout');
  this$static.scaleLayout = new ScaledFrameLayout;
  $addView_0(this$static.scaleLayout, this$static.frameLayout, new ViewGroup$LayoutParams(-1, -1));
  $addView_0(this$static.frameWithTitle, this$static.scaleLayout, new ViewGroup$LayoutParams(-1, -1));
  $addOnGlobalLayoutListener($getViewTreeObserver(this$static.frameLayout), this$static);
  $post(new Form$8(this$static));
}

function $registerForActivityResult(this$static, listener){
  var requestCode;
  requestCode = nextRequestCode++;
  $put_1(this$static.activityResultMap, valueOf(requestCode), listener);
  return requestCode;
}

function $registerForOnClear(this$static, component){
  $add_10(this$static.onClearListeners, component);
}

function $registerForOnDestroy(this$static, component){
  $add_10(this$static.onDestroyListeners, component);
}

function $registerForOnPause(this$static, component){
  $add_10(this$static.onPauseListeners, component);
}

function $registerForOnResume(this$static, component){
  $add_10(this$static.onResumeListeners, component);
}

function $registerForOnStop(this$static, component){
  $add_10(this$static.onStopListeners, component);
}

function $setBackground(this$static, bgview){
  var setDraw;
  setDraw = this$static.backgroundDrawable;
  this$static.backgroundImagePath != '' && !!setDraw?(setDraw = null.$_nullMethod()):(setDraw = new ColorDrawable(this$static.backgroundColor_0 != 0?this$static.backgroundColor_0:-1));
  $setBackgroundDrawable(bgview, setDraw);
}

function $setChildHeight(this$static, component, height){
  var cHeight;
  cHeight = (d_0('Form', 'Form.Height = ' + this$static.formHeight) , this$static.formHeight);
  cHeight == 0 && $postDelayed(new Form$10(this$static, component, height), 100);
  height <= -1000 && (d_0('Form', 'Form.Height = ' + this$static.formHeight) , this$static.formHeight * -(height - -1000) / 100 | 0);
  component.getView_0();
}

function $setChildWidth(this$static, component, width_0){
  var cWidth;
  cWidth = (d_0('Form', 'Form.Width = ' + this$static.formWidth) , this$static.formWidth);
  cWidth == 0 && $postDelayed(new Form$9(this$static, component, width_0), 100);
  $clinit_System();
  component.getView_0();
}

function Form_0(){
  $clinit_AppInventorCompatActivity();
  this.allChildren = new ArrayList;
  this.openAnimType = ($clinit_ScreenAnimation() , Default);
  this.closeAnimType = Default;
  this.primaryColor = DEFAULT_PRIMARY_COLOR;
  this.primaryColorDark = DEFAULT_PRIMARY_COLOR_DARK;
  this.accentColor = DEFAULT_ACCENT_COLOR;
  this.permissions = new HashSet;
  this.defaultFileScope = ($clinit_FileScope() , App);
  this.activityResultMap = new HashMap;
  this.activityResultMultiMap = new HashMap;
  this.onStopListeners = new HashSet;
  this.onClearListeners = new HashSet;
  this.onNewIntentListeners = new HashSet;
  this.onResumeListeners = new HashSet;
  this.onOrientationChangeListeners = new HashSet;
  this.onPauseListeners = new HashSet;
  this.onDestroyListeners = new HashSet;
  this.onInitializeListeners = new HashSet;
  this.onCreateOptionsMenuListeners = new HashSet;
  this.onOptionsItemSelectedListeners = new HashSet;
  this.permissionHandlers = new HashMap;
  this.permissionRandom = new Random;
  this.dimChanges = new LinkedHashMap;
}

function setBigDefaultTextRecursive(container, enabled){
  var child, child$iterator;
  for (child$iterator = new ArrayList$1(container.getChildren()); child$iterator.i < child$iterator.this$01.array.length;) {
    child = castTo($next_1(child$iterator), 14);
    instanceOf(child, 87)?setBigDefaultTextRecursive(castTo(child, 87), enabled):instanceOf(child, 36) && castTo(child, 36).setLargeFont(enabled);
  }
}

function setHighContrastRecursive(container, enabled){
  var child, child$iterator;
  for (child$iterator = new ArrayList$1(container.getChildren()); child$iterator.i < child$iterator.this$01.array.length;) {
    child = castTo($next_1(child$iterator), 14);
    instanceOf(child, 87)?setHighContrastRecursive(castTo(child, 87), enabled):instanceOf(child, 36) && castTo(child, 36).setHighContrast(enabled);
  }
}

defineClass(63, 159, {35:1, 14:1, 87:1, 63:1});
_.$add = function $add_1(component){
  $add_2(this.viewLayout, component);
  $add_9(this.allChildren, component);
}
;
_.$context = function $context(){
  return this;
}
;
_.$define = function $define(){
  throw toJs(new UnsupportedOperationException);
}
;
_.$form = function $form(){
  return this;
}
;
defineProperties(_, {AboutScreen:{'get':function AboutScreen(){
  return this.aboutScreen;
}
}});
defineProperties(_, {AboutScreen:{'set':function AboutScreen_0(aboutScreen){
  this.aboutScreen = aboutScreen;
}
}});
defineProperties(_, {AccentColor:{'get':function AccentColor(){
  return this.accentColor;
}
}});
defineProperties(_, {AccentColor:{'set':function AccentColor_0(color_0){
  $AccentColor(this, color_0);
}
}});
defineProperties(_, {ActionBar:{'set':function ActionBar_0(enabled){
  $ActionBar(this, enabled);
}
}});
defineProperties(_, {AlignHorizontal:{'get':function AlignHorizontal(){
  return valueOf(this.horizontalAlignment.value_0).value_0;
}
}});
defineProperties(_, {AlignHorizontal:{'set':function AlignHorizontal_0(alignment){
  $AlignHorizontal(this, alignment);
}
}});
defineProperties(_, {AlignVertical:{'get':function AlignVertical(){
  return valueOf(this.verticalAlignment.value_0).value_0;
}
}});
defineProperties(_, {AlignVertical:{'set':function AlignVertical_0(alignment){
  $AlignVertical(this, alignment);
}
}});
defineProperties(_, {AppName:{'set':function AppName(aName){
}
}});
_.AskForPermission = function AskForPermission(permissionName){
  permissionName.indexOf('.') != -1 || (permissionName = 'android.permission.' + permissionName);
  $askPermission(this, permissionName, new Form$7(this));
}
;
defineProperties(_, {BackgroundColor:{'get':function BackgroundColor_3(){
  return this.backgroundColor_0;
}
}});
defineProperties(_, {BackgroundColor:{'set':function BackgroundColor_4(argb){
  $BackgroundColor(this, argb);
}
}});
defineProperties(_, {BackgroundImage:{'get':function BackgroundImage(){
  return this.backgroundImagePath;
}
}});
defineProperties(_, {BackgroundImage:{'set':function BackgroundImage_0(path){
  $BackgroundImage(this, path);
}
}});
defineProperties(_, {BigDefaultText:{'get':function BigDefaultText(){
  return this.bigDefaultText;
}
}});
defineProperties(_, {BigDefaultText:{'set':function BigDefaultText_0(bigDefaultText){
  $BigDefaultText(this, bigDefaultText);
}
}});
defineProperties(_, {BlocksToolkit:{'set':function BlocksToolkit(json){
}
}});
defineProperties(_, {CloseScreenAnimation:{'get':function CloseScreenAnimation(){
  if (this.closeAnimType) {
    return this.closeAnimType.value_0;
  }
  return null;
}
}});
defineProperties(_, {CloseScreenAnimation:{'set':function CloseScreenAnimation_0(animType){
  var anim;
  anim = ($clinit_ScreenAnimation() , castTo($getStringValue(lookup_0, animType), 34));
  if (!anim) {
    $run_2(new Form$5(this, 905, this, 'Screen'));
    return;
  }
  this.closeAnimType = anim;
}
}});
defineProperties(_, {DefaultFileScope:{'set':function DefaultFileScope(scope_0){
  $DefaultFileScope(this, scope_0);
}
}});
defineProperties(_, {Height:{'get':function Height(){
  return d_0('Form', 'Form.Height = ' + this.formHeight) , this.formHeight;
}
}});
_.HideKeyboard = function HideKeyboard(){
  throwClassCastExceptionUnlessNull($getSystemService('input_method'));
  null.$_nullMethod();
}
;
defineProperties(_, {HighContrast:{'get':function HighContrast(){
  return this.highContrast;
}
}});
defineProperties(_, {HighContrast:{'set':function HighContrast_0(highContrast){
  $HighContrast(this, highContrast);
}
}});
defineProperties(_, {Icon:{'set':function Icon(name_0){
}
}});
_.Initialize_0 = function Initialize(){
  $post(new Form$3(this));
}
;
defineProperties(_, {OpenScreenAnimation:{'get':function OpenScreenAnimation(){
  return $OpenScreenAnimation(this);
}
}});
defineProperties(_, {OpenScreenAnimation:{'set':function OpenScreenAnimation_0(animType){
  var anim;
  anim = ($clinit_ScreenAnimation() , castTo($getStringValue(lookup_0, animType), 34));
  if (!anim) {
    $run_2(new Form$5(this, 905, this, 'Screen'));
    return;
  }
  this.openAnimType = anim;
}
}});
defineProperties(_, {Platform:{'get':function Platform(){
  return 'Android';
}
}});
defineProperties(_, {PlatformVersion:{'get':function PlatformVersion(){
  return '14.0';
}
}});
defineProperties(_, {PrimaryColor:{'get':function PrimaryColor(){
  return this.primaryColor;
}
}});
defineProperties(_, {PrimaryColor:{'set':function PrimaryColor_0(color_0){
  $setPrimaryColor(this, color_0);
}
}});
defineProperties(_, {PrimaryColorDark:{'get':function PrimaryColorDark(){
  return this.primaryColorDark;
}
}});
defineProperties(_, {PrimaryColorDark:{'set':function PrimaryColorDark_0(color_0){
  $PrimaryColorDark(this, color_0);
}
}});
defineProperties(_, {ScreenOrientation:{'get':function ScreenOrientation_1(){
  return ($clinit_ScreenOrientation() , Landscape).value_0;
}
}});
defineProperties(_, {ScreenOrientation:{'set':function ScreenOrientation_2(screenOrientation){
  var orientation;
  orientation = ($clinit_ScreenOrientation() , castTo($getStringValue(lookup_1, screenOrientation.toLowerCase()), 27));
  if (!orientation) {
    $run_2(new Form$5(this, 901, this, 'ScreenOrientation'));
    return;
  }
  $ScreenOrientationAbstract(this, orientation);
}
}});
defineProperties(_, {Scrollable:{'get':function Scrollable(){
  return this.scrollable;
}
}});
defineProperties(_, {Scrollable:{'set':function Scrollable_0(scrollable){
  $Scrollable(this, scrollable);
}
}});
defineProperties(_, {ShowListsAsJson:{'get':function ShowListsAsJson(){
  return showListsAsJson;
}
}});
defineProperties(_, {ShowListsAsJson:{'set':function ShowListsAsJson_0(asJson){
  showListsAsJson = asJson;
}
}});
defineProperties(_, {ShowStatusBar:{'get':function ShowStatusBar(){
  return this.showStatusBar;
}
}});
defineProperties(_, {ShowStatusBar:{'set':function ShowStatusBar_0(show){
  $ShowStatusBar(this, show);
}
}});
defineProperties(_, {Sizing:{'set':function Sizing(value_0){
  $Sizing(this, value_0);
}
}});
defineProperties(_, {Theme:{'set':function Theme(theme){
  if (this.usesDefaultBackground) {
    $equalsIgnoreCase(theme, 'AppTheme') && ($clinit_AppInventorCompatActivity() , !classicMode)?(this.backgroundColor_0 = $intern_18):(this.backgroundColor_0 = -1);
    $setBackground(this, this.frameLayout);
  }
  this.usesDarkTheme = false;
  if ($equals(theme, 'Classic')) {
    $setAppInventorTheme(this, ($clinit_AppInventorCompatActivity$Theme() , CLASSIC));
  }
   else if ($equals(theme, 'AppTheme.Light.DarkActionBar')) {
    $setAppInventorTheme(this, ($clinit_AppInventorCompatActivity$Theme() , DEVICE_DEFAULT));
  }
   else if ($equals(theme, 'AppTheme.Light')) {
    $setAppInventorTheme(this, ($clinit_AppInventorCompatActivity$Theme() , BLACK_TITLE_TEXT));
  }
   else if ($equals(theme, 'AppTheme')) {
    this.usesDarkTheme = true;
    $setAppInventorTheme(this, ($clinit_AppInventorCompatActivity$Theme() , DARK));
  }
}
}});
defineProperties(_, {Title:{'get':function Title(){
  return $toString_2(this.title_1);
}
}});
defineProperties(_, {Title:{'set':function Title_0(title_0){
  $Title(this, title_0);
}
}});
defineProperties(_, {TitleVisible:{'get':function TitleVisible(){
  return this.showTitle;
}
}});
defineProperties(_, {TitleVisible:{'set':function TitleVisible_0(show){
  $TitleVisible(this, show);
}
}});
defineProperties(_, {TutorialURL:{'set':function TutorialURL(url_0){
}
}});
defineProperties(_, {VersionCode:{'set':function VersionCode(vCode){
}
}});
defineProperties(_, {VersionName:{'set':function VersionName(vName){
}
}});
defineProperties(_, {Width:{'get':function Width(){
  return d_0('Form', 'Form.Width = ' + this.formWidth) , this.formWidth;
}
}});
_.callInitialize = function callInitialize(component){
  component && component.Initialize?component.Initialize():console.warn('No Initialize method found for object: ' + component);
}
;
_.dispatchEvent_0 = function dispatchEvent_1(component, componentName, eventName, args){
  throw toJs(new UnsupportedOperationException);
}
;
_.dispatchGenericEvent_0 = function dispatchGenericEvent(component, eventName, notAlreadyHandled, args){
  throw toJs(new UnsupportedOperationException);
}
;
_.getChildren = function getChildren(){
  return this.allChildren;
}
;
_.getDispatchDelegate = function getDispatchDelegate_1(){
  return this;
}
;
_.isDeniedPermission_0 = function isDeniedPermission(permission){
  return true;
}
;
_.onActivityResult = function onActivityResult_0(requestCode, resultCode, data_0){
  var component, decodedResult, listener, listener$array, listener$index, listener$max, listeners, resultString, valueFromJSON;
  i_0('Form', 'Form ' + this.formName + ' got onActivityResult, requestCode = ' + requestCode + ', resultCode = ' + resultCode);
  if (requestCode == 1) {
    !!data_0 && $hasExtra(data_0, 'APP_INVENTOR_RESULT')?(resultString = $getStringExtra(data_0, 'APP_INVENTOR_RESULT')):(resultString = '');
    decodedResult = (i_0('Form', 'decodeJSONStringForForm -- decoding JSON representation:' + resultString) , valueFromJSON = JSON.parse(resultString) , i_0('Form', 'decodeJSONStringForForm -- got decoded JSON:' + toString_13(valueFromJSON)) , valueFromJSON);
    $OtherScreenClosed(this, this.nextFormName, decodedResult);
  }
   else {
    component = castTo($get(this.activityResultMap, valueOf(requestCode)), 197);
    !!component && $resultReturned(component, requestCode, resultCode, data_0);
    listeners = castTo($get(this.activityResultMultiMap, valueOf(requestCode)), 40);
    if (listeners) {
      for (listener$array = castTo(listeners.toArray_0(initUnidimensionalArray(Lcom_google_appinventor_components_runtime_ActivityResultListener_2_classLit, {453:1, 3:1, 4:1}, 197, 0, 0, 1)), 453) , listener$index = 0 , listener$max = listener$array.length; listener$index < listener$max; ++listener$index) {
        listener = listener$array[listener$index];
        $resultReturned(listener, requestCode, resultCode, data_0);
      }
    }
  }
}
;
_.onBackPressed = function onBackPressed_0(){
  dispatchEvent_0(this, 'BackPressed') || finish(this);
}
;
_.onCreate = function onCreate_1(icicle){
  var className, lastDot;
  $onCreate(this);
  className = $getName(this.___clazz);
  lastDot = $lastIndexOf(className, fromCodePoint(46));
  this.formName = className.substr(lastDot + 1);
  d_0('Form', 'Form ' + this.formName + ' got onCreate');
  activeForm = this;
  i_0('Form', 'activeForm is now ' + activeForm.formName);
  this.deviceDensity = $computeDisplayMetrics(new DisplayMetrics).density_0;
  d_0('Form', 'deviceDensity = ' + this.deviceDensity);
  this.compatScalingFactor = 1;
  i_0('Form', 'compatScalingFactor = ' + this.compatScalingFactor);
  this.viewLayout = new LinearLayout_2;
  this.alignmentSetter = new AlignmentUtil(this.viewLayout);
  if (!_initialized && $equals(this.formName, 'Screen1')) {
    d_0('Form', 'MULTI: _initialized = ' + _initialized + ' formName = ' + this.formName);
    _initialized = true;
    d_0('Form', 'MultiDex already installed.');
    $onCreateFinish(this);
  }
   else {
    d_0('Form', 'NO MULTI: _initialized = ' + _initialized + ' formName = ' + this.formName);
    _initialized = true;
    $onCreateFinish(this);
  }
}
;
_.onCreateOptionsMenu = function onCreateOptionsMenu_0(menu){
  var aboutAppItem, entry, onCreateOptionsMenuListener$iterator, outerIter, stopApplicationItem;
  stopApplicationItem = $add_0(menu, 0, 0, 1, 'Stop this application');
  stopApplicationItem.icon = 17301594;
  aboutAppItem = $add_0(menu, 0, 0, 2, 'About this application');
  aboutAppItem.icon = 17301651;
  for (onCreateOptionsMenuListener$iterator = (outerIter = (new AbstractMap$1(this.onCreateOptionsMenuListeners.map_0)).this$01.entrySet_0().iterator() , new AbstractMap$1$1(outerIter)); onCreateOptionsMenuListener$iterator.val$outerIter2.hasNext_0();) {
    entry = castTo(onCreateOptionsMenuListener$iterator.val$outerIter2.next_1(), 10);
    throwClassCastExceptionUnlessNull(entry.getKey());
    null.$_nullMethod();
  }
  return true;
}
;
_.onDestroy = function onDestroy_2(){
  var entry, er, onDestroyListener, onDestroyListener$iterator, outerIter;
  i_0('Form', 'Form ' + this.formName + ' got onDestroy');
  $clinit_EventDispatcher();
  er = castTo($remove_4(mapDispatchDelegateToEventRegistry, this), 73);
  !!er && $reset(er.eventClosuresMap);
  for (onDestroyListener$iterator = (outerIter = (new AbstractMap$1(this.onDestroyListeners.map_0)).this$01.entrySet_0().iterator() , new AbstractMap$1$1(outerIter)); onDestroyListener$iterator.val$outerIter2.hasNext_0();) {
    onDestroyListener = (entry = castTo(onDestroyListener$iterator.val$outerIter2.next_1(), 10) , castTo(entry.getKey(), 129));
    onDestroyListener.onDestroy();
  }
  !!this.popupMenu && $destroy(this.popupMenu);
  !!this.view && $removeFromParent(this.view.element);
}
;
_.onOptionsItemSelected = function onOptionsItemSelected_0(item_0){
  var entry, onOptionsItemSelectedListener$iterator, outerIter;
  for (onOptionsItemSelectedListener$iterator = (outerIter = (new AbstractMap$1(this.onOptionsItemSelectedListeners.map_0)).this$01.entrySet_0().iterator() , new AbstractMap$1$1(outerIter)); onOptionsItemSelectedListener$iterator.val$outerIter2.hasNext_0();) {
    entry = castTo(onOptionsItemSelectedListener$iterator.val$outerIter2.next_1(), 10);
    throwClassCastExceptionUnlessNull(entry.getKey());
    if (null.$_nullMethod()) {
      return true;
    }
  }
  return false;
}
;
_.onPause = function onPause_0(){
  var entry, onPauseListener, onPauseListener$iterator, outerIter;
  !!this.view && $setVisibility(this.view, 8);
  i_0('Form', 'Form ' + this.formName + ' got onPause');
  for (onPauseListener$iterator = (outerIter = (new AbstractMap$1(this.onPauseListeners.map_0)).this$01.entrySet_0().iterator() , new AbstractMap$1$1(outerIter)); onPauseListener$iterator.val$outerIter2.hasNext_0();) {
    onPauseListener = (entry = castTo(onPauseListener$iterator.val$outerIter2.next_1(), 10) , castTo(entry.getKey(), 504));
    $onPause(onPauseListener);
  }
}
;
_.onResume = function onResume_1(){
  var entry, onResumeListener, onResumeListener$iterator, outerIter;
  !!this.view && $setVisibility(this.view, 0);
  i_0('Form', 'Form ' + this.formName + ' got onResume');
  activeForm = this;
  if (applicationIsBeingClosed) {
    applicationIsBeingClosed = true;
    finish(this);
    $equals(this.formName, 'Screen1') && ($wnd.close() , undefined);
    return;
  }
  for (onResumeListener$iterator = (outerIter = (new AbstractMap$1(this.onResumeListeners.map_0)).this$01.entrySet_0().iterator() , new AbstractMap$1$1(outerIter)); onResumeListener$iterator.val$outerIter2.hasNext_0();) {
    onResumeListener = (entry = castTo(onResumeListener$iterator.val$outerIter2.next_1(), 10) , castTo(entry.getKey(), 106));
    onResumeListener.onResume();
  }
}
;
_.onStop = function onStop_2(){
  var entry, onStopListener, onStopListener$iterator, outerIter;
  i_0('Form', 'Form ' + this.formName + ' got onStop');
  for (onStopListener$iterator = (outerIter = (new AbstractMap$1(this.onStopListeners.map_0)).this$01.entrySet_0().iterator() , new AbstractMap$1$1(outerIter)); onStopListener$iterator.val$outerIter2.hasNext_0();) {
    onStopListener = (entry = castTo(onStopListener$iterator.val$outerIter2.next_1(), 10) , castTo(entry.getKey(), 128));
    onStopListener.onStop();
  }
}
;
_.setChildHeight = function setChildHeight(component, height){
  $setChildHeight(this, component, height);
}
;
_.setChildWidth = function setChildWidth(component, width_0){
  $setChildWidth(this, component, width_0);
}
;
_.accentColor = 0;
_.actionBarEnabled = false;
_.backgroundColor_0 = 0;
_.backgroundImagePath = '';
_.bigDefaultText = false;
_.compatScalingFactor = 0;
_.deviceDensity = 0;
_.formHeight = 0;
_.formWidth = 0;
_.highContrast = false;
_.isComponent = true;
_.primaryColor = 0;
_.primaryColorDark = 0;
_.screenInitialized = false;
_.scrollable = false;
_.showStatusBar = true;
_.showTitle = true;
_.title_0 = '';
_.usesDarkTheme = false;
_.usesDefaultBackground = false;
var DEFAULT_ACCENT_COLOR = 0, DEFAULT_PRIMARY_COLOR_DARK = 0, _initialized = false, activeForm, applicationIsBeingClosed = false, nextRequestCode = 2, sCompatibilityMode = false, showListsAsJson = false;
var Lcom_google_appinventor_components_runtime_Form_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Form', 63);
function Form$10(this$0, val$component, val$fHeight){
  this.this$01 = this$0;
  this.val$component2 = val$component;
  this.val$fHeight3 = val$fHeight;
}

defineClass(231, 1, {}, Form$10);
_.run = function run_4(){
  $clinit_System();
  $setChildHeight(this.this$01, this.val$component2, this.val$fHeight3);
}
;
_.val$fHeight3 = 0;
var Lcom_google_appinventor_components_runtime_Form$10_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Form/10', 231);
function Form$15(this$0, val$permission, val$responseRequestor){
  this.this$01 = this$0;
  this.val$permission2 = val$permission;
  this.val$responseRequestor3 = val$responseRequestor;
}

defineClass(232, 1, {}, Form$15);
_.run = function run_5(){
  var nonce;
  nonce = $nextInt(this.this$01.permissionRandom, 100000);
  d_0('Form', 'askPermission: permission = ' + this.val$permission2 + ' requestCode = ' + nonce);
  $put_1(this.this$01.permissionHandlers, valueOf(nonce), this.val$responseRequestor3);
}
;
var Lcom_google_appinventor_components_runtime_Form$15_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Form/15', 232);
function Form$3(this$0){
  this.this$01 = this$0;
}

defineClass(160, 1, {}, Form$3);
_.run = function run_6(){
  var entry, onInitializeListener$iterator, outerIter;
  if (!!this.this$01.frameLayout && (this.this$01.frameLayout.element.clientWidth | 0) != 0 && (this.this$01.frameLayout.element.clientHeight | 0) != 0) {
    dispatchEvent_0(this.this$01, 'Initialize');
    ($clinit_Form() , sCompatibilityMode)?$Sizing(this.this$01, 'Fixed'):$Sizing(this.this$01, 'Responsive');
    this.this$01.screenInitialized = true;
    for (onInitializeListener$iterator = (outerIter = (new AbstractMap$1(this.this$01.onInitializeListeners.map_0)).this$01.entrySet_0().iterator() , new AbstractMap$1$1(outerIter)); onInitializeListener$iterator.val$outerIter2.hasNext_0();) {
      entry = castTo(onInitializeListener$iterator.val$outerIter2.next_1(), 10);
      throwClassCastExceptionUnlessNull(entry.getKey());
      null.$_nullMethod();
    }
    instanceOf(activeForm, 56) && castTo(activeForm, 56);
  }
   else {
    $post(this);
  }
}
;
var Lcom_google_appinventor_components_runtime_Form$3_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Form/3', 160);
function $run_1(this$static){
  $PermissionDenied(this$static.this$01, this$static.val$component2, this$static.val$functionName3, this$static.val$permissionName4);
}

function Form$4(this$0, val$component, val$functionName, val$permissionName){
  this.this$01 = this$0;
  this.val$component2 = val$component;
  this.val$functionName3 = val$functionName;
  this.val$permissionName4 = val$permissionName;
}

defineClass(108, 1, {}, Form$4);
_.run = function run_7(){
  $run_1(this);
}
;
var Lcom_google_appinventor_components_runtime_Form$4_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Form/4', 108);
function $run_2(this$static){
  var message;
  message = formatMessage(this$static.val$errorNumber2);
  $ErrorOccurred(this$static.this$01, this$static.val$component4, this$static.val$functionName5, this$static.val$errorNumber2, message);
}

function Form$5(this$0, val$errorNumber, val$component, val$functionName){
  this.this$01 = this$0;
  this.val$errorNumber2 = val$errorNumber;
  this.val$component4 = val$component;
  this.val$functionName5 = val$functionName;
}

defineClass(75, 1, {}, Form$5);
_.run = function run_8(){
  $run_2(this);
}
;
_.val$errorNumber2 = 0;
var Lcom_google_appinventor_components_runtime_Form$5_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Form/5', 75);
function Form$7(this$0){
  this.this$01 = this$0;
}

defineClass(228, 1, {}, Form$7);
_.HandlePermissionResponse = function HandlePermissionResponse(permission, granted){
  granted?$PermissionGranted(this.this$01, permission):$PermissionDenied(this.this$01, this.this$01, 'RequestPermission', permission);
}
;
var Lcom_google_appinventor_components_runtime_Form$7_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Form/7', 228);
function Form$8(this$0){
  this.this$01 = this$0;
}

defineClass(229, 1, {}, Form$8);
_.run = function run_9(){
  if (!!this.this$01.frameLayout && (this.this$01.frameLayout.element.clientWidth | 0) != 0 && (this.this$01.frameLayout.element.clientHeight | 0) != 0) {
    ($clinit_Form() , sCompatibilityMode)?$Sizing(this.this$01, 'Fixed'):$Sizing(this.this$01, 'Responsive');
    $ReplayFormOrientation(this.this$01);
  }
   else {
    $post(this);
  }
}
;
var Lcom_google_appinventor_components_runtime_Form$8_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Form/8', 229);
function Form$9(this$0, val$component, val$fWidth){
  this.this$01 = this$0;
  this.val$component2 = val$component;
  this.val$fWidth3 = val$fWidth;
}

defineClass(230, 1, {}, Form$9);
_.run = function run_10(){
  $clinit_System();
  $setChildWidth(this.this$01, this.val$component2, this.val$fWidth3);
}
;
_.val$fWidth3 = 0;
var Lcom_google_appinventor_components_runtime_Form$9_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Form/9', 230);
function $clinit_Form$PercentStorageRecord$Dim(){
  $clinit_Form$PercentStorageRecord$Dim = emptyMethod;
  HEIGHT = new Form$PercentStorageRecord$Dim('HEIGHT', 0);
  WIDTH = new Form$PercentStorageRecord$Dim('WIDTH', 1);
}

function Form$PercentStorageRecord$Dim(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_7(){
  $clinit_Form$PercentStorageRecord$Dim();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_runtime_Form$PercentStorageRecord$Dim_2_classLit, 1), $intern_0, 107, 0, [HEIGHT, WIDTH]);
}

defineClass(107, 5, {107:1, 3:1, 6:1, 5:1}, Form$PercentStorageRecord$Dim);
var HEIGHT, WIDTH;
var Lcom_google_appinventor_components_runtime_Form$PercentStorageRecord$Dim_2_classLit = createForEnum('com.google.appinventor.components.runtime', 'Form/PercentStorageRecord/Dim', 107, values_7);
function $Picture(this$static, path){
  var drawable, tempPath;
  tempPath = path == null?'':path;
  if (requestFilePermissions(this$static.container_0.$form(), path, 'android.permission.READ_MEDIA_IMAGES', new Image$3(this$static, tempPath))) {
    return;
  }
  this$static.picturePath = tempPath;
  try {
    drawable = getBitmapDrawable((this$static.container_0.$form() , this$static.picturePath));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 23)) {
      e_0('Image', 'Unable to load ' + this$static.picturePath);
      drawable = null;
    }
     else 
      throw toJs($e0);
  }
  setImage(this$static.view, drawable);
}

function Image_2(container){
  this.container_0 = container;
  this.view = (container.$context() , new Image$1);
  $setFocusable(this.view, true);
  container.$add(this);
}

defineClass(80, 79, {14:1, 80:1}, Image_2);
defineProperties(_, {AlternateText:{'set':function AlternateText(description){
  $setContentDescription(this.view, description);
}
}});
defineProperties(_, {Animation:{'set':function Animation(animation){
  ApplyAnimation(this.view, animation);
}
}});
defineProperties(_, {Clickable:{'get':function Clickable(){
  return this.clickable;
}
}});
defineProperties(_, {Clickable:{'set':function Clickable_0(clickable){
  this.clickable = clickable;
  $setClickable(this.view, this.clickable);
  this.clickable?$setOnClickListener(this.view, new Image$2(this)):$setOnClickListener(this.view, null);
}
}});
defineProperties(_, {Picture:{'get':function Picture(){
  return this.picturePath;
}
}});
defineProperties(_, {Picture:{'set':function Picture_0(path){
  $Picture(this, path);
}
}});
defineProperties(_, {RotationAngle:{'get':function RotationAngle(){
  return this.rotationAngle;
}
}});
defineProperties(_, {RotationAngle:{'set':function RotationAngle_0(rotationAngle){
  if (this.rotationAngle == rotationAngle) {
    return;
  }
  if (__parseAndValidateInt('34') < 11) {
    $dispatchErrorOccurredEvent(this.container_0.$form(), this, 'RotationAngle', 3001);
    return;
  }
  $setRotation(this.view, rotationAngle);
  this.rotationAngle = rotationAngle;
}
}});
defineProperties(_, {ScalePictureToFit:{'set':function ScalePictureToFit(scale){
  scale?$setScaleType(this.view, ($clinit_ImageView$ScaleType() , FIT_XY)):$setScaleType(this.view, ($clinit_ImageView$ScaleType() , FIT_CENTER));
}
}});
defineProperties(_, {Scaling:{'get':function Scaling(){
  return this.scalingMode;
}
}});
defineProperties(_, {Scaling:{'set':function Scaling_0(mode){
  switch (mode) {
    case 0:
      $setScaleType(this.view, ($clinit_ImageView$ScaleType() , FIT_CENTER));
      break;
    case 1:
      $setScaleType(this.view, ($clinit_ImageView$ScaleType() , FIT_XY));
      break;
    default:throw toJs(new IllegalArgumentError('Illegal scaling mode: ' + mode));
  }
  this.scalingMode = mode;
}
}});
_.getView_0 = function getView_2(){
  return this.view;
}
;
_.clickable = false;
_.picturePath = '';
_.rotationAngle = 0;
_.scalingMode = 0;
var Lcom_google_appinventor_components_runtime_Image_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Image', 80);
function Image$1(){
  ImageView.call(this);
}

defineClass(288, 96, $intern_12, Image$1);
var Lcom_google_appinventor_components_runtime_Image$1_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Image/1', 288);
function Image$2(this$0){
  this.this$01 = this$0;
}

defineClass(289, 1, {}, Image$2);
_.onClick = function onClick_5(v){
  dispatchEvent_0(this.this$01, 'Click');
}
;
var Lcom_google_appinventor_components_runtime_Image$2_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Image/2', 289);
function Image$3(this$0, val$tempPath){
  this.this$01 = this$0;
  this.val$tempPath2 = val$tempPath;
}

defineClass(290, 1, {}, Image$3);
_.HandlePermissionResponse = function HandlePermissionResponse_0(permission, granted){
  granted?$Picture(this.this$01, this.val$tempPath2):$run_1(new Form$4(this.this$01.container_0.$form(), this.this$01, 'Picture', permission));
}
;
var Lcom_google_appinventor_components_runtime_Image$3_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Image/3', 290);
function $clinit_ImageBot(){
  $clinit_ImageBot = emptyMethod;
  LOG_TAG_0 = ($ensureNamesAreInitialized(Lcom_google_appinventor_components_runtime_ImageBot_2_classLit) , Lcom_google_appinventor_components_runtime_ImageBot_2_classLit.simpleName);
}

function $ErrorOccurred_0(this$static, responseCode, responseText){
  dispatchEvent_0(this$static, 'ErrorOccurred', valueOf(responseCode), responseText) || $dispatchErrorOccurredEvent(this$static.form_0, this$static, 'ErrorOccurred', (stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_Object_2_classLit, 1), $intern_0, 1, 5, [valueOf(responseCode), responseText]) , 4300));
}

function $doCreateImage(this$static, prompt_0){
  var builder, decodedToken, e, iToken, request, token;
  try {
    this$static.token_0 != null && !$equals(this$static.token_0, '') && this$static.token_0.charCodeAt(0) == 37?(iToken = this$static.token_0.substr(1)):(iToken = this$static.token_0);
    decodedToken = decode(iToken);
    token = $wnd.$root.imagetoken.decode(decodedToken);
    builder = $setPrompt($setOperation($setSize($setToken_0(new ImageBotToken$request$Builder, token), '' + this$static.size_0)), prompt_0);
    this$static.apiKey != null && this$static.apiKey.length != 0 && (builder = $setApikey_0(builder, this$static.apiKey));
    request = top.$root.imagerequest.encode(builder.buffer_0);
    $sendRequest(this$static, request, new ImageBot$5(this$static));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 8)) {
      e = $e0;
      e_1(LOG_TAG_0, 'Unable to create image', e);
      $run_5(new ImageBot$6(this$static, e));
    }
     else 
      throw toJs($e0);
  }
}

function $getOutputFile(this$static){
  var outFile, tempdir;
  tempdir = resolveFileName('', this$static.form_0.defaultFileScope);
  $equals(tempdir.substr(0, 7), 'file://')?(tempdir = tempdir.substr(7)):$equals(tempdir.substr(0, 5), 'file:') && (tempdir = tempdir.substr(5));
  d_0(LOG_TAG_0, 'tempdir = ' + tempdir);
  outFile = new File_0(new File_1(tempdir), 'ImageBot' + toString_12(abs_0(fromDouble_0($wnd.Math.round($intern_1 * $wnd.Math.random())))) + '.png');
  d_0(LOG_TAG_0, 'outfile = ' + outFile);
  return outFile;
}

function $loadImage_0(source){
  var bitmap, sourceStr;
  d_0(LOG_TAG_0, 'loadImage source = ' + source);
  if (instanceOf(source, 80)) {
    bitmap = (castTo(source, 80) , null).$_nullMethod();
  }
   else {
    sourceStr = toString_13(source);
    bitmap = getBitmapDrawable(sourceStr).mBitmap;
  }
  return bitmap;
}

function $loadMask(this$static, mask){
  var bitmap, transform;
  bitmap = $loadImage_0(mask);
  if (this$static.invert) {
    transform = new ColorMatrix_0(stampJavaTypeInfo(getClassLiteralForArray(F_classLit, 1), $intern_11, 18, 15, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 255]));
    new ColorMatrixColorFilter(transform);
    bitmap = null;
  }
  return bitmap;
}

function $sendRequest(this$static, request, callback){
  post('https://chatbot.appinventor.mit.edu/image/v1', request.finish(), new ImageBot$9(this$static, callback));
}

function ImageBot(container){
  $clinit_ImageBot();
  AndroidNonvisibleComponent.call(this, container.$form());
}

defineClass(291, 55, $intern_15, ImageBot);
defineProperties(_, {ApiKey:{'set':function ApiKey_1(apiKey){
  this.apiKey = apiKey;
}
}});
_.CreateImage = function CreateImage(description){
  runAsynchronously(new ImageBot$1(this, description));
}
;
_.EditImage = function EditImage(source, description){
  var e;
  try {
    $loadImage_0(source);
    $postDelayed(new ImageBot$3(this), 0);
    throw toJs(new StopBlocksExecution);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 23)) {
      e = $e0;
      e_1(LOG_TAG_0, 'Unable to read source image', e);
    }
     else 
      throw toJs($e0);
  }
}
;
_.EditImageWithMask = function EditImageWithMask(imageSource, maskSource, prompt_0){
  var e;
  try {
    $loadImage_0(imageSource);
    $loadMask(this, maskSource);
    return;
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 23)) {
      e = $e0;
      e_1(LOG_TAG_0, 'Unable to read source image', e);
    }
     else 
      throw toJs($e0);
  }
}
;
defineProperties(_, {InvertMask:{'get':function InvertMask(){
  return this.invert;
}
}});
defineProperties(_, {InvertMask:{'set':function InvertMask_0(invert){
  this.invert = invert;
}
}});
defineProperties(_, {Size:{'get':function Size(){
  return this.size_0;
}
}});
defineProperties(_, {Size:{'set':function Size_0(size_0){
  this.size_0 = size_0;
}
}});
defineProperties(_, {Token:{'set':function Token_0(token){
  this.token_0 = token;
}
}});
_.apiKey = '';
_.invert = true;
_.size_0 = 256;
var LOG_TAG_0;
var Lcom_google_appinventor_components_runtime_ImageBot_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ImageBot', 291);
function ImageBot$1(this$0, val$description){
  this.this$01 = this$0;
  this.val$description2 = val$description;
}

defineClass(293, 1, {}, ImageBot$1);
_.run = function run_11(){
  $doCreateImage(this.this$01, this.val$description2);
}
;
var Lcom_google_appinventor_components_runtime_ImageBot$1_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ImageBot/1', 293);
function ImageBot$3(this$0){
  this.this$01 = this$0;
}

defineClass(294, 1, {}, ImageBot$3);
_.run = function run_12(){
  $ErrorOccurred_0(this.this$01, -1, 'Invalid input to EditImage');
}
;
var Lcom_google_appinventor_components_runtime_ImageBot$3_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ImageBot/3', 294);
function $onResult(this$static, fileName, e){
  if (e) {
    e_1(($clinit_ImageBot() , LOG_TAG_0), 'Unable to create image', e);
    $run_3(new ImageBot$5$1(this$static, e));
    return;
  }
  $run_4(new ImageBot$5$2(this$static, fileName));
}

function ImageBot$5(this$0){
  this.this$01 = this$0;
}

defineClass(295, 1, {}, ImageBot$5);
var Lcom_google_appinventor_components_runtime_ImageBot$5_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ImageBot/5', 295);
function $run_3(this$static){
  $ErrorOccurred_0(this$static.this$11.this$01, this$static.val$e2.code_0, this$static.val$e2.description);
}

function ImageBot$5$1(this$1, val$e){
  this.this$11 = this$1;
  this.val$e2 = val$e;
}

defineClass(296, 1, {}, ImageBot$5$1);
_.run = function run_13(){
  $run_3(this);
}
;
var Lcom_google_appinventor_components_runtime_ImageBot$5$1_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ImageBot/5/1', 296);
function $run_4(this$static){
  dispatchEvent_0(this$static.this$11.this$01, 'ImageCreated', this$static.val$fileName2);
}

function ImageBot$5$2(this$1, val$fileName){
  this.this$11 = this$1;
  this.val$fileName2 = val$fileName;
}

defineClass(297, 1, {}, ImageBot$5$2);
_.run = function run_14(){
  $run_4(this);
}
;
var Lcom_google_appinventor_components_runtime_ImageBot$5$2_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ImageBot/5/2', 297);
function $run_5(this$static){
  $ErrorOccurred_0(this$static.this$01, 404, $toString(this$static.val$e2));
}

function ImageBot$6(this$0, val$e){
  this.this$01 = this$0;
  this.val$e2 = val$e;
}

defineClass(298, 1, {}, ImageBot$6);
_.run = function run_15(){
  $run_5(this);
}
;
var Lcom_google_appinventor_components_runtime_ImageBot$6_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ImageBot/6', 298);
function ImageBot$9(this$0, val$callback){
  this.this$01 = this$0;
  this.val$callback2 = val$callback;
}

defineClass(299, 1, {}, ImageBot$9);
_.onResponse = function onResponse_0(responseCode, content_0, error){
  var e, imageData, out, outFile, response;
  try {
    if (responseCode == 200) {
      response = $wnd.$root.imageresponse.decode(new $wnd.$Reader(content_0));
      imageData = $toByteArray(new ByteString(response.image), initUnidimensionalArray(B_classLit, $intern_11, 18, 0, 15, 1));
      outFile = $getOutputFile(this.this$01);
      out = new FileOutputStream(outFile);
      try {
        $write_0(out, imageData, imageData.length);
      }
       finally {
        $wnd.FileSystemSimulator.storeFile(out.path, $toByteArray_0(out.buffer_0));
      }
      $onResult(this.val$callback2, outFile.path, null);
    }
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 23)) {
      e = $e0;
      e_1(($clinit_ImageBot() , LOG_TAG_0), 'Got an IOException', e);
      $onResult(this.val$callback2, null, new ImageBot$ImageException(200, $toString_0(e, e.detailMessage), e));
    }
     else 
      throw toJs($e0);
  }
}
;
var Lcom_google_appinventor_components_runtime_ImageBot$9_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ImageBot/9', 299);
function ImageBot$ImageException(code_0, description, cause){
  $$init_2(this);
  this.detailMessage = !cause?null:$toString_0(cause, cause.getMessage());
  this.cause = cause;
  $fillInStackTrace(this);
  this.initializeBackingError();
  this.code_0 = code_0;
  this.description = description;
}

defineClass(292, 8, $intern_4, ImageBot$ImageException);
_.code_0 = 0;
var Lcom_google_appinventor_components_runtime_ImageBot$ImageException_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ImageBot/ImageException', 292);
function $addListener(this$static, speechListener){
  this$static.speechListener = speechListener;
}

defineClass(493, 1, {});
var Lcom_google_appinventor_components_runtime_SpeechRecognizerController_2_classLit = createForClass('com.google.appinventor.components.runtime', 'SpeechRecognizerController', 493);
function $initSpeechRecognizer(this$static){
  var recognizer;
  if ($wnd.SpeechRecognition) {
    recognizer = new $wnd.SpeechRecognition;
  }
   else if ($wnd.webkitSpeechRecognition) {
    recognizer = new $wnd.webkitSpeechRecognition;
  }
   else {
    console.error('Speech recognition not supported in this browser.');
    return null;
  }
  var self_0 = this$static;
  recognizer.addEventListener('error', function(event_0){
    self_0.onError(event_0.error);
  }
  );
  recognizer.addEventListener('result', function(event_0){
    if (event_0.results && event_0.results.length > 0) {
      var result = event_0.results[0];
      result.isFinal?self_0.onEnd(result[0].transcript):self_0.onPartialResult(result[0].transcript);
    }
  }
  );
  return recognizer;
}

function $stop_1(this$static){
  var recognizer = this$static.recognizer;
  recognizer && recognizer.stop();
}

function IntentBasedSpeechRecognizer(){
  this.recognizer = $initSpeechRecognizer(this);
}

defineClass(186, 493, {}, IntentBasedSpeechRecognizer);
_.onEnd = function onEnd(content_0){
  !!this.speechListener && $onResult_0(this.speechListener, content_0);
}
;
_.onError = function onError(error){
  !!this.speechListener && $onError(this.speechListener, error);
}
;
_.onPartialResult = function onPartialResult(content_0){
  !!this.speechListener && $onPartialResult(this.speechListener, content_0);
}
;
var Lcom_google_appinventor_components_runtime_IntentBasedSpeechRecognizer_2_classLit = createForClass('com.google.appinventor.components.runtime', 'IntentBasedSpeechRecognizer', 186);
function $HTMLFormat(this$static, fmt){
  var txt;
  this$static.htmlFormat = fmt;
  if (this$static.htmlFormat) {
    $getInnerText(this$static.view.element);
  }
   else {
    txt = $getInnerText(this$static.view.element);
    $setText(this$static.view, txt);
  }
}

function $TextColor_0(this$static, argb){
  this$static.textColor = argb;
  if (argb != 0)
  ;
  else {
    this$static.container_0.$form().usesDarkTheme?-1:$intern_18;
  }
}

function Label(container){
  var density, lp;
  this.container_0 = container;
  this.view = (container.$context() , new TextView);
  container.$add(this);
  lp = this.view.mLayoutParams;
  if (lp) {
    this.linearLayoutParams = lp;
    density = $computeDisplayMetrics(($clinit_AndroidManifest() , new DisplayMetrics)).density_0;
    round_int($wnd.Math.round(2 * density));
  }
   else {
    this.linearLayoutParams = null;
    e_0('Label', "Error: The label's view does not have linear layout parameters");
    $printStackTraceImpl(new RuntimeException, ($clinit_System() , err), '', '');
  }
  this.textAlignment = 0;
  this.backgroundColor_0 = $intern_16;
  this.fontTypeface = '0';
  container.$form();
  this.container_0.$form().bigDefaultText?undefined:undefined;
  this.htmlFormat?undefined:$setText(this.view, '');
  this.htmlContent = '';
  $TextColor_0(this, 0);
  $HTMLFormat(this, false);
  this.hasMargins = true;
  $setMargins(this.linearLayoutParams);
}

defineClass(300, 79, $intern_17, Label);
defineProperties(_, {BackgroundColor:{'get':function BackgroundColor_5(){
  return this.backgroundColor_0;
}
}});
defineProperties(_, {BackgroundColor:{'set':function BackgroundColor_6(argb){
  this.backgroundColor_0 = argb;
}
}});
defineProperties(_, {FontBold:{'get':function FontBold_3(){
  return this.bold_0;
}
}});
defineProperties(_, {FontBold:{'set':function FontBold_4(bold_0){
  this.bold_0 = bold_0;
  this.container_0.$form();
}
}});
defineProperties(_, {FontItalic:{'get':function FontItalic_3(){
  return this.italic;
}
}});
defineProperties(_, {FontItalic:{'set':function FontItalic_4(italic){
  this.italic = italic;
  this.container_0.$form();
}
}});
defineProperties(_, {FontSize:{'get':function FontSize_3(){
  return this.container_0.$context() , 14;
}
}});
defineProperties(_, {FontSize:{'set':function FontSize_4(size_0){
  size_0 == 14 && this.container_0.$form().bigDefaultText?undefined:undefined;
}
}});
defineProperties(_, {FontTypeface:{'get':function FontTypeface_3(){
  return this.fontTypeface;
}
}});
defineProperties(_, {FontTypeface:{'set':function FontTypeface_4(typeface){
  this.fontTypeface = typeface;
  this.container_0.$form();
}
}});
defineProperties(_, {HTMLContent:{'get':function HTMLContent(){
  return this.htmlFormat?this.htmlContent:$getInnerText(this.view.element);
}
}});
defineProperties(_, {HTMLFormat:{'get':function HTMLFormat(){
  return this.htmlFormat;
}
}});
defineProperties(_, {HTMLFormat:{'set':function HTMLFormat_0(fmt){
  $HTMLFormat(this, fmt);
}
}});
defineProperties(_, {HasMargins:{'get':function HasMargins(){
  return this.hasMargins;
}
}});
defineProperties(_, {HasMargins:{'set':function HasMargins_0(hasMargins){
  this.hasMargins = hasMargins;
  $setMargins(this.linearLayoutParams);
}
}});
defineProperties(_, {Text:{'get':function Text_4(){
  return $getInnerText(this.view.element);
}
}});
defineProperties(_, {Text:{'set':function Text_5(text_0){
  this.htmlFormat?undefined:$setText(this.view, text_0);
  this.htmlContent = text_0;
}
}});
defineProperties(_, {TextAlignment:{'get':function TextAlignment_1(){
  return this.textAlignment;
}
}});
defineProperties(_, {TextAlignment:{'set':function TextAlignment_2(alignment){
  this.textAlignment = alignment;
}
}});
defineProperties(_, {TextColor:{'get':function TextColor_3(){
  return this.textColor;
}
}});
defineProperties(_, {TextColor:{'set':function TextColor_4(argb){
  $TextColor_0(this, argb);
}
}});
_.getView_0 = function getView_3(){
  return this.view;
}
;
_.setHighContrast = function setHighContrast_1(isHighContrast){
}
;
_.setLargeFont = function setLargeFont_1(isLargeFont){
  this.container_0.$context();
  this.container_0.$context();
}
;
_.backgroundColor_0 = 0;
_.bold_0 = false;
_.hasMargins = false;
_.htmlFormat = false;
_.italic = false;
_.textAlignment = 0;
_.textColor = 0;
var Lcom_google_appinventor_components_runtime_Label_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Label', 300);
function $add_2(this$static, component){
  $addView_0(this$static.layoutManager, component.getView_0(), new LinearLayout$LayoutParams_0);
}

function $setHorizontalGravity_0(this$static, gravity){
  $setHorizontalGravity(this$static.layoutManager, gravity);
}

function $setVerticalGravity_0(this$static, gravity){
  $setVerticalGravity(this$static.layoutManager, gravity);
}

function LinearLayout_2(){
  this.layoutManager = new LinearLayout$1;
  $setOrientation(this.layoutManager);
}

defineClass(166, 1, {}, LinearLayout_2);
var Lcom_google_appinventor_components_runtime_LinearLayout_2_classLit = createForClass('com.google.appinventor.components.runtime', 'LinearLayout', 166);
function LinearLayout$1(){
  LinearLayout.call(this);
}

defineClass(250, 31, $intern_12, LinearLayout$1);
var Lcom_google_appinventor_components_runtime_LinearLayout$1_2_classLit = createForClass('com.google.appinventor.components.runtime', 'LinearLayout/1', 250);
function $click(this$static){
  var openAnim, result, intent, openAnim_0;
  result = dispatchFallibleEvent(this$static, 'BeforePicking');
  if (instanceOf(result, 114)) {
    return;
  }
  this$static.requestCode == 0 && (this$static.requestCode = $registerForActivityResult(this$static.container.$form(), this$static));
  startActivity((this$static.container.$context() , intent = new Intent , $setClassName(intent, (this$static.container.$context() , LIST_ACTIVITY_CLASS)) , $putExtra_2(intent, LIST_ACTIVITY_ARG_NAME, initUnidimensionalArray(Ljava_lang_String_2_classLit, $intern_5, 2, 0, 6, 1)) , $putExtra_0(intent, LIST_ACTIVITY_SHOW_SEARCH_BAR, '' + this$static.showFilter) , $equals(this$static.title_0, '') || $putExtra_0(intent, LIST_ACTIVITY_TITLE, this$static.title_0) , openAnim_0 = $OpenScreenAnimation(this$static.container.$form()) , $putExtra_0(intent, LIST_ACTIVITY_ANIM_TYPE, openAnim_0) , $putExtra_0(intent, LIST_ACTIVITY_ORIENTATION_TYPE, (this$static.container.$form() , $clinit_ScreenOrientation() , Landscape).value_0) , $putExtra(intent, LIST_ACTIVITY_ITEM_TEXT_COLOR, valueOf(this$static.itemTextColor)) , $putExtra(intent, LIST_ACTIVITY_BACKGROUND_COLOR, valueOf(this$static.itemBackgroundColor)) , intent), valueOf(this$static.requestCode));
  openAnim = $OpenScreenAnimation(this$static.container.$form());
  ApplyOpenScreenAnimation((this$static.container.$context() , openAnim));
}

defineClass(301, 178, {36:1, 197:1, 14:1});
_.Open = function Open(){
  $click(this);
}
;
_.click_0 = function click_1(){
  $click(this);
}
;
_.requestCode = 0;
var Lcom_google_appinventor_components_runtime_Picker_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Picker', 301);
function $clinit_ListPicker(){
  $clinit_ListPicker = emptyMethod;
  $clinit_ButtonBase();
  LIST_ACTIVITY_CLASS = ($ensureNamesAreInitialized(Lcom_google_appinventor_components_runtime_ListPickerActivity_2_classLit) , Lcom_google_appinventor_components_runtime_ListPickerActivity_2_classLit.typeName_0);
  LIST_ACTIVITY_ARG_NAME = LIST_ACTIVITY_CLASS + '.list';
  LIST_ACTIVITY_RESULT_NAME = LIST_ACTIVITY_CLASS + '.selection';
  LIST_ACTIVITY_RESULT_INDEX = LIST_ACTIVITY_CLASS + '.index';
  LIST_ACTIVITY_ANIM_TYPE = LIST_ACTIVITY_CLASS + '.anim';
  LIST_ACTIVITY_SHOW_SEARCH_BAR = LIST_ACTIVITY_CLASS + '.search';
  LIST_ACTIVITY_TITLE = LIST_ACTIVITY_CLASS + '.title';
  LIST_ACTIVITY_ORIENTATION_TYPE = LIST_ACTIVITY_CLASS + '.orientation';
  LIST_ACTIVITY_ITEM_TEXT_COLOR = LIST_ACTIVITY_CLASS + '.itemtextcolor';
  LIST_ACTIVITY_BACKGROUND_COLOR = LIST_ACTIVITY_CLASS + '.backgroundcolor';
}

function $resultReturned(this$static, requestCode, resultCode, data_0){
  if (requestCode == this$static.requestCode && resultCode == -1) {
    $hasExtra(data_0, LIST_ACTIVITY_RESULT_NAME)?(this$static.selection = $getStringExtra(data_0, LIST_ACTIVITY_RESULT_NAME)):(this$static.selection = '');
    this$static.selectionIndex = $getIntExtra(data_0, LIST_ACTIVITY_RESULT_INDEX, 0);
    dispatchEvent_0(this$static, 'AfterPicking');
    this$static.resumedFromListFlag = true;
  }
}

function ListPicker(container){
  $clinit_ListPicker();
  ButtonBase.call(this, container);
  this.container = container;
  this.showFilter = false;
  this.title_0 = '';
  this.resumedFromListFlag = false;
  this.items = new YailList;
  this.selectionIndex = selectionIndex(0, this.items);
  this.selection = setSelectionFromIndex(0, this.items);
  this.itemTextColor = -1;
  this.itemBackgroundColor = $intern_18;
  $registerForOnResume(container.$form(), this);
}

defineClass(302, 301, {36:1, 197:1, 14:1, 106:1}, ListPicker);
defineProperties(_, {Elements:{'get':function Elements(){
  return this.items;
}
}});
defineProperties(_, {Elements:{'set':function Elements_0(itemList){
  this.items = elements_0(itemList);
}
}});
defineProperties(_, {ElementsFromString:{'set':function ElementsFromString(itemstring){
  var items;
  this.items = (items = new YailList , itemstring.length > 0 && (items = makeList($split(itemstring, ' *, *', 0))) , items);
}
}});
defineProperties(_, {ItemBackgroundColor:{'get':function ItemBackgroundColor(){
  return this.itemBackgroundColor;
}
}});
defineProperties(_, {ItemBackgroundColor:{'set':function ItemBackgroundColor_0(argb){
  this.itemBackgroundColor = argb;
}
}});
defineProperties(_, {ItemTextColor:{'get':function ItemTextColor(){
  return this.itemTextColor;
}
}});
defineProperties(_, {ItemTextColor:{'set':function ItemTextColor_0(argb){
  this.itemTextColor = argb;
}
}});
defineProperties(_, {Selection:{'get':function Selection_0(){
  return this.selection;
}
}});
defineProperties(_, {Selection:{'set':function Selection_1(value_0){
  this.selection = value_0;
  this.selectionIndex = setSelectedIndexFromValue(value_0, this.items);
}
}});
defineProperties(_, {SelectionIndex:{'get':function SelectionIndex(){
  return this.selectionIndex;
}
}});
defineProperties(_, {SelectionIndex:{'set':function SelectionIndex_0(index_0){
  this.selectionIndex = selectionIndex(index_0, this.items);
  this.selection = setSelectionFromIndex(index_0, this.items);
}
}});
defineProperties(_, {ShowFilterBar:{'get':function ShowFilterBar(){
  return this.showFilter;
}
}});
defineProperties(_, {ShowFilterBar:{'set':function ShowFilterBar_0(showFilter){
  this.showFilter = showFilter;
}
}});
defineProperties(_, {Title:{'get':function Title_1(){
  return this.title_0;
}
}});
defineProperties(_, {Title:{'set':function Title_2(title_0){
  this.title_0 = title_0;
}
}});
_.onResume = function onResume_2(){
  if (this.resumedFromListFlag) {
    $setSoftInputMode((this.container.$form() , $clinit_Activity() , WINDOW), 3);
    this.resumedFromListFlag = false;
  }
}
;
_.itemBackgroundColor = 0;
_.itemTextColor = 0;
_.resumedFromListFlag = false;
_.selectionIndex = 0;
_.showFilter = false;
var LIST_ACTIVITY_ANIM_TYPE, LIST_ACTIVITY_ARG_NAME, LIST_ACTIVITY_BACKGROUND_COLOR, LIST_ACTIVITY_CLASS, LIST_ACTIVITY_ITEM_TEXT_COLOR, LIST_ACTIVITY_ORIENTATION_TYPE, LIST_ACTIVITY_RESULT_INDEX, LIST_ACTIVITY_RESULT_NAME, LIST_ACTIVITY_SHOW_SEARCH_BAR, LIST_ACTIVITY_TITLE;
var Lcom_google_appinventor_components_runtime_ListPicker_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ListPicker', 302);
function $onItemClick(this$static, position){
  var resultIntent, selected;
  selected = null.$_nullMethod().$_nullMethod();
  resultIntent = new Intent;
  $putExtra_0(resultIntent, ($clinit_ListPicker() , LIST_ACTIVITY_RESULT_NAME), selected);
  $putExtra(resultIntent, LIST_ACTIVITY_RESULT_INDEX, valueOf(position + 1));
  this$static.closeAnim = selected;
  this$static.resultCode = -1;
  this$static.resultData = resultIntent;
  finish(this$static);
  ApplyCloseScreenAnimation(this$static.closeAnim);
}

function ListPickerActivity(){
  $clinit_AppInventorCompatActivity();
}

defineClass(200, 159, {35:1}, ListPickerActivity);
_.onBackPressed = function onBackPressed_1(){
  ApplyCloseScreenAnimation(this.closeAnim);
  finish(this);
}
;
_.onCreate = function onCreate_2(savedInstanceState){
  var items, myIntent, orientation, showFilterBar, title_0, viewLayout;
  $onCreate(this);
  $styleTitleBar(this);
  viewLayout = new LinearLayout;
  $removeClassName(viewLayout.element, 'horizontal');
  $addClassName(viewLayout.element, 'vertical');
  myIntent = this.intent;
  $hasExtra(myIntent, ($clinit_ListPicker() , LIST_ACTIVITY_ANIM_TYPE)) && (this.closeAnim = $getStringExtra(myIntent, LIST_ACTIVITY_ANIM_TYPE));
  if ($hasExtra(myIntent, LIST_ACTIVITY_ORIENTATION_TYPE)) {
    orientation = $getStringExtra(myIntent, LIST_ACTIVITY_ORIENTATION_TYPE).toLowerCase();
    $equals(orientation, 'portrait')?undefined:$equals(orientation, 'landscape') && undefined;
  }
  if ($hasExtra(myIntent, LIST_ACTIVITY_TITLE)) {
    title_0 = $getStringExtra(myIntent, LIST_ACTIVITY_TITLE);
    this.title_1 = title_0;
    this.appCompatDelegate?$setTitle_2(this.appCompatDelegate, title_0):!!this.titleBar && this.titleBar.setText(title_0);
  }
  if ($hasExtra(myIntent, LIST_ACTIVITY_ARG_NAME)) {
    items = $getStringArrayExtra(this.intent, LIST_ACTIVITY_ARG_NAME);
    this.listView = new ListView;
    this.listView.listener = this;
    itemColor = $getIntExtra(myIntent, LIST_ACTIVITY_ITEM_TEXT_COLOR, -1);
    backgroundColor = $getIntExtra(myIntent, LIST_ACTIVITY_BACKGROUND_COLOR, $intern_18);
    $setBackgroundColor(viewLayout, backgroundColor);
    this.adapter = new ListPickerActivity$MyAdapter(items);
    $setAdapter(this.listView, this.adapter);
    showFilterBar = $getStringExtra(myIntent, LIST_ACTIVITY_SHOW_SEARCH_BAR);
    this.txtSearchBox = new EditText;
    classicMode || $setBackgroundColor(this.txtSearchBox, -1);
    (showFilterBar == null || !$equalsIgnoreCase(showFilterBar, 'true')) && $setVisibility(this.txtSearchBox, 8);
  }
   else {
    this.resultCode = 0;
    this.resultData = null;
    finish(this);
    ApplyCloseScreenAnimation(this.closeAnim);
  }
  $addView(viewLayout, this.txtSearchBox);
  $addView(viewLayout, this.listView);
  $setContentView_0(this, viewLayout);
  throwClassCastExceptionUnlessNull($getSystemService('input_method'));
  null.$_nullMethod();
  $setSoftInputMode(($clinit_Activity() , WINDOW), 3);
}
;
_.closeAnim = '';
var backgroundColor = 0, itemColor = 0;
var Lcom_google_appinventor_components_runtime_ListPickerActivity_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ListPickerActivity', 200);
function ListPickerActivity$MyAdapter(items){
  ArrayAdapter.call(this, items);
}

defineClass(390, 143, {}, ListPickerActivity$MyAdapter);
_.getItemId = function getItemId_0(position){
  return getHashCode_1(castToString($get_0(this.mObjects, position)));
}
;
_.getView = function getView_4(position, convertView, parent_0){
  var tv;
  tv = throwClassCastExceptionUnlessNull(new View_0(null));
  null.$_nullMethod(castTo($get_0(this.mObjects, position), 86));
  null.$_nullMethod(($clinit_AppInventorCompatActivity() , itemColor));
  return tv;
}
;
var Lcom_google_appinventor_components_runtime_ListPickerActivity$MyAdapter_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ListPickerActivity/MyAdapter', 390);
function $Elements(this$static, elements){
  var e, i, item_0, items, number, objArray, objArray2;
  $wnd.console.log('ListView.Elements() called with: ' + elements);
  $wnd.console.log(($ensureNamesAreInitialized(Lcom_google_appinventor_components_runtime_util_YailList_2_classLit) , 'YailList.toString(): ' + (Lcom_google_appinventor_components_runtime_util_YailList_2_classLit.typeName_0 + '@' + (number = getHashCode_0(elements) >>> 0 , number.toString(16)))));
  $wnd.console.log('YailList size (manual): ' + valueOf(elements.length - 1));
  $wnd.console.log('elements is instance of YailList');
  $wnd.console.log(($ensureNamesAreInitialized(Lcom_google_appinventor_components_runtime_util_YailList_2_classLit) , 'YailList class: ' + Lcom_google_appinventor_components_runtime_util_YailList_2_classLit.typeName_0));
  try {
    objArray = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_0, 1, 0, 5, 1);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 8)) {
      e = $e0;
      $wnd.console.log('ListView.Elements: toArray() threw exception: ' + e.getMessage());
      return;
    }
     else 
      throw toJs($e0);
  }
  elements.length - 1 == 0 && $wnd.console.log('YailList appears empty');
  $wnd.console.log('Converted to Object[] with length: ' + objArray.length);
  items = initUnidimensionalArray(Ljava_lang_String_2_classLit, $intern_5, 2, objArray.length, 6, 1);
  for (i = 0; i < objArray.length; i++) {
    item_0 = objArray[i];
    items[i] = item_0 == null?'':toString_13(item_0);
  }
  this$static.adapter = new ArrayAdapter((this$static.container_0.$context() , items));
  $setAdapter(this$static.listView, this$static.adapter);
  $notifyDataSetChanged(this$static.adapter);
  new Arrays$ArrayList(stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_5, 2, 6, ['item 1', 'item 2', 'item 3']));
  new YailList;
  objArray2 = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_0, 1, 0, 5, 1);
  $wnd.console.log('HARD CODE fallback array size: ' + objArray2.length);
}

function $ElementsFromString(this$static){
  var items, list, yailList;
  if ('alpha, beta, gamma'.length == 0) {
    $Elements(this$static, new YailList);
    return;
  }
  items = $split('alpha, beta, gamma', '\\s*,\\s*', 0);
  list = (new Arrays$ArrayList(items) , yailList = new YailList , yailList);
  $Elements(this$static, list);
}

function ListView_1(container){
  var yailList;
  this.container_0 = container;
  new YailList;
  $wnd.console.log('ListView constructor called');
  i_0('ListView Tag', 'Listview constructor called');
  container.$context();
  this.listView = (container.$context() , new ListView);
  this.adapter = new ArrayAdapter(stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_5, 2, 6, []));
  $setAdapter(this.listView, this.adapter);
  this.view = this.listView;
  container.$add(this);
  this.container_0.setChildWidth(this, 300);
  this.container_0.setChildHeight(this, 400);
  $ElementsFromString(this);
  $wnd.console.log('hard coded elementsfromstring called');
  $Elements(this, (new Arrays$ArrayList(stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_5, 2, 6, ['one', 'two', 'three'])) , yailList = new YailList , yailList));
}

defineClass(303, 79, $intern_15, ListView_1);
_.getView_0 = function getView_5(){
  return this.view;
}
;
var Lcom_google_appinventor_components_runtime_ListView_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ListView', 303);
function $DismissProgressDialog(this$static){
  if (this$static.progressDialog) {
    $hide(this$static.progressDialog.popupPanel);
    this$static.progressDialog = null;
  }
}

function $textInputDialog(message, title_0, cancelable){
  var alertDialog, input_0;
  alertDialog = new AlertDialog(new AlertDialog$Builder);
  $setTitle(alertDialog, title_0);
  $setMessage(alertDialog, (new Spanned(message) , new SpannableString));
  input_0 = new EditText;
  $setView(alertDialog, input_0);
  alertDialog.popupPanel.autoHide = false;
  cancelable && $getString($intern_10);
  alertDialog.contentPanel.element.style['max-height'] = ($clinit_Window() , round_int($getClientHeight($doc) * 0.75) + 'px');
  $center(alertDialog.popupPanel);
  $show_1(alertDialog.popupPanel);
}

function $toastNow(this$static, message){
  var fontsize, textView, toast, typeface;
  fontsize = __parseAndValidateInt('34') >= 14?22:15;
  toast = makeText(message, this$static.notifierLength);
  toast.gravity = 17;
  textView = new TextView;
  $setBackgroundColor(textView, this$static.backgroundColor_0);
  $setTextColor(textView, this$static.textColor);
  textView.element.style['font-size'] = fontsize + 'px';
  typeface = create(($clinit_Typeface() , SANS_SERIF));
  textView.element.style['font-family'] = typeface.familyName;
  textView.element.style['font-weight'] = typeface.bold_0?'bold':'normal';
  textView.element.style['font-style'] = typeface.italic?'italic':'normal';
  $setInnerHTML(textView.element, $replace(message + ' ', '\n', '<br/>'));
  toast.view = textView;
  $show_0(toast);
}

function Notifier(container){
  AndroidNonvisibleComponent.call(this, container.$form());
  container.$context();
  this.progressDialog = null;
}

function twoButtonDialog(message, title_0, cancelable){
  var alertDialog;
  i_0('Notifier', 'ShowChooseDialog: ' + message);
  alertDialog = new AlertDialog(new AlertDialog$Builder);
  $setTitle(alertDialog, title_0);
  alertDialog.popupPanel.autoHide = false;
  $setMessage(alertDialog, (new Spanned(message) , new SpannableString));
  cancelable && $getString($intern_10);
  alertDialog.contentPanel.element.style['max-height'] = ($clinit_Window() , round_int($getClientHeight($doc) * 0.75) + 'px');
  $center(alertDialog.popupPanel);
  $show_1(alertDialog.popupPanel);
}

defineClass(179, 55, $intern_15, Notifier);
defineProperties(_, {BackgroundColor:{'set':function BackgroundColor_7(argb){
  this.backgroundColor_0 = argb;
}
}});
_.DismissProgressDialog = function DismissProgressDialog(){
  $DismissProgressDialog(this);
}
;
_.LogError = function LogError(message){
  e_0('Notifier', message);
}
;
_.LogInfo = function LogInfo(message){
  i_0('Notifier', message);
}
;
_.LogWarning = function LogWarning(message){
  w_0('Notifier', message);
}
;
defineProperties(_, {NotifierLength:{'get':function NotifierLength(){
  return this.notifierLength;
}
}});
defineProperties(_, {NotifierLength:{'set':function NotifierLength_0(length_0){
  this.notifierLength = length_0;
}
}});
_.ShowAlert = function ShowAlert(notice){
  $post(new Notifier$10(this, notice));
}
;
_.ShowChooseDialog = function ShowChooseDialog(message, title_0, button1Text, button2Text, cancelable){
  twoButtonDialog(message, title_0, (new Notifier$2(this, button1Text) , new Notifier$3(this, button2Text) , new Notifier$4(this) , cancelable));
}
;
_.ShowMessageDialog = function ShowMessageDialog(message, title_0, buttonText){
  var alertDialog;
  i_0('Notifier', 'One button alert ' + message);
  alertDialog = new AlertDialog(new AlertDialog$Builder);
  $setTitle(alertDialog, title_0);
  alertDialog.popupPanel.autoHide = false;
  $setMessage(alertDialog, (new Spanned(message) , new SpannableString));
  alertDialog.contentPanel.element.style['max-height'] = ($clinit_Window() , round_int($getClientHeight($doc) * 0.75) + 'px');
  $center(alertDialog.popupPanel);
  $show_1(alertDialog.popupPanel);
}
;
_.ShowPasswordDialog = function ShowPasswordDialog(message, title_0, cancelable){
  $textInputDialog(message, title_0, cancelable);
}
;
_.ShowProgressDialog = function ShowProgressDialog(message, title_0){
  !!this.progressDialog && $DismissProgressDialog(this);
  this.progressDialog = new ProgressDialog(title_0, message);
  this.progressDialog.popupPanel.autoHide = false;
}
;
_.ShowTextDialog = function ShowTextDialog(message, title_0, cancelable){
  $textInputDialog(message, title_0, cancelable);
}
;
defineProperties(_, {TextColor:{'get':function TextColor_5(){
  return this.textColor;
}
}});
defineProperties(_, {TextColor:{'set':function TextColor_6(argb){
  this.textColor = argb;
}
}});
_.backgroundColor_0 = -12303292;
_.notifierLength = 1;
_.textColor = -1;
var Lcom_google_appinventor_components_runtime_Notifier_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Notifier', 179);
function Notifier$10(this$0, val$notice){
  this.this$01 = this$0;
  this.val$notice2 = val$notice;
}

defineClass(180, 1, {}, Notifier$10);
_.run = function run_16(){
  $toastNow(this.this$01, this.val$notice2);
}
;
var Lcom_google_appinventor_components_runtime_Notifier$10_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Notifier/10', 180);
function Notifier$2(this$0, val$button1Text){
  this.this$01 = this$0;
  this.val$button1Text2 = val$button1Text;
}

defineClass(304, 1, {}, Notifier$2);
_.run = function run_17(){
  dispatchEvent_0(this.this$01, 'AfterChoosing', this.val$button1Text2);
}
;
var Lcom_google_appinventor_components_runtime_Notifier$2_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Notifier/2', 304);
function Notifier$3(this$0, val$button2Text){
  this.this$01 = this$0;
  this.val$button2Text2 = val$button2Text;
}

defineClass(305, 1, {}, Notifier$3);
_.run = function run_18(){
  dispatchEvent_0(this.this$01, 'AfterChoosing', this.val$button2Text2);
}
;
var Lcom_google_appinventor_components_runtime_Notifier$3_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Notifier/3', 305);
function Notifier$4(this$0){
  this.this$01 = this$0;
}

defineClass(306, 1, {}, Notifier$4);
_.run = function run_19(){
  dispatchEvent_0(this.this$01, 'ChoosingCanceled');
  dispatchEvent_0(this.this$01, 'AfterChoosing', $getString($intern_10));
}
;
var Lcom_google_appinventor_components_runtime_Notifier$4_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Notifier/4', 306);
function $MoveCursorTo(this$static){
  $toString_2($getText(this$static.view));
}

function $TextColor_1(this$static, argb){
  this$static.textColor = argb;
  if (argb != 0)
  ;
  else {
    if (this$static.container_0.$form().highContrast)
    ;
    else {
      this$static.container_0.$form().usesDarkTheme?-1:$intern_18;
    }
  }
}

function TextBoxBase(container, textview){
  this.container_0 = container;
  this.view = textview;
  this.defaultTextBoxDrawable = null;
  container.$add(this);
  container.setChildWidth(this, 160);
  this.textAlignment = 0;
  $setEnabled(this.view, true);
  this.fontTypeface = '0';
  container.$form();
  this.container_0.$form().bigDefaultText?undefined:undefined;
  this.hint = '';
  container.$form().highContrast?undefined:undefined;
  $setText_1(this.view, '');
  $TextColor_1(this, 0);
  this.backgroundColor_0 = 0;
  this.container_0.$form().highContrast?undefined:($setBackgroundDrawable(this.view, this.defaultTextBoxDrawable) , undefined);
}

defineClass(181, 79, $intern_17);
defineProperties(_, {BackgroundColor:{'get':function BackgroundColor_8(){
  return this.backgroundColor_0;
}
}});
defineProperties(_, {BackgroundColor:{'set':function BackgroundColor_9(argb){
  this.backgroundColor_0 = argb;
  argb != 0?undefined:this.container_0.$form().highContrast?undefined:($setBackgroundDrawable(this.view, this.defaultTextBoxDrawable) , undefined);
}
}});
defineProperties(_, {Enabled:{'get':function Enabled_3(){
  return !$hasAttribute(this.view.element);
}
}});
defineProperties(_, {Enabled:{'set':function Enabled_4(enabled){
  $setEnabled(this.view, enabled);
}
}});
defineProperties(_, {FontBold:{'get':function FontBold_5(){
  return this.bold_0;
}
}});
defineProperties(_, {FontBold:{'set':function FontBold_6(bold_0){
  this.bold_0 = bold_0;
  this.container_0.$form();
}
}});
defineProperties(_, {FontItalic:{'get':function FontItalic_5(){
  return this.italic;
}
}});
defineProperties(_, {FontItalic:{'set':function FontItalic_6(italic){
  this.italic = italic;
  this.container_0.$form();
}
}});
defineProperties(_, {FontSize:{'get':function FontSize_5(){
  return this.container_0.$context() , 14;
}
}});
defineProperties(_, {FontSize:{'set':function FontSize_6(size_0){
  size_0 == 14 && this.container_0.$form().bigDefaultText?undefined:undefined;
}
}});
defineProperties(_, {FontTypeface:{'get':function FontTypeface_5(){
  return this.fontTypeface;
}
}});
defineProperties(_, {FontTypeface:{'set':function FontTypeface_6(typeface){
  this.fontTypeface = typeface;
  this.container_0.$form();
}
}});
defineProperties(_, {Hint:{'get':function Hint(){
  return this.hint;
}
}});
defineProperties(_, {Hint:{'set':function Hint_0(hint){
  this.hint = hint;
}
}});
defineProperties(_, {HintColor:{'get':function HintColor(){
  return this.hintColor;
}
}});
defineProperties(_, {HintColor:{'set':function HintColor_0(hintColor){
  this.hintColor = hintColor;
  hintColor != 0?undefined:this.container_0.$form().highContrast?undefined:undefined;
}
}});
_.MoveCursorTo = function MoveCursorTo(position){
  $MoveCursorTo(this);
}
;
_.MoveCursorToEnd = function MoveCursorToEnd(){
  var lastArg;
  $MoveCursorTo((lastArg = this , $getText(this.view).length + 1 , lastArg));
}
;
_.MoveCursorToStart = function MoveCursorToStart(){
  $toString_2($getText(this.view));
}
;
_.RequestFocus = function RequestFocus(){
}
;
defineProperties(_, {Text:{'get':function Text_6(){
  return $getText(this.view);
}
}});
defineProperties(_, {Text:{'set':function Text_7(text_0){
  $setText_1(this.view, text_0);
}
}});
defineProperties(_, {TextAlignment:{'get':function TextAlignment_3(){
  return this.textAlignment;
}
}});
defineProperties(_, {TextAlignment:{'set':function TextAlignment_4(alignment){
  this.textAlignment = alignment;
}
}});
defineProperties(_, {TextColor:{'get':function TextColor_7(){
  return this.textColor;
}
}});
defineProperties(_, {TextColor:{'set':function TextColor_8(argb){
  $TextColor_1(this, argb);
}
}});
_.getView_0 = function getView_6(){
  return this.view;
}
;
_.setHighContrast = function setHighContrast_2(isHighContrast){
  this.backgroundColor_0 == 0 && (isHighContrast?undefined:($setBackgroundDrawable(this.view, this.defaultTextBoxDrawable) , undefined));
  if (this.textColor == 0) {
    if (isHighContrast)
    ;
    else {
      this.container_0.$form().usesDarkTheme?-1:$intern_18;
    }
  }
}
;
_.setLargeFont = function setLargeFont_2(isLargeFont){
  this.container_0.$context();
  this.container_0.$context();
}
;
_.backgroundColor_0 = 0;
_.bold_0 = false;
_.hintColor = 0;
_.italic = false;
_.textAlignment = 0;
_.textColor = 0;
var Lcom_google_appinventor_components_runtime_TextBoxBase_2_classLit = createForClass('com.google.appinventor.components.runtime', 'TextBoxBase', 181);
function PasswordTextBox(container){
  TextBoxBase.call(this, container, (container.$context() , new EditText));
  $setTransformationMethod(this.view);
  this.passwordVisible = false;
  this.container_0.$form();
  this.acceptsNumbersOnly = false;
  this.container_0.$form();
}

defineClass(307, 181, $intern_17, PasswordTextBox);
defineProperties(_, {NumbersOnly:{'get':function NumbersOnly(){
  return this.acceptsNumbersOnly;
}
}});
defineProperties(_, {NumbersOnly:{'set':function NumbersOnly_0(acceptsNumbersOnly){
  this.acceptsNumbersOnly = acceptsNumbersOnly;
  this.container_0.$form();
}
}});
defineProperties(_, {PasswordVisible:{'get':function PasswordVisible(){
  return this.passwordVisible;
}
}});
defineProperties(_, {PasswordVisible:{'set':function PasswordVisible_0(visible){
  this.passwordVisible = visible;
  this.container_0.$form();
}
}});
_.acceptsNumbersOnly = false;
_.passwordVisible = false;
var Lcom_google_appinventor_components_runtime_PasswordTextBox_2_classLit = createForClass('com.google.appinventor.components.runtime', 'PasswordTextBox', 307);
function $clinit_Player(){
  $clinit_Player = emptyMethod;
  __parseAndValidateInt('34') >= 8?(audioFocusSupported = true):(audioFocusSupported = false);
}

function $Source(this$static, path){
  var tempPath;
  tempPath = path == null?'':path;
  if (requestFilePermissions(this$static.form_0, path, 'android.permission.READ_MEDIA_AUDIO', new Player$1(this$static, tempPath))) {
    return;
  }
  this$static.sourcePath = tempPath;
  if (this$static.playerState == ($clinit_Player$State() , PREPARED) || this$static.playerState == PLAYING || this$static.playerState == PAUSED_BY_USER) {
    $stop(this$static.player);
    this$static.playerState = INITIAL;
  }
  if (this$static.player) {
    $release(this$static.player);
    this$static.player = null;
  }
  if (this$static.sourcePath.length > 0) {
    this$static.player = new MediaPlayer;
    $setOnCompletionListener(this$static.player, this$static);
    try {
      loadMediaPlayer(this$static.player, this$static.form_0, this$static.sourcePath);
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (instanceOf($e0, 23)) {
        $release(this$static.player);
        this$static.player = null;
        $dispatchErrorOccurredEvent(this$static.form_0, this$static, 'Source', 701);
        return;
      }
       else 
        throw toJs($e0);
    }
    audioFocusSupported && (this$static.focusOn = true , this$static.focusOn || $dispatchErrorOccurredEvent(this$static.form_0, this$static, 'Source', 709));
    $prepare_0(this$static);
  }
}

function $Start(this$static){
  audioFocusSupported && !this$static.focusOn && (this$static.focusOn = true , this$static.focusOn || $dispatchErrorOccurredEvent(this$static.form_0, this$static, 'Source', 709));
  if (this$static.playerState == ($clinit_Player$State() , PREPARED) || this$static.playerState == PLAYING || this$static.playerState == PAUSED_BY_USER || this$static.playerState == PAUSED_BY_EVENT) {
    $setLooping(this$static.player, this$static.loop);
    $start(this$static.player);
    this$static.playerState = PLAYING;
  }
}

function $onCompletion(this$static){
  audioFocusSupported && this$static.focusOn && (this$static.focusOn = false);
  dispatchEvent_0(this$static, 'Completed');
}

function $onPause(this$static){
  if (!this$static.player)
    return;
  this$static.playOnlyInForeground && $isPlaying(this$static.player) && $pause_1(this$static);
}

function $pause_1(this$static){
  if (!this$static.player)
    return;
  if (this$static.playerState == ($clinit_Player$State() , PLAYING)) {
    $pause(this$static.player);
    this$static.playerState = PAUSED_BY_EVENT;
  }
}

function $prepare_0(this$static){
  try {
    $prepare(this$static.player);
    this$static.playerState = ($clinit_Player$State() , PREPARED);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 23)) {
      $release(this$static.player);
      this$static.player = null;
      this$static.playerState = ($clinit_Player$State() , INITIAL);
      $dispatchErrorOccurredEvent(this$static.form_0, this$static, 'Source', 702);
    }
     else 
      throw toJs($e0);
  }
}

function $prepareToDie(this$static){
  audioFocusSupported && this$static.focusOn && (this$static.focusOn = false);
  !!this$static.player && this$static.playerState != ($clinit_Player$State() , INITIAL) && $stop(this$static.player);
  this$static.playerState = ($clinit_Player$State() , INITIAL);
  if (this$static.player) {
    $release(this$static.player);
    this$static.player = null;
  }
  $clinit_System();
}

function Player(container){
  $clinit_Player();
  AndroidNonvisibleComponent.call(this, container.$form());
  container.$context();
  this.sourcePath = '';
  $getSystemService('vibrator');
  $registerForOnDestroy(this.form_0, this);
  $registerForOnResume(this.form_0, this);
  $registerForOnPause(this.form_0, this);
  $registerForOnStop(this.form_0, this);
  this.loop = false;
  this.playOnlyInForeground = false;
  this.focusOn = false;
}

defineClass(308, 55, {14:1, 129:1, 504:1, 106:1, 128:1}, Player);
defineProperties(_, {IsPlaying:{'get':function IsPlaying(){
  if (this.playerState == ($clinit_Player$State() , PREPARED) || this.playerState == PLAYING) {
    return $isPlaying(this.player);
  }
  return false;
}
}});
defineProperties(_, {Loop:{'get':function Loop(){
  return this.loop;
}
}});
defineProperties(_, {Loop:{'set':function Loop_0(shouldLoop){
  (this.playerState == ($clinit_Player$State() , PREPARED) || this.playerState == PLAYING || this.playerState == PAUSED_BY_USER) && $setLooping(this.player, shouldLoop);
  this.loop = shouldLoop;
}
}});
_.Pause = function Pause(){
  var wasPlaying;
  if (!this.player)
    return;
  wasPlaying = $isPlaying(this.player);
  if (this.playerState == ($clinit_Player$State() , PLAYING)) {
    $pause(this.player);
    wasPlaying && (this.playerState = PAUSED_BY_USER);
  }
}
;
defineProperties(_, {PlayOnlyInForeground:{'get':function PlayOnlyInForeground(){
  return this.playOnlyInForeground;
}
}});
defineProperties(_, {PlayOnlyInForeground:{'set':function PlayOnlyInForeground_0(shouldForeground){
  this.playOnlyInForeground = shouldForeground;
}
}});
defineProperties(_, {Source:{'get':function Source(){
  return this.sourcePath;
}
}});
defineProperties(_, {Source:{'set':function Source_0(path){
  $Source(this, path);
}
}});
_.Start = function Start(){
  $Start(this);
}
;
_.Stop = function Stop(){
  audioFocusSupported && this.focusOn && (this.focusOn = false);
  if (this.playerState == ($clinit_Player$State() , PLAYING) || this.playerState == PAUSED_BY_USER || this.playerState == PAUSED_BY_EVENT) {
    $stop(this.player);
    $prepare_0(this);
    !!this.player && $seekTo(this.player);
  }
}
;
_.Vibrate = function Vibrate(milliseconds){
  $clinit_System();
}
;
defineProperties(_, {Volume:{'set':function Volume(vol){
  (this.playerState == ($clinit_Player$State() , PREPARED) || this.playerState == PLAYING || this.playerState == PAUSED_BY_USER) && (vol > 100 || vol < 0?$dispatchErrorOccurredEvent(this.form_0, this, 'Volume', (stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_Object_2_classLit, 1), $intern_0, 1, 5, [valueOf(vol)]) , 712)):$setVolume(this.player, vol / 100));
}
}});
_.onDestroy = function onDestroy_3(){
  $prepareToDie(this);
}
;
_.onResume = function onResume_3(){
  this.playOnlyInForeground && this.playerState == ($clinit_Player$State() , PAUSED_BY_EVENT) && $Start(this);
}
;
_.onStop = function onStop_3(){
  if (!this.player)
    return;
  this.playOnlyInForeground && $isPlaying(this.player) && $pause_1(this);
}
;
_.focusOn = false;
_.loop = false;
_.playOnlyInForeground = false;
var audioFocusSupported = false;
var Lcom_google_appinventor_components_runtime_Player_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Player', 308);
function Player$1(this$0, val$tempPath){
  this.this$01 = this$0;
  this.val$tempPath2 = val$tempPath;
}

defineClass(309, 1, {}, Player$1);
_.HandlePermissionResponse = function HandlePermissionResponse_1(permission, granted){
  granted?$Source(this.this$01, this.val$tempPath2):$run_1(new Form$4(this.this$01.form_0, this.this$01, 'Source', permission));
}
;
var Lcom_google_appinventor_components_runtime_Player$1_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Player/1', 309);
function $clinit_Player$State(){
  $clinit_Player$State = emptyMethod;
  INITIAL = new Player$State('INITIAL', 0);
  PREPARED = new Player$State('PREPARED', 1);
  PLAYING = new Player$State('PLAYING', 2);
  PAUSED_BY_USER = new Player$State('PAUSED_BY_USER', 3);
  PAUSED_BY_EVENT = new Player$State('PAUSED_BY_EVENT', 4);
}

function Player$State(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_8(){
  $clinit_Player$State();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_appinventor_components_runtime_Player$State_2_classLit, 1), $intern_0, 70, 0, [INITIAL, PREPARED, PLAYING, PAUSED_BY_USER, PAUSED_BY_EVENT]);
}

defineClass(70, 5, {70:1, 3:1, 6:1, 5:1}, Player$State);
var INITIAL, PAUSED_BY_EVENT, PAUSED_BY_USER, PLAYING, PREPARED;
var Lcom_google_appinventor_components_runtime_Player$State_2_classLit = createForEnum('com.google.appinventor.components.runtime', 'Player/State', 70, values_8);
defineClass(56, 63, {35:1, 14:1, 87:1, 63:1, 56:1});
_.isRepl = function isRepl_0(){
  return true;
}
;
var Lcom_google_appinventor_components_runtime_ReplForm_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ReplForm', 56);
function $setScale(this$static, scale){
  this$static.element.style.transform = 'scale(' + scale + ')';
}

function ScaledFrameLayout(){
  ViewGroup.call(this, $createDivElement($doc));
}

defineClass(249, 58, $intern_12, ScaledFrameLayout);
var Lcom_google_appinventor_components_runtime_ScaledFrameLayout_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ScaledFrameLayout', 249);
function $setContinuous(this$static, continuous){
  var recognizer = this$static.recognizer;
  if (!recognizer) {
    return;
  }
  recognizer.continuous = continuous;
  recognizer.interimResults = continuous;
}

function ServiceBasedSpeechRecognizer(){
  IntentBasedSpeechRecognizer.call(this);
  $setContinuous(this, true);
}

defineClass(394, 186, {}, ServiceBasedSpeechRecognizer);
var Lcom_google_appinventor_components_runtime_ServiceBasedSpeechRecognizer_2_classLit = createForClass('com.google.appinventor.components.runtime', 'ServiceBasedSpeechRecognizer', 394);
function $Source_0(this$static, path){
  var existingSoundId, newSoundId, tempPath;
  tempPath = path == null?'':path;
  if (requestFilePermissions(this$static.form_0, path, 'android.permission.READ_MEDIA_AUDIO', new Sound$1(this$static, tempPath))) {
    return;
  }
  this$static.sourcePath = tempPath;
  if (this$static.streamId != 0) {
    $stop_0(this$static.soundPool, this$static.streamId);
    this$static.streamId = 0;
  }
  this$static.soundId = 0;
  if (this$static.sourcePath.length != 0) {
    existingSoundId = castTo($getStringValue(this$static.soundMap, this$static.sourcePath), 65);
    if (existingSoundId) {
      this$static.soundId = existingSoundId.value_0;
    }
     else {
      i_0('Sound', 'No existing sound with path ' + this$static.sourcePath + '.');
      try {
        newSoundId = loadSoundPool(this$static.soundPool, this$static.form_0, this$static.sourcePath);
        if (newSoundId != 0) {
          $putStringValue(this$static.soundMap, this$static.sourcePath, valueOf(newSoundId));
          i_0('Sound', 'Successfully began loading sound: setting soundId to ' + newSoundId + '.');
          this$static.soundId = newSoundId;
          this$static.loadComplete = false;
        }
         else {
          $dispatchErrorOccurredEvent(this$static.form_0, this$static, 'Source', 701);
        }
      }
       catch ($e0) {
        $e0 = toJava($e0);
        if (instanceOf($e0, 23)) {
          $dispatchErrorOccurredEvent(this$static.form_0, this$static, 'Source', 701);
        }
         else 
          throw toJs($e0);
      }
    }
  }
}

function $playAndCheckResult(this$static){
  this$static.streamId = $play(this$static.soundPool, this$static.soundId);
  i_0('Sound', 'SoundPool.play returned stream id ' + this$static.streamId);
  this$static.streamId == 0 && $dispatchErrorOccurredEvent(this$static.form_0, this$static, 'Play', 703);
}

function $playWhenLoadComplete(this$static){
  if (this$static.loadComplete || !this$static.waitForLoadToComplete) {
    $playAndCheckResult(this$static);
  }
   else {
    i_0('Sound', 'Sound not ready:  retrying.  Remaining retries = ' + this$static.delayRetries);
    $postDelayed(new Sound$2(this$static), 50);
  }
}

function $prepareToDie_0(this$static){
  if (this$static.streamId != 0) {
    $stop_0(this$static.soundPool, this$static.streamId);
    $unload(this$static.soundPool, this$static.streamId);
  }
  $release_0(this$static.soundPool);
  $clinit_System();
  this$static.soundPool = null;
}

function Sound(container){
  AndroidNonvisibleComponent.call(this, container.$form());
  this.waitForLoadToComplete = __parseAndValidateInt('34') >= 8;
  this.thisComponent = this;
  this.soundPool = new SoundPool;
  this.soundMap = new HashMap;
  $getSystemService('vibrator');
  this.sourcePath = '';
  this.loadComplete = true;
  $registerForOnResume(this.form_0, this);
  $registerForOnStop(this.form_0, this);
  $registerForOnDestroy(this.form_0, this);
  this.minimumInterval = 500;
  this.waitForLoadToComplete && $setOnloadCompleteListener(new Sound$OnLoadHelper(this), this.soundPool);
}

defineClass(311, 55, $intern_19, Sound);
defineProperties(_, {MinimumInterval:{'get':function MinimumInterval(){
  return this.minimumInterval;
}
}});
defineProperties(_, {MinimumInterval:{'set':function MinimumInterval_0(interval){
  this.minimumInterval = interval;
}
}});
_.Pause = function Pause_0(){
  this.streamId != 0?$pause_0(this.soundPool, this.streamId):i_0('Sound', 'Unable to pause. Did you remember to call the Play function?');
}
;
_.Play = function Play(){
  var currentTime;
  if (this.soundId != 0) {
    currentTime = ($clinit_System() , fromDouble_0(Date.now()));
    if (eq(this.timeLastPlayed, 0) || gte_0(currentTime, add_3(this.timeLastPlayed, this.minimumInterval))) {
      this.timeLastPlayed = currentTime;
      this.delayRetries = 10;
      $playWhenLoadComplete(this);
    }
     else {
      i_0('Sound', 'Unable to play because MinimumInterval has not elapsed since last play.');
    }
  }
   else {
    i_0('Sound', 'Sound Id was 0. Did you remember to set the Source property?');
    $dispatchErrorOccurredEvent(this.form_0, this, 'Play', 703);
  }
}
;
_.Resume = function Resume(){
  this.streamId != 0?$resume(this.soundPool, this.streamId):i_0('Sound', 'Unable to resume. Did you remember to call the Play function?');
}
;
defineProperties(_, {Source:{'get':function Source_1(){
  return this.sourcePath;
}
}});
defineProperties(_, {Source:{'set':function Source_2(path){
  $Source_0(this, path);
}
}});
_.Stop = function Stop_0(){
  if (this.streamId != 0) {
    $stop_0(this.soundPool, this.streamId);
    this.streamId = 0;
  }
   else {
    i_0('Sound', 'Unable to stop. Did you remember to call the Play function?');
  }
}
;
_.Vibrate = function Vibrate_0(millisecs){
  $clinit_System();
}
;
_.onDestroy = function onDestroy_4(){
  $prepareToDie_0(this);
}
;
_.onResume = function onResume_4(){
  i_0('Sound', 'Got onResume');
  this.streamId != 0 && $resume(this.soundPool, this.streamId);
}
;
_.onStop = function onStop_4(){
  i_0('Sound', 'Got onStop');
  this.streamId != 0 && $pause_0(this.soundPool, this.streamId);
}
;
_.delayRetries = 0;
_.loadComplete = false;
_.minimumInterval = 0;
_.soundId = 0;
_.streamId = 0;
_.timeLastPlayed = 0;
_.waitForLoadToComplete = false;
var Lcom_google_appinventor_components_runtime_Sound_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Sound', 311);
function Sound$1(this$0, val$tempPath){
  this.this$01 = this$0;
  this.val$tempPath2 = val$tempPath;
}

defineClass(314, 1, {}, Sound$1);
_.HandlePermissionResponse = function HandlePermissionResponse_2(permission, granted){
  granted?$Source_0(this.this$01, this.val$tempPath2):$run_1(new Form$4(this.this$01.form_0, this.this$01, 'Source', permission));
}
;
var Lcom_google_appinventor_components_runtime_Sound$1_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Sound/1', 314);
function Sound$2(this$0){
  this.this$01 = this$0;
}

defineClass(315, 1, {}, Sound$2);
_.run = function run_20(){
  if (this.this$01.loadComplete) {
    $playAndCheckResult(this.this$01);
  }
   else if (this.this$01.delayRetries > 0) {
    --this.this$01.delayRetries;
    $playWhenLoadComplete(this.this$01);
  }
   else {
    $dispatchErrorOccurredEvent(this.this$01.form_0, this.this$01.thisComponent, 'Play', 710);
  }
}
;
var Lcom_google_appinventor_components_runtime_Sound$2_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Sound/2', 315);
function $setOnloadCompleteListener(this$static, soundPool){
  $setOnLoadCompleteListener(soundPool, new Sound$OnLoadHelper$1(this$static));
}

function Sound$OnLoadHelper(this$0){
  this.this$01 = this$0;
}

defineClass(312, 1, {}, Sound$OnLoadHelper);
var Lcom_google_appinventor_components_runtime_Sound$OnLoadHelper_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Sound/OnLoadHelper', 312);
function Sound$OnLoadHelper$1(this$1){
  this.this$11 = this$1;
}

defineClass(313, 1, {}, Sound$OnLoadHelper$1);
var Lcom_google_appinventor_components_runtime_Sound$OnLoadHelper$1_2_classLit = createForClass('com.google.appinventor.components.runtime', 'Sound/OnLoadHelper/1', 313);
function $AfterGettingText(this$static, result, partial){
  dispatchEvent_0(this$static, 'AfterGettingText', result, ($clinit_Boolean() , partial?true:false));
}

function $GetText(this$static){
  var recognizer;
  if (!this$static.havePermission) {
    $run_6(new SpeechRecognizer$1(this$static, this$static));
    return;
  }
  dispatchEvent_0(this$static, 'BeforeGettingText');
  $addListener(this$static.speechRecognizerController, this$static);
  recognizer = this$static.speechRecognizerController.recognizer;
  recognizer && recognizer.start();
}

function $UseLegacy(this$static, useLegacy){
  this$static.useLegacy = useLegacy;
  !!this$static.speechRecognizerController && $stop_1(this$static.speechRecognizerController);
  useLegacy?(this$static.speechRecognizerController = new IntentBasedSpeechRecognizer):(this$static.speechRecognizerController = new ServiceBasedSpeechRecognizer);
}

function $onError(this$static, errorNumber){
  $dispatchErrorOccurredEvent(this$static.form_0, this$static, 'GetText', errorNumber);
}

function $onPartialResult(this$static, text_0){
  this$static.result = text_0;
  $AfterGettingText(this$static, this$static.result, true);
}

function $onResult_0(this$static, text_0){
  this$static.result = text_0;
  $AfterGettingText(this$static, this$static.result, false);
}

function SpeechRecognizer(container){
  AndroidNonvisibleComponent.call(this, container.$form());
  $registerForOnClear(container.$form(), this);
  this.result = '';
  this.recognizerIntent = new Intent_1;
  $putExtra_0(this.recognizerIntent, 'android.speech.extra.LANGUAGE_MODEL', 'free_form');
  $putExtra_1(this.recognizerIntent);
  $UseLegacy(this, this.useLegacy);
}

defineClass(317, 55, {14:1, 454:1}, SpeechRecognizer);
_.GetText = function GetText(){
  $GetText(this);
}
;
defineProperties(_, {Language:{'get':function Language(){
  return this.language_0;
}
}});
defineProperties(_, {Language:{'set':function Language_0(language){
  this.language_0 = language;
  language == null || language.length == 0?$removeExtra(this.recognizerIntent):$putExtra_0(this.recognizerIntent, 'android.speech.extra.LANGUAGE', language);
}
}});
defineProperties(_, {Result:{'get':function Result(){
  return this.result;
}
}});
_.Stop = function Stop_1(){
  !!this.speechRecognizerController && $stop_1(this.speechRecognizerController);
}
;
defineProperties(_, {UseLegacy:{'get':function UseLegacy(){
  return this.useLegacy;
}
}});
defineProperties(_, {UseLegacy:{'set':function UseLegacy_0(useLegacy){
  $UseLegacy(this, useLegacy);
}
}});
_.onClear = function onClear(){
  !!this.speechRecognizerController && $stop_1(this.speechRecognizerController);
  this.speechRecognizerController = null;
  this.recognizerIntent = null;
}
;
_.havePermission = false;
_.language_0 = '';
_.useLegacy = true;
var Lcom_google_appinventor_components_runtime_SpeechRecognizer_2_classLit = createForClass('com.google.appinventor.components.runtime', 'SpeechRecognizer', 317);
function $run_6(this$static){
  $askPermission(this$static.this$01.form_0, '', new SpeechRecognizer$1$1(this$static, this$static.val$me2));
}

function SpeechRecognizer$1(this$0, val$me){
  this.this$01 = this$0;
  this.val$me2 = val$me;
}

defineClass(318, 1, {}, SpeechRecognizer$1);
_.run = function run_21(){
  $run_6(this);
}
;
var Lcom_google_appinventor_components_runtime_SpeechRecognizer$1_2_classLit = createForClass('com.google.appinventor.components.runtime', 'SpeechRecognizer/1', 318);
function SpeechRecognizer$1$1(this$1, val$me){
  this.this$11 = this$1;
  this.val$me2 = val$me;
}

defineClass(319, 1, {}, SpeechRecognizer$1$1);
_.HandlePermissionResponse = function HandlePermissionResponse_3(permission, granted){
  if (granted) {
    this.val$me2.havePermission = true;
    $GetText(this.val$me2);
  }
   else {
    $run_1(new Form$4(this.this$11.this$01.form_0, this.val$me2, 'GetText', ''));
  }
}
;
var Lcom_google_appinventor_components_runtime_SpeechRecognizer$1$1_2_classLit = createForClass('com.google.appinventor.components.runtime', 'SpeechRecognizer/1/1', 319);
function TextBox(container){
  TextBoxBase.call(this, container, (container.$context() , new EditText));
  this.acceptsNumbersOnly = false;
  this.multiLine = false;
  this.readOnly = false;
  $setEnabled(this.view, true);
}

defineClass(322, 181, $intern_17, TextBox);
_.HideKeyboard = function HideKeyboard_0(){
  throwClassCastExceptionUnlessNull($getSystemService((this.container_0.$context() , 'input_method')));
  null.$_nullMethod();
}
;
defineProperties(_, {MultiLine:{'get':function MultiLine(){
  return this.multiLine;
}
}});
defineProperties(_, {MultiLine:{'set':function MultiLine_0(multiLine){
  this.multiLine = multiLine;
}
}});
defineProperties(_, {NumbersOnly:{'get':function NumbersOnly_1(){
  return this.acceptsNumbersOnly;
}
}});
defineProperties(_, {NumbersOnly:{'set':function NumbersOnly_2(acceptsNumbersOnly){
  this.acceptsNumbersOnly = acceptsNumbersOnly;
}
}});
defineProperties(_, {ReadOnly:{'get':function ReadOnly(){
  return this.readOnly;
}
}});
defineProperties(_, {ReadOnly:{'set':function ReadOnly_0(readOnly){
  this.readOnly = readOnly;
  $setEnabled(this.view, !readOnly);
}
}});
_.acceptsNumbersOnly = false;
_.multiLine = false;
_.readOnly = false;
var Lcom_google_appinventor_components_runtime_TextBox_2_classLit = createForClass('com.google.appinventor.components.runtime', 'TextBox', 322);
function $AfterSpeaking(this$static, result){
  dispatchEvent_0(this$static, 'AfterSpeaking', ($clinit_Boolean() , result?true:false));
}

function $Country(this$static, country){
  var locale;
  switch (country.length) {
    case 3:
      locale = ($clinit_LocaleUtil() , lookup_3(iso3Countries, country) != null?new Locale_0('', lookup_3(iso3Countries, country)):getDefault());
      this$static.country = $getISO3Country(locale);
      break;
    case 2:
      this$static.country = country.toUpperCase();
      this$static.iso2Country = this$static.country;
      return;
    default:locale = getDefault();
      this$static.country = $getCountry(locale);
  }
  this$static.iso2Country = $getCountry(locale);
}

function $Language(this$static, language){
  var locale;
  switch (language.length) {
    case 3:
      locale = ($clinit_LocaleUtil() , lookup_3(iso3Languages, language) != null?new Locale(lookup_3(iso3Languages, language)):getDefault());
      this$static.language_0 = locale.language_0;
      break;
    case 2:
      locale = new Locale(language);
      this$static.language_0 = locale.language_0;
      break;
    default:locale = getDefault();
      this$static.language_0 = locale.language_0;
  }
  this$static.iso2Language = locale.language_0;
}

function $Speak(this$static, message){
  var loc;
  dispatchEvent_0(this$static, 'BeforeSpeaking');
  loc = new Locale_0(this$static.iso2Language, this$static.iso2Country);
  $speak(this$static.tts, message, loc);
}

function $prepareLanguageAndCountryProperties(this$static){
  if (!this$static.isTtsPrepared) {
    $dispatchErrorOccurredEvent(this$static.form_0, this$static, 'TextToSpeech', 2701);
    $Speak(this$static, '');
  }
}

function TextToSpeech(container){
  var callback, useExternalLibrary, yailList, yailList0;
  AndroidNonvisibleComponent.call(this, container.$form());
  this.result = false;
  $Language(this, '');
  $Country(this, '');
  useExternalLibrary = __parseAndValidateInt('34') < 4;
  console.trace('TextToSpeech: ' + ('Using ' + (useExternalLibrary?'external':'internal') + ' TTS library.'));
  callback = new TextToSpeech$1(this);
  this.tts = useExternalLibrary?new ExternalTextToSpeech(container, callback):new InternalTextToSpeech((container.$context() , callback));
  $registerForOnStop(this.form_0, this);
  $registerForOnResume(this.form_0, this);
  $registerForOnDestroy(this.form_0, this);
  this.isTtsPrepared = false;
  new ArrayList;
  new ArrayList;
  this.allLanguages = (yailList0 = new YailList , yailList0);
  this.allCountries = (yailList = new YailList , yailList);
}

defineClass(320, 55, {14:1, 454:1, 129:1, 106:1, 128:1}, TextToSpeech);
defineProperties(_, {AvailableCountries:{'get':function AvailableCountries(){
  $prepareLanguageAndCountryProperties(this);
  return this.allCountries;
}
}});
defineProperties(_, {AvailableLanguages:{'get':function AvailableLanguages(){
  $prepareLanguageAndCountryProperties(this);
  return this.allLanguages;
}
}});
defineProperties(_, {Country:{'get':function Country(){
  return this.country;
}
}});
defineProperties(_, {Country:{'set':function Country_0(country){
  $Country(this, country);
}
}});
defineProperties(_, {Language:{'get':function Language_1(){
  return this.language_0;
}
}});
defineProperties(_, {Language:{'set':function Language_2(language){
  $Language(this, language);
}
}});
defineProperties(_, {Pitch:{'get':function Pitch(){
  return this.pitch_0;
}
}});
defineProperties(_, {Pitch:{'set':function Pitch_0(pitch){
  if (pitch < 0 || pitch > 2) {
    i_0('TextToSpeech', 'Pitch value should be between 0 and 2, but user specified: ' + pitch);
    return;
  }
  this.pitch_0 = pitch;
  $setPitch(this.tts, pitch == 0?$intern_20:pitch);
}
}});
defineProperties(_, {Result:{'get':function Result_0(){
  return this.result;
}
}});
_.Speak = function Speak(message){
  $Speak(this, message);
}
;
defineProperties(_, {SpeechRate:{'get':function SpeechRate(){
  return this.speechRate;
}
}});
defineProperties(_, {SpeechRate:{'set':function SpeechRate_0(speechRate){
  if (speechRate < 0 || speechRate > 2) {
    i_0('TextToSpeech', 'speechRate value should be between 0 and 2, but user specified: ' + speechRate);
    return;
  }
  this.speechRate = speechRate;
  $setSpeechRate(this.tts, speechRate == 0?$intern_20:speechRate);
}
}});
_.Stop = function Stop_2(){
  $stop_2();
  dispatchEvent_0(this, 'AfterSpeaking', ($clinit_Boolean() , false));
}
;
_.onClear = function onClear_0(){
  $stop_2();
}
;
_.onDestroy = function onDestroy_5(){
  $stop_2();
}
;
_.onResume = function onResume_5(){
}
;
_.onStop = function onStop_5(){
  $stop_2();
}
;
_.isTtsPrepared = false;
_.pitch_0 = 1;
_.result = false;
_.speechRate = 1;
var Lcom_google_appinventor_components_runtime_TextToSpeech_2_classLit = createForClass('com.google.appinventor.components.runtime', 'TextToSpeech', 320);
function TextToSpeech$1(this$0){
  this.this$01 = this$0;
}

defineClass(321, 1, {}, TextToSpeech$1);
_.onFailure = function onFailure(){
  this.this$01.result = false;
  $AfterSpeaking(this.this$01, false);
}
;
_.onSuccess = function onSuccess(){
  this.this$01.result = true;
  $AfterSpeaking(this.this$01, true);
}
;
var Lcom_google_appinventor_components_runtime_TextToSpeech$1_2_classLit = createForClass('com.google.appinventor.components.runtime', 'TextToSpeech/1', 321);
function $setApikey(this$static, apiKey){
  this$static.buffer_0['apikey'] = apiKey;
  return this$static;
}

function $setModel(this$static, model){
  this$static.buffer_0['model'] = model;
  return this$static;
}

function $setProvider(this$static, provider){
  this$static.buffer_0['provider'] = provider;
  return this$static;
}

function $setQuestion(this$static, question){
  this$static.buffer_0['question'] = question;
  return this$static;
}

function $setSystem(this$static, system){
  this$static.buffer_0['system'] = system;
  return this$static;
}

function $setToken(this$static, token){
  this$static.buffer_0['token'] = token;
  return this$static;
}

function $setUuid(this$static, uuid){
  this$static.buffer_0['uuid'] = uuid;
  return this$static;
}

function ChatBotToken$request$Builder(){
  this.buffer_0 = {};
}

defineClass(414, 1, {}, ChatBotToken$request$Builder);
var Lcom_google_appinventor_components_runtime_chatbot_ChatBotToken$request$Builder_2_classLit = createForClass('com.google.appinventor.components.runtime.chatbot', 'ChatBotToken/request/Builder', 414);
function RuntimeError(message){
  RuntimeException_0.call(this, message);
}

defineClass(165, 17, $intern_4);
var Lcom_google_appinventor_components_runtime_errors_RuntimeError_2_classLit = createForClass('com.google.appinventor.components.runtime.errors', 'RuntimeError', 165);
function IllegalArgumentError(msg){
  RuntimeError.call(this, msg);
}

defineClass(393, 165, $intern_4, IllegalArgumentError);
var Lcom_google_appinventor_components_runtime_errors_IllegalArgumentError_2_classLit = createForClass('com.google.appinventor.components.runtime.errors', 'IllegalArgumentError', 393);
function StopBlocksExecution(){
  RuntimeException.call(this);
}

defineClass(114, 17, {114:1, 3:1, 8:1, 7:1}, StopBlocksExecution);
var Lcom_google_appinventor_components_runtime_errors_StopBlocksExecution_2_classLit = createForClass('com.google.appinventor.components.runtime.errors', 'StopBlocksExecution', 114);
function YailRuntimeError(message){
  RuntimeError.call(this, message);
}

defineClass(105, 165, $intern_4, YailRuntimeError);
var Lcom_google_appinventor_components_runtime_errors_YailRuntimeError_2_classLit = createForClass('com.google.appinventor.components.runtime.errors', 'YailRuntimeError', 105);
function $setApikey_0(this$static, apikey){
  this$static.buffer_0['apikey'] = apikey;
  return this$static;
}

function $setOperation(this$static){
  $setValue(this$static, 'operation', valueOf(0));
  return this$static;
}

function $setPrompt(this$static, prompt_0){
  this$static.buffer_0['prompt'] = prompt_0;
  return this$static;
}

function $setSize(this$static, size_0){
  this$static.buffer_0['size'] = size_0;
  return this$static;
}

function $setToken_0(this$static, token){
  this$static.buffer_0['token'] = token;
  return this$static;
}

function $setValue(this$static, key, value_0){
  this$static.buffer_0[key] = value_0;
}

function ImageBotToken$request$Builder(){
  this.buffer_0 = {};
}

defineClass(415, 1, {}, ImageBotToken$request$Builder);
var Lcom_google_appinventor_components_runtime_imagebot_ImageBotToken$request$Builder_2_classLit = createForClass('com.google.appinventor.components.runtime.imagebot', 'ImageBotToken/request/Builder', 415);
function $setHorizontalAlignment(this$static, alignment){
  switch (alignment.ordinal_0) {
    case 0:
      $setHorizontalGravity_0(this$static.viewLayout, 3);
      break;
    case 1:
      $setHorizontalGravity_0(this$static.viewLayout, 1);
      break;
    case 2:
      $setHorizontalGravity_0(this$static.viewLayout, 5);
      break;
    default:throw toJs(new IllegalArgumentException_0('Bad value to setHorizontalAlignment: ' + alignment));
  }
}

function $setVerticalAlignment(this$static, alignment){
  switch (alignment.ordinal_0) {
    case 0:
      $setVerticalGravity_0(this$static.viewLayout, 48);
      break;
    case 1:
      $setVerticalGravity_0(this$static.viewLayout, 16);
      break;
    case 2:
      $setVerticalGravity_0(this$static.viewLayout, 80);
      break;
    default:throw toJs(new IllegalArgumentException_0('Bad value to setVerticalAlignment: ' + alignment));
  }
}

function AlignmentUtil(viewLayout){
  this.viewLayout = viewLayout;
}

defineClass(257, 1, {}, AlignmentUtil);
var Lcom_google_appinventor_components_runtime_util_AlignmentUtil_2_classLit = createForClass('com.google.appinventor.components.runtime.util', 'AlignmentUtil', 257);
function ApplyAnimation(view, animation){
  $equals(animation, 'ScrollRightSlow')?undefined:$equals(animation, 'ScrollRight')?undefined:$equals(animation, 'ScrollRightFast')?undefined:$equals(animation, 'ScrollLeftSlow')?undefined:$equals(animation, 'ScrollLeft')?undefined:$equals(animation, 'ScrollLeftFast')?undefined:$equals(animation, 'Stop') && (view.element.style['animation'] = 'none' , undefined);
}

function ApplyCloseScreenAnimation(animType){
  $clinit_ScreenAnimation();
  castTo($getStringValue(lookup_0, animType), 34);
}

function ApplyOpenScreenAnimation(animType){
  $clinit_ScreenAnimation();
  castTo($getStringValue(lookup_0, animType), 34);
}

function runAsynchronously(call_0){
  setTimeout(function(){
    call_0.run();
  }
  , 0);
}

function $clinit_Base58Util(){
  var n, charArr;
  $clinit_Base58Util = emptyMethod;
  var i;
  ALPHABET = (n = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'.length , charArr = initUnidimensionalArray(C_classLit, $intern_11, 18, n, 15, 1) , $getChars0(0, n, charArr, 0) , charArr);
  INDEXES = initUnidimensionalArray(I_classLit, $intern_11, 18, 128, 15, 1);
  fill(INDEXES);
  for (i = 0; i < ALPHABET.length; i++) {
    INDEXES[ALPHABET[i]] = i;
  }
}

function copyOfRange(original, from, to){
  var copy, newLength;
  newLength = to - from;
  if (newLength < 0)
    throw toJs(new IllegalArgumentException_0(from + ' > ' + to));
  copy = initUnidimensionalArray(B_classLit, $intern_11, 18, newLength, 15, 1);
  arraycopy(original, from, copy, 0, $wnd.Math.min(original.length - from, newLength));
  return copy;
}

function decode(input_0){
  $clinit_Base58Util();
  var c, decoded, digit, i, input58, inputStart, outputStart, zeros;
  if (input_0.length == 0) {
    return initUnidimensionalArray(B_classLit, $intern_11, 18, 0, 15, 1);
  }
  input58 = initUnidimensionalArray(B_classLit, $intern_11, 18, input_0.length, 15, 1);
  for (i = 0; i < input_0.length; ++i) {
    c = input_0.charCodeAt(i);
    digit = c < 128?INDEXES[c]:-1;
    if (digit < 0) {
      throw toJs(new IOException('Illegal character ' + String.fromCharCode(c) + ' at position ' + i));
    }
    input58[i] = digit << 24 >> 24;
  }
  zeros = 0;
  while (zeros < input58.length && input58[zeros] == 0) {
    ++zeros;
  }
  decoded = initUnidimensionalArray(B_classLit, $intern_11, 18, input_0.length, 15, 1);
  outputStart = decoded.length;
  for (inputStart = zeros; inputStart < input58.length;) {
    decoded[--outputStart] = divmod(input58, inputStart);
    input58[inputStart] == 0 && ++inputStart;
  }
  while (outputStart < decoded.length && decoded[outputStart] == 0) {
    ++outputStart;
  }
  return copyOfRange(decoded, outputStart - zeros, decoded.length);
}

function divmod(number, firstDigit){
  var digit, i, remainder, temp;
  remainder = 0;
  for (i = firstDigit; i < number.length; i++) {
    digit = number[i] & 255;
    temp = remainder * 58 + digit;
    number[i] = (temp / 256 | 0) << 24 >> 24;
    remainder = temp % 256;
  }
  return remainder << 24 >> 24;
}

var ALPHABET, INDEXES;
function ConvertDuration(duration, intervalKind){
  switch (intervalKind) {
    default:throw toJs(new IllegalArgumentException_0('illegal date/time interval kind in function Duration()'));
    case 3:
      return div(div(div(div(div(duration, $intern_21), 60), 60), 24), 7);
    case 5:
      return div(div(div(div(duration, $intern_21), 60), 60), 24);
    case 11:
      return div(div(div(duration, $intern_21), 60), 60);
    case 12:
      return div(div(duration, $intern_21), 60);
    case 13:
      return div(duration, $intern_21);
  }
}

function DateAdd(intervalKind){
  switch (intervalKind) {
    default:throw toJs(new IllegalArgumentException_0('illegal date/time interval kind in function DateAdd()'));
    case 1:
    case 2:
    case 5:
    case 3:
    case 11:
    case 12:
    case 13:
  }
}

function DateInstant(year, month, day){
  var date, day_str, month_str, year_str;
  year_str = '' + year;
  month_str = '' + month;
  day_str = '' + day;
  month < 10 && (month_str = '0' + month_str);
  day < 10 && (day_str = '0' + day_str);
  date = month_str + '/' + day_str + '/' + year_str;
  return DateValue(date);
}

function DateValue(value_0){
  var date;
  date = new GregorianCalendar;
  $setTime(date, tryParseDate(value_0));
  return date;
}

function tryParseDate(value_0){
  var format$index, format$max, formats;
  formats = stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_5, 2, 6, ['MM/dd/yyyy hh:mm:ss a', 'MM/dd/yyyy HH:mm:ss', 'MM/dd/yyyy hh:mm a', 'MM/dd/yyyy HH:mm', 'MM/dd/yyyy', 'hh:mm:ss a', 'HH:mm:ss', 'hh:mm a', 'HH:mm']);
  for (format$max = formats.length; 0 < format$max; ++format$index) {
    return new Date(value_0);
  }
  throw toJs(new IllegalArgumentException_0('illegal date/time format in function DateValue()'));
}

function elements_0(itemList){
  var i, objects;
  objects = initUnidimensionalArray(Ljava_lang_String_2_classLit, $intern_5, 2, 0, 6, 1);
  for (i = 0; i < objects.length; i++) {
    if (objects[i] == null) {
      throw toJs(new YailRuntimeError('Items passed to ListPicker must be Strings'));
    }
  }
  return itemList;
}

function selectionIndex(index_0, items){
  return index_0 <= 0 || index_0 > items.length - 1?0:index_0;
}

function setSelectedIndexFromValue(value_0, items){
  var i;
  for (i = 0; i < items.length - 1; i++) {
    if ($equals(toStringSimple(items.contents[i]), value_0)) {
      return i + 1;
    }
  }
  return 0;
}

function setSelectionFromIndex(index_0, items){
  if (index_0 == 0 || index_0 > items.length - 1) {
    return '';
  }
  return toStringSimple(items.contents[index_0 - 1]);
}

function $clinit_ErrorMessages(){
  $clinit_ErrorMessages = emptyMethod;
  errorMessages = new HashMap;
  $put_1(errorMessages, valueOf(0), 'Try Again.');
  $put_1(errorMessages, valueOf(1), 'Warning: This app contains functionality that does not work on this phone: picking an EmailAddress.');
  $put_1(errorMessages, valueOf(2), 'Warning: This app contains functionality that does not work on this phone: the EmailPicker component.');
  $put_1(errorMessages, valueOf(3), 'Warning: This app contains functionality that does not work on this phone: the FusiontablesControl component.');
  $put_1(errorMessages, valueOf(4), 'Warning: This app contains functionality that does not work on this phone: using cookies in the Web component.');
  $put_1(errorMessages, valueOf(5), 'Warning: This app contains functionality that does not work on this phone: Wi-Fi peer-to-peer connectivity.');
  $put_1(errorMessages, valueOf(101), 'Unable to find latitude from %s.');
  $put_1(errorMessages, valueOf(102), 'Unable to find longitude from %s.');
  $put_1(errorMessages, valueOf(103), 'Location Permission was Denied.');
  $put_1(errorMessages, valueOf(201), 'The camera did not return an image.');
  $put_1(errorMessages, valueOf(301), 'Twitter no longer supports this form of Login. Use the Authorize call instead.');
  $put_1(errorMessages, valueOf(302), 'The ConsumerKey and ConsumerSecret properties must be set in order to authorize access for Twitter. Please obtain a Comsumer Key and Consumer Secret specific to your app from http://twitter.com/oauth_clients/new');
  $put_1(errorMessages, valueOf(303), 'Twitter error: %s');
  $put_1(errorMessages, valueOf(304), 'Unable to get access token: %s');
  $put_1(errorMessages, valueOf(305), 'Twitter authorization failed');
  $put_1(errorMessages, valueOf(306), 'SetStatus failed. %s');
  $put_1(errorMessages, valueOf(307), 'RequestMentions failed. %s');
  $put_1(errorMessages, valueOf(308), 'RequestFollowers failed. %s');
  $put_1(errorMessages, valueOf(309), 'RequestDirectMessages failed. %s');
  $put_1(errorMessages, valueOf(310), 'DirectMessage failed. %s');
  $put_1(errorMessages, valueOf(311), 'Follow failed. %s');
  $put_1(errorMessages, valueOf(312), 'StopFollowing failed. %s');
  $put_1(errorMessages, valueOf(313), 'Twitter RequestFriendTimeline failed: %s');
  $put_1(errorMessages, valueOf(314), 'Twitter search failed.');
  $put_1(errorMessages, valueOf(315), 'Invalid Path to Image; Update will not be sent.');
  $put_1(errorMessages, valueOf(401), 'The Bluetooth property has not been set.');
  $put_1(errorMessages, valueOf(402), 'Not connected to a robot.');
  $put_1(errorMessages, valueOf(403), 'Unable to receive return package. Has the robot gone to sleep?');
  $put_1(errorMessages, valueOf(404), 'Error code received from robot: %s.');
  $put_1(errorMessages, valueOf(405), 'Invalid program name.');
  $put_1(errorMessages, valueOf(406), 'Invalid file name.');
  $put_1(errorMessages, valueOf(407), 'The NXT does not have a motor port labeled %s.');
  $put_1(errorMessages, valueOf(408), 'The NXT does not have a sensor port labeled %s.');
  $put_1(errorMessages, valueOf(409), 'The NXT does not have a mailbox number %s.');
  $put_1(errorMessages, valueOf(410), 'The NXT only accepts messages up to 58 characters.');
  $put_1(errorMessages, valueOf(411), 'The data is too large; it must be 16 bytes or less.');
  $put_1(errorMessages, valueOf(412), 'Could not decode element %s as an integer.');
  $put_1(errorMessages, valueOf(413), 'Could not fit element %s into 1 byte.');
  $put_1(errorMessages, valueOf(414), 'Invalid source argument.');
  $put_1(errorMessages, valueOf(415), 'Invalid destination argument.');
  $put_1(errorMessages, valueOf(416), 'Unable to download file to robot: %s');
  $put_1(errorMessages, valueOf(417), 'Cannot detect color when the DetectColor property is set to False.');
  $put_1(errorMessages, valueOf(418), 'Cannot detect light level when the DetectColor property is set to True.');
  $put_1(errorMessages, valueOf(419), 'The GenerateColor property is limited to None, Red, Green, or Blue.');
  $put_1(errorMessages, valueOf(420), '%d is an invalid NXT motor mode.');
  $put_1(errorMessages, valueOf(421), '%d is an invalid NXT motor regulation mode.');
  $put_1(errorMessages, valueOf(422), '%d is an invalid NXT sensor type.');
  $put_1(errorMessages, valueOf(423), '%d is an invalid NXT sensor mode.');
  $put_1(errorMessages, valueOf(3100), 'The Bluetooth property has not been set.');
  $put_1(errorMessages, valueOf(3101), 'Cannot connect to an EV3 robot. Has the robot gone to sleep?');
  $put_1(errorMessages, valueOf(3102), 'Unable to receive a reply or the reply cannot be understood.');
  $put_1(errorMessages, valueOf(3103), 'Illegal argument: %s');
  $put_1(errorMessages, valueOf(3104), 'Cannot understant motor port: %s');
  $put_1(errorMessages, valueOf(3105), 'Cannot understant sensor port: %s');
  $put_1(errorMessages, valueOf(501), 'Bluetooth is not available.');
  $put_1(errorMessages, valueOf(502), 'Bluetooth is not available.');
  $put_1(errorMessages, valueOf(503), 'The specified address is not a valid Bluetooth MAC address.');
  $put_1(errorMessages, valueOf(504), 'The specified address is not a paired Bluetooth device.');
  $put_1(errorMessages, valueOf(505), 'The specified address is not the required class of device.');
  $put_1(errorMessages, valueOf(506), 'The UUID "%s" is not formatted correctly.');
  $put_1(errorMessages, valueOf(507), 'Unable to connect. Is the device turned on?');
  $put_1(errorMessages, valueOf(508), 'Unable to listen for a connection from a bluetooth device.');
  $put_1(errorMessages, valueOf(509), 'Unable to accept a connection from a bluetooth device.');
  $put_1(errorMessages, valueOf(510), 'Could not decode "%s" as an integer.');
  $put_1(errorMessages, valueOf(511), 'Could not fit "%s" into 1 byte.');
  $put_1(errorMessages, valueOf(512), 'Could not fit "%s" into %s bytes.');
  $put_1(errorMessages, valueOf(513), 'Could not decode element %s as an integer.');
  $put_1(errorMessages, valueOf(514), 'Could not fit element %s into 1 byte.');
  $put_1(errorMessages, valueOf(515), 'Not connected to a Bluetooth device.');
  $put_1(errorMessages, valueOf(516), 'Unable to write: %s');
  $put_1(errorMessages, valueOf(517), 'Unable to read: %s');
  $put_1(errorMessages, valueOf(518), 'End of stream has been reached.');
  $put_1(errorMessages, valueOf(519), 'The encoding %s is not supported.');
  $put_1(errorMessages, valueOf(601), 'No corresponding activity was found.');
  $put_1(errorMessages, valueOf(602), 'No Action information in ActivityStarter was found.');
  $put_1(errorMessages, valueOf(701), 'Unable to load %s.');
  $put_1(errorMessages, valueOf(702), 'Unable to prepare %s.');
  $put_1(errorMessages, valueOf(703), 'Unable to play %s.');
  $put_1(errorMessages, valueOf(704), 'External storage is available but read-only.');
  $put_1(errorMessages, valueOf(705), 'External storage is not available.');
  $put_1(errorMessages, valueOf(706), 'Image file name must end in ".jpg", ".jpeg", or ".png".');
  $put_1(errorMessages, valueOf(707), 'Cannot open file %s.');
  $put_1(errorMessages, valueOf(708), 'Got file error: %s.');
  $put_1(errorMessages, valueOf(709), 'Unable to grant exclusive lock of audio output stream to %s.');
  $put_1(errorMessages, valueOf(710), 'The sound is not ready to play: %s.');
  $put_1(errorMessages, valueOf(711), 'Not Enough Memory to load: %s.');
  $put_1(errorMessages, valueOf(712), 'Invalid volume: %s. Volume must be set to a number between 0 and 100.');
  $put_1(errorMessages, valueOf(801), 'An unexpected error occurred while recording sound.');
  $put_1(errorMessages, valueOf(802), 'Cannot start recording: %s');
  $put_1(errorMessages, valueOf(803), 'Stop() called when not recording.');
  $put_1(errorMessages, valueOf(804), 'Maximum sound recording duration was reached.');
  $put_1(errorMessages, valueOf(805), 'Maximum sound recording size was reached.');
  $put_1(errorMessages, valueOf(806), 'RECORD_AUDIO permission denied');
  $put_1(errorMessages, valueOf(901), 'The specified screen orientation is not valid: %s');
  $put_1(errorMessages, valueOf(902), 'Screen not found: %s');
  $put_1(errorMessages, valueOf(903), 'Bad value received from other screen: %s');
  $put_1(errorMessages, valueOf(904), 'Bad value for sending to other screen: %s');
  $put_1(errorMessages, valueOf(905), 'Bad value for screen open/close animation: %s');
  $put_1(errorMessages, valueOf(906), 'No Focusable View Found');
  $put_1(errorMessages, valueOf(907), 'ActionBar is not supported on this device.');
  $put_1(errorMessages, valueOf(908), 'The permission %s has been denied. Please enable it in the Settings app.');
  $put_1(errorMessages, valueOf(909), 'Uncaught exception on %s thread: %s');
  $put_1(errorMessages, valueOf(1001), 'Error getting Canvas contents to save');
  $put_1(errorMessages, valueOf(1002), 'Canvas width cannot be set to non-positive number');
  $put_1(errorMessages, valueOf(1003), 'Canvas height cannot be set to non-positive number');
  $put_1(errorMessages, valueOf(1004), 'Canvas cannot draw the shape with a bad point list');
  $put_1(errorMessages, valueOf(1101), 'Unable to get a response with the specified URL: %s');
  $put_1(errorMessages, valueOf(1102), 'The encoding %s is not supported.');
  $put_1(errorMessages, valueOf(1103), 'Unable to complete the given request with the text "%s" with the specified URL: %s');
  $put_1(errorMessages, valueOf(1104), 'Unable to complete the given request with the file "%s" with the specified URL %s.');
  $put_1(errorMessages, valueOf(1105), 'Unable to decode the JSON text: %s');
  $put_1(errorMessages, valueOf(1106), 'Unable to decode the HTML text: %s');
  $put_1(errorMessages, valueOf(1115), 'Unable to decode the XML text: %s');
  $put_1(errorMessages, valueOf(1109), 'The specified URL is not valid: %s');
  $put_1(errorMessages, valueOf(1110), 'The specified request headers are not valid: element %s is not a list');
  $put_1(errorMessages, valueOf(1111), 'The specified request headers are not valid: element %s does not contain two elements');
  $put_1(errorMessages, valueOf(1112), 'Unable to build request data: element %s is not a list');
  $put_1(errorMessages, valueOf(1113), 'Unable to build request data: element %s does not contain two elements');
  $put_1(errorMessages, valueOf(1114), 'Unable to delete a resource with the specified URL: %s');
  $put_1(errorMessages, valueOf(1117), 'Took longer then timeout period to receive data from the URL: %s');
  $put_1(errorMessages, valueOf(1118), 'Unable to encode as JSON the object %s');
  $put_1(errorMessages, valueOf(1107), 'The software used in this app cannot extract contacts from this type of phone.');
  $put_1(errorMessages, valueOf(1108), 'To pick contacts, pick them directly, without using search.');
  $put_1(errorMessages, valueOf(1116), 'READ_CONTACTS Permission was denied.');
  $put_1(errorMessages, valueOf(1201), 'The camcorder did not return a clip.');
  $put_1(errorMessages, valueOf(1301), 'Cannot start fullscreen mode.');
  $put_1(errorMessages, valueOf(1302), 'Cannot exit fullscreen mode.');
  $put_1(errorMessages, valueOf(1303), 'Fullscreen mode not supported on this version of Android.');
  $put_1(errorMessages, valueOf(1401), 'The value -- %s -- provided for HorizontalAlignment was bad.  The only legal values are 1, 2, or 3.');
  $put_1(errorMessages, valueOf(1402), 'The value -- %s -- provided for VerticalAlignment was bad.  The only legal values are 1, 2, or 3.');
  $put_1(errorMessages, valueOf(1501), 'Your device does not have a scanning application installed.');
  $put_1(errorMessages, valueOf(1601), 'Unable to save image: %s');
  $put_1(errorMessages, valueOf(1602), 'Unable to copy selected media: %s');
  $put_1(errorMessages, valueOf(202), 'Permission to use the Camera denied.');
  $put_1(errorMessages, valueOf(1701), 'Text Receiving should be either 1, 2 or 3.');
  $put_1(errorMessages, valueOf(1702), 'You do not have SEND_SMS permission');
  $put_1(errorMessages, valueOf(1703), 'You do not have RECEIVE_SMS permission');
  $put_1(errorMessages, valueOf(1801), 'Security Error Receiving Blocks from Browser.');
  $put_1(errorMessages, valueOf(1901), "The value -- %s -- provided for AccelerometerSensor's sensitivity was bad. The only legal values are 1, 2, or 3.");
  $put_1(errorMessages, valueOf(2001), 'The File %s could not be found on your device.');
  $put_1(errorMessages, valueOf(2101), 'The file %s could not be found');
  $put_1(errorMessages, valueOf(2102), 'The file %s could not be opened');
  $put_1(errorMessages, valueOf(2103), 'The file %s could not be created');
  $put_1(errorMessages, valueOf(2104), 'Cannot write to file %s');
  $put_1(errorMessages, valueOf(2105), 'Cannot delete asset file at %s');
  $put_1(errorMessages, valueOf(2106), 'Cannot write asset file at %s');
  $put_1(errorMessages, valueOf(2107), 'Cannot delete file at %s');
  $put_1(errorMessages, valueOf(2108), 'Cannot create directory at %s');
  $put_1(errorMessages, valueOf(2109), 'File already exists at %s');
  $put_1(errorMessages, valueOf(2110), 'The directory %s could not be found');
  $put_1(errorMessages, valueOf(2111), 'The path at %s is not a directory');
  $put_1(errorMessages, valueOf(2112), 'Cannot list directory at %s');
  $put_1(errorMessages, valueOf(2113), 'Cannot remove directory at %s');
  $put_1(errorMessages, valueOf(2201), 'Missing API key for the Yandex.Translate service.');
  $put_1(errorMessages, valueOf(2202), 'The translation service is not available; Please try again later.');
  $put_1(errorMessages, valueOf(2203), 'The response from the Yandex.Translate service cannot be parsed; Please try again later.');
  $put_1(errorMessages, valueOf(2301), 'The hour must be set to a value between 0 and 23.');
  $put_1(errorMessages, valueOf(2302), 'The minute must be set to a value between 0 and 59.');
  $put_1(errorMessages, valueOf(2401), 'The date you entered is invalid.');
  $put_1(errorMessages, valueOf(2501), 'SSL Connection could not complete.');
  $put_1(errorMessages, valueOf(2601), 'Fusion tables returned an error. The query was: %s. The response was: %s');
  $put_1(errorMessages, valueOf(2701), 'TextToSpeech is not yet ready to perform this operation');
  $put_1(errorMessages, valueOf(2801), 'Percent values should be between 0 and 100.');
  $put_1(errorMessages, valueOf(3001), 'The version of Android on this device does not support image rotation.');
  $put_1(errorMessages, valueOf(3200), 'Trying to divide %s by 0.  The result might not be valid.');
  $put_1(errorMessages, valueOf(3201), 'Index %d out of bounds in list %s.');
  $put_1(errorMessages, valueOf(3202), 'Expected a number for an index, but got "%s" instead.');
  $put_1(errorMessages, valueOf(3203), 'Expected a list or dictionary, but found a %s when walking path.');
  $put_1(errorMessages, valueOf(3300), 'Error %d in extension %s: %s');
  $put_1(errorMessages, valueOf(3401), 'Need at least 2 points for a LineString. Got only %1$d.');
  $put_1(errorMessages, valueOf(3402), 'Parse error attempting to create LineString: %1$s.');
  $put_1(errorMessages, valueOf(3403), 'Too few fields in point. Expected 2, got %2$d.');
  $put_1(errorMessages, valueOf(3404), 'Parse error attempting to create Polygon: %1$s.');
  $put_1(errorMessages, valueOf(3405), 'Invalid value for point (%1$s, %2$s).');
  $put_1(errorMessages, valueOf(3406), 'Invalid value for point at index %1$d (%2$s, %3$s).');
  $put_1(errorMessages, valueOf(3407), 'Invalid type %2$s at index %1$d. Expected %3$s.');
  $put_1(errorMessages, valueOf(3408), 'Invalid number of values in point at index %1$d. Expected %2$d but found %3$d.');
  $put_1(errorMessages, valueOf(3409), 'Invalid number of values in point. Expected %1$d but found %2$d.');
  $put_1(errorMessages, valueOf(3410), 'Invalid type %1$s. Expected %2$s.');
  $put_1(errorMessages, valueOf(3411), 'Unable to parse GeoJSON content for the reason: %1$s.');
  $put_1(errorMessages, valueOf(3412), 'Unable to save Map due to an internal exception: %1$s.');
  $put_1(errorMessages, valueOf(3413), 'Latitude %1$f was not in the expected range [-90, 90].');
  $put_1(errorMessages, valueOf(3414), 'Longitude %1$f was not in the expected range [-180, 180].');
  $put_1(errorMessages, valueOf(3415), 'Unable to create a tile cache for maps.');
  $put_1(errorMessages, valueOf(3416), 'Invalid value %1$d given for AnchorVertical. Valid settings are 1, 2, or 3.');
  $put_1(errorMessages, valueOf(3417), 'Invalid value %1$d given for AnchorHorizontal. Valid settings are 1, 2, or 3.');
  $put_1(errorMessages, valueOf(3418), 'Invalid latitude %2$s in point at index %1$d. Expected a value between [-90, 90].');
  $put_1(errorMessages, valueOf(3419), 'Invalid longitude %2$s in point at index %1$d. Expected a value between [-180, 180].');
  $put_1(errorMessages, valueOf(3420), 'Expected an array of values at index %1$d, but got %2$s.');
  $put_1(errorMessages, valueOf(3421), 'Invalid unit system %1$d given to ScaleUnits. Expected either 1 or 2.');
  $put_1(errorMessages, valueOf(3501), 'You do not have permission to make phone calls.');
  $put_1(errorMessages, valueOf(3601), 'Unable to launch the package installer for %1$s.');
  $put_1(errorMessages, valueOf(3700), 'Invalid value %1$d given for ARConfigurationType.  Valid settings are 1, 2, or 3.');
  $put_1(errorMessages, valueOf(3801), 'Audio Recording Error');
  $put_1(errorMessages, valueOf(3802), 'Client Side Error');
  $put_1(errorMessages, valueOf(3803), 'Insufficient Permissions');
  $put_1(errorMessages, valueOf(3804), 'Network Error');
  $put_1(errorMessages, valueOf(3805), 'Network Timeout');
  $put_1(errorMessages, valueOf(3806), 'No Match');
  $put_1(errorMessages, valueOf(3807), 'RecognitionService Busy');
  $put_1(errorMessages, valueOf(3808), 'Error From Server');
  $put_1(errorMessages, valueOf(3809), 'No Speech Input');
  $put_1(errorMessages, valueOf(3901), 'Serial was not initialized');
  $put_1(errorMessages, valueOf(3902), 'Error writing data to serial');
  $put_1(errorMessages, valueOf(4001), 'No api key provided');
  $put_1(errorMessages, valueOf(4002), 'Unable to request directions. Reason: %s');
  $put_1(errorMessages, valueOf(4003), 'Routing service failed with status %d %s');
  $put_1(errorMessages, valueOf(4004), 'No route returned by the routing service.');
  $put_1(errorMessages, valueOf(4101), 'Invalid Chart Entry Value(s): %1$s, %2$s');
  $put_1(errorMessages, valueOf(4102), 'Undefined value was present in Chart Entry');
  $put_1(errorMessages, valueOf(4103), 'Chart entry did not contain enough values; Expected %1$d, but was %2$d');
  $put_1(errorMessages, valueOf(4104), 'Invalid Chart Data color parameter specified: %1$s');
  $put_1(errorMessages, valueOf(4200), 'Error from the ChatBot code %1$d %2$s');
  $put_1(errorMessages, valueOf(4300), 'Error from the ImageBot code %1$d %2$s');
  $put_1(errorMessages, valueOf(4401), 'Error in Spreadsheet: %1$s');
  $put_1(errorMessages, valueOf(4501), 'No URI returned to FilePicker');
  $put_1(errorMessages, valueOf(4601), 'The index %d is out of bounds for the list view.');
}

function formatMessage(errorNumber){
  $clinit_ErrorMessages();
  var format;
  format = castToString($get(errorMessages, valueOf(errorNumber)));
  return format;
}

var errorMessages;
function $setPitch(this$static, pitch){
  this$static.pitch_0 = pitch;
}

function $setSpeechRate(this$static, speechRate){
  this$static.rate_0 = speechRate;
}

function $speak(this$static, message, loc){
  if ($wnd.speechSynthesis) {
    var utterance = new $wnd.SpeechSynthesisUtterance(message);
    utterance.lang = loc.toString();
    utterance.pitch = this$static.pitch_0;
    utterance.rate = this$static.rate_0;
    utterance.onend = function(event_0){
      this.callback != null && this.callback.onSuccess();
    }
    .bind(this$static);
    utterance.onerror = function(event_0){
      this.callback != null && this.callback.onFailure();
    }
    .bind(this$static);
    $wnd.speechSynthesis.speak(utterance);
  }
}

function $stop_2(){
  $wnd.speechSynthesis && $wnd.speechSynthesis.speaking && $wnd.speechSynthesis.cancel();
}

function InternalTextToSpeech(callback){
  this.callback = callback;
}

defineClass(185, 1, {}, InternalTextToSpeech);
_.pitch_0 = 1;
_.rate_0 = 1;
var Lcom_google_appinventor_components_runtime_util_InternalTextToSpeech_2_classLit = createForClass('com.google.appinventor.components.runtime.util', 'InternalTextToSpeech', 185);
function ExternalTextToSpeech(container, callback){
  InternalTextToSpeech.call(this, (container.$form() , callback));
}

defineClass(381, 185, {}, ExternalTextToSpeech);
var Lcom_google_appinventor_components_runtime_util_ExternalTextToSpeech_2_classLit = createForClass('com.google.appinventor.components.runtime.util', 'ExternalTextToSpeech', 381);
function resolveFileName(fileName, scope_0){
  var path;
  if ($equals(fileName.substr(0, 2), '//')) {
    path = new File_1($substring('file:///android_asset/' + fileName.substr(2), 7));
  }
   else if ($equals(fileName.substr(0, 8), 'content:')) {
    return fileName;
  }
   else 
    scope_0 == ($clinit_FileScope() , App)?(path = new File_0(new File_1('/storage/emulated/0/Android/data/edu.mit.appinventor.aicompanion3/files/'), fileName)):scope_0 == Asset?(path = new File_1(('file:///android_asset/' + fileName).substr(7))):scope_0 == Cache_0?(path = new File_1(('file://' + (new File_0(null, fileName)).path).substr(7))):(scope_0 == Legacy || !scope_0) && $equals(fileName.substr(0, 1), '/')?(path = new File_0(new File_1('/storage/emulated/0'), fileName.substr(1))):scope_0 == Private?(path = new File_1(('file://' + (new File_0(null, fileName)).path).substr(7))):scope_0 == Shared?(path = new File_1(new File_1('/storage/emulated/0') + '/' + fileName)):$equals(fileName.substr(0, 1), '/')?(path = (create_19(resolveFileName(fileName.substr(1), scope_0)) , new File_2)):(path = new File_1(('file://' + (new File_0(null, fileName)).path).substr(7)));
  return (new Uri('file://' + path.path)).data_0;
}

function post(serviceUrl, content_0, callback){
  fetch(serviceUrl, {method:'POST', body:content_0}).then(function(response){
    if (response.ok) {
      return response.arrayBuffer();
    }
     else {
      throw new Error('Network response was not ok: ' + response.statusText);
    }
  }
  ).then(function(buffer){
    var byteArray = new Uint8Array(buffer);
    callback.onResponse(200, byteArray, null);
  }
  )['catch'](function(error){
    callback.onResponse(500, null, '' + error);
  }
  );
}

function $clinit_LocaleUtil(){
  $clinit_LocaleUtil = emptyMethod;
  iso3Languages = plistToMap('<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0">\n<dict>\n<key>aar<\/key><string>aa<\/string>\n<key>abk<\/key><string>ab<\/string>\n<key>afr<\/key><string>af<\/string>\n<key>aka<\/key><string>ak<\/string>\n<key>alb (B)<\/key><string>sq<\/string>\n<key>amh<\/key><string>am<\/string>\n<key>ara<\/key><string>ar<\/string>\n<key>arg<\/key><string>an<\/string>\n<key>arm (B)<\/key><string>hy<\/string>\n<key>asm<\/key><string>as<\/string>\n<key>ava<\/key><string>av<\/string>\n<key>ave<\/key><string>ae<\/string>\n<key>aym<\/key><string>ay<\/string>\n<key>aze<\/key><string>az<\/string>\n<key>bak<\/key><string>ba<\/string>\n<key>bam<\/key><string>bm<\/string>\n<key>baq (B)<\/key><string>eu<\/string>\n<key>bel<\/key><string>be<\/string>\n<key>ben<\/key><string>bn<\/string>\n<key>bih<\/key><string>bh<\/string>\n<key>bis<\/key><string>bi<\/string>\n<key>tib (B)<\/key><string>bo<\/string>\n<key>bos<\/key><string>bs<\/string>\n<key>bre<\/key><string>br<\/string>\n<key>bul<\/key><string>bg<\/string>\n<key>bur (B)<\/key><string>my<\/string>\n<key>cat<\/key><string>ca<\/string>\n<key>cze (B)<\/key><string>cs<\/string>\n<key>cha<\/key><string>ch<\/string>\n<key>che<\/key><string>ce<\/string>\n<key>chi (B)<\/key><string>zh<\/string>\n<key>chu<\/key><string>cu<\/string>\n<key>chv<\/key><string>cv<\/string>\n<key>cor<\/key><string>kw<\/string>\n<key>cos<\/key><string>co<\/string>\n<key>cre<\/key><string>cr<\/string>\n<key>wel (B)<\/key><string>cy<\/string>\n<key>cze (B)<\/key><string>cs<\/string>\n<key>dan<\/key><string>da<\/string>\n<key>ger (B)<\/key><string>de<\/string>\n<key>div<\/key><string>dv<\/string>\n<key>dut (B)<\/key><string>nl<\/string>\n<key>dzo<\/key><string>dz<\/string>\n<key>gre (B)<\/key><string>el<\/string>\n<key>eng<\/key><string>en<\/string>\n<key>epo<\/key><string>eo<\/string>\n<key>est<\/key><string>et<\/string>\n<key>baq (B)<\/key><string>eu<\/string>\n<key>ewe<\/key><string>ee<\/string>\n<key>fao<\/key><string>fo<\/string>\n<key>per (B)<\/key><string>fa<\/string>\n<key>fij<\/key><string>fj<\/string>\n<key>fin<\/key><string>fi<\/string>\n<key>fre (B)<\/key><string>fr<\/string>\n<key>fre (B)<\/key><string>fr<\/string>\n<key>fry<\/key><string>fy<\/string>\n<key>ful<\/key><string>ff<\/string>\n<key>geo (B)<\/key><string>ka<\/string>\n<key>ger (B)<\/key><string>de<\/string>\n<key>gla<\/key><string>gd<\/string>\n<key>gle<\/key><string>ga<\/string>\n<key>glg<\/key><string>gl<\/string>\n<key>glv<\/key><string>gv<\/string>\n<key>gre (B)<\/key><string>el<\/string>\n<key>grn<\/key><string>gn<\/string>\n<key>guj<\/key><string>gu<\/string>\n<key>hat<\/key><string>ht<\/string>\n<key>hau<\/key><string>ha<\/string>\n<key>heb<\/key><string>he<\/string>\n<key>her<\/key><string>hz<\/string>\n<key>hin<\/key><string>hi<\/string>\n<key>hmo<\/key><string>ho<\/string>\n<key>hrv<\/key><string>hr<\/string>\n<key>hun<\/key><string>hu<\/string>\n<key>arm (B)<\/key><string>hy<\/string>\n<key>ibo<\/key><string>ig<\/string>\n<key>ice (B)<\/key><string>is<\/string>\n<key>ido<\/key><string>io<\/string>\n<key>iii<\/key><string>ii<\/string>\n<key>iku<\/key><string>iu<\/string>\n<key>ile<\/key><string>ie<\/string>\n<key>ina<\/key><string>ia<\/string>\n<key>ind<\/key><string>id<\/string>\n<key>ipk<\/key><string>ik<\/string>\n<key>ice (B)<\/key><string>is<\/string>\n<key>ita<\/key><string>it<\/string>\n<key>jav<\/key><string>jv<\/string>\n<key>jpn<\/key><string>ja<\/string>\n<key>kal<\/key><string>kl<\/string>\n<key>kan<\/key><string>kn<\/string>\n<key>kas<\/key><string>ks<\/string>\n<key>geo (B)<\/key><string>ka<\/string>\n<key>kau<\/key><string>kr<\/string>\n<key>kaz<\/key><string>kk<\/string>\n<key>khm<\/key><string>km<\/string>\n<key>kik<\/key><string>ki<\/string>\n<key>kin<\/key><string>rw<\/string>\n<key>kir<\/key><string>ky<\/string>\n<key>kom<\/key><string>kv<\/string>\n<key>kon<\/key><string>kg<\/string>\n<key>kor<\/key><string>ko<\/string>\n<key>kua<\/key><string>kj<\/string>\n<key>kur<\/key><string>ku<\/string>\n<key>lao<\/key><string>lo<\/string>\n<key>lat<\/key><string>la<\/string>\n<key>lav<\/key><string>lv<\/string>\n<key>lim<\/key><string>li<\/string>\n<key>lin<\/key><string>ln<\/string>\n<key>lit<\/key><string>lt<\/string>\n<key>ltz<\/key><string>lb<\/string>\n<key>lub<\/key><string>lu<\/string>\n<key>lug<\/key><string>lg<\/string>\n<key>mac (B)<\/key><string>mk<\/string>\n<key>mah<\/key><string>mh<\/string>\n<key>mal<\/key><string>ml<\/string>\n<key>mao (B)<\/key><string>mi<\/string>\n<key>mar<\/key><string>mr<\/string>\n<key>may (B)<\/key><string>ms<\/string>\n<key>mac (B)<\/key><string>mk<\/string>\n<key>mlg<\/key><string>mg<\/string>\n<key>mlt<\/key><string>mt<\/string>\n<key>mon<\/key><string>mn<\/string>\n<key>mao (B)<\/key><string>mi<\/string>\n<key>may (B)<\/key><string>ms<\/string>\n<key>bur (B)<\/key><string>my<\/string>\n<key>nau<\/key><string>na<\/string>\n<key>nav<\/key><string>nv<\/string>\n<key>nbl<\/key><string>nr<\/string>\n<key>nde<\/key><string>nd<\/string>\n<key>ndo<\/key><string>ng<\/string>\n<key>nep<\/key><string>ne<\/string>\n<key>dut (B)<\/key><string>nl<\/string>\n<key>nno<\/key><string>nn<\/string>\n<key>nob<\/key><string>nb<\/string>\n<key>nor<\/key><string>no<\/string>\n<key>nya<\/key><string>ny<\/string>\n<key>oci<\/key><string>oc<\/string>\n<key>oji<\/key><string>oj<\/string>\n<key>ori<\/key><string>or<\/string>\n<key>orm<\/key><string>om<\/string>\n<key>oss<\/key><string>os<\/string>\n<key>pan<\/key><string>pa<\/string>\n<key>per (B)<\/key><string>fa<\/string>\n<key>pli<\/key><string>pi<\/string>\n<key>pol<\/key><string>pl<\/string>\n<key>por<\/key><string>pt<\/string>\n<key>pus<\/key><string>ps<\/string>\n<key>que<\/key><string>qu<\/string>\n<key>roh<\/key><string>rm<\/string>\n<key>rum (B)<\/key><string>ro<\/string>\n<key>rum (B)<\/key><string>ro<\/string>\n<key>run<\/key><string>rn<\/string>\n<key>rus<\/key><string>ru<\/string>\n<key>sag<\/key><string>sg<\/string>\n<key>san<\/key><string>sa<\/string>\n<key>sin<\/key><string>si<\/string>\n<key>slo (B)<\/key><string>sk<\/string>\n<key>slo (B)<\/key><string>sk<\/string>\n<key>slv<\/key><string>sl<\/string>\n<key>sme<\/key><string>se<\/string>\n<key>smo<\/key><string>sm<\/string>\n<key>sna<\/key><string>sn<\/string>\n<key>snd<\/key><string>sd<\/string>\n<key>som<\/key><string>so<\/string>\n<key>sot<\/key><string>st<\/string>\n<key>spa<\/key><string>es<\/string>\n<key>alb (B)<\/key><string>sq<\/string>\n<key>srd<\/key><string>sc<\/string>\n<key>srp<\/key><string>sr<\/string>\n<key>ssw<\/key><string>ss<\/string>\n<key>sun<\/key><string>su<\/string>\n<key>swa<\/key><string>sw<\/string>\n<key>swe<\/key><string>sv<\/string>\n<key>tah<\/key><string>ty<\/string>\n<key>tam<\/key><string>ta<\/string>\n<key>tat<\/key><string>tt<\/string>\n<key>tel<\/key><string>te<\/string>\n<key>tgk<\/key><string>tg<\/string>\n<key>tgl<\/key><string>tl<\/string>\n<key>tha<\/key><string>th<\/string>\n<key>tib (B)<\/key><string>bo<\/string>\n<key>tir<\/key><string>ti<\/string>\n<key>ton<\/key><string>to<\/string>\n<key>tsn<\/key><string>tn<\/string>\n<key>tso<\/key><string>ts<\/string>\n<key>tuk<\/key><string>tk<\/string>\n<key>tur<\/key><string>tr<\/string>\n<key>twi<\/key><string>tw<\/string>\n<key>uig<\/key><string>ug<\/string>\n<key>ukr<\/key><string>uk<\/string>\n<key>urd<\/key><string>ur<\/string>\n<key>uzb<\/key><string>uz<\/string>\n<key>ven<\/key><string>ve<\/string>\n<key>vie<\/key><string>vi<\/string>\n<key>vol<\/key><string>vo<\/string>\n<key>wel (B)<\/key><string>cy<\/string>\n<key>wln<\/key><string>wa<\/string>\n<key>wol<\/key><string>wo<\/string>\n<key>xho<\/key><string>xh<\/string>\n<key>yid<\/key><string>yi<\/string>\n<key>yor<\/key><string>yo<\/string>\n<key>zha<\/key><string>za<\/string>\n<key>chi (B)<\/key><string>zh<\/string>\n<key>zul<\/key><string>zu<\/string>\n<\/dict>\n<\/plist>\n');
  iso3Countries = plistToMap('<?xml version="1.0" encoding="UTF-8"?>\r\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\r\n<plist version="1.0">\r\n<dict>\r\n<key>AF<\/key><string>AFG<\/string>\r\n<key>AL<\/key><string>ALB<\/string>\r\n<key>DZ<\/key><string>DZA<\/string>\r\n<key>AS<\/key><string>ASM<\/string>\r\n<key>AD<\/key><string>AND<\/string>\r\n<key>AO<\/key><string>AGO<\/string>\r\n<key>AI<\/key><string>AIA<\/string>\r\n<key>AQ<\/key><string>ATA<\/string>\r\n<key>AG<\/key><string>ATG<\/string>\r\n<key>AR<\/key><string>ARG<\/string>\r\n<key>AM<\/key><string>ARM<\/string>\r\n<key>AW<\/key><string>ABW<\/string>\r\n<key>AU<\/key><string>AUS<\/string>\r\n<key>AT<\/key><string>AUT<\/string>\r\n<key>AZ<\/key><string>AZE<\/string>\r\n<key>BS<\/key><string>BHS<\/string>\r\n<key>BH<\/key><string>BHR<\/string>\r\n<key>BD<\/key><string>BGD<\/string>\r\n<key>BB<\/key><string>BRB<\/string>\r\n<key>BY<\/key><string>BLR<\/string>\r\n<key>BE<\/key><string>BEL<\/string>\r\n<key>BZ<\/key><string>BLZ<\/string>\r\n<key>BJ<\/key><string>BEN<\/string>\r\n<key>BM<\/key><string>BMU<\/string>\r\n<key>BT<\/key><string>BTN<\/string>\r\n<key>BO<\/key><string>BOL<\/string>\r\n<key>BA<\/key><string>BIH<\/string>\r\n<key>BW<\/key><string>BWA<\/string>\r\n<key>BV<\/key><string>BVT<\/string>\r\n<key>BR<\/key><string>BRA<\/string>\r\n<key>IO<\/key><string>IOT<\/string>\r\n<key>VG<\/key><string>VGB<\/string>\r\n<key>BN<\/key><string>BRN<\/string>\r\n<key>BG<\/key><string>BGR<\/string>\r\n<key>BF<\/key><string>BFA<\/string>\r\n<key>BI<\/key><string>BDI<\/string>\r\n<key>KH<\/key><string>KHM<\/string>\r\n<key>CM<\/key><string>CMR<\/string>\r\n<key>CA<\/key><string>CAN<\/string>\r\n<key>CV<\/key><string>CPV<\/string>\r\n<key>KY<\/key><string>CYM<\/string>\r\n<key>CF<\/key><string>CAF<\/string>\r\n<key>TD<\/key><string>TCD<\/string>\r\n<key>CL<\/key><string>CHL<\/string>\r\n<key>CN<\/key><string>CHN<\/string>\r\n<key>CX<\/key><string>CXR<\/string>\r\n<key>CC<\/key><string>CCK<\/string>\r\n<key>CO<\/key><string>COL<\/string>\r\n<key>KM<\/key><string>COM<\/string>\r\n<key>CD<\/key><string>COD<\/string>\r\n<key>CG<\/key><string>COG<\/string>\r\n<key>CK<\/key><string>COK<\/string>\r\n<key>CR<\/key><string>CRI<\/string>\r\n<key>CI<\/key><string>CIV<\/string>\r\n<key>CU<\/key><string>CUB<\/string>\r\n<key>CY<\/key><string>CYP<\/string>\r\n<key>CZ<\/key><string>CZE<\/string>\r\n<key>DK<\/key><string>DNK<\/string>\r\n<key>DJ<\/key><string>DJI<\/string>\r\n<key>DM<\/key><string>DMA<\/string>\r\n<key>DO<\/key><string>DOM<\/string>\r\n<key>EC<\/key><string>ECU<\/string>\r\n<key>EG<\/key><string>EGY<\/string>\r\n<key>SV<\/key><string>SLV<\/string>\r\n<key>GQ<\/key><string>GNQ<\/string>\r\n<key>ER<\/key><string>ERI<\/string>\r\n<key>EE<\/key><string>EST<\/string>\r\n<key>ET<\/key><string>ETH<\/string>\r\n<key>FO<\/key><string>FRO<\/string>\r\n<key>FK<\/key><string>FLK<\/string>\r\n<key>FJ<\/key><string>FJI<\/string>\r\n<key>FI<\/key><string>FIN<\/string>\r\n<key>FR<\/key><string>FRA<\/string>\r\n<key>GF<\/key><string>GUF<\/string>\r\n<key>PF<\/key><string>PYF<\/string>\r\n<key>TF<\/key><string>ATF<\/string>\r\n<key>GA<\/key><string>GAB<\/string>\r\n<key>GM<\/key><string>GMB<\/string>\r\n<key>GE<\/key><string>GEO<\/string>\r\n<key>DE<\/key><string>DEU<\/string>\r\n<key>GH<\/key><string>GHA<\/string>\r\n<key>GI<\/key><string>GIB<\/string>\r\n<key>GR<\/key><string>GRC<\/string>\r\n<key>GL<\/key><string>GRL<\/string>\r\n<key>GD<\/key><string>GRD<\/string>\r\n<key>GP<\/key><string>GLP<\/string>\r\n<key>GU<\/key><string>GUM<\/string>\r\n<key>GT<\/key><string>GTM<\/string>\r\n<key>GN<\/key><string>GIN<\/string>\r\n<key>GW<\/key><string>GNB<\/string>\r\n<key>GY<\/key><string>GUY<\/string>\r\n<key>HT<\/key><string>HTI<\/string>\r\n<key>HM<\/key><string>HMD<\/string>\r\n<key>VA<\/key><string>VAT<\/string>\r\n<key>HN<\/key><string>HND<\/string>\r\n<key>HK<\/key><string>HKG<\/string>\r\n<key>HR<\/key><string>HRV<\/string>\r\n<key>HU<\/key><string>HUN<\/string>\r\n<key>IS<\/key><string>ISL<\/string>\r\n<key>IN<\/key><string>IND<\/string>\r\n<key>ID<\/key><string>IDN<\/string>\r\n<key>IR<\/key><string>IRN<\/string>\r\n<key>IQ<\/key><string>IRQ<\/string>\r\n<key>IE<\/key><string>IRL<\/string>\r\n<key>IL<\/key><string>ISR<\/string>\r\n<key>IT<\/key><string>ITA<\/string>\r\n<key>JM<\/key><string>JAM<\/string>\r\n<key>JP<\/key><string>JPN<\/string>\r\n<key>JO<\/key><string>JOR<\/string>\r\n<key>KZ<\/key><string>KAZ<\/string>\r\n<key>KE<\/key><string>KEN<\/string>\r\n<key>KI<\/key><string>KIR<\/string>\r\n<key>KP<\/key><string>PRK<\/string>\r\n<key>KR<\/key><string>KOR<\/string>\r\n<key>KW<\/key><string>KWT<\/string>\r\n<key>KG<\/key><string>KGZ<\/string>\r\n<key>LA<\/key><string>LAO<\/string>\r\n<key>LV<\/key><string>LVA<\/string>\r\n<key>LB<\/key><string>LBN<\/string>\r\n<key>LS<\/key><string>LSO<\/string>\r\n<key>LR<\/key><string>LBR<\/string>\r\n<key>LY<\/key><string>LBY<\/string>\r\n<key>LI<\/key><string>LIE<\/string>\r\n<key>LT<\/key><string>LTU<\/string>\r\n<key>LU<\/key><string>LUX<\/string>\r\n<key>MO<\/key><string>MAC<\/string>\r\n<key>MK<\/key><string>MKD<\/string>\r\n<key>MG<\/key><string>MDG<\/string>\r\n<key>MW<\/key><string>MWI<\/string>\r\n<key>MY<\/key><string>MYS<\/string>\r\n<key>MV<\/key><string>MDV<\/string>\r\n<key>ML<\/key><string>MLI<\/string>\r\n<key>MT<\/key><string>MLT<\/string>\r\n<key>MH<\/key><string>MHL<\/string>\r\n<key>MQ<\/key><string>MTQ<\/string>\r\n<key>MR<\/key><string>MRT<\/string>\r\n<key>MU<\/key><string>MUS<\/string>\r\n<key>YT<\/key><string>MYT<\/string>\r\n<key>MX<\/key><string>MEX<\/string>\r\n<key>FM<\/key><string>FSM<\/string>\r\n<key>MD<\/key><string>MDA<\/string>\r\n<key>MC<\/key><string>MCO<\/string>\r\n<key>MN<\/key><string>MNG<\/string>\r\n<key>MS<\/key><string>MSR<\/string>\r\n<key>MA<\/key><string>MAR<\/string>\r\n<key>MZ<\/key><string>MOZ<\/string>\r\n<key>MM<\/key><string>MMR<\/string>\r\n<key>NA<\/key><string>NAM<\/string>\r\n<key>NR<\/key><string>NRU<\/string>\r\n<key>NP<\/key><string>NPL<\/string>\r\n<key>AN<\/key><string>ANT<\/string>\r\n<key>NL<\/key><string>NLD<\/string>\r\n<key>NC<\/key><string>NCL<\/string>\r\n<key>NZ<\/key><string>NZL<\/string>\r\n<key>NI<\/key><string>NIC<\/string>\r\n<key>NE<\/key><string>NER<\/string>\r\n<key>NG<\/key><string>NGA<\/string>\r\n<key>NU<\/key><string>NIU<\/string>\r\n<key>NF<\/key><string>NFK<\/string>\r\n<key>MP<\/key><string>MNP<\/string>\r\n<key>NO<\/key><string>NOR<\/string>\r\n<key>OM<\/key><string>OMN<\/string>\r\n<key>PK<\/key><string>PAK<\/string>\r\n<key>PW<\/key><string>PLW<\/string>\r\n<key>PS<\/key><string>PSE<\/string>\r\n<key>PA<\/key><string>PAN<\/string>\r\n<key>PG<\/key><string>PNG<\/string>\r\n<key>PY<\/key><string>PRY<\/string>\r\n<key>PE<\/key><string>PER<\/string>\r\n<key>PH<\/key><string>PHL<\/string>\r\n<key>PN<\/key><string>PCN<\/string>\r\n<key>PL<\/key><string>POL<\/string>\r\n<key>PT<\/key><string>PRT<\/string>\r\n<key>PR<\/key><string>PRI<\/string>\r\n<key>QA<\/key><string>QAT<\/string>\r\n<key>RE<\/key><string>REU<\/string>\r\n<key>RO<\/key><string>ROU<\/string>\r\n<key>RU<\/key><string>RUS<\/string>\r\n<key>RW<\/key><string>RWA<\/string>\r\n<key>SH<\/key><string>SHN<\/string>\r\n<key>KN<\/key><string>KNA<\/string>\r\n<key>LC<\/key><string>LCA<\/string>\r\n<key>PM<\/key><string>SPM<\/string>\r\n<key>VC<\/key><string>VCT<\/string>\r\n<key>WS<\/key><string>WSM<\/string>\r\n<key>SM<\/key><string>SMR<\/string>\r\n<key>ST<\/key><string>STP<\/string>\r\n<key>SA<\/key><string>SAU<\/string>\r\n<key>SN<\/key><string>SEN<\/string>\r\n<key>CS<\/key><string>SCG<\/string>\r\n<key>SC<\/key><string>SYC<\/string>\r\n<key>SL<\/key><string>SLE<\/string>\r\n<key>SG<\/key><string>SGP<\/string>\r\n<key>SK<\/key><string>SVK<\/string>\r\n<key>SI<\/key><string>SVN<\/string>\r\n<key>SB<\/key><string>SLB<\/string>\r\n<key>SO<\/key><string>SOM<\/string>\r\n<key>ZA<\/key><string>ZAF<\/string>\r\n<key>GS<\/key><string>SGS<\/string>\r\n<key>ES<\/key><string>ESP<\/string>\r\n<key>LK<\/key><string>LKA<\/string>\r\n<key>SD<\/key><string>SDN<\/string>\r\n<key>SR<\/key><string>SUR<\/string>\r\n<key>SJ<\/key><string>SJM<\/string>\r\n<key>SZ<\/key><string>SWZ<\/string>\r\n<key>SE<\/key><string>SWE<\/string>\r\n<key>CH<\/key><string>CHE<\/string>\r\n<key>SY<\/key><string>SYR<\/string>\r\n<key>TW<\/key><string>TWN<\/string>\r\n<key>TJ<\/key><string>TJK<\/string>\r\n<key>TZ<\/key><string>TZA<\/string>\r\n<key>TH<\/key><string>THA<\/string>\r\n<key>TL<\/key><string>TLS<\/string>\r\n<key>TG<\/key><string>TGO<\/string>\r\n<key>TK<\/key><string>TKL<\/string>\r\n<key>TO<\/key><string>TON<\/string>\r\n<key>TT<\/key><string>TTO<\/string>\r\n<key>TN<\/key><string>TUN<\/string>\r\n<key>TR<\/key><string>TUR<\/string>\r\n<key>TM<\/key><string>TKM<\/string>\r\n<key>TC<\/key><string>TCA<\/string>\r\n<key>TV<\/key><string>TUV<\/string>\r\n<key>VI<\/key><string>VIR<\/string>\r\n<key>UG<\/key><string>UGA<\/string>\r\n<key>UA<\/key><string>UKR<\/string>\r\n<key>AE<\/key><string>ARE<\/string>\r\n<key>GB<\/key><string>GBR<\/string>\r\n<key>UM<\/key><string>UMI<\/string>\r\n<key>US<\/key><string>USA<\/string>\r\n<key>UY<\/key><string>URY<\/string>\r\n<key>UZ<\/key><string>UZB<\/string>\r\n<key>VU<\/key><string>VUT<\/string>\r\n<key>VE<\/key><string>VEN<\/string>\r\n<key>VN<\/key><string>VNM<\/string>\r\n<key>WF<\/key><string>WLF<\/string>\r\n<key>EH<\/key><string>ESH<\/string>\r\n<key>YE<\/key><string>YEM<\/string>\r\n<key>ZM<\/key><string>ZMB<\/string>\r\n<key>ZW<\/key><string>ZWE<\/string>\r\n<\/dict>\r\n<\/plist>');
}

function lookup_3(map_0, key){
  $clinit_LocaleUtil();
  return map_0[key] || null;
}

function plistToMap(plist){
  var parser = new DOMParser;
  var doc = parser.parseFromString(plist, 'application/xml');
  var root = doc.getElementsByTagName('dict')[0];
  var map_0 = {};
  for (var i = 0; i < root.children.length; i += 2) {
    map_0[root.children[i].textContent] = root.children[i + 1].textContent;
  }
  return map_0;
}

var iso3Countries, iso3Languages;
function determineMediaSource(form_0, mediaPath){
  if ($equals(mediaPath.substr(0, 8), '/sdcard/')) {
    return 2;
  }
   else if ($equals(mediaPath.substr(0, 19), 'content://contacts/')) {
    return 6;
  }
   else if ($equals(mediaPath.substr(0, 10), 'content://')) {
    return 5;
  }
   else if ($equals(mediaPath.substr(0, 6), '/data/')) {
    return 7;
  }
  if (instanceOf(form_0, 56)) {
    return castTo(form_0, 56) , 1;
  }
  return 0;
}

function fileUrlToFilePath(mediaPath){
  try {
    return mediaPath;
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 12))
      if (!instanceOf($e0, 8))
        throw toJs($e0);
  }
}

function getBitmapDrawable(mediaPath){
  var contents, path;
  if (mediaPath == null || mediaPath.length == 0) {
    return null;
  }
  try {
    if ($equals(mediaPath.substr(0, 5), 'file:') || $equals(mediaPath.substr(0, 1), '/')) {
      $equals(mediaPath.substr(0, 7), 'file://')?(path = mediaPath.substr(7)):$equals(mediaPath.substr(0, 5), 'file:')?(path = mediaPath.substr(5)):(path = mediaPath);
      contents = $wnd.FileSystemSimulator.getFile(path);
      if (contents == null) {
        throw toJs(new IOException('File not found: ' + path));
      }
      return new BitmapDrawable_0('data:image/png;base64,' + (new Uint8Array((new Int8Array(contents)).buffer)).toBase64());
    }
    return new BitmapDrawable_0($wnd.AssetFetcher.getLoadedAsset(mediaPath));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 8)) {
      return null;
    }
     else 
      throw toJs($e0);
  }
}

function loadMediaPlayer(mp, form_0, source){
  var mediaSource;
  mediaSource = determineMediaSource(form_0, source);
  switch (mediaSource) {
    case 1:
      $load(mp, fileUrlToFilePath('file:///android_asset/' + source));
      return;
  }
  throw toJs(new IOException('Unable to load audio ' + source + '.'));
}

function loadSoundPool(soundPool, form_0, mediaPath){
  var mediaSource;
  mediaSource = determineMediaSource(form_0, mediaPath);
  if (mediaSource == 1) {
    return $load_0(soundPool, fileUrlToFilePath('file:///android_asset/' + mediaPath));
  }
  throw toJs(new IOException('Unable to load audio ' + mediaPath + '.'));
}

function hexStringToInt(argb){
  var l, unprefixed;
  unprefixed = argb;
  ($equals(argb.substr(0, 2), '#x') || $equals(argb.substr(0, 2), '&H')) && (unprefixed = argb.substr(2));
  l = __parseAndValidateLong(unprefixed);
  compare_0(l, $intern_1) > 0 && (l = add_3(l, 0));
  return toInt_0(l);
}

function setEnabled(textView, enabled){
  enabled?(textView.element.removeAttribute('disabled') , undefined):(textView.element.setAttribute('disabled', 'disabled') , undefined);
}

function $Enabled(this$static, enabled){
  this$static.enabled && $removeCallbacks(this$static);
  this$static.enabled = enabled;
  enabled && $postDelayed(this$static, this$static.interval);
}

function $Interval(this$static, interval){
  this$static.interval = interval;
  if (this$static.enabled) {
    $removeCallbacks(this$static);
    $postDelayed(this$static, interval);
  }
}

function TimerInternal(component){
  this.component = component;
  this.enabled = true;
  this.interval = $intern_21;
  $postDelayed(this, $intern_21);
}

defineClass(158, 1, {}, TimerInternal);
_.run = function run_22(){
  if (this.enabled) {
    $alarm(this.component);
    this.enabled && $postDelayed(this, this.interval);
  }
}
;
_.enabled = false;
_.interval = 0;
var Lcom_google_appinventor_components_runtime_util_TimerInternal_2_classLit = createForClass('com.google.appinventor.components.runtime.util', 'TimerInternal', 158);
function requestFilePermissions(form_0, path, mediaPermission, continuation){
  var perm;
  perm = null;
  $equals(path.substr(0, 8), 'content:') && (perm = mediaPermission);
  if (perm != null && form_0.isDeniedPermission_0(perm)) {
    $askPermission(form_0, perm, continuation);
    return true;
  }
  return false;
}

function setImage(view, drawable){
  $setImageDrawable(view, drawable);
  !!drawable && $setScaleType(view, ($clinit_ImageView$ScaleType() , FIT_CENTER));
}

function YailList(){
  this.contents = [];
  this.contents.splice(0, 0, $wnd.yailListHeader);
}

function makeList(objects){
  var yailList;
  yailList = new YailList;
  new Arrays$ArrayList(objects);
  return yailList;
}

defineClass(52, 1, $intern_22, YailList);
_.addAtIndex = function add_0(index_0, element){
}
;
_.add = function add_1(o){
  return false;
}
;
_.addAllAtIndex = function addAll(index_0, c){
  return false;
}
;
_.addAll = function addAll_0(c){
  return false;
}
;
_.clear = function clear_0(){
}
;
_.contains = function contains(o){
  return this.contents.indexOf(o) >= 0;
}
;
_.containsAll = function containsAll(c){
  return false;
}
;
_.getAtIndex = function get_0(index_0){
  return null;
}
;
_.indexOf = function indexOf(o){
  return 0;
}
;
_.isEmpty = function isEmpty(){
  return false;
}
;
_.iterator = function iterator_0(){
  return null;
}
;
_.lastIndexOf = function lastIndexOf(o){
  return 0;
}
;
_.listIterator = function listIterator(){
  return null;
}
;
_.listIterator_0 = function listIterator_0(index_0){
  return null;
}
;
_.removeAtIndex = function remove_0(index_0){
  return null;
}
;
_.remove = function remove_1(o){
  return false;
}
;
_.removeAll = function removeAll(c){
  return false;
}
;
_.retainAll = function retainAll(c){
  return false;
}
;
_.setAtIndex = function set_1(index_0, element){
  return null;
}
;
_.size = function size_1(){
  return this.length - 1;
}
;
_.subList = function subList(fromIndex, toIndex){
  return null;
}
;
_.toArray = function toArray(){
  return initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_0, 1, 0, 5, 1);
}
;
_.toArray_0 = function toArray_0(a){
  return null;
}
;
var Lcom_google_appinventor_components_runtime_util_YailList_2_classLit = createForClass('com.google.appinventor.components.runtime.util', 'YailList', 52);
function ClassicThemeHelper(){
}

defineClass(439, 1, {}, ClassicThemeHelper);
_.hasActionBar = function hasActionBar(){
  return false;
}
;
_.requestActionBar = function requestActionBar(){
}
;
_.setActionBarVisible = function setActionBarVisible(visible){
  return false;
}
;
_.setTitle = function setTitle(title_0){
}
;
var Lcom_google_appinventor_components_runtime_util_theme_ClassicThemeHelper_2_classLit = createForClass('com.google.appinventor.components.runtime.util.theme', 'ClassicThemeHelper', 439);
function HoneycombThemeHelper(){
}

defineClass(440, 1, {}, HoneycombThemeHelper);
_.hasActionBar = function hasActionBar_0(){
  return false;
}
;
_.requestActionBar = function requestActionBar_0(){
}
;
_.setActionBarVisible = function setActionBarVisible_0(visible){
  return false;
}
;
_.setTitle = function setTitle_0(title_0){
}
;
var Lcom_google_appinventor_components_runtime_util_theme_HoneycombThemeHelper_2_classLit = createForClass('com.google.appinventor.components.runtime.util.theme', 'HoneycombThemeHelper', 440);
function IceCreamSandwichThemeHelper(activity){
  this.activity = activity;
}

defineClass(441, 1, {}, IceCreamSandwichThemeHelper);
_.hasActionBar = function hasActionBar_1(){
  return !!$getSupportActionBar(this.activity);
}
;
_.requestActionBar = function requestActionBar_1(){
  $requestFeature(($clinit_Activity() , WINDOW));
}
;
_.setActionBarVisible = function setActionBarVisible_1(visible){
  var actionBar;
  actionBar = $getSupportActionBar(this.activity);
  if (!actionBar) {
    instanceOf(this.activity, 63) && $dispatchErrorOccurredEvent(castTo(this.activity, 63), castTo(this.activity, 63), 'ActionBar', 907);
    return false;
  }
  return true;
}
;
_.setTitle = function setTitle_1(title_0){
  var actionBar;
  actionBar = $getSupportActionBar(this.activity);
  !!actionBar && $setText(actionBar.titleView, title_0);
}
;
var Lcom_google_appinventor_components_runtime_util_theme_IceCreamSandwichThemeHelper_2_classLit = createForClass('com.google.appinventor.components.runtime.util.theme', 'IceCreamSandwichThemeHelper', 441);
function equal(a, b){
  return a == b;
}

defineClass(533, 1, {});
function stringIsNullOrEmpty(string){
  return !string;
}

defineClass(461, 1, {});
var Lcom_google_common_base_Platform_2_classLit = createForClass('com.google.common.base', 'Platform', 461);
function $cancel_0(this$static){
  if (!this$static.isRunning) {
    return;
  }
  this$static.wasStarted = this$static.isStarted;
  this$static.element = null;
  this$static.isRunning = false;
  this$static.isStarted = false;
  if (this$static.requestHandle) {
    this$static.requestHandle.cancel_0();
    this$static.requestHandle = null;
  }
  this$static.wasStarted && $onComplete(this$static);
}

function $run_7(this$static, startTime){
  $cancel_0(this$static);
  this$static.isRunning = true;
  this$static.isStarted = false;
  this$static.duration = 200;
  this$static.startTime = startTime;
  this$static.element = null;
  ++this$static.runId;
  $execute(this$static.callback, now_1());
}

function $update(this$static, curTime){
  var curRunId, finished, progress;
  curRunId = this$static.runId;
  finished = curTime >= this$static.startTime + this$static.duration;
  if (this$static.isStarted && !finished) {
    progress = (curTime - this$static.startTime) / this$static.duration;
    $onUpdate(this$static, (1 + $wnd.Math.cos($intern_23 + progress * $intern_23)) / 2);
    return this$static.isRunning && this$static.runId == curRunId;
  }
  if (!this$static.isStarted && curTime >= this$static.startTime) {
    this$static.isStarted = true;
    this$static.offsetHeight = $getPropertyInt($getElement(this$static.curPanel), 'offsetHeight');
    this$static.offsetWidth = $getPropertyInt($getElement(this$static.curPanel), 'offsetWidth');
    $getElement(this$static.curPanel).style['overflow'] = 'hidden' , undefined;
    $onUpdate(this$static, (1 + $wnd.Math.cos($intern_23)) / 2);
    if (!(this$static.isRunning && this$static.runId == curRunId)) {
      return false;
    }
  }
  if (finished) {
    this$static.isRunning = false;
    this$static.isStarted = false;
    $onComplete(this$static);
    return false;
  }
  return true;
}

function Animation_0(scheduler){
  this.callback = new Animation$1(this);
  this.scheduler = scheduler;
}

defineClass(188, 1, {});
_.duration = -1;
_.isRunning = false;
_.isStarted = false;
_.runId = -1;
_.startTime = -1;
_.wasStarted = false;
var Lcom_google_gwt_animation_client_Animation_2_classLit = createForClass('com.google.gwt.animation.client', 'Animation', 188);
function $execute(this$static, timestamp){
  $update(this$static.this$01, timestamp)?(this$static.this$01.requestHandle = this$static.this$01.scheduler.requestAnimationFrame_0(this$static.this$01.callback, this$static.this$01.element)):(this$static.this$01.requestHandle = null);
}

function Animation$1(this$0){
  this.this$01 = this$0;
}

defineClass(405, 1, {}, Animation$1);
_.execute_0 = function execute_0(timestamp){
  $execute(this, timestamp);
}
;
var Lcom_google_gwt_animation_client_Animation$1_2_classLit = createForClass('com.google.gwt.animation.client', 'Animation/1', 405);
defineClass(503, 1, {});
var instance_0;
var Lcom_google_gwt_animation_client_AnimationScheduler_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationScheduler', 503);
defineClass(153, 1, {153:1});
var Lcom_google_gwt_animation_client_AnimationScheduler$AnimationHandle_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationScheduler/AnimationHandle', 153);
function AnimationSchedulerImplStandard(){
}

function cancelImpl(holder){
  $wnd.cancelAnimationFrame(holder.id);
}

function requestImpl(cb, element){
  var callback = $entry(function(){
    var time = now_1();
    cb.execute_0(time);
  }
  );
  var handle = $wnd.requestAnimationFrame(callback, element);
  return {id:handle};
}

defineClass(442, 503, {}, AnimationSchedulerImplStandard);
_.requestAnimationFrame_0 = function requestAnimationFrame_0(callback, element){
  var handle;
  handle = requestImpl(callback, element);
  return new AnimationSchedulerImplStandard$1(handle);
}
;
var Lcom_google_gwt_animation_client_AnimationSchedulerImplStandard_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationSchedulerImplStandard', 442);
function AnimationSchedulerImplStandard$1(val$handle){
  this.val$handle2 = val$handle;
}

defineClass(443, 153, {153:1}, AnimationSchedulerImplStandard$1);
_.cancel_0 = function cancel(){
  cancelImpl(this.val$handle2);
}
;
var Lcom_google_gwt_animation_client_AnimationSchedulerImplStandard$1_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationSchedulerImplStandard/1', 443);
function $cancelAnimationFrame(this$static, requestId){
  $remove_7(this$static.animationRequests, requestId);
  this$static.animationRequests.array.length == 0 && $cancel(this$static.timer);
}

function $updateAnimations(this$static){
  var curAnimations, duration, requestId, requestId$index, requestId$max;
  curAnimations = initUnidimensionalArray(Lcom_google_gwt_animation_client_AnimationSchedulerImplTimer$AnimationHandleImpl_2_classLit, {457:1, 3:1, 4:1}, 154, this$static.animationRequests.array.length, 0, 1);
  curAnimations = castTo($toArray_0(this$static.animationRequests, curAnimations), 457);
  duration = new Duration_0;
  for (requestId$index = 0 , requestId$max = curAnimations.length; requestId$index < requestId$max; ++requestId$index) {
    requestId = curAnimations[requestId$index];
    $remove_7(this$static.animationRequests, requestId);
    $execute(requestId.callback, duration.start_0);
  }
  this$static.animationRequests.array.length > 0 && $schedule(this$static.timer, $wnd.Math.max(5, 16 - (now_1() - duration.start_0)));
}

function AnimationSchedulerImplTimer(){
  this.animationRequests = new ArrayList;
  this.timer = new AnimationSchedulerImplTimer$1(this);
}

defineClass(444, 503, {}, AnimationSchedulerImplTimer);
_.requestAnimationFrame_0 = function requestAnimationFrame_1(callback, element){
  var requestId;
  requestId = new AnimationSchedulerImplTimer$AnimationHandleImpl(this, callback);
  $add_9(this.animationRequests, requestId);
  this.animationRequests.array.length == 1 && $schedule(this.timer, 16);
  return requestId;
}
;
var Lcom_google_gwt_animation_client_AnimationSchedulerImplTimer_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationSchedulerImplTimer', 444);
function AnimationSchedulerImplTimer$1(this$0){
  this.this$01 = this$0;
  Timer.call(this);
}

defineClass(445, 145, {}, AnimationSchedulerImplTimer$1);
_.run = function run_23(){
  $updateAnimations(this.this$01);
}
;
var Lcom_google_gwt_animation_client_AnimationSchedulerImplTimer$1_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationSchedulerImplTimer/1', 445);
function AnimationSchedulerImplTimer$AnimationHandleImpl(this$0, callback){
  this.this$01 = this$0;
  this.callback = callback;
}

defineClass(154, 153, {153:1, 154:1}, AnimationSchedulerImplTimer$AnimationHandleImpl);
_.cancel_0 = function cancel_0(){
  $cancelAnimationFrame(this.this$01, this);
}
;
var Lcom_google_gwt_animation_client_AnimationSchedulerImplTimer$AnimationHandleImpl_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationSchedulerImplTimer/AnimationHandleImpl', 154);
function Duration_0(){
  this.start_0 = now_1();
}

defineClass(187, 1, {}, Duration_0);
_.start_0 = 0;
var Lcom_google_gwt_core_client_Duration_2_classLit = createForClass('com.google.gwt.core.client', 'Duration', 187);
function setUncaughtExceptionHandler(handler){
  uncaughtExceptionHandler = handler;
  $clinit_Impl();
}

var uncaughtExceptionHandler = null;
defineClass(253, 85, $intern_4);
var Lcom_google_gwt_core_client_impl_JavaScriptExceptionBase_2_classLit = createForClass('com.google.gwt.core.client.impl', 'JavaScriptExceptionBase', 253);
function $clinit_JavaScriptException(){
  $clinit_JavaScriptException = emptyMethod;
  NOT_SET = new Object_0;
}

function $ensureInit(this$static){
  var exception;
  if (this$static.message_0 == null) {
    exception = maskUndefined(this$static.e) === maskUndefined(NOT_SET)?null:this$static.e;
    this$static.name_0 = exception == null?'null':instanceOfJso(exception)?getExceptionName0(castToJso(exception)):instanceOfString(exception)?'String':$getName(getClass__Ljava_lang_Class___devirtual$(exception));
    this$static.description = this$static.description + ': ' + (instanceOfJso(exception)?getExceptionDescription0(castToJso(exception)):exception + '');
    this$static.message_0 = '(' + this$static.name_0 + ') ' + this$static.description;
  }
}

function JavaScriptException(e){
  $clinit_JavaScriptException();
  JsException.call(this, e);
  this.description = '';
  this.e = e;
  this.description = '';
}

function getExceptionDescription0(e){
  return e == null?null:e.message;
}

function getExceptionName0(e){
  return e == null?null:e.name;
}

defineClass(74, 253, {74:1, 3:1, 8:1, 7:1}, JavaScriptException);
_.getMessage = function getMessage_0(){
  $ensureInit(this);
  return this.message_0;
}
;
_.getThrown = function getThrown(){
  return maskUndefined(this.e) === maskUndefined(NOT_SET)?null:this.e;
}
;
var NOT_SET;
var Lcom_google_gwt_core_client_JavaScriptException_2_classLit = createForClass('com.google.gwt.core.client', 'JavaScriptException', 74);
function $push(this$static, value_0){
  this$static[this$static.length] = value_0;
}

function now_1(){
  if (Date.now) {
    return Date.now();
  }
  return (new Date).getTime();
}

defineClass(458, 1, {});
var Lcom_google_gwt_core_client_Scheduler_2_classLit = createForClass('com.google.gwt.core.client', 'Scheduler', 458);
function $clinit_Impl(){
  $clinit_Impl = emptyMethod;
  !!($clinit_StackTraceCreator() , collector);
}

function apply_0(jsFunction, thisObj, args){
  return jsFunction.apply(thisObj, args);
  var __0;
}

function enter(){
  var now_0;
  if (entryDepth != 0) {
    now_0 = now_1();
    if (now_0 - watchdogEntryDepthLastScheduled > 2000) {
      watchdogEntryDepthLastScheduled = now_0;
      watchdogEntryDepthTimerId = $wnd.setTimeout(watchdogEntryDepthRun, 10);
    }
  }
  if (entryDepth++ == 0) {
    $flushEntryCommands(($clinit_SchedulerImpl() , INSTANCE));
    return true;
  }
  return false;
}

function entry_0(jsFunction){
  $clinit_Impl();
  return function(){
    return entry0(jsFunction, this, arguments);
    var __0;
  }
  ;
}

function entry0(jsFunction, thisObj, args){
  var initialEntry, t;
  initialEntry = enter();
  try {
    if (uncaughtExceptionHandler) {
      try {
        return apply_0(jsFunction, thisObj, args);
      }
       catch ($e0) {
        $e0 = toJava($e0);
        if (instanceOf($e0, 7)) {
          t = $e0;
          reportUncaughtException(t);
          return undefined;
        }
         else 
          throw toJs($e0);
      }
    }
     else {
      return apply_0(jsFunction, thisObj, args);
    }
  }
   finally {
    exit(initialEntry);
  }
}

function exit(initialEntry){
  initialEntry && $flushFinallyCommands(($clinit_SchedulerImpl() , INSTANCE));
  --entryDepth;
  if (initialEntry) {
    if (watchdogEntryDepthTimerId != -1) {
      watchdogEntryDepthCancel(watchdogEntryDepthTimerId);
      watchdogEntryDepthTimerId = -1;
    }
  }
}

function reportToBrowser(e){
  $wnd.setTimeout(function(){
    throw e;
  }
  , 0);
}

function reportUncaughtException(e){
  $clinit_Impl();
  var handler;
  handler = uncaughtExceptionHandler;
  if (handler) {
    if (handler == uncaughtExceptionHandlerForTest) {
      return;
    }
    $log(handler.val$log2, ($clinit_Level() , SEVERE), e.getMessage(), e);
    return;
  }
  reportToBrowser(instanceOf(e, 74)?castTo(e, 74).getThrown():e);
}

function watchdogEntryDepthCancel(timerId){
  $wnd.clearTimeout(timerId);
}

function watchdogEntryDepthRun(){
  entryDepth != 0 && (entryDepth = 0);
  watchdogEntryDepthTimerId = -1;
}

var entryDepth = 0, uncaughtExceptionHandlerForTest, watchdogEntryDepthLastScheduled = 0, watchdogEntryDepthTimerId = -1;
function $clinit_SchedulerImpl(){
  $clinit_SchedulerImpl = emptyMethod;
  INSTANCE = new SchedulerImpl;
}

function $flushEntryCommands(this$static){
  var oldQueue, rescheduled;
  if (this$static.entryCommands) {
    rescheduled = null;
    do {
      oldQueue = this$static.entryCommands;
      this$static.entryCommands = null;
      rescheduled = runScheduledTasks(oldQueue, rescheduled);
    }
     while (this$static.entryCommands);
    this$static.entryCommands = rescheduled;
  }
}

function $flushFinallyCommands(this$static){
  var oldQueue, rescheduled;
  if (this$static.finallyCommands) {
    rescheduled = null;
    do {
      oldQueue = this$static.finallyCommands;
      this$static.finallyCommands = null;
      rescheduled = runScheduledTasks(oldQueue, rescheduled);
    }
     while (this$static.finallyCommands);
    this$static.finallyCommands = rescheduled;
  }
}

function $flushPostEventPumpCommands(this$static){
  var oldDeferred;
  if (this$static.deferredCommands) {
    oldDeferred = this$static.deferredCommands;
    this$static.deferredCommands = null;
    !this$static.incrementalCommands && (this$static.incrementalCommands = []);
    runScheduledTasks(oldDeferred, this$static.incrementalCommands);
  }
  !!this$static.incrementalCommands && (this$static.incrementalCommands = $runRepeatingTasks(this$static.incrementalCommands));
}

function $isWorkQueued(this$static){
  return !!this$static.deferredCommands || !!this$static.incrementalCommands;
}

function $maybeSchedulePostEventPumpCommands(this$static){
  if (!this$static.shouldBeRunning) {
    this$static.shouldBeRunning = true;
    !this$static.flusher && (this$static.flusher = new SchedulerImpl$Flusher(this$static));
    scheduleFixedDelayImpl(this$static.flusher, 1);
    !this$static.rescue && (this$static.rescue = new SchedulerImpl$Rescuer(this$static));
    scheduleFixedDelayImpl(this$static.rescue, 50);
  }
}

function $runRepeatingTasks(tasks){
  var canceledSomeTasks, duration, executedSomeTask, i, length_0, newTasks, t;
  length_0 = tasks.length;
  if (length_0 == 0) {
    return null;
  }
  canceledSomeTasks = false;
  duration = new Duration_0;
  while (now_1() - duration.start_0 < 16) {
    executedSomeTask = false;
    for (i = 0; i < length_0; i++) {
      t = tasks[i];
      if (!t) {
        continue;
      }
      executedSomeTask = true;
      if (!t[0].execute_1()) {
        tasks[i] = null;
        canceledSomeTasks = true;
      }
    }
    if (!executedSomeTask) {
      break;
    }
  }
  if (canceledSomeTasks) {
    newTasks = [];
    for (i = 0; i < length_0; i++) {
      !!tasks[i] && (newTasks[newTasks.length] = tasks[i] , undefined);
    }
    return newTasks.length == 0?null:newTasks;
  }
   else {
    return tasks;
  }
}

function $scheduleDeferred(this$static, cmd){
  this$static.deferredCommands = push_0(this$static.deferredCommands, [cmd, false]);
  $maybeSchedulePostEventPumpCommands(this$static);
}

function $scheduleFinally(this$static, cmd){
  this$static.finallyCommands = push_0(this$static.finallyCommands, [cmd, false]);
}

function SchedulerImpl(){
}

function execute_1(cmd){
  return cmd.execute_1();
}

function push_0(queue, task){
  !queue && (queue = []);
  queue[queue.length] = task;
  return queue;
}

function runScheduledTasks(tasks, rescheduled){
  var e, i, j, t;
  for (i = 0 , j = tasks.length; i < j; i++) {
    t = tasks[i];
    try {
      t[1]?t[0].execute_1() && (rescheduled = push_0(rescheduled, t)):t[0].execute();
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (instanceOf($e0, 7)) {
        e = $e0;
        $clinit_Impl();
        reportUncaughtException(e);
      }
       else 
        throw toJs($e0);
    }
  }
  return rescheduled;
}

function scheduleFixedDelayImpl(cmd, delayMs){
  $clinit_SchedulerImpl();
  function callback(){
    var ret = $entry(execute_1)(cmd);
    ret && $wnd.setTimeout(callback, delayMs);
  }

  $wnd.setTimeout(callback, delayMs);
}

defineClass(385, 458, {}, SchedulerImpl);
_.flushRunning = false;
_.shouldBeRunning = false;
var INSTANCE;
var Lcom_google_gwt_core_client_impl_SchedulerImpl_2_classLit = createForClass('com.google.gwt.core.client.impl', 'SchedulerImpl', 385);
function SchedulerImpl$Flusher(this$0){
  this.this$01 = this$0;
}

defineClass(386, 1, {}, SchedulerImpl$Flusher);
_.execute_1 = function execute_2(){
  this.this$01.flushRunning = true;
  $flushPostEventPumpCommands(this.this$01);
  this.this$01.flushRunning = false;
  return this.this$01.shouldBeRunning = $isWorkQueued(this.this$01);
}
;
var Lcom_google_gwt_core_client_impl_SchedulerImpl$Flusher_2_classLit = createForClass('com.google.gwt.core.client.impl', 'SchedulerImpl/Flusher', 386);
function SchedulerImpl$Rescuer(this$0){
  this.this$01 = this$0;
}

defineClass(387, 1, {}, SchedulerImpl$Rescuer);
_.execute_1 = function execute_3(){
  this.this$01.flushRunning && scheduleFixedDelayImpl(this.this$01.flusher, 1);
  return this.this$01.shouldBeRunning;
}
;
var Lcom_google_gwt_core_client_impl_SchedulerImpl$Rescuer_2_classLit = createForClass('com.google.gwt.core.client.impl', 'SchedulerImpl/Rescuer', 387);
function $appendChild(this$static, newChild){
  return this$static.appendChild(newChild);
}

function $insertBefore(this$static, newChild, refChild){
  return this$static.insertBefore(newChild, refChild);
}

function $isOrHasChild(this$static, child){
  return ($clinit_DOMImpl() , impl_0).isOrHasChild(this$static, child);
}

function $removeAllChildren(this$static){
  while (this$static.lastChild) {
    this$static.removeChild(this$static.lastChild);
  }
}

function $removeChild(this$static, oldChild){
  return this$static.removeChild(oldChild);
}

function $removeFromParent(this$static){
  var parent_0;
  parent_0 = $getParentElement(($clinit_DOMImpl() , this$static));
  !!parent_0 && parent_0.removeChild(this$static);
}

function is(o){
  try {
    return !!o && !!o.nodeType;
  }
   catch (e) {
    return false;
  }
}

function $addClassName(this$static, className){
  var idx, oldClassName;
  className = trimClassName(className);
  oldClassName = this$static.className || '';
  idx = indexOfName(oldClassName, className);
  if (idx == -1) {
    oldClassName.length > 0?(this$static.className = oldClassName + ' ' + className || '' , undefined):(this$static.className = className || '' , undefined);
    return true;
  }
  return false;
}

function $getAbsoluteLeft(this$static){
  return ($clinit_DOMImpl() , impl_0).getAbsoluteLeft(this$static);
}

function $getAbsoluteTop(this$static){
  return ($clinit_DOMImpl() , impl_0).getAbsoluteTop(this$static);
}

function $getFirstChildElement(this$static){
  return $getFirstChildElement_0(($clinit_DOMImpl() , this$static));
}

function $getInnerText(this$static){
  return ($clinit_DOMImpl() , impl_0).getInnerText(this$static);
}

function $getPropertyInt(this$static, name_0){
  return parseInt(this$static[name_0]) | 0;
}

function $getScrollLeft(this$static){
  return ($clinit_DOMImpl() , impl_0).getScrollLeft(this$static);
}

function $getString_1(this$static){
  return ($clinit_DOMImpl() , impl_0).toString_1(this$static);
}

function $hasAttribute(this$static){
  return ($clinit_DOMImpl() , this$static).hasAttribute('disabled');
}

function $hasClassName(this$static, className){
  var idx;
  className = trimClassName(className);
  idx = indexOfName(this$static.className || '', className);
  return idx != -1;
}

function $removeClassName(this$static, className){
  var begin, end, idx, newClassName, oldStyle;
  className = trimClassName(className);
  oldStyle = this$static.className || '';
  idx = indexOfName(oldStyle, className);
  if (idx != -1) {
    begin = $trim(oldStyle.substr(0, idx));
    end = $trim($substring(oldStyle, idx + className.length));
    begin.length == 0?(newClassName = end):end.length == 0?(newClassName = begin):(newClassName = begin + ' ' + end);
    this$static.className = newClassName || '';
    return true;
  }
  return false;
}

function $setAttribute(this$static, name_0, value_0){
  this$static.setAttribute(name_0, value_0);
}

function $setClassName_0(this$static, className){
  this$static.className = className || '';
}

function $setId(this$static, id_0){
  this$static.id = id_0;
}

function $setInnerHTML(this$static, html){
  this$static.innerHTML = html || '';
}

function $setInnerText(this$static, text_0){
  ($clinit_DOMImpl() , impl_0).setInnerText(this$static, text_0);
}

function indexOfName(nameList, name_0){
  var idx, last, lastPos;
  idx = nameList.indexOf(name_0);
  while (idx != -1) {
    if (idx == 0 || nameList.charCodeAt(idx - 1) == 32) {
      last = idx + name_0.length;
      lastPos = nameList.length;
      if (last == lastPos || last < lastPos && nameList.charCodeAt(last) == 32) {
        break;
      }
    }
    idx = nameList.indexOf(name_0, idx + 1);
  }
  return idx;
}

function is_0(o){
  if (is(o)) {
    return !!o && o.nodeType == 1;
  }
  return false;
}

function trimClassName(className){
  className = $trim(className);
  return className;
}

function $setLoop(this$static, loop){
  loop?(this$static.setAttribute('loop', '') , undefined):(this$static.removeAttribute('loop') , undefined);
}

function $setSrc(this$static, url_0){
  this$static.src = url_0;
}

function $setVolume_0(this$static, volume){
  this$static.volume = volume;
}

function $clinit_DOMImpl(){
  $clinit_DOMImpl = emptyMethod;
  impl_0 = castTo(create_com_google_gwt_dom_client_DOMImpl(), 81);
}

function $ensureDocumentScrollingElement(this$static, document_0){
  var scrollingElement;
  scrollingElement = this$static.getDocumentScrollingElement(document_0);
  return scrollingElement?scrollingElement:document_0.documentElement;
}

function $getFirstChildElement_0(elem){
  var child = elem.firstChild;
  while (child && child.nodeType != 1)
    child = child.nextSibling;
  return child;
}

function $getNextSiblingElement(elem){
  var sib = elem.nextSibling;
  while (sib && sib.nodeType != 1)
    sib = sib.nextSibling;
  return sib;
}

function $getParentElement(node){
  var parent_0 = node.parentNode;
  (!parent_0 || parent_0.nodeType != 1) && (parent_0 = null);
  return parent_0;
}

function $getScrollLeft_0(this$static, doc){
  var scrollingElement;
  return $getScrollLeft((scrollingElement = $getDocumentScrollingElement(this$static, doc) , scrollingElement?scrollingElement:doc.documentElement));
}

function $getScrollTop(this$static, doc){
  var scrollingElement;
  return ((scrollingElement = $getDocumentScrollingElement(this$static, doc) , scrollingElement?scrollingElement:doc.documentElement).scrollTop || 0) | 0;
}

function $getSubPixelAbsoluteLeft(elem){
  var left = 0;
  var curr = elem;
  while (curr.offsetParent) {
    left -= curr.scrollLeft;
    curr = curr.parentNode;
  }
  while (elem) {
    left += elem.offsetLeft;
    elem = elem.offsetParent;
  }
  return left;
}

function $getSubPixelAbsoluteTop(elem){
  var top_0 = 0;
  var curr = elem;
  while (curr.offsetParent) {
    top_0 -= curr.scrollTop;
    curr = curr.parentNode;
  }
  while (elem) {
    top_0 += elem.offsetTop;
    elem = elem.offsetParent;
  }
  return top_0;
}

defineClass(81, 1, $intern_24);
_.eventGetCurrentTarget = function eventGetCurrentTarget(event_0){
  return event_0.currentTarget;
}
;
_.getAbsoluteLeft = function getAbsoluteLeft(elem){
  return $getSubPixelAbsoluteLeft(elem) | 0;
}
;
_.getAbsoluteTop = function getAbsoluteTop(elem){
  return $getSubPixelAbsoluteTop(elem) | 0;
}
;
_.getBodyOffsetLeft = function getBodyOffsetLeft(doc){
  return 0;
}
;
_.getBodyOffsetTop = function getBodyOffsetTop(doc){
  return 0;
}
;
_.getDocumentScrollingElement = function getDocumentScrollingElement(doc){
  return $equals(doc.compatMode, 'CSS1Compat')?doc.documentElement:doc.body;
}
;
_.getInnerText = function getInnerText(node){
  var text_0 = '', child = node.firstChild;
  while (child) {
    child.nodeType == 1?(text_0 += this.getInnerText(child)):child.nodeValue && (text_0 += child.nodeValue);
    child = child.nextSibling;
  }
  return text_0;
}
;
_.getScrollLeft = function getScrollLeft(elem){
  return (elem.scrollLeft || 0) | 0;
}
;
_.setInnerText = function setInnerText(elem, text_0){
  while (elem.firstChild) {
    elem.removeChild(elem.firstChild);
  }
  text_0 != null && elem.appendChild(elem.ownerDocument.createTextNode(text_0));
}
;
_.toString_1 = function toString_7(elem){
  return elem.outerHTML;
}
;
var impl_0;
var Lcom_google_gwt_dom_client_DOMImpl_2_classLit = createForClass('com.google.gwt.dom.client', 'DOMImpl', 81);
function $getDocumentScrollingElement(this$static, doc){
  if (doc.scrollingElement) {
    return doc.scrollingElement;
  }
  return this$static.getLegacyDocumentScrollingElement(doc);
}

defineClass(489, 81, $intern_24);
_.eventGetRelatedTarget = function eventGetRelatedTarget(evt){
  return evt.relatedTarget;
}
;
_.eventGetTarget = function eventGetTarget(evt){
  return evt.target;
}
;
_.eventPreventDefault = function eventPreventDefault(evt){
  evt.preventDefault();
}
;
_.getDocumentScrollingElement = function getDocumentScrollingElement_0(doc){
  return $getDocumentScrollingElement(this, doc);
}
;
_.getInnerText = function getInnerText_0(elem){
  return elem.textContent;
}
;
_.getLegacyDocumentScrollingElement = function getLegacyDocumentScrollingElement(doc){
  return $equals(doc.compatMode, 'CSS1Compat')?doc.documentElement:doc.body;
}
;
_.isOrHasChild = function isOrHasChild(parent_0, child){
  return parent_0.contains(child);
}
;
_.setInnerText = function setInnerText_0(elem, text_0){
  elem.textContent = text_0 || '';
}
;
var Lcom_google_gwt_dom_client_DOMImplStandard_2_classLit = createForClass('com.google.gwt.dom.client', 'DOMImplStandard', 489);
function $getAbsoluteLeftImpl(viewport, elem){
  if (Element.prototype.getBoundingClientRect) {
    return elem.getBoundingClientRect().left + viewport.scrollLeft | 0;
  }
   else {
    var doc = elem.ownerDocument;
    return doc.getBoxObjectFor(elem).screenX - doc.getBoxObjectFor(doc.documentElement).screenX;
  }
}

function $getAbsoluteTopImpl(viewport, elem){
  if (Element.prototype.getBoundingClientRect) {
    return elem.getBoundingClientRect().top + viewport.scrollTop | 0;
  }
   else {
    var doc = elem.ownerDocument;
    return doc.getBoxObjectFor(elem).screenY - doc.getBoxObjectFor(doc.documentElement).screenY;
  }
}

function DOMImplMozilla(){
  $clinit_DOMImpl();
}

function getGeckoVersion(){
  var result = /rv:([0-9]+)\.([0-9]+)(\.([0-9]+))?.*?/.exec(navigator.userAgent.toLowerCase());
  if (result && result.length >= 3) {
    var version = parseInt(result[1]) * 1000000 + parseInt(result[2]) * $intern_21 + parseInt(result.length >= 5 && !isNaN(result[4])?result[4]:0);
    return version;
  }
  return -1;
}

defineClass(383, 489, $intern_24, DOMImplMozilla);
_.eventGetRelatedTarget = function eventGetRelatedTarget_0(evt){
  var relatedTarget = evt.relatedTarget;
  if (!relatedTarget) {
    return null;
  }
  try {
    var nodeName = relatedTarget.nodeName;
    return relatedTarget;
  }
   catch (e) {
    return null;
  }
}
;
_.getAbsoluteLeft = function getAbsoluteLeft_0(elem){
  return $getAbsoluteLeftImpl($getViewportElement(elem.ownerDocument), elem);
}
;
_.getAbsoluteTop = function getAbsoluteTop_0(elem){
  return $getAbsoluteTopImpl($getViewportElement(elem.ownerDocument), elem);
}
;
_.getBodyOffsetLeft = function getBodyOffsetLeft_0(doc){
  var style = $wnd.getComputedStyle(doc.documentElement, null);
  if (style == null) {
    return 0;
  }
  return parseInt(style.marginLeft, 10) + parseInt(style.borderLeftWidth, 10);
}
;
_.getBodyOffsetTop = function getBodyOffsetTop_0(doc){
  var style = $wnd.getComputedStyle(doc.documentElement, null);
  if (style == null) {
    return 0;
  }
  return parseInt(style.marginTop, 10) + parseInt(style.borderTopWidth, 10);
}
;
_.getScrollLeft = function getScrollLeft_0(elem){
  var geckoVersion, style;
  geckoVersion = getGeckoVersion();
  if (!(geckoVersion != -1 && geckoVersion >= 1009000) && (style = elem.ownerDocument.defaultView.getComputedStyle(elem, null) , style.direction == 'rtl')) {
    return ((elem.scrollLeft || 0) | 0) - (((elem.scrollWidth || 0) | 0) - (elem.clientWidth | 0));
  }
  return (elem.scrollLeft || 0) | 0;
}
;
_.isOrHasChild = function isOrHasChild_0(parent_0, child){
  return parent_0 === child || !!(parent_0.compareDocumentPosition(child) & 16);
}
;
_.toString_1 = function toString_8(elem){
  var doc = elem.ownerDocument;
  var temp = elem.cloneNode(true);
  var tempDiv = doc.createElement('DIV');
  tempDiv.appendChild(temp);
  outer = tempDiv.innerHTML;
  temp.innerHTML = '';
  return outer;
}
;
var Lcom_google_gwt_dom_client_DOMImplMozilla_2_classLit = createForClass('com.google.gwt.dom.client', 'DOMImplMozilla', 383);
function getAbsoluteLeftUsingOffsets(elem){
  if (elem.offsetLeft == null) {
    return 0;
  }
  var left = 0;
  var doc = elem.ownerDocument;
  var curr = elem.parentNode;
  if (curr) {
    while (curr.offsetParent) {
      left -= curr.scrollLeft;
      doc.defaultView.getComputedStyle(curr, '').getPropertyValue('direction') == 'rtl' && (left += curr.scrollWidth - curr.clientWidth);
      curr = curr.parentNode;
    }
  }
  while (elem) {
    left += elem.offsetLeft;
    if (doc.defaultView.getComputedStyle(elem, '')['position'] == 'fixed') {
      left += doc.body.scrollLeft;
      return left;
    }
    var parent_0 = elem.offsetParent;
    parent_0 && $wnd.devicePixelRatio && (left += parseInt(doc.defaultView.getComputedStyle(parent_0, '').getPropertyValue('border-left-width')));
    if (parent_0 && parent_0.tagName == 'BODY' && elem.style.position == 'absolute') {
      break;
    }
    elem = parent_0;
  }
  return left;
}

function getAbsoluteTopUsingOffsets(elem){
  if (elem.offsetTop == null) {
    return 0;
  }
  var top_0 = 0;
  var doc = elem.ownerDocument;
  var curr = elem.parentNode;
  if (curr) {
    while (curr.offsetParent) {
      top_0 -= curr.scrollTop;
      curr = curr.parentNode;
    }
  }
  while (elem) {
    top_0 += elem.offsetTop;
    if (doc.defaultView.getComputedStyle(elem, '')['position'] == 'fixed') {
      top_0 += doc.body.scrollTop;
      return top_0;
    }
    var parent_0 = elem.offsetParent;
    parent_0 && $wnd.devicePixelRatio && (top_0 += parseInt(doc.defaultView.getComputedStyle(parent_0, '').getPropertyValue('border-top-width')));
    if (parent_0 && parent_0.tagName == 'BODY' && elem.style.position == 'absolute') {
      break;
    }
    elem = parent_0;
  }
  return top_0;
}

defineClass(490, 489, $intern_24);
_.eventGetCurrentTarget = function eventGetCurrentTarget_0(event_0){
  return event_0.currentTarget || $wnd;
}
;
_.getAbsoluteLeft = function getAbsoluteLeft_1(elem){
  var left, rect;
  rect = elem.getBoundingClientRect && elem.getBoundingClientRect();
  left = rect?rect.left + $getScrollLeft_0(this, elem.ownerDocument):getAbsoluteLeftUsingOffsets(elem);
  return left | 0;
}
;
_.getAbsoluteTop = function getAbsoluteTop_1(elem){
  var rect, top_0, top_1;
  rect = elem.getBoundingClientRect && elem.getBoundingClientRect();
  top_0 = rect?rect.top + $getScrollTop(this, elem.ownerDocument):getAbsoluteTopUsingOffsets(elem);
  return top_0 | 0;
}
;
_.getScrollLeft = function getScrollLeft_1(elem){
  if (!$equalsIgnoreCase('body', ($clinit_DOMImpl() , elem).tagName) && elem.ownerDocument.defaultView.getComputedStyle(elem, '').direction == 'rtl') {
    return ((elem.scrollLeft || 0) | 0) - (((elem.scrollWidth || 0) | 0) - (elem.clientWidth | 0));
  }
  return (elem.scrollLeft || 0) | 0;
}
;
var Lcom_google_gwt_dom_client_DOMImplStandardBase_2_classLit = createForClass('com.google.gwt.dom.client', 'DOMImplStandardBase', 490);
function DOMImplWebkit(){
  $clinit_DOMImpl();
}

defineClass(382, 490, $intern_24, DOMImplWebkit);
_.eventGetTarget = function eventGetTarget_0(evt){
  var target = evt.target;
  target && target.nodeType == 3 && (target = target.parentNode);
  return target;
}
;
_.getLegacyDocumentScrollingElement = function getLegacyDocumentScrollingElement_0(doc){
  return doc.body;
}
;
var Lcom_google_gwt_dom_client_DOMImplWebkit_2_classLit = createForClass('com.google.gwt.dom.client', 'DOMImplWebkit', 382);
function $createButtonElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('button');
}

function $createCheckInputElement(this$static){
  var e;
  return e = ($clinit_DOMImpl() , this$static).createElement('INPUT') , e.type = 'checkbox' , e.value = 'on' , e;
}

function $createDivElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('div');
}

function $createElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('input');
}

function $createImageElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('img');
}

function $createStyleElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('style');
}

function $createTBodyElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('tbody');
}

function $createTDElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('td');
}

function $createTRElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('tr');
}

function $createTableElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('table');
}

function $createTextInputElement(this$static){
  var e;
  return e = ($clinit_DOMImpl() , this$static).createElement('INPUT') , e.type = 'text' , e;
}

function $createUniqueId(this$static){
  !this$static.gwt_uid && (this$static.gwt_uid = 1);
  return 'gwt-uid-' + this$static.gwt_uid++;
}

function $getBodyOffsetLeft(this$static){
  return ($clinit_DOMImpl() , impl_0).getBodyOffsetLeft(this$static);
}

function $getBodyOffsetTop(this$static){
  return ($clinit_DOMImpl() , impl_0).getBodyOffsetTop(this$static);
}

function $getClientHeight(this$static){
  return ($equals(this$static.compatMode, 'CSS1Compat')?this$static.documentElement:this$static.body).clientHeight | 0;
}

function $getClientWidth(this$static){
  return ($equals(this$static.compatMode, 'CSS1Compat')?this$static.documentElement:this$static.body).clientWidth | 0;
}

function $getScrollHeight(this$static){
  return (($equals(this$static.compatMode, 'CSS1Compat')?this$static.documentElement:this$static.body).scrollHeight || 0) | 0;
}

function $getScrollLeft_1(this$static){
  return $getScrollLeft($ensureDocumentScrollingElement(($clinit_DOMImpl() , impl_0), this$static));
}

function $getScrollTop_0(this$static){
  return ($ensureDocumentScrollingElement(($clinit_DOMImpl() , impl_0), this$static).scrollTop || 0) | 0;
}

function $getScrollWidth(this$static){
  return (($equals(this$static.compatMode, 'CSS1Compat')?this$static.documentElement:this$static.body).scrollWidth || 0) | 0;
}

function $getViewportElement(this$static){
  return $equals(this$static.compatMode, 'CSS1Compat')?this$static.documentElement:this$static.body;
}

function $setChecked_0(this$static, checked){
  this$static.checked = checked;
}

function $setValue_0(this$static, value_0){
  this$static.value = value_0;
}

function $clinit_Style$Display(){
  $clinit_Style$Display = emptyMethod;
  NONE = new Style$Display$1;
  BLOCK = new Style$Display$2;
  INLINE = new Style$Display$3;
  INLINE_BLOCK = new Style$Display$4;
  INLINE_TABLE = new Style$Display$5;
  LIST_ITEM = new Style$Display$6;
  RUN_IN = new Style$Display$7;
  TABLE = new Style$Display$8;
  TABLE_CAPTION = new Style$Display$9;
  TABLE_COLUMN_GROUP = new Style$Display$10;
  TABLE_HEADER_GROUP = new Style$Display$11;
  TABLE_FOOTER_GROUP = new Style$Display$12;
  TABLE_ROW_GROUP = new Style$Display$13;
  TABLE_CELL = new Style$Display$14;
  TABLE_COLUMN = new Style$Display$15;
  TABLE_ROW = new Style$Display$16;
  INITIAL_0 = new Style$Display$17;
  FLEX = new Style$Display$18;
  INLINE_FLEX = new Style$Display$19;
}

function Style$Display(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_9(){
  $clinit_Style$Display();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_dom_client_Style$Display_2_classLit, 1), $intern_0, 9, 0, [NONE, BLOCK, INLINE, INLINE_BLOCK, INLINE_TABLE, LIST_ITEM, RUN_IN, TABLE, TABLE_CAPTION, TABLE_COLUMN_GROUP, TABLE_HEADER_GROUP, TABLE_FOOTER_GROUP, TABLE_ROW_GROUP, TABLE_CELL, TABLE_COLUMN, TABLE_ROW, INITIAL_0, FLEX, INLINE_FLEX]);
}

defineClass(9, 5, $intern_25);
var BLOCK, FLEX, INITIAL_0, INLINE, INLINE_BLOCK, INLINE_FLEX, INLINE_TABLE, LIST_ITEM, NONE, RUN_IN, TABLE, TABLE_CAPTION, TABLE_CELL, TABLE_COLUMN, TABLE_COLUMN_GROUP, TABLE_FOOTER_GROUP, TABLE_HEADER_GROUP, TABLE_ROW, TABLE_ROW_GROUP;
var Lcom_google_gwt_dom_client_Style$Display_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display', 9, values_9);
function Style$Display$1(){
  Style$Display.call(this, 'NONE', 0);
}

defineClass(334, 9, $intern_25, Style$Display$1);
var Lcom_google_gwt_dom_client_Style$Display$1_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/1', 334, null);
function Style$Display$10(){
  Style$Display.call(this, 'TABLE_COLUMN_GROUP', 9);
}

defineClass(343, 9, $intern_25, Style$Display$10);
var Lcom_google_gwt_dom_client_Style$Display$10_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/10', 343, null);
function Style$Display$11(){
  Style$Display.call(this, 'TABLE_HEADER_GROUP', 10);
}

defineClass(344, 9, $intern_25, Style$Display$11);
var Lcom_google_gwt_dom_client_Style$Display$11_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/11', 344, null);
function Style$Display$12(){
  Style$Display.call(this, 'TABLE_FOOTER_GROUP', 11);
}

defineClass(345, 9, $intern_25, Style$Display$12);
var Lcom_google_gwt_dom_client_Style$Display$12_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/12', 345, null);
function Style$Display$13(){
  Style$Display.call(this, 'TABLE_ROW_GROUP', 12);
}

defineClass(346, 9, $intern_25, Style$Display$13);
var Lcom_google_gwt_dom_client_Style$Display$13_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/13', 346, null);
function Style$Display$14(){
  Style$Display.call(this, 'TABLE_CELL', 13);
}

defineClass(347, 9, $intern_25, Style$Display$14);
var Lcom_google_gwt_dom_client_Style$Display$14_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/14', 347, null);
function Style$Display$15(){
  Style$Display.call(this, 'TABLE_COLUMN', 14);
}

defineClass(348, 9, $intern_25, Style$Display$15);
var Lcom_google_gwt_dom_client_Style$Display$15_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/15', 348, null);
function Style$Display$16(){
  Style$Display.call(this, 'TABLE_ROW', 15);
}

defineClass(349, 9, $intern_25, Style$Display$16);
var Lcom_google_gwt_dom_client_Style$Display$16_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/16', 349, null);
function Style$Display$17(){
  Style$Display.call(this, 'INITIAL', 16);
}

defineClass(350, 9, $intern_25, Style$Display$17);
var Lcom_google_gwt_dom_client_Style$Display$17_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/17', 350, null);
function Style$Display$18(){
  Style$Display.call(this, 'FLEX', 17);
}

defineClass(351, 9, $intern_25, Style$Display$18);
var Lcom_google_gwt_dom_client_Style$Display$18_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/18', 351, null);
function Style$Display$19(){
  Style$Display.call(this, 'INLINE_FLEX', 18);
}

defineClass(352, 9, $intern_25, Style$Display$19);
var Lcom_google_gwt_dom_client_Style$Display$19_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/19', 352, null);
function Style$Display$2(){
  Style$Display.call(this, 'BLOCK', 1);
}

defineClass(335, 9, $intern_25, Style$Display$2);
var Lcom_google_gwt_dom_client_Style$Display$2_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/2', 335, null);
function Style$Display$3(){
  Style$Display.call(this, 'INLINE', 2);
}

defineClass(336, 9, $intern_25, Style$Display$3);
var Lcom_google_gwt_dom_client_Style$Display$3_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/3', 336, null);
function Style$Display$4(){
  Style$Display.call(this, 'INLINE_BLOCK', 3);
}

defineClass(337, 9, $intern_25, Style$Display$4);
var Lcom_google_gwt_dom_client_Style$Display$4_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/4', 337, null);
function Style$Display$5(){
  Style$Display.call(this, 'INLINE_TABLE', 4);
}

defineClass(338, 9, $intern_25, Style$Display$5);
var Lcom_google_gwt_dom_client_Style$Display$5_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/5', 338, null);
function Style$Display$6(){
  Style$Display.call(this, 'LIST_ITEM', 5);
}

defineClass(339, 9, $intern_25, Style$Display$6);
var Lcom_google_gwt_dom_client_Style$Display$6_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/6', 339, null);
function Style$Display$7(){
  Style$Display.call(this, 'RUN_IN', 6);
}

defineClass(340, 9, $intern_25, Style$Display$7);
var Lcom_google_gwt_dom_client_Style$Display$7_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/7', 340, null);
function Style$Display$8(){
  Style$Display.call(this, 'TABLE', 7);
}

defineClass(341, 9, $intern_25, Style$Display$8);
var Lcom_google_gwt_dom_client_Style$Display$8_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/8', 341, null);
function Style$Display$9(){
  Style$Display.call(this, 'TABLE_CAPTION', 8);
}

defineClass(342, 9, $intern_25, Style$Display$9);
var Lcom_google_gwt_dom_client_Style$Display$9_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/9', 342, null);
function $clinit_Style$Float(){
  $clinit_Style$Float = emptyMethod;
  LEFT = new Style$Float$1;
  RIGHT = new Style$Float$2;
  NONE_0 = new Style$Float$3;
}

function Style$Float(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_10(){
  $clinit_Style$Float();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_dom_client_Style$Float_2_classLit, 1), $intern_0, 60, 0, [LEFT, RIGHT, NONE_0]);
}

defineClass(60, 5, $intern_26);
var LEFT, NONE_0, RIGHT;
var Lcom_google_gwt_dom_client_Style$Float_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Float', 60, values_10);
function Style$Float$1(){
  Style$Float.call(this, 'LEFT', 0);
}

defineClass(353, 60, $intern_26, Style$Float$1);
var Lcom_google_gwt_dom_client_Style$Float$1_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Float/1', 353, null);
function Style$Float$2(){
  Style$Float.call(this, 'RIGHT', 1);
}

defineClass(354, 60, $intern_26, Style$Float$2);
var Lcom_google_gwt_dom_client_Style$Float$2_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Float/2', 354, null);
function Style$Float$3(){
  Style$Float.call(this, 'NONE', 2);
}

defineClass(355, 60, $intern_26, Style$Float$3);
var Lcom_google_gwt_dom_client_Style$Float$3_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Float/3', 355, null);
function $clinit_Style$Overflow(){
  $clinit_Style$Overflow = emptyMethod;
  VISIBLE = new Style$Overflow$1;
  HIDDEN = new Style$Overflow$2;
  SCROLL = new Style$Overflow$3;
  AUTO = new Style$Overflow$4;
}

function Style$Overflow(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_11(){
  $clinit_Style$Overflow();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_dom_client_Style$Overflow_2_classLit, 1), $intern_0, 50, 0, [VISIBLE, HIDDEN, SCROLL, AUTO]);
}

defineClass(50, 5, $intern_27);
var AUTO, HIDDEN, SCROLL, VISIBLE;
var Lcom_google_gwt_dom_client_Style$Overflow_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Overflow', 50, values_11);
function Style$Overflow$1(){
  Style$Overflow.call(this, 'VISIBLE', 0);
}

defineClass(356, 50, $intern_27, Style$Overflow$1);
var Lcom_google_gwt_dom_client_Style$Overflow$1_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Overflow/1', 356, null);
function Style$Overflow$2(){
  Style$Overflow.call(this, 'HIDDEN', 1);
}

defineClass(357, 50, $intern_27, Style$Overflow$2);
var Lcom_google_gwt_dom_client_Style$Overflow$2_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Overflow/2', 357, null);
function Style$Overflow$3(){
  Style$Overflow.call(this, 'SCROLL', 2);
}

defineClass(358, 50, $intern_27, Style$Overflow$3);
var Lcom_google_gwt_dom_client_Style$Overflow$3_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Overflow/3', 358, null);
function Style$Overflow$4(){
  Style$Overflow.call(this, 'AUTO', 3);
}

defineClass(359, 50, $intern_27, Style$Overflow$4);
var Lcom_google_gwt_dom_client_Style$Overflow$4_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Overflow/4', 359, null);
function $clinit_Style$TextAlign(){
  $clinit_Style$TextAlign = emptyMethod;
  CENTER_0 = new Style$TextAlign$1;
  JUSTIFY = new Style$TextAlign$2;
  LEFT_0 = new Style$TextAlign$3;
  RIGHT_0 = new Style$TextAlign$4;
}

function Style$TextAlign(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_12(){
  $clinit_Style$TextAlign();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_dom_client_Style$TextAlign_2_classLit, 1), $intern_0, 51, 0, [CENTER_0, JUSTIFY, LEFT_0, RIGHT_0]);
}

defineClass(51, 5, $intern_28);
var CENTER_0, JUSTIFY, LEFT_0, RIGHT_0;
var Lcom_google_gwt_dom_client_Style$TextAlign_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/TextAlign', 51, values_12);
function Style$TextAlign$1(){
  Style$TextAlign.call(this, 'CENTER', 0);
}

defineClass(360, 51, $intern_28, Style$TextAlign$1);
var Lcom_google_gwt_dom_client_Style$TextAlign$1_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/TextAlign/1', 360, null);
function Style$TextAlign$2(){
  Style$TextAlign.call(this, 'JUSTIFY', 1);
}

defineClass(361, 51, $intern_28, Style$TextAlign$2);
var Lcom_google_gwt_dom_client_Style$TextAlign$2_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/TextAlign/2', 361, null);
function Style$TextAlign$3(){
  Style$TextAlign.call(this, 'LEFT', 2);
}

defineClass(362, 51, $intern_28, Style$TextAlign$3);
var Lcom_google_gwt_dom_client_Style$TextAlign$3_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/TextAlign/3', 362, null);
function Style$TextAlign$4(){
  Style$TextAlign.call(this, 'RIGHT', 3);
}

defineClass(363, 51, $intern_28, Style$TextAlign$4);
var Lcom_google_gwt_dom_client_Style$TextAlign$4_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/TextAlign/4', 363, null);
function $clinit_Style$Unit(){
  $clinit_Style$Unit = emptyMethod;
  PX = new Style$Unit$1;
  PCT = new Style$Unit$2;
  EM = new Style$Unit$3;
  EX = new Style$Unit$4;
  PT = new Style$Unit$5;
  PC = new Style$Unit$6;
  IN = new Style$Unit$7;
  CM = new Style$Unit$8;
  MM = new Style$Unit$9;
}

function Style$Unit(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_13(){
  $clinit_Style$Unit();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_dom_client_Style$Unit_2_classLit, 1), $intern_0, 20, 0, [PX, PCT, EM, EX, PT, PC, IN, CM, MM]);
}

defineClass(20, 5, $intern_29);
var CM, EM, EX, IN, MM, PC, PCT, PT, PX;
var Lcom_google_gwt_dom_client_Style$Unit_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit', 20, values_13);
function Style$Unit$1(){
  Style$Unit.call(this, 'PX', 0);
}

defineClass(325, 20, $intern_29, Style$Unit$1);
var Lcom_google_gwt_dom_client_Style$Unit$1_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/1', 325, null);
function Style$Unit$2(){
  Style$Unit.call(this, 'PCT', 1);
}

defineClass(326, 20, $intern_29, Style$Unit$2);
var Lcom_google_gwt_dom_client_Style$Unit$2_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/2', 326, null);
function Style$Unit$3(){
  Style$Unit.call(this, 'EM', 2);
}

defineClass(327, 20, $intern_29, Style$Unit$3);
var Lcom_google_gwt_dom_client_Style$Unit$3_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/3', 327, null);
function Style$Unit$4(){
  Style$Unit.call(this, 'EX', 3);
}

defineClass(328, 20, $intern_29, Style$Unit$4);
var Lcom_google_gwt_dom_client_Style$Unit$4_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/4', 328, null);
function Style$Unit$5(){
  Style$Unit.call(this, 'PT', 4);
}

defineClass(329, 20, $intern_29, Style$Unit$5);
var Lcom_google_gwt_dom_client_Style$Unit$5_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/5', 329, null);
function Style$Unit$6(){
  Style$Unit.call(this, 'PC', 5);
}

defineClass(330, 20, $intern_29, Style$Unit$6);
var Lcom_google_gwt_dom_client_Style$Unit$6_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/6', 330, null);
function Style$Unit$7(){
  Style$Unit.call(this, 'IN', 6);
}

defineClass(331, 20, $intern_29, Style$Unit$7);
var Lcom_google_gwt_dom_client_Style$Unit$7_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/7', 331, null);
function Style$Unit$8(){
  Style$Unit.call(this, 'CM', 7);
}

defineClass(332, 20, $intern_29, Style$Unit$8);
var Lcom_google_gwt_dom_client_Style$Unit$8_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/8', 332, null);
function Style$Unit$9(){
  Style$Unit.call(this, 'MM', 8);
}

defineClass(333, 20, $intern_29, Style$Unit$9);
var Lcom_google_gwt_dom_client_Style$Unit$9_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/9', 333, null);
function $clinit_StyleInjector(){
  $clinit_StyleInjector = emptyMethod;
  toInject = [];
  toInjectAtEnd = [];
  toInjectAtStart = [];
  flusher = new StyleInjector$1;
}

function flush(){
  $clinit_StyleInjector();
  var css, maybeReturn, toReturn;
  toReturn = null;
  if (toInjectAtStart.length != 0) {
    css = toInjectAtStart.join('');
    maybeReturn = $injectStyleSheetAtStart(($clinit_StyleInjector$StyleInjectorImpl() , IMPL), css);
    !toInjectAtStart && (toReturn = maybeReturn);
    toInjectAtStart.length = 0;
  }
  if (toInject.length != 0) {
    css = toInject.join('');
    maybeReturn = $injectStyleSheet(($clinit_StyleInjector$StyleInjectorImpl() , IMPL), css);
    !toInject && (toReturn = maybeReturn);
    toInject.length = 0;
  }
  if (toInjectAtEnd.length != 0) {
    css = toInjectAtEnd.join('');
    maybeReturn = $injectStyleSheet(($clinit_StyleInjector$StyleInjectorImpl() , IMPL), css);
    !toInjectAtEnd && (toReturn = maybeReturn);
    toInjectAtEnd.length = 0;
  }
  needsInjection = false;
  return toReturn;
}

function inject(css){
  $clinit_StyleInjector();
  $push(toInject, css);
  schedule();
}

function schedule(){
  if (!needsInjection) {
    needsInjection = true;
    $scheduleFinally(($clinit_SchedulerImpl() , INSTANCE), flusher);
  }
}

var flusher, needsInjection = false, toInject, toInjectAtEnd, toInjectAtStart;
function StyleInjector$1(){
}

defineClass(433, 1, {}, StyleInjector$1);
_.execute = function execute_4(){
  ($clinit_StyleInjector() , needsInjection) && flush();
}
;
var Lcom_google_gwt_dom_client_StyleInjector$1_2_classLit = createForClass('com.google.gwt.dom.client', 'StyleInjector/1', 433);
function $clinit_StyleInjector$StyleInjectorImpl(){
  $clinit_StyleInjector$StyleInjectorImpl = emptyMethod;
  IMPL = new StyleInjector$StyleInjectorImpl;
}

function $createElement_0(contents){
  var style;
  style = $createStyleElement($doc);
  style['language'] = 'text/css';
  ($clinit_DOMImpl() , impl_0).setInnerText(style, contents);
  return style;
}

function $getHead(this$static){
  var elt;
  if (!this$static.head) {
    elt = $doc.getElementsByTagName('head')[0];
    this$static.head = elt;
  }
  return this$static.head;
}

function $injectStyleSheet(this$static, contents){
  var style;
  style = $createElement_0(contents);
  $appendChild($getHead(this$static), style);
  return style;
}

function $injectStyleSheetAtStart(this$static, contents){
  var style;
  style = $createElement_0(contents);
  $insertBefore($getHead(this$static), style, this$static.head.firstChild);
  return style;
}

function StyleInjector$StyleInjectorImpl(){
}

defineClass(432, 1, {}, StyleInjector$StyleInjectorImpl);
var IMPL;
var Lcom_google_gwt_dom_client_StyleInjector$StyleInjectorImpl_2_classLit = createForClass('com.google.gwt.dom.client', 'StyleInjector/StyleInjectorImpl', 432);
function $setValue_1(this$static, value_0){
  this$static.value = value_0;
}

defineClass(485, 1, {});
_.toString_0 = function toString_9(){
  return 'An event type';
}
;
var Lcom_google_web_bindery_event_shared_Event_2_classLit = createForClass('com.google.web.bindery.event.shared', 'Event', 485);
function $overrideSource(this$static, source){
  this$static.source = source;
}

defineClass(486, 485, {});
_.revive = function revive(){
  this.dead = false;
  this.source = null;
}
;
_.dead = false;
var Lcom_google_gwt_event_shared_GwtEvent_2_classLit = createForClass('com.google.gwt.event.shared', 'GwtEvent', 486);
function CloseEvent_0(){
}

function fire_0(source){
  var event_0;
  if (TYPE) {
    event_0 = new CloseEvent_0;
    source.fireEvent(event_0);
  }
}

defineClass(421, 486, {}, CloseEvent_0);
_.dispatch = function dispatch(handler){
  castTo(handler, 506);
  detachWidgets();
}
;
_.getAssociatedType = function getAssociatedType(){
  return TYPE;
}
;
var TYPE;
var Lcom_google_gwt_event_logical_shared_CloseEvent_2_classLit = createForClass('com.google.gwt.event.logical.shared', 'CloseEvent', 421);
function ResizeEvent(){
}

function fire_1(source){
  var event_0;
  if (TYPE_0) {
    event_0 = new ResizeEvent;
    $fireEvent(source, event_0);
  }
}

defineClass(436, 486, {}, ResizeEvent);
_.dispatch = function dispatch_0(handler){
  castTo(handler, 507);
  $onResize();
}
;
_.getAssociatedType = function getAssociatedType_0(){
  return TYPE_0;
}
;
var TYPE_0;
var Lcom_google_gwt_event_logical_shared_ResizeEvent_2_classLit = createForClass('com.google.gwt.event.logical.shared', 'ResizeEvent', 436);
function ValueChangeEvent(value_0){
  this.value_0 = value_0;
}

function fire_2(source, value_0){
  var event_0;
  if (TYPE_1) {
    event_0 = new ValueChangeEvent(value_0);
    $fireEvent(source.handlers, event_0);
  }
}

defineClass(396, 486, {}, ValueChangeEvent);
_.dispatch = function dispatch_1(handler){
  castTo(handler, 455).onValueChange(this);
}
;
_.getAssociatedType = function getAssociatedType_1(){
  return TYPE_1;
}
;
var TYPE_1;
var Lcom_google_gwt_event_logical_shared_ValueChangeEvent_2_classLit = createForClass('com.google.gwt.event.logical.shared', 'ValueChangeEvent', 396);
defineClass(368, 1, {});
_.hashCode_0 = function hashCode_5(){
  return this.index_0;
}
;
_.toString_0 = function toString_10(){
  return 'Event type';
}
;
_.index_0 = 0;
var nextHashCode = 0;
var Lcom_google_web_bindery_event_shared_Event$Type_2_classLit = createForClass('com.google.web.bindery.event.shared', 'Event/Type', 368);
function GwtEvent$Type(){
  this.index_0 = ++nextHashCode;
}

defineClass(97, 368, {}, GwtEvent$Type);
var Lcom_google_gwt_event_shared_GwtEvent$Type_2_classLit = createForClass('com.google.gwt.event.shared', 'GwtEvent/Type', 97);
function $addHandler(this$static, type_0, handler){
  return new LegacyHandlerWrapper($doAdd(this$static.eventBus, type_0, handler));
}

function $fireEvent(this$static, event_0){
  var e, oldSource;
  !event_0.dead || event_0.revive();
  oldSource = event_0.source;
  $overrideSource(event_0, this$static.source);
  try {
    $doFire(this$static.eventBus, event_0);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 84)) {
      e = $e0;
      throw toJs(new UmbrellaException_0(e.causes));
    }
     else 
      throw toJs($e0);
  }
   finally {
    oldSource == null?(event_0.dead = true , event_0.source = null):(event_0.source = oldSource);
  }
}

function $isEventHandled(this$static, e){
  return $isEventHandled_0(this$static.eventBus, e);
}

function HandlerManager(){
  HandlerManager_0.call(this, false);
}

function HandlerManager_0(fireInReverseOrder){
  this.eventBus = new HandlerManager$Bus(fireInReverseOrder);
  this.source = null;
}

defineClass(111, 1, {33:1}, HandlerManager, HandlerManager_0);
_.fireEvent = function fireEvent(event_0){
  $fireEvent(this, event_0);
}
;
var Lcom_google_gwt_event_shared_HandlerManager_2_classLit = createForClass('com.google.gwt.event.shared', 'HandlerManager', 111);
defineClass(487, 1, {});
var Lcom_google_web_bindery_event_shared_EventBus_2_classLit = createForClass('com.google.web.bindery.event.shared', 'EventBus', 487);
function $defer(this$static, command){
  !this$static.deferredDeltas && (this$static.deferredDeltas = new ArrayList);
  $add_9(this$static.deferredDeltas, command);
}

function $doAdd(this$static, type_0, handler){
  var l;
  if (!type_0) {
    throw toJs(new NullPointerException_1('Cannot add a handler with a null type'));
  }
  if (!handler) {
    throw toJs(new NullPointerException_1('Cannot add a null handler'));
  }
  this$static.firingDepth > 0?$defer(this$static, new SimpleEventBus$2(this$static, type_0, handler)):(l = $ensureHandlerList(this$static, type_0, null) , l.add(handler));
  return new SimpleEventBus$1(this$static, type_0, handler);
}

function $doAddNow(this$static, type_0, source, handler){
  var l;
  l = $ensureHandlerList(this$static, type_0, source);
  l.add(handler);
}

function $doFire(this$static, event_0){
  var causes, directHandlers, e, handler, handlers, it;
  if (!event_0) {
    throw toJs(new NullPointerException_1('Cannot fire null event'));
  }
  try {
    ++this$static.firingDepth;
    handlers = (directHandlers = $getHandlerList(this$static, event_0.getAssociatedType(), null) , directHandlers);
    causes = null;
    it = this$static.isReverseOrder?handlers.listIterator_0(handlers.size()):handlers.listIterator();
    while (this$static.isReverseOrder?it.hasPrevious():it.hasNext_0()) {
      handler = this$static.isReverseOrder?it.previous():it.next_1();
      try {
        event_0.dispatch(castTo(handler, 123));
      }
       catch ($e0) {
        $e0 = toJava($e0);
        if (instanceOf($e0, 7)) {
          e = $e0;
          !causes && (causes = new HashSet);
          $put_1(causes.map_0, e, causes);
        }
         else 
          throw toJs($e0);
      }
    }
    if (causes) {
      throw toJs(new UmbrellaException(causes));
    }
  }
   finally {
    --this$static.firingDepth;
    this$static.firingDepth == 0 && $handleQueuedAddsAndRemoves(this$static);
  }
}

function $doRemoveNow(this$static, type_0, source, handler){
  var l, removed, sourceMap;
  l = $getHandlerList(this$static, type_0, source);
  removed = l.remove(handler);
  removed && l.isEmpty() && (sourceMap = castTo($get(this$static.map_0, type_0), 57) , castTo(sourceMap.remove(source), 25) , sourceMap.isEmpty() && $remove_4(this$static.map_0, type_0) , undefined);
}

function $ensureHandlerList(this$static, type_0, source){
  var handlers, sourceMap;
  sourceMap = castTo($get(this$static.map_0, type_0), 57);
  if (!sourceMap) {
    sourceMap = new HashMap;
    $put_1(this$static.map_0, type_0, sourceMap);
  }
  handlers = castTo(sourceMap.get(source), 25);
  if (!handlers) {
    handlers = new ArrayList;
    sourceMap.put(source, handlers);
  }
  return handlers;
}

function $getHandlerList(this$static, type_0, source){
  var handlers, sourceMap;
  sourceMap = castTo($get(this$static.map_0, type_0), 57);
  if (!sourceMap) {
    return $clinit_Collections() , $clinit_Collections() , EMPTY_LIST;
  }
  handlers = castTo(sourceMap.get(source), 25);
  if (!handlers) {
    return $clinit_Collections() , $clinit_Collections() , EMPTY_LIST;
  }
  return handlers;
}

function $handleQueuedAddsAndRemoves(this$static){
  var c, c$iterator;
  if (this$static.deferredDeltas) {
    try {
      for (c$iterator = new ArrayList$1(this$static.deferredDeltas); c$iterator.i < c$iterator.this$01.array.length;) {
        c = castTo($next_1(c$iterator), 456);
        c.execute();
      }
    }
     finally {
      this$static.deferredDeltas = null;
    }
  }
}

function $isEventHandled_0(this$static, eventKey){
  return $containsKey_0(this$static.map_0, eventKey);
}

defineClass(369, 487, {});
_.firingDepth = 0;
_.isReverseOrder = false;
var Lcom_google_web_bindery_event_shared_SimpleEventBus_2_classLit = createForClass('com.google.web.bindery.event.shared', 'SimpleEventBus', 369);
function $doRemove(this$static, type_0, source, handler){
  this$static.firingDepth > 0?$defer(this$static, new SimpleEventBus$3(this$static, type_0, source, handler)):$doRemoveNow(this$static, type_0, source, handler);
}

function HandlerManager$Bus(fireInReverseOrder){
  this.map_0 = new HashMap;
  this.isReverseOrder = fireInReverseOrder;
}

defineClass(370, 369, {}, HandlerManager$Bus);
var Lcom_google_gwt_event_shared_HandlerManager$Bus_2_classLit = createForClass('com.google.gwt.event.shared', 'HandlerManager/Bus', 370);
function LegacyHandlerWrapper(real){
  this.real = real;
}

defineClass(406, 1, {}, LegacyHandlerWrapper);
var Lcom_google_gwt_event_shared_LegacyHandlerWrapper_2_classLit = createForClass('com.google.gwt.event.shared', 'LegacyHandlerWrapper', 406);
function UmbrellaException(causes){
  var cause, cause$iterator, i;
  RuntimeException_1.call(this, makeMessage(causes), causes.isEmpty()?null:castTo(causes.iterator().next_1(), 7));
  this.causes = causes;
  i = 0;
  for (cause$iterator = causes.iterator(); cause$iterator.hasNext_0();) {
    cause = castTo(cause$iterator.next_1(), 7);
    if (i++ == 0) {
      continue;
    }
    $addSuppressed(this, cause);
  }
}

function makeMessage(causes){
  var b, count, first, t, t$iterator;
  count = causes.size();
  if (count == 0) {
    return null;
  }
  b = new StringBuilder_0(count == 1?'Exception caught: ':count + ' exceptions caught: ');
  first = true;
  for (t$iterator = causes.iterator(); t$iterator.hasNext_0();) {
    t = castTo(t$iterator.next_1(), 7);
    first?(first = false):(b.string += '; ' , b);
    $append_1(b, t.getMessage());
  }
  return b.string;
}

defineClass(84, 17, $intern_30, UmbrellaException);
var Lcom_google_web_bindery_event_shared_UmbrellaException_2_classLit = createForClass('com.google.web.bindery.event.shared', 'UmbrellaException', 84);
function UmbrellaException_0(causes){
  UmbrellaException.call(this, causes);
}

defineClass(193, 84, $intern_30, UmbrellaException_0);
var Lcom_google_gwt_event_shared_UmbrellaException_2_classLit = createForClass('com.google.gwt.event.shared', 'UmbrellaException', 193);
function throwIfNull(value_0){
  if (null == value_0) {
    throw toJs(new NullPointerException_1('encodedURLComponent cannot be null'));
  }
}

function getDirectionOnElement(elem){
  var dirPropertyValue;
  dirPropertyValue = elem['dir'] == null?null:String(elem['dir']);
  if ($equalsIgnoreCase('rtl', dirPropertyValue)) {
    return $clinit_HasDirection$Direction() , RTL;
  }
   else if ($equalsIgnoreCase('ltr', dirPropertyValue)) {
    return $clinit_HasDirection$Direction() , LTR;
  }
  return $clinit_HasDirection$Direction() , DEFAULT;
}

function setDirectionOnElement(elem, direction){
  switch (direction.ordinal_0) {
    case 0:
      {
        elem['dir'] = 'rtl';
        break;
      }

    case 1:
      {
        elem['dir'] = 'ltr';
        break;
      }

    case 2:
      {
        getDirectionOnElement(elem) != ($clinit_HasDirection$Direction() , DEFAULT) && (elem['dir'] = '' , undefined);
        break;
      }

  }
}

function $clinit_HasDirection$Direction(){
  $clinit_HasDirection$Direction = emptyMethod;
  RTL = new HasDirection$Direction('RTL', 0);
  LTR = new HasDirection$Direction('LTR', 1);
  DEFAULT = new HasDirection$Direction('DEFAULT', 2);
}

function HasDirection$Direction(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_14(){
  $clinit_HasDirection$Direction();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_i18n_client_HasDirection$Direction_2_classLit, 1), $intern_0, 100, 0, [RTL, LTR, DEFAULT]);
}

defineClass(100, 5, {100:1, 3:1, 6:1, 5:1}, HasDirection$Direction);
var DEFAULT, LTR, RTL;
var Lcom_google_gwt_i18n_client_HasDirection$Direction_2_classLit = createForEnum('com.google.gwt.i18n.client', 'HasDirection/Direction', 100, values_14);
function init(){
  $clinit_WebEmulator();
  $ensureInjected(($clinit_Res_default_InlineClientBundleGenerator$styleInitializer() , style_0));
  icon_0 = 0;
  i_0(TAG, 'No Resources defined');
  $clinit_ActivityManager();
  d_0(TAG_0, 'setup()');
  $clinit_DOM();
  !!$doc.getElementById('ShowWhileLoading') && ($doc.getElementById('ShowWhileLoading').setAttribute('style', 'display: none') , undefined);
  $clinit_History();
  newItem('start');
  newItem('run');
  addValueChangeHandler(new ActivityManager$1);
  Ledu_mit_appinventor_webemu_Screen1_2_classLit?startActivity(new Intent_0(Ledu_mit_appinventor_webemu_Screen1_2_classLit), null):e_0(TAG, 'No default activity defined');
  $wnd.setTimeout($entry(assertCompileTimeUserAgent));
  $onModuleLoad_0();
  $clinit_LogConfiguration();
  $onModuleLoad();
}

function create_0(value_0){
  var a0, a1, a2;
  a0 = value_0 & $intern_31;
  a1 = value_0 >> 22 & $intern_31;
  a2 = value_0 < 0?$intern_32:0;
  return create0(a0, a1, a2);
}

function create_1(a){
  return create0(a.l, a.m, a.h);
}

function create0(l, m, h){
  return {l:l, m:m, h:h};
}

function divMod(a, b, computeRemainder){
  var aIsCopy, aIsMinValue, aIsNegative, bpower, c, negative;
  if (b.l == 0 && b.m == 0 && b.h == 0) {
    throw toJs(new ArithmeticException);
  }
  if (a.l == 0 && a.m == 0 && a.h == 0) {
    computeRemainder && (remainder_0 = create0(0, 0, 0));
    return create0(0, 0, 0);
  }
  if (b.h == $intern_33 && b.m == 0 && b.l == 0) {
    return divModByMinValue(a, computeRemainder);
  }
  negative = false;
  if (b.h >> 19 != 0) {
    b = neg(b);
    negative = true;
  }
  bpower = powerOfTwo(b);
  aIsNegative = false;
  aIsMinValue = false;
  aIsCopy = false;
  if (a.h == $intern_33 && a.m == 0 && a.l == 0) {
    aIsMinValue = true;
    aIsNegative = true;
    if (bpower == -1) {
      a = create_1(($clinit_BigLongLib$Const() , MAX_VALUE));
      aIsCopy = true;
      negative = !negative;
    }
     else {
      c = shr(a, bpower);
      negative && negate(c);
      computeRemainder && (remainder_0 = create0(0, 0, 0));
      return c;
    }
  }
   else if (a.h >> 19 != 0) {
    aIsNegative = true;
    a = neg(a);
    aIsCopy = true;
    negative = !negative;
  }
  if (bpower != -1) {
    return divModByShift(a, bpower, negative, aIsNegative, computeRemainder);
  }
  if (compare(a, b) < 0) {
    computeRemainder && (aIsNegative?(remainder_0 = neg(a)):(remainder_0 = create0(a.l, a.m, a.h)));
    return create0(0, 0, 0);
  }
  return divModHelper(aIsCopy?a:create0(a.l, a.m, a.h), b, negative, aIsNegative, aIsMinValue, computeRemainder);
}

function divModByMinValue(a, computeRemainder){
  if (a.h == $intern_33 && a.m == 0 && a.l == 0) {
    computeRemainder && (remainder_0 = create0(0, 0, 0));
    return create_1(($clinit_BigLongLib$Const() , ONE));
  }
  computeRemainder && (remainder_0 = create0(a.l, a.m, a.h));
  return create0(0, 0, 0);
}

function divModByShift(a, bpower, negative, aIsNegative, computeRemainder){
  var c;
  c = shr(a, bpower);
  negative && negate(c);
  if (computeRemainder) {
    a = maskRight(a, bpower);
    aIsNegative?(remainder_0 = neg(a)):(remainder_0 = create0(a.l, a.m, a.h));
  }
  return c;
}

function divModHelper(a, b, negative, aIsNegative, aIsMinValue, computeRemainder){
  var bshift, gte, quotient, shift_0, a1, a2, a0;
  shift_0 = numberOfLeadingZeros(b) - numberOfLeadingZeros(a);
  bshift = shl(b, shift_0);
  quotient = create0(0, 0, 0);
  while (shift_0 >= 0) {
    gte = trialSubtract(a, bshift);
    if (gte) {
      shift_0 < 22?(quotient.l |= 1 << shift_0 , undefined):shift_0 < 44?(quotient.m |= 1 << shift_0 - 22 , undefined):(quotient.h |= 1 << shift_0 - 44 , undefined);
      if (a.l == 0 && a.m == 0 && a.h == 0) {
        break;
      }
    }
    a1 = bshift.m;
    a2 = bshift.h;
    a0 = bshift.l;
    bshift.h = a2 >>> 1;
    bshift.m = a1 >>> 1 | (a2 & 1) << 21;
    bshift.l = a0 >>> 1 | (a1 & 1) << 21;
    --shift_0;
  }
  negative && negate(quotient);
  if (computeRemainder) {
    if (aIsNegative) {
      remainder_0 = neg(a);
      aIsMinValue && (remainder_0 = sub_0(remainder_0, ($clinit_BigLongLib$Const() , ONE)));
    }
     else {
      remainder_0 = create0(a.l, a.m, a.h);
    }
  }
  return quotient;
}

function maskRight(a, bits){
  var b0, b1, b2;
  if (bits <= 22) {
    b0 = a.l & (1 << bits) - 1;
    b1 = b2 = 0;
  }
   else if (bits <= 44) {
    b0 = a.l;
    b1 = a.m & (1 << bits - 22) - 1;
    b2 = 0;
  }
   else {
    b0 = a.l;
    b1 = a.m;
    b2 = a.h & (1 << bits - 44) - 1;
  }
  return create0(b0, b1, b2);
}

function negate(a){
  var neg0, neg1, neg2;
  neg0 = ~a.l + 1 & $intern_31;
  neg1 = ~a.m + (neg0 == 0?1:0) & $intern_31;
  neg2 = ~a.h + (neg0 == 0 && neg1 == 0?1:0) & $intern_32;
  a.l = neg0;
  a.m = neg1;
  a.h = neg2;
}

function numberOfLeadingZeros(a){
  var b1, b2;
  b2 = numberOfLeadingZeros_0(a.h);
  if (b2 == 32) {
    b1 = numberOfLeadingZeros_0(a.m);
    return b1 == 32?numberOfLeadingZeros_0(a.l) + 32:b1 + 20 - 10;
  }
   else {
    return b2 - 12;
  }
}

function powerOfTwo(a){
  var h, l, m;
  l = a.l;
  if ((l & l - 1) != 0) {
    return -1;
  }
  m = a.m;
  if ((m & m - 1) != 0) {
    return -1;
  }
  h = a.h;
  if ((h & h - 1) != 0) {
    return -1;
  }
  if (h == 0 && m == 0 && l == 0) {
    return -1;
  }
  if (h == 0 && m == 0 && l != 0) {
    return numberOfTrailingZeros(l);
  }
  if (h == 0 && m != 0 && l == 0) {
    return numberOfTrailingZeros(m) + 22;
  }
  if (h != 0 && m == 0 && l == 0) {
    return numberOfTrailingZeros(h) + 44;
  }
  return -1;
}

function toDoubleHelper(a){
  return a.l + a.m * $intern_34 + a.h * $intern_35;
}

function trialSubtract(a, b){
  var sum0, sum1, sum2;
  sum2 = a.h - b.h;
  if (sum2 < 0) {
    return false;
  }
  sum0 = a.l - b.l;
  sum1 = a.m - b.m + (sum0 >> 22);
  sum2 += sum1 >> 22;
  if (sum2 < 0) {
    return false;
  }
  a.l = sum0 & $intern_31;
  a.m = sum1 & $intern_31;
  a.h = sum2 & $intern_32;
  return true;
}

var remainder_0;
function add_2(a, b){
  var sum0, sum1, sum2;
  sum0 = a.l + b.l;
  sum1 = a.m + b.m + (sum0 >> 22);
  sum2 = a.h + b.h + (sum1 >> 22);
  return create0(sum0 & $intern_31, sum1 & $intern_31, sum2 & $intern_32);
}

function compare(a, b){
  var a0, a1, a2, b0, b1, b2, signA, signB;
  signA = a.h >> 19;
  signB = b.h >> 19;
  if (signA != signB) {
    return signB - signA;
  }
  a2 = a.h;
  b2 = b.h;
  if (a2 != b2) {
    return a2 - b2;
  }
  a1 = a.m;
  b1 = b.m;
  if (a1 != b1) {
    return a1 - b1;
  }
  a0 = a.l;
  b0 = b.l;
  return a0 - b0;
}

function fromDouble(value_0){
  var a0, a1, a2, negative, result;
  if (isNaN(value_0)) {
    return $clinit_BigLongLib$Const() , ZERO;
  }
  if (value_0 < -9223372036854775808) {
    return $clinit_BigLongLib$Const() , MIN_VALUE;
  }
  if (value_0 >= 9223372036854775807) {
    return $clinit_BigLongLib$Const() , MAX_VALUE;
  }
  negative = false;
  if (value_0 < 0) {
    negative = true;
    value_0 = -value_0;
  }
  a2 = 0;
  if (value_0 >= $intern_35) {
    a2 = round_int(value_0 / $intern_35);
    value_0 -= a2 * $intern_35;
  }
  a1 = 0;
  if (value_0 >= $intern_34) {
    a1 = round_int(value_0 / $intern_34);
    value_0 -= a1 * $intern_34;
  }
  a0 = round_int(value_0);
  result = create0(a0, a1, a2);
  negative && negate(result);
  return result;
}

function mul(a, b){
  var a0, a1, a2, a3, a4, b0, b1, b2, b3, b4, c0, c00, c01, c1, c10, c11, c12, c13, c2, c22, c23, c24, p0, p1, p2, p3, p4;
  a0 = a.l & 8191;
  a1 = a.l >> 13 | (a.m & 15) << 9;
  a2 = a.m >> 4 & 8191;
  a3 = a.m >> 17 | (a.h & 255) << 5;
  a4 = (a.h & 1048320) >> 8;
  b0 = b.l & 8191;
  b1 = b.l >> 13 | (b.m & 15) << 9;
  b2 = b.m >> 4 & 8191;
  b3 = b.m >> 17 | (b.h & 255) << 5;
  b4 = (b.h & 1048320) >> 8;
  p0 = a0 * b0;
  p1 = a1 * b0;
  p2 = a2 * b0;
  p3 = a3 * b0;
  p4 = a4 * b0;
  if (b1 != 0) {
    p1 += a0 * b1;
    p2 += a1 * b1;
    p3 += a2 * b1;
    p4 += a3 * b1;
  }
  if (b2 != 0) {
    p2 += a0 * b2;
    p3 += a1 * b2;
    p4 += a2 * b2;
  }
  if (b3 != 0) {
    p3 += a0 * b3;
    p4 += a1 * b3;
  }
  b4 != 0 && (p4 += a0 * b4);
  c00 = p0 & $intern_31;
  c01 = (p1 & 511) << 13;
  c0 = c00 + c01;
  c10 = p0 >> 22;
  c11 = p1 >> 9;
  c12 = (p2 & 262143) << 4;
  c13 = (p3 & 31) << 17;
  c1 = c10 + c11 + c12 + c13;
  c22 = p2 >> 18;
  c23 = p3 >> 5;
  c24 = (p4 & 4095) << 8;
  c2 = c22 + c23 + c24;
  c1 += c0 >> 22;
  c0 &= $intern_31;
  c2 += c1 >> 22;
  c1 &= $intern_31;
  c2 &= $intern_32;
  return create0(c0, c1, c2);
}

function neg(a){
  var neg0, neg1, neg2;
  neg0 = ~a.l + 1 & $intern_31;
  neg1 = ~a.m + (neg0 == 0?1:0) & $intern_31;
  neg2 = ~a.h + (neg0 == 0 && neg1 == 0?1:0) & $intern_32;
  return create0(neg0, neg1, neg2);
}

function shl(a, n){
  var res0, res1, res2;
  n &= 63;
  if (n < 22) {
    res0 = a.l << n;
    res1 = a.m << n | a.l >> 22 - n;
    res2 = a.h << n | a.m >> 22 - n;
  }
   else if (n < 44) {
    res0 = 0;
    res1 = a.l << n - 22;
    res2 = a.m << n - 22 | a.l >> 44 - n;
  }
   else {
    res0 = 0;
    res1 = 0;
    res2 = a.l << n - 44;
  }
  return create0(res0 & $intern_31, res1 & $intern_31, res2 & $intern_32);
}

function shr(a, n){
  var a2, negative, res0, res1, res2;
  n &= 63;
  a2 = a.h;
  negative = (a2 & $intern_33) != 0;
  negative && (a2 |= -1048576);
  if (n < 22) {
    res2 = a2 >> n;
    res1 = a.m >> n | a2 << 22 - n;
    res0 = a.l >> n | a.m << 22 - n;
  }
   else if (n < 44) {
    res2 = negative?$intern_32:0;
    res1 = a2 >> n - 22;
    res0 = a.m >> n - 22 | a2 << 44 - n;
  }
   else {
    res2 = negative?$intern_32:0;
    res1 = negative?$intern_31:0;
    res0 = a2 >> n - 44;
  }
  return create0(res0 & $intern_31, res1 & $intern_31, res2 & $intern_32);
}

function shru(a, n){
  var a2, res0, res1, res2;
  n &= 63;
  a2 = a.h & $intern_32;
  if (n < 22) {
    res2 = a2 >>> n;
    res1 = a.m >> n | a2 << 22 - n;
    res0 = a.l >> n | a.m << 22 - n;
  }
   else if (n < 44) {
    res2 = 0;
    res1 = a2 >>> n - 22;
    res0 = a.m >> n - 22 | a.h << 44 - n;
  }
   else {
    res2 = 0;
    res1 = 0;
    res0 = a2 >>> n - 44;
  }
  return create0(res0 & $intern_31, res1 & $intern_31, res2 & $intern_32);
}

function sub_0(a, b){
  var sum0, sum1, sum2;
  sum0 = a.l - b.l;
  sum1 = a.m - b.m + (sum0 >> 22);
  sum2 = a.h - b.h + (sum1 >> 22);
  return create0(sum0 & $intern_31, sum1 & $intern_31, sum2 & $intern_32);
}

function toDouble(a){
  if (compare(a, ($clinit_BigLongLib$Const() , ZERO)) < 0) {
    return -toDoubleHelper(neg(a));
  }
  return a.l + a.m * $intern_34 + a.h * $intern_35;
}

function toInt(a){
  return a.l | a.m << 22;
}

function toString_11(a){
  var digits, rem, res, tenPowerLong, zeroesNeeded;
  if (a.l == 0 && a.m == 0 && a.h == 0) {
    return '0';
  }
  if (a.h == $intern_33 && a.m == 0 && a.l == 0) {
    return '-9223372036854775808';
  }
  if (a.h >> 19 != 0) {
    return '-' + toString_11(neg(a));
  }
  rem = a;
  res = '';
  while (!(rem.l == 0 && rem.m == 0 && rem.h == 0)) {
    tenPowerLong = create_0(1000000000);
    rem = divMod(rem, tenPowerLong, true);
    digits = '' + toInt(remainder_0);
    if (!(rem.l == 0 && rem.m == 0 && rem.h == 0)) {
      zeroesNeeded = 9 - digits.length;
      for (; zeroesNeeded > 0; zeroesNeeded--) {
        digits = '0' + digits;
      }
    }
    res = digits + res;
  }
  return res;
}

function xor(a, b){
  return create0(a.l ^ b.l, a.m ^ b.m, a.h ^ b.h);
}

function $clinit_BigLongLib$Const(){
  $clinit_BigLongLib$Const = emptyMethod;
  MAX_VALUE = create0($intern_31, $intern_31, 524287);
  MIN_VALUE = create0(0, 0, $intern_33);
  ONE = create_0(1);
  create_0(2);
  ZERO = create_0(0);
}

var MAX_VALUE, MIN_VALUE, ONE, ZERO;
function add_3(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a + b;
    if ($intern_36 < result && result < $intern_35) {
      return result;
    }
  }
  return createLongEmul(add_2(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function compare_0(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a - b;
    if (!isNaN(result)) {
      return result;
    }
  }
  return compare(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b);
}

function createLongEmul(big_0){
  var a2;
  a2 = big_0.h;
  if (a2 == 0) {
    return big_0.l + big_0.m * $intern_34;
  }
  if (a2 == $intern_32) {
    return big_0.l + big_0.m * $intern_34 - $intern_35;
  }
  return big_0;
}

function div(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a / b;
    if ($intern_36 < result && result < $intern_35) {
      return result < 0?$wnd.Math.ceil(result):$wnd.Math.floor(result);
    }
  }
  return createLongEmul(divMod(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b, false));
}

function eq(a, b){
  return compare_0(a, b) == 0;
}

function fromDouble_0(value_0){
  if ($intern_36 < value_0 && value_0 < $intern_35) {
    return value_0 < 0?$wnd.Math.ceil(value_0):$wnd.Math.floor(value_0);
  }
  return createLongEmul(fromDouble(value_0));
}

function gte_0(a, b){
  return compare_0(a, b) >= 0;
}

function isSmallLong0(value_0){
  return typeof value_0 === 'number';
}

function mul_0(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a * b;
    if ($intern_36 < result && result < $intern_35) {
      return result;
    }
  }
  return createLongEmul(mul(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function neg_0(a){
  var result;
  if (isSmallLong0(a)) {
    result = 0 - a;
    if (!isNaN(result)) {
      return result;
    }
  }
  return createLongEmul(neg(a));
}

function sub_1(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a - b;
    if ($intern_36 < result && result < $intern_35) {
      return result;
    }
  }
  return createLongEmul(sub_0(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function toBigLong(longValue){
  var a0, a1, a3, value_0;
  value_0 = longValue;
  a3 = 0;
  if (value_0 < 0) {
    value_0 += $intern_35;
    a3 = $intern_32;
  }
  a1 = round_int(value_0 / $intern_34);
  a0 = round_int(value_0 - a1 * $intern_34);
  return create0(a0, a1, a3);
}

function toDouble_0(a){
  var d;
  if (isSmallLong0(a)) {
    d = a;
    return d == -0.?0:d;
  }
  return toDouble(a);
}

function toInt_0(a){
  if (isSmallLong0(a)) {
    return a | 0;
  }
  return toInt(a);
}

function toString_12(a){
  if (isSmallLong0(a)) {
    return '' + a;
  }
  return toString_11(a);
}

function xor_0(a, b){
  return createLongEmul(xor(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function $getLevel(this$static){
  if (this$static.level) {
    return this$static.level;
  }
  return $clinit_Level() , ALL;
}

function $setFormatter(this$static, newFormatter){
  this$static.formatter = newFormatter;
}

function $setLevel(this$static, newLevel){
  this$static.level = newLevel;
}

defineClass(90, 1, {90:1});
var Ljava_util_logging_Handler_2_classLit = createForClass('java.util.logging', 'Handler', 90);
function ConsoleLogHandler(){
  $setFormatter(this, new TextLogFormatter(true));
  $setLevel(this, ($clinit_Level() , ALL));
}

defineClass(209, 90, {90:1}, ConsoleLogHandler);
_.publish = function publish(record){
  var msg, val;
  if (!window.console || ($getLevel(this) , $intern_2 > record.level.intValue())) {
    return;
  }
  msg = $format(this.formatter, record);
  val = record.level.intValue();
  val >= ($clinit_Level() , $intern_21)?(window.console.error(msg) , undefined):val >= 900?(window.console.warn(msg) , undefined):val >= 800?(window.console.info(msg) , undefined):(window.console.log(msg) , undefined);
}
;
var Lcom_google_gwt_logging_client_ConsoleLogHandler_2_classLit = createForClass('com.google.gwt.logging.client', 'ConsoleLogHandler', 209);
function DevelopmentModeLogHandler(){
  $setFormatter(this, new TextLogFormatter(false));
  $setLevel(this, ($clinit_Level() , ALL));
}

defineClass(210, 90, {90:1}, DevelopmentModeLogHandler);
_.publish = function publish_0(record){
  return;
}
;
var Lcom_google_gwt_logging_client_DevelopmentModeLogHandler_2_classLit = createForClass('com.google.gwt.logging.client', 'DevelopmentModeLogHandler', 210);
function $clinit_LogConfiguration(){
  $clinit_LogConfiguration = emptyMethod;
  impl_1 = new LogConfiguration$LogConfigurationImplRegular;
}

function $onModuleLoad(){
  var log_0;
  $configureClientSideLogging(impl_1);
  if (!uncaughtExceptionHandler) {
    log_0 = getLogger(($ensureNamesAreInitialized(Lcom_google_gwt_logging_client_LogConfiguration_2_classLit) , Lcom_google_gwt_logging_client_LogConfiguration_2_classLit.typeName_0));
    setUncaughtExceptionHandler(new LogConfiguration$1(log_0));
  }
}

var impl_1;
var Lcom_google_gwt_logging_client_LogConfiguration_2_classLit = createForClass('com.google.gwt.logging.client', 'LogConfiguration', null);
function LogConfiguration$1(val$log){
  this.val$log2 = val$log;
}

defineClass(208, 1, {}, LogConfiguration$1);
var Lcom_google_gwt_logging_client_LogConfiguration$1_2_classLit = createForClass('com.google.gwt.logging.client', 'LogConfiguration/1', 208);
function $configureClientSideLogging(this$static){
  this$static.root = getLogger('');
  $setUseParentHandlers(this$static.root);
  $setLevels(this$static.root);
  $setDefaultHandlers(this$static.root);
}

function $setDefaultHandlers(l){
  var console_0, dev;
  console_0 = new ConsoleLogHandler;
  $addHandler_0(l, console_0);
  dev = new DevelopmentModeLogHandler;
  $addHandler_0(l, dev);
}

function $setLevels(l){
  var level, levelParam, paramsForName;
  levelParam = (ensureListParameterMap() , paramsForName = castTo(listParamMap.get('logLevel'), 25) , !paramsForName?null:castToString(paramsForName.getAtIndex(paramsForName.size() - 1)));
  level = levelParam == null?null:parse_0(levelParam);
  level?$setLevel_0(l, level):$setLevel_0(l, ($clinit_Level() , INFO));
}

function LogConfiguration$LogConfigurationImplRegular(){
}

defineClass(207, 1, {}, LogConfiguration$LogConfigurationImplRegular);
var Lcom_google_gwt_logging_client_LogConfiguration$LogConfigurationImplRegular_2_classLit = createForClass('com.google.gwt.logging.client', 'LogConfiguration/LogConfigurationImplRegular', 207);
defineClass(496, 1, {});
var Ljava_util_logging_Formatter_2_classLit = createForClass('java.util.logging', 'Formatter', 496);
defineClass(497, 496, {});
var Lcom_google_gwt_logging_impl_FormatterImpl_2_classLit = createForClass('com.google.gwt.logging.impl', 'FormatterImpl', 497);
function $format(this$static, event_0){
  var message, date, s;
  message = new StringBuilder;
  $append_1(message, (date = new Date_1(event_0.millis) , s = new StringBuilder , $append_1(s, $toString_5(date)) , s.string += ' ' , $append_1(s, event_0.loggerName) , s.string += '\n' , $append_1(s, event_0.level.getName()) , s.string += ': ' , s.string));
  $append_1(message, event_0.msg);
  if (this$static.showStackTraces && !!event_0.thrown) {
    message.string += '\n';
    $printStackTraceImpl(event_0.thrown, new StackTracePrintStream(message), '', '');
  }
  return message.string;
}

function TextLogFormatter(showStackTraces){
  this.showStackTraces = showStackTraces;
}

defineClass(190, 497, {}, TextLogFormatter);
_.showStackTraces = false;
var Lcom_google_gwt_logging_client_TextLogFormatter_2_classLit = createForClass('com.google.gwt.logging.client', 'TextLogFormatter', 190);
defineClass(459, 1, {});
var Ljava_io_OutputStream_2_classLit = createForClass('java.io', 'OutputStream', 459);
function FilterOutputStream(out){
}

defineClass(157, 459, {}, FilterOutputStream);
var Ljava_io_FilterOutputStream_2_classLit = createForClass('java.io', 'FilterOutputStream', 157);
function PrintStream(out){
  FilterOutputStream.call(this, out);
}

defineClass(127, 157, {}, PrintStream);
_.println = function println(s){
}
;
var Ljava_io_PrintStream_2_classLit = createForClass('java.io', 'PrintStream', 127);
function StackTracePrintStream(builder){
  PrintStream.call(this, new FilterOutputStream(null));
  this.builder = builder;
}

defineClass(407, 127, {}, StackTracePrintStream);
_.println = function println_0(str){
  $append_1(this.builder, str);
  $append_1(this.builder, '\n');
}
;
var Lcom_google_gwt_logging_impl_StackTracePrintStream_2_classLit = createForClass('com.google.gwt.logging.impl', 'StackTracePrintStream', 407);
function $clinit_DOM(){
  $clinit_DOM = emptyMethod;
  impl_2 = castTo(create_com_google_gwt_user_client_impl_DOMImpl(), 82);
}

function dispatchEvent_2(evt, elem, listener){
  $clinit_DOM();
  var prevCurrentEvent;
  prevCurrentEvent = currentEvent;
  currentEvent = evt;
  elem == sCaptureElem && $eventGetTypeInt(($clinit_DOMImpl() , evt).type) == 8192 && (sCaptureElem = null);
  listener.onBrowserEvent(evt);
  currentEvent = prevCurrentEvent;
}

function getFirstChild(elem){
  $clinit_DOM();
  return $getFirstChildElement_0(($clinit_DOMImpl() , elem));
}

function getParent(elem){
  $clinit_DOM();
  return $getParentElement(($clinit_DOMImpl() , elem));
}

function previewEvent(evt){
  $clinit_DOM();
  var ret;
  ret = fire_3(handlers_0, evt);
  if (!ret && !!evt) {
    ($clinit_DOMImpl() , evt).stopPropagation();
    impl_0.eventPreventDefault(evt);
  }
  return ret;
}

function resolve(maybePotential){
  $clinit_DOM();
  return maybePotential.__gwt_resolve?maybePotential.__gwt_resolve():maybePotential;
}

function sinkEvents(elem, eventBits){
  $clinit_DOM();
  impl_2.sinkEvents(elem, eventBits);
}

var currentEvent = null, impl_2, sCaptureElem;
function $onModuleLoad_0(){
  var allowedModes, currentMode, i;
  currentMode = $doc.compatMode;
  allowedModes = stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_5, 2, 6, ['CSS1Compat']);
  for (i = 0; i < allowedModes.length; i++) {
    if ($equals(allowedModes[i], currentMode)) {
      return;
    }
  }
  allowedModes.length == 1 && $equals('CSS1Compat', allowedModes[0]) && $equals('BackCompat', currentMode)?"GWT no longer supports Quirks Mode (document.compatMode=' BackCompat').<br>Make sure your application's host HTML page has a Standards Mode (document.compatMode=' CSS1Compat') doctype,<br>e.g. by using &lt;!doctype html&gt; at the start of your application's HTML page.<br><br>To continue using this unsupported rendering mode and risk layout problems, suppress this message by adding<br>the following line to your*.gwt.xml module file:<br>&nbsp;&nbsp;&lt;extend-configuration-property name=\"document.compatMode\" value=\"" + currentMode + '"/&gt;':"Your *.gwt.xml module configuration prohibits the use of the current document rendering mode (document.compatMode=' " + currentMode + "').<br>Modify your application's host HTML page doctype, or update your custom " + "'document.compatMode' configuration property settings.";
}

function addNativePreviewHandler(handler){
  $clinit_DOM();
  $maybeInitializeEventSystem(impl_2);
  !TYPE_2 && (TYPE_2 = new GwtEvent$Type);
  if (!handlers_0) {
    handlers_0 = new HandlerManager_0(true);
    singleton = new Event$NativePreviewEvent;
  }
  return $addHandler(handlers_0, TYPE_2, handler);
}

function setEventListener(elem, listener){
  $clinit_DOM();
  elem.__listener = listener;
}

function sinkEvents_0(elem, eventBits){
  $clinit_DOM();
  impl_2.sinkEvents(elem, eventBits);
}

var handlers_0;
function $dispatch(this$static, handler){
  $previewNativeEvent(handler.this$01, this$static);
  singleton.isFirstHandler = false;
}

function $revive(this$static){
  this$static.dead = false;
  this$static.source = null;
  this$static.isCanceled = false;
  this$static.isConsumed = false;
  this$static.isFirstHandler = true;
  this$static.nativeEvent = null;
}

function $setNativeEvent(this$static, nativeEvent){
  this$static.nativeEvent = nativeEvent;
}

function Event$NativePreviewEvent(){
}

function fire_3(handlers, nativeEvent){
  var lastIsCanceled, lastIsConsumed, lastIsFirstHandler, lastNativeEvent, ret;
  if (!!TYPE_2 && !!handlers && $isEventHandled(handlers, TYPE_2)) {
    lastIsCanceled = singleton.isCanceled;
    lastIsConsumed = singleton.isConsumed;
    lastIsFirstHandler = singleton.isFirstHandler;
    lastNativeEvent = singleton.nativeEvent;
    $revive(singleton);
    $setNativeEvent(singleton, nativeEvent);
    $fireEvent(handlers, singleton);
    ret = !(singleton.isCanceled && !singleton.isConsumed);
    singleton.isCanceled = lastIsCanceled;
    singleton.isConsumed = lastIsConsumed;
    singleton.isFirstHandler = lastIsFirstHandler;
    singleton.nativeEvent = lastNativeEvent;
    return ret;
  }
  return true;
}

defineClass(374, 486, {}, Event$NativePreviewEvent);
_.dispatch = function dispatch_2(handler){
  $dispatch(this, castTo(handler, 508));
}
;
_.getAssociatedType = function getAssociatedType_2(){
  return TYPE_2;
}
;
_.revive = function revive_0(){
  $revive(this);
}
;
_.isCanceled = false;
_.isConsumed = false;
_.isFirstHandler = false;
var TYPE_2, singleton;
var Lcom_google_gwt_user_client_Event$NativePreviewEvent_2_classLit = createForClass('com.google.gwt.user.client', 'Event/NativePreviewEvent', 374);
function $clinit_History(){
  $clinit_History = emptyMethod;
  new History$HistoryImpl;
  historyEventSource = new History$HistoryEventSource;
  token_0 = getDecodedHash();
}

function addValueChangeHandler(handler){
  $clinit_History();
  return $addValueChangeHandler(historyEventSource, handler);
}

function back_0(){
  $clinit_History();
  $wnd.history.back();
}

function getDecodedHash(){
  var hashToken;
  hashToken = ($clinit_Window() , impl_3).getHash();
  if (hashToken == null || hashToken.length == 0) {
    return '';
  }
  return $decode(hashToken.substr(1));
}

function newItem(historyToken){
  $clinit_History();
  var updateToken;
  historyToken = historyToken == null?'':historyToken;
  if (!$equals(historyToken, token_0)) {
    token_0 = historyToken;
    updateToken = $wnd.encodeURI(historyToken).replace('#', '%23');
    $wnd.location.hash = updateToken;
    fire_2(historyEventSource, historyToken);
  }
}

function onHashChanged(){
  $clinit_History();
  var hashToken;
  hashToken = getDecodedHash();
  if (!$equals(hashToken, token_0)) {
    token_0 = hashToken;
    fire_2(historyEventSource, hashToken);
  }
}

var historyEventSource, token_0;
function $addValueChangeHandler(this$static, handler){
  return $addHandler(this$static.handlers, (!TYPE_1 && (TYPE_1 = new GwtEvent$Type) , TYPE_1), handler);
}

function History$HistoryEventSource(){
  this.handlers = new HandlerManager;
}

defineClass(375, 1, {33:1}, History$HistoryEventSource);
_.fireEvent = function fireEvent_0(event_0){
  $fireEvent(this.handlers, event_0);
}
;
var Lcom_google_gwt_user_client_History$HistoryEventSource_2_classLit = createForClass('com.google.gwt.user.client', 'History/HistoryEventSource', 375);
function History$HistoryImpl(){
  var handler;
  handler = $entry(onHashChanged);
  $wnd.addEventListener('hashchange', handler, false);
}

defineClass(376, 1, {}, History$HistoryImpl);
var Lcom_google_gwt_user_client_History$HistoryImpl_2_classLit = createForClass('com.google.gwt.user.client', 'History/HistoryImpl', 376);
function $decode(toDecode){
  return $wnd.decodeURI(toDecode.replace('%23', '#'));
}

function $clinit_Window(){
  $clinit_Window = emptyMethod;
  impl_3 = castTo(create_com_google_gwt_user_client_impl_WindowImpl(), 117);
}

function addCloseHandler(handler){
  $clinit_Window();
  maybeInitializeCloseHandlers();
  return addHandler(TYPE?TYPE:(TYPE = new GwtEvent$Type), handler);
}

function addHandler(type_0, handler){
  return $addHandler((!handlers_1 && (handlers_1 = new Window$WindowHandlers) , handlers_1), type_0, handler);
}

function addResizeHandler(handler){
  $clinit_Window();
  maybeInitializeCloseHandlers();
  maybeInitializeResizeHandlers();
  return addHandler((!TYPE_0 && (TYPE_0 = new GwtEvent$Type) , TYPE_0), handler);
}

function maybeInitializeCloseHandlers(){
  if (!closeHandlersInitialized) {
    $initWindowCloseHandler();
    closeHandlersInitialized = true;
  }
}

function maybeInitializeResizeHandlers(){
  if (!resizeHandlersInitialized) {
    $initWindowResizeHandler();
    resizeHandlersInitialized = true;
  }
}

function onClosing(){
  $clinit_Window();
  var event_0;
  if (closeHandlersInitialized) {
    event_0 = new Window$ClosingEvent;
    !!handlers_1 && $fireEvent(handlers_1, event_0);
    return null;
  }
  return null;
}

function onResize(){
  $clinit_Window();
  var height, width_0;
  if (resizeHandlersInitialized) {
    width_0 = $getClientWidth($doc);
    height = $getClientHeight($doc);
    if (lastResizeWidth != width_0 || lastResizeHeight != height) {
      lastResizeWidth = width_0;
      lastResizeHeight = height;
      fire_1((!handlers_1 && (handlers_1 = new Window$WindowHandlers) , handlers_1));
    }
  }
}

var closeHandlersInitialized = false, handlers_1, impl_3, lastResizeHeight = 0, lastResizeWidth = 0, resizeHandlersInitialized = false;
function $clinit_Window$ClosingEvent(){
  $clinit_Window$ClosingEvent = emptyMethod;
  TYPE_3 = new GwtEvent$Type;
}

function Window$ClosingEvent(){
  $clinit_Window$ClosingEvent();
}

defineClass(367, 486, {}, Window$ClosingEvent);
_.dispatch = function dispatch_3(handler){
  throwClassCastExceptionUnlessNull(handler);
  null.$_nullMethod();
}
;
_.getAssociatedType = function getAssociatedType_3(){
  return TYPE_3;
}
;
var TYPE_3;
var Lcom_google_gwt_user_client_Window$ClosingEvent_2_classLit = createForClass('com.google.gwt.user.client', 'Window/ClosingEvent', 367);
function assign(newURL){
  $wnd.location.assign(newURL);
}

function buildListParamMap(queryString){
  var entry, entry$iterator, key, kv, kvPair, kvPair$array, kvPair$index, kvPair$max, out, qs, val, values, regexp;
  out = new HashMap;
  if (queryString != null && queryString.length > 1) {
    qs = queryString.substr(1);
    for (kvPair$array = $split(qs, '&', 0) , kvPair$index = 0 , kvPair$max = kvPair$array.length; kvPair$index < kvPair$max; ++kvPair$index) {
      kvPair = kvPair$array[kvPair$index];
      kv = $split(kvPair, '=', 2);
      key = kv[0];
      if (key.length == 0) {
        continue;
      }
      val = kv.length > 1?kv[1]:'';
      try {
        val = (throwIfNull(val) , regexp = /\+/g , decodeURIComponent(val.replace(regexp, '%20')));
      }
       catch ($e0) {
        $e0 = toJava($e0);
        if (!instanceOf($e0, 74))
          throw toJs($e0);
      }
      values = castTo(out.get(key), 25);
      if (!values) {
        values = new ArrayList;
        out.put(key, values);
      }
      values.add(val);
    }
  }
  for (entry$iterator = out.entrySet_0().iterator(); entry$iterator.hasNext_0();) {
    entry = castTo(entry$iterator.next_1(), 10);
    entry.setValue(unmodifiableList(castTo(entry.getValue(), 25)));
  }
  out = ($clinit_Collections() , new Collections$UnmodifiableMap(out));
  return out;
}

function ensureListParameterMap(){
  var currentQueryString;
  currentQueryString = ($clinit_Window() , $wnd.location.search);
  if (!listParamMap || !$equals(cachedQueryString, currentQueryString)) {
    listParamMap = buildListParamMap(currentQueryString);
    cachedQueryString = currentQueryString;
  }
}

var cachedQueryString = '', listParamMap;
function Window$WindowHandlers(){
  HandlerManager.call(this);
}

defineClass(142, 111, {33:1}, Window$WindowHandlers);
var Lcom_google_gwt_user_client_Window$WindowHandlers_2_classLit = createForClass('com.google.gwt.user.client', 'Window/WindowHandlers', 142);
function $eventGetTypeInt(eventType){
  switch (eventType) {
    case 'blur':
      return 4096;
    case 'change':
      return 1024;
    case 'click':
      return 1;
    case 'dblclick':
      return 2;
    case 'focus':
      return 2048;
    case 'keydown':
      return 128;
    case 'keypress':
      return 256;
    case 'keyup':
      return 512;
    case 'load':
      return 32768;
    case 'losecapture':
      return 8192;
    case 'mousedown':
      return 4;
    case 'mousemove':
      return 64;
    case 'mouseout':
      return 32;
    case 'mouseover':
      return 16;
    case 'mouseup':
      return 8;
    case 'scroll':
      return 16384;
    case 'error':
      return $intern_6;
    case 'DOMMouseScroll':
    case 'mousewheel':
      return $intern_37;
    case 'contextmenu':
      return 262144;
    case 'paste':
      return $intern_33;
    case 'touchstart':
      return $intern_38;
    case 'touchmove':
      return 2097152;
    case 'touchend':
      return $intern_34;
    case 'touchcancel':
      return 8388608;
    case 'gesturestart':
      return $intern_39;
    case 'gesturechange':
      return $intern_40;
    case 'gestureend':
      return $intern_41;
    default:return -1;
  }
}

function $maybeInitializeEventSystem(this$static){
  if (!eventSystemIsInitialized) {
    this$static.initEventSystem();
    eventSystemIsInitialized = true;
  }
}

function getEventListener(elem){
  var maybeListener = elem.__listener;
  return !instanceOfJso(maybeListener) && instanceOf(maybeListener, 30)?maybeListener:null;
}

function setEventListener_0(elem, listener){
  elem.__listener = listener;
}

defineClass(82, 1, $intern_42);
var eventSystemIsInitialized = false;
var Lcom_google_gwt_user_client_impl_DOMImpl_2_classLit = createForClass('com.google.gwt.user.client.impl', 'DOMImpl', 82);
function $clinit_DOMImplStandard(){
  $clinit_DOMImplStandard = emptyMethod;
  bitlessEventDispatchers = {_default_:dispatchEvent_4, dragenter:dispatchDragEvent, dragover:dispatchDragEvent};
  captureEventDispatchers = {click:dispatchCapturedMouseEvent, dblclick:dispatchCapturedMouseEvent, mousedown:dispatchCapturedMouseEvent, mouseup:dispatchCapturedMouseEvent, mousemove:dispatchCapturedMouseEvent, mouseover:dispatchCapturedMouseEvent, mouseout:dispatchCapturedMouseEvent, mousewheel:dispatchCapturedMouseEvent, keydown:dispatchCapturedEvent, keyup:dispatchCapturedEvent, keypress:dispatchCapturedEvent, touchstart:dispatchCapturedMouseEvent, touchend:dispatchCapturedMouseEvent, touchmove:dispatchCapturedMouseEvent, touchcancel:dispatchCapturedMouseEvent, gesturestart:dispatchCapturedMouseEvent, gestureend:dispatchCapturedMouseEvent, gesturechange:dispatchCapturedMouseEvent};
}

function $initEventSystem(){
  dispatchEvent_3 = $entry(dispatchEvent_4);
  dispatchUnhandledEvent = $entry(dispatchUnhandledEvent_0);
  var foreach = foreach_0;
  var bitlessEvents = bitlessEventDispatchers;
  foreach(bitlessEvents, function(e, fn){
    bitlessEvents[e] = $entry(fn);
  }
  );
  var captureEvents_0 = captureEventDispatchers;
  foreach(captureEvents_0, function(e, fn){
    captureEvents_0[e] = $entry(fn);
  }
  );
  foreach(captureEvents_0, function(e, fn){
    $wnd.addEventListener(e, fn, true);
  }
  );
}

function $sinkEventsImpl(elem, bits){
  var chMask = (elem.__eventBits || 0) ^ bits;
  elem.__eventBits = bits;
  if (!chMask)
    return;
  chMask & 1 && (elem.onclick = bits & 1?dispatchEvent_3:null);
  chMask & 2 && (elem.ondblclick = bits & 2?dispatchEvent_3:null);
  chMask & 4 && (elem.onmousedown = bits & 4?dispatchEvent_3:null);
  chMask & 8 && (elem.onmouseup = bits & 8?dispatchEvent_3:null);
  chMask & 16 && (elem.onmouseover = bits & 16?dispatchEvent_3:null);
  chMask & 32 && (elem.onmouseout = bits & 32?dispatchEvent_3:null);
  chMask & 64 && (elem.onmousemove = bits & 64?dispatchEvent_3:null);
  chMask & 128 && (elem.onkeydown = bits & 128?dispatchEvent_3:null);
  chMask & 256 && (elem.onkeypress = bits & 256?dispatchEvent_3:null);
  chMask & 512 && (elem.onkeyup = bits & 512?dispatchEvent_3:null);
  chMask & 1024 && (elem.onchange = bits & 1024?dispatchEvent_3:null);
  chMask & 2048 && (elem.onfocus = bits & 2048?dispatchEvent_3:null);
  chMask & 4096 && (elem.onblur = bits & 4096?dispatchEvent_3:null);
  chMask & 8192 && (elem.onlosecapture = bits & 8192?dispatchEvent_3:null);
  chMask & 16384 && (elem.onscroll = bits & 16384?dispatchEvent_3:null);
  chMask & 32768 && (elem.onload = bits & 32768?dispatchUnhandledEvent:null);
  chMask & $intern_6 && (elem.onerror = bits & $intern_6?dispatchEvent_3:null);
  chMask & $intern_37 && (elem.onmousewheel = bits & $intern_37?dispatchEvent_3:null);
  chMask & 262144 && (elem.oncontextmenu = bits & 262144?dispatchEvent_3:null);
  chMask & $intern_33 && (elem.onpaste = bits & $intern_33?dispatchEvent_3:null);
  chMask & $intern_38 && (elem.ontouchstart = bits & $intern_38?dispatchEvent_3:null);
  chMask & 2097152 && (elem.ontouchmove = bits & 2097152?dispatchEvent_3:null);
  chMask & $intern_34 && (elem.ontouchend = bits & $intern_34?dispatchEvent_3:null);
  chMask & 8388608 && (elem.ontouchcancel = bits & 8388608?dispatchEvent_3:null);
  chMask & $intern_39 && (elem.ongesturestart = bits & $intern_39?dispatchEvent_3:null);
  chMask & $intern_40 && (elem.ongesturechange = bits & $intern_40?dispatchEvent_3:null);
  chMask & $intern_41 && (elem.ongestureend = bits & $intern_41?dispatchEvent_3:null);
}

function dispatchCapturedEvent(evt){
  previewEvent(evt);
}

function dispatchCapturedMouseEvent(evt){
  $clinit_DOMImplStandard();
  !previewEvent(evt);
  return;
}

function dispatchDragEvent(evt){
  ($clinit_DOMImpl() , impl_0).eventPreventDefault(evt);
  dispatchEvent_4(evt);
}

function dispatchEvent_4(evt){
  var element;
  element = getFirstAncestorWithListener(evt);
  if (!element) {
    return;
  }
  dispatchEvent_2(evt, element.nodeType != 1?null:element, getEventListener(element));
}

function dispatchUnhandledEvent_0(evt){
  var element;
  element = ($clinit_DOMImpl() , impl_0).eventGetCurrentTarget(evt);
  element['__gwtLastUnhandledEvent'] = evt.type;
  dispatchEvent_4(evt);
}

function getFirstAncestorWithListener(evt){
  var curElem;
  curElem = ($clinit_DOMImpl() , impl_0).eventGetCurrentTarget(evt);
  while (!!curElem && !getEventListener(curElem)) {
    curElem = curElem.parentNode;
  }
  return curElem;
}

defineClass(491, 82, $intern_42);
_.initEventSystem = function initEventSystem(){
  $initEventSystem();
}
;
_.sinkEvents = function sinkEvents_1(elem, bits){
  $maybeInitializeEventSystem(this);
  $sinkEventsImpl(elem, bits);
}
;
var bitlessEventDispatchers, captureElem, captureEventDispatchers, dispatchEvent_3, dispatchUnhandledEvent;
var Lcom_google_gwt_user_client_impl_DOMImplStandard_2_classLit = createForClass('com.google.gwt.user.client.impl', 'DOMImplStandard', 491);
function $clinit_DOMImplMozilla(){
  $clinit_DOMImplMozilla = emptyMethod;
  $clinit_DOMImplStandard();
  captureEventDispatchers['DOMMouseScroll'] = dispatchCapturedMouseEvent;
}

function $initSyntheticMouseUpEvents(){
  $wnd.addEventListener('mouseout', $entry(function(evt){
    var cap = ($clinit_DOMImplStandard() , captureElem);
    if (cap && !evt.relatedTarget) {
      if ('html' == evt.target.tagName.toLowerCase()) {
        var muEvent = $doc.createEvent('MouseEvents');
        muEvent.initMouseEvent('mouseup', true, true, $wnd, 0, evt.screenX, evt.screenY, evt.clientX, evt.clientY, evt.ctrlKey, evt.altKey, evt.shiftKey, evt.metaKey, evt.button, null);
        cap.dispatchEvent(muEvent);
      }
    }
  }
  ), true);
}

function DOMImplMozilla_0(){
  $clinit_DOMImplMozilla();
}

defineClass(388, 491, $intern_42, DOMImplMozilla_0);
_.initEventSystem = function initEventSystem_0(){
  $initEventSystem();
  $initSyntheticMouseUpEvents();
}
;
_.sinkEvents = function sinkEvents_2(elem, bits){
  $maybeInitializeEventSystem(this);
  $sinkEventsImpl(elem, bits);
  bits & $intern_37 && elem.addEventListener('DOMMouseScroll', ($clinit_DOMImplStandard() , dispatchEvent_3), false);
}
;
var Lcom_google_gwt_user_client_impl_DOMImplMozilla_2_classLit = createForClass('com.google.gwt.user.client.impl', 'DOMImplMozilla', 388);
defineClass(492, 491, $intern_42);
var Lcom_google_gwt_user_client_impl_DOMImplStandardBase_2_classLit = createForClass('com.google.gwt.user.client.impl', 'DOMImplStandardBase', 492);
function DOMImplWebkit_0(){
  $clinit_DOMImplStandard();
}

defineClass(389, 492, $intern_42, DOMImplWebkit_0);
var Lcom_google_gwt_user_client_impl_DOMImplWebkit_2_classLit = createForClass('com.google.gwt.user.client.impl', 'DOMImplWebkit', 389);
function foreach_0(map_0, fn){
  for (var e in map_0) {
    map_0.hasOwnProperty(e) && fn(e, map_0[e]);
  }
}

function $initWindowCloseHandler(){
  var oldOnBeforeUnload = $wnd.onbeforeunload;
  var oldOnUnload = $wnd.onunload;
  $wnd.onbeforeunload = function(evt){
    var ret, oldRet;
    try {
      ret = $entry(onClosing)();
    }
     finally {
      oldRet = oldOnBeforeUnload && oldOnBeforeUnload(evt);
    }
    if (ret != null) {
      return ret;
    }
    if (oldRet != null) {
      return oldRet;
    }
  }
  ;
  $wnd.onunload = $entry(function(evt){
    try {
      $clinit_Window();
      closeHandlersInitialized && fire_0((!handlers_1 && (handlers_1 = new Window$WindowHandlers) , handlers_1));
    }
     finally {
      oldOnUnload && oldOnUnload(evt);
      $wnd.onresize = null;
      $wnd.onscroll = null;
      $wnd.onbeforeunload = null;
      $wnd.onunload = null;
    }
  }
  );
}

function $initWindowResizeHandler(){
  var oldOnResize = $wnd.onresize;
  $wnd.onresize = $entry(function(evt){
    try {
      onResize();
    }
     finally {
      oldOnResize && oldOnResize(evt);
    }
  }
  );
}

function WindowImpl(){
}

defineClass(117, 1, {117:1}, WindowImpl);
_.getHash = function getHash(){
  return $wnd.location.hash;
}
;
var Lcom_google_gwt_user_client_impl_WindowImpl_2_classLit = createForClass('com.google.gwt.user.client.impl', 'WindowImpl', 117);
function WindowImplMozilla(){
}

defineClass(411, 117, {117:1}, WindowImplMozilla);
_.getHash = function getHash_0(){
  var href_0 = $wnd.location.href;
  var hashLoc = href_0.indexOf('#');
  return hashLoc > 0?href_0.substring(hashLoc):'';
}
;
var Lcom_google_gwt_user_client_impl_WindowImplMozilla_2_classLit = createForClass('com.google.gwt.user.client.impl', 'WindowImplMozilla', 411);
function $getElement(this$static){
  return $clinit_DOM() , this$static.element;
}

function $setElement(this$static, elem){
  $setElement_0(this$static, ($clinit_DOM() , elem));
}

function $setElement_0(this$static, elem){
  this$static.element = elem;
}

function $setStyleName(this$static, style){
  $setClassName_0(this$static.getStyleElement(), style);
}

defineClass(32, 1, {37:1, 32:1});
_.getStyleElement = function getStyleElement(){
  return $clinit_DOM() , this.element;
}
;
_.setHeight = function setHeight(height){
  ($clinit_DOM() , this.element).style['height'] = height;
}
;
_.setWidth = function setWidth(width_0){
  ($clinit_DOM() , this.element).style['width'] = width_0;
}
;
_.toString_0 = function toString_14(){
  if (!this.element) {
    return '(null handle)';
  }
  return $getString_1(($clinit_DOM() , this.element));
}
;
var Lcom_google_gwt_user_client_ui_UIObject_2_classLit = createForClass('com.google.gwt.user.client.ui', 'UIObject', 32);
function $onAttach(this$static){
  var bitsToAdd;
  if (this$static.attached) {
    throw toJs(new IllegalStateException_0("Should only call onAttach when the widget is detached from the browser's document"));
  }
  this$static.attached = true;
  $clinit_DOM();
  setEventListener_0(this$static.element, this$static);
  bitsToAdd = this$static.eventsToSink;
  this$static.eventsToSink = -1;
  bitsToAdd > 0 && (this$static.eventsToSink == -1?sinkEvents(this$static.element, bitsToAdd | (this$static.element.__eventBits || 0)):(this$static.eventsToSink |= bitsToAdd));
  this$static.doAttachChildren();
}

function $onDetach(this$static){
  if (!this$static.attached) {
    throw toJs(new IllegalStateException_0("Should only call onDetach when the widget is attached to the browser's document"));
  }
  try {
    this$static.onUnload();
  }
   finally {
    try {
      this$static.doDetachChildren();
    }
     finally {
      $clinit_DOM();
      this$static.element.__listener = null;
      this$static.attached = false;
    }
  }
}

function $removeFromParent_0(this$static){
  if (!this$static.parent_0) {
    $clinit_RootPanel();
    $contains_0(widgetsToDetach, this$static) && detachNow(this$static);
  }
   else if (this$static.parent_0) {
    this$static.parent_0.remove_0(this$static);
  }
   else if (this$static.parent_0) {
    throw toJs(new IllegalStateException_0("This widget's parent does not implement HasWidgets"));
  }
}

function $setParent(this$static, parent_0){
  var oldParent;
  oldParent = this$static.parent_0;
  if (!parent_0) {
    try {
      !!oldParent && oldParent.attached && $onDetach(this$static);
    }
     finally {
      this$static.parent_0 = null;
    }
  }
   else {
    if (oldParent) {
      throw toJs(new IllegalStateException_0('Cannot set a new parent without first clearing the old parent'));
    }
    this$static.parent_0 = parent_0;
    parent_0.attached && $onAttach(this$static);
  }
}

defineClass(24, 32, $intern_43);
_.doAttachChildren = function doAttachChildren(){
}
;
_.doDetachChildren = function doDetachChildren(){
}
;
_.fireEvent = function fireEvent_1(event_0){
}
;
_.onBrowserEvent = function onBrowserEvent_2(event_0){
  var related;
  switch ($clinit_DOM() , $eventGetTypeInt(($clinit_DOMImpl() , event_0).type)) {
    case 16:
    case 32:
      related = impl_0.eventGetRelatedTarget(event_0);
      if (!!related && $isOrHasChild(this.element, related)) {
        return;
      }

  }
}
;
_.onUnload = function onUnload(){
}
;
_.attached = false;
_.eventsToSink = 0;
var Lcom_google_gwt_user_client_ui_Widget_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Widget', 24);
defineClass(495, 24, $intern_43);
_.doAttachChildren = function doAttachChildren_0(){
  tryCommand(this, ($clinit_AttachDetachException() , attachCommand));
}
;
_.doDetachChildren = function doDetachChildren_0(){
  tryCommand(this, ($clinit_AttachDetachException() , detachCommand));
}
;
var Lcom_google_gwt_user_client_ui_Panel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Panel', 495);
function $add_3(this$static, child, container){
  $removeFromParent_0(child);
  $add_7(this$static.children_0, child);
  $clinit_DOM();
  $appendChild(container, resolve(child.element));
  $setParent(child, this$static);
}

function $remove(this$static, w){
  var elem;
  if (w.parent_0 != this$static) {
    return false;
  }
  try {
    $setParent(w, null);
  }
   finally {
    elem = ($clinit_DOM() , w.element);
    $removeChild((null , $getParentElement(($clinit_DOMImpl() , elem))), elem);
    $remove_3(this$static.children_0, w);
  }
  return true;
}

function ComplexPanel(){
  this.children_0 = new WidgetCollection(this);
}

defineClass(192, 495, $intern_43);
_.iterator = function iterator_1(){
  return new WidgetCollection$WidgetIterator(this.children_0);
}
;
_.remove_0 = function remove_2(w){
  return $remove(this, w);
}
;
var Lcom_google_gwt_user_client_ui_ComplexPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'ComplexPanel', 192);
function $add_4(this$static, w){
  $add_3(this$static, w, ($clinit_DOM() , this$static.element));
}

function $remove_0(this$static, w){
  var removed;
  removed = $remove(this$static, w);
  removed && changeToStaticPositioning(($clinit_DOM() , w.element));
  return removed;
}

function changeToStaticPositioning(elem){
  elem.style['left'] = '';
  elem.style['top'] = '';
  elem.style['position'] = '';
}

defineClass(426, 192, $intern_43);
_.remove_0 = function remove_3(w){
  return $remove_0(this, w);
}
;
var Lcom_google_gwt_user_client_ui_AbsolutePanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'AbsolutePanel', 426);
function $clinit_AttachDetachException(){
  $clinit_AttachDetachException = emptyMethod;
  attachCommand = new AttachDetachException$1;
  detachCommand = new AttachDetachException$2;
}

function AttachDetachException(causes){
  UmbrellaException_0.call(this, causes);
}

function tryCommand(hasWidgets, c){
  $clinit_AttachDetachException();
  var caught, e, w, w$iterator;
  caught = null;
  for (w$iterator = hasWidgets.iterator(); w$iterator.hasNext_0();) {
    w = castTo(w$iterator.next_1(), 24);
    try {
      c.execute_2(w);
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (instanceOf($e0, 7)) {
        e = $e0;
        !caught && (caught = new HashSet);
        $put_1(caught.map_0, e, caught);
      }
       else 
        throw toJs($e0);
    }
  }
  if (caught) {
    throw toJs(new AttachDetachException(caught));
  }
}

defineClass(418, 193, $intern_30, AttachDetachException);
var attachCommand, detachCommand;
var Lcom_google_gwt_user_client_ui_AttachDetachException_2_classLit = createForClass('com.google.gwt.user.client.ui', 'AttachDetachException', 418);
function AttachDetachException$1(){
}

defineClass(419, 1, {}, AttachDetachException$1);
_.execute_2 = function execute_5(w){
  $onAttach(w);
}
;
var Lcom_google_gwt_user_client_ui_AttachDetachException$1_2_classLit = createForClass('com.google.gwt.user.client.ui', 'AttachDetachException/1', 419);
function AttachDetachException$2(){
}

defineClass(420, 1, {}, AttachDetachException$2);
_.execute_2 = function execute_6(w){
  $onDetach(w);
}
;
var Lcom_google_gwt_user_client_ui_AttachDetachException$2_2_classLit = createForClass('com.google.gwt.user.client.ui', 'AttachDetachException/2', 420);
function $setCellHorizontalAlignment(td, align_0){
  ($clinit_DOM() , td)['align'] = align_0.textAlignString;
}

function $setCellVerticalAlignment(td, align_0){
  $setCellVerticalAlignment_0(($clinit_DOM() , td), align_0);
}

function $setCellVerticalAlignment_0(td, align_0){
  td.style['verticalAlign'] = align_0.verticalAlignString;
}

defineClass(416, 192, $intern_43);
var Lcom_google_gwt_user_client_ui_CellPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'CellPanel', 416);
function $setTextOrHtml(this$static, content_0, isHtml){
  isHtml?$setInnerHTML(this$static.element, content_0):$setInnerText(this$static.element, content_0);
  if (this$static.textDir != this$static.initialElementDir) {
    this$static.textDir = this$static.initialElementDir;
    setDirectionOnElement(this$static.element, this$static.initialElementDir);
  }
}

function DirectionalTextHelper(element){
  this.element = element;
  this.initialElementDir = getDirectionOnElement(element);
  this.textDir = this.initialElementDir;
}

defineClass(435, 1, {}, DirectionalTextHelper);
var Lcom_google_gwt_user_client_ui_DirectionalTextHelper_2_classLit = createForClass('com.google.gwt.user.client.ui', 'DirectionalTextHelper', 435);
function $clinit_HasHorizontalAlignment(){
  $clinit_HasHorizontalAlignment = emptyMethod;
  new HasHorizontalAlignment$HorizontalAlignmentConstant(($clinit_Style$TextAlign() , 'center'));
  new HasHorizontalAlignment$HorizontalAlignmentConstant('justify');
  ALIGN_LEFT = new HasHorizontalAlignment$HorizontalAlignmentConstant('left');
  new HasHorizontalAlignment$HorizontalAlignmentConstant('right');
  ALIGN_LOCALE_START = ALIGN_LEFT;
  ALIGN_DEFAULT = ALIGN_LOCALE_START;
}

var ALIGN_DEFAULT, ALIGN_LEFT, ALIGN_LOCALE_START;
function LabelBase(element){
  $setElement_0(this, ($clinit_DOM() , element));
  this.directionalTextHelper = new DirectionalTextHelper(this.element);
}

defineClass(121, 24, $intern_43);
var Lcom_google_gwt_user_client_ui_LabelBase_2_classLit = createForClass('com.google.gwt.user.client.ui', 'LabelBase', 121);
function $setText_2(this$static, text_0){
  $setTextOrHtml(this$static.directionalTextHelper, text_0, false);
}

function Label_0(){
  LabelBase.call(this, $createDivElement($doc));
  ($clinit_DOM() , this.element).className = 'gwt-Label';
}

function Label_1(element){
  LabelBase.call(this, ($equalsIgnoreCase('span', ($clinit_DOMImpl() , element).tagName) , element));
}

function Label_2(text_0){
  Label_0.call(this);
  $setTextOrHtml(this.directionalTextHelper, text_0, false);
}

defineClass(99, 121, $intern_43, Label_0, Label_2);
var Lcom_google_gwt_user_client_ui_Label_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Label', 99);
function HTML(){
  Label_1.call(this, $createDivElement($doc));
  ($clinit_DOM() , this.element).className = 'gwt-HTML';
}

function HTML_0(html){
  HTML.call(this);
  $setTextOrHtml(this.directionalTextHelper, html, true);
}

defineClass(151, 99, $intern_43, HTML, HTML_0);
var Lcom_google_gwt_user_client_ui_HTML_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HTML', 151);
function $clinit_HasVerticalAlignment(){
  $clinit_HasVerticalAlignment = emptyMethod;
  new HasVerticalAlignment$VerticalAlignmentConstant('bottom');
  new HasVerticalAlignment$VerticalAlignmentConstant('middle');
  ALIGN_TOP = new HasVerticalAlignment$VerticalAlignmentConstant('top');
}

var ALIGN_TOP;
defineClass(502, 1, {});
var Lcom_google_gwt_user_client_ui_HasHorizontalAlignment$AutoHorizontalAlignmentConstant_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HasHorizontalAlignment/AutoHorizontalAlignmentConstant', 502);
function HasHorizontalAlignment$HorizontalAlignmentConstant(textAlignString){
  this.textAlignString = textAlignString;
}

defineClass(119, 502, {}, HasHorizontalAlignment$HorizontalAlignmentConstant);
var Lcom_google_gwt_user_client_ui_HasHorizontalAlignment$HorizontalAlignmentConstant_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HasHorizontalAlignment/HorizontalAlignmentConstant', 119);
function HasVerticalAlignment$VerticalAlignmentConstant(verticalAlignString){
  this.verticalAlignString = verticalAlignString;
}

defineClass(150, 1, {}, HasVerticalAlignment$VerticalAlignmentConstant);
var Lcom_google_gwt_user_client_ui_HasVerticalAlignment$VerticalAlignmentConstant_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HasVerticalAlignment/VerticalAlignmentConstant', 150);
function $add_5(this$static, w){
  if (this$static.widget) {
    throw toJs(new IllegalStateException_0('SimplePanel can only contain one child widget'));
  }
  this$static.setWidget(w);
}

function $remove_1(this$static, w){
  if (this$static.widget != w) {
    return false;
  }
  try {
    $setParent(w, null);
  }
   finally {
    $removeChild(this$static.getContainerElement(), ($clinit_DOM() , w.element));
    this$static.widget = null;
  }
  return true;
}

function $setWidget(this$static, w){
  if (w == this$static.widget) {
    return;
  }
  !!w && $removeFromParent_0(w);
  !!this$static.widget && $remove_1(this$static, this$static.widget);
  this$static.widget = w;
  if (w) {
    $clinit_DOM();
    $appendChild(this$static.getContainerElement(), resolve($getElement(this$static.widget)));
    $setParent(w, this$static);
  }
}

function SimplePanel(){
  SimplePanel_0.call(this, ($clinit_DOM() , $createDivElement($doc)));
}

function SimplePanel_0(elem){
  $setElement_0(this, ($clinit_DOM() , elem));
}

defineClass(116, 495, $intern_43, SimplePanel);
_.getContainerElement = function getContainerElement(){
  return $clinit_DOM() , this.element;
}
;
_.iterator = function iterator_2(){
  return new SimplePanel$1(this);
}
;
_.remove_0 = function remove_4(w){
  return $remove_1(this, w);
}
;
_.setWidget = function setWidget(w){
  $setWidget(this, w);
}
;
var Lcom_google_gwt_user_client_ui_SimplePanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'SimplePanel', 116);
function $clinit_PopupPanel(){
  $clinit_PopupPanel = emptyMethod;
  impl_4 = castTo(create_com_google_gwt_user_client_ui_impl_PopupImpl(), 120);
}

function $center(this$static){
  var elem, initiallyAnimated, initiallyShowing, left, top_0;
  initiallyShowing = this$static.showing;
  initiallyAnimated = this$static.isAnimationEnabled;
  if (!initiallyShowing) {
    ($clinit_DOM() , this$static.element).style['visibility'] = 'hidden';
    this$static.isAnimationEnabled = false;
    $show_1(this$static);
  }
  elem = ($clinit_DOM() , this$static.element);
  elem.style['left'] = ($clinit_Style$Unit() , '0.0px');
  elem.style['top'] = '0.0px';
  left = ($clinit_Window() , $getClientWidth($doc) - $getPropertyInt(this$static.element, 'offsetWidth') >> 1);
  top_0 = $getClientHeight($doc) - $getPropertyInt(this$static.element, 'offsetHeight') >> 1;
  $setPopupPosition(this$static, $wnd.Math.max($getScrollLeft_1($doc) + left, 0), $wnd.Math.max($getScrollTop_0($doc) + top_0, 0));
  if (!initiallyShowing) {
    this$static.isAnimationEnabled = initiallyAnimated;
    if (initiallyAnimated) {
      impl_4.setClip(this$static.element, 'rect(0px, 0px, 0px, 0px)');
      this$static.element.style['visibility'] = 'visible';
      $run_7(this$static.resizeAnimation, now_1());
    }
     else {
      this$static.element.style['visibility'] = 'visible';
    }
  }
}

function $eventTargetsPopup(this$static, event_0){
  var target;
  target = ($clinit_DOMImpl() , impl_0).eventGetTarget(event_0);
  if (is_0(target)) {
    return $isOrHasChild(($clinit_DOM() , this$static.element), target);
  }
  return false;
}

function $hide(this$static){
  if (!this$static.showing) {
    return;
  }
  $setState(this$static.resizeAnimation, false, false);
  fire_0(this$static);
}

function $maybeUpdateSize(this$static){
  var w;
  w = this$static.widget;
  if (w) {
    this$static.desiredHeight != null && w.setHeight(this$static.desiredHeight);
    this$static.desiredWidth != null && w.setWidth(this$static.desiredWidth);
  }
}

function $previewNativeEvent(this$static, event_0){
  var eventTargetsPopupOrPartner, nativeEvent, target, type_0;
  if (event_0.isCanceled || !this$static.previewAllNativeEvents && event_0.isConsumed) {
    this$static.modal && (event_0.isCanceled = true);
    return;
  }
  event_0.isFirstHandler && false && (event_0.isCanceled = true);
  if (event_0.isCanceled) {
    return;
  }
  nativeEvent = event_0.nativeEvent;
  eventTargetsPopupOrPartner = $eventTargetsPopup(this$static, nativeEvent);
  eventTargetsPopupOrPartner && (event_0.isConsumed = true);
  this$static.modal && (event_0.isCanceled = true);
  type_0 = ($clinit_DOM() , $eventGetTypeInt(($clinit_DOMImpl() , nativeEvent).type));
  switch (type_0) {
    case 512:
    case 256:
    case 128:
      {
        (nativeEvent.keyCode | 0) & $intern_7;
        (nativeEvent.shiftKey?1:0) | (nativeEvent.metaKey?8:0) | (nativeEvent.ctrlKey?2:0) | (nativeEvent.altKey?4:0);
        return;
      }

    case 4:
    case $intern_38:
      {
      }

      if (!eventTargetsPopupOrPartner && this$static.autoHide) {
        $hide(this$static);
        return;
      }

      break;
    case 8:
    case 64:
    case 1:
    case 2:
    case $intern_34:
      {
        break;
      }

    case 2048:
      {
        target = impl_0.eventGetTarget(nativeEvent);
        if (this$static.modal && !eventTargetsPopupOrPartner && !!target) {
          target.blur && target != $doc.body && target.blur();
          event_0.isCanceled = true;
          return;
        }
        break;
      }

  }
}

function $setPopupPosition(this$static, left, top_0){
  var elem;
  this$static.leftPosition = left;
  this$static.topPosition = top_0;
  left -= $getBodyOffsetLeft($doc);
  top_0 -= $getBodyOffsetTop($doc);
  elem = ($clinit_DOM() , this$static.element);
  elem.style['left'] = left + ($clinit_Style$Unit() , 'px');
  elem.style['top'] = top_0 + 'px';
}

function $setPopupPositionAndShow(this$static, callback){
  ($clinit_DOM() , this$static.element).style['visibility'] = 'hidden';
  $show_1(this$static);
  $setPosition(callback, $getPropertyInt(this$static.element, 'offsetWidth'), $getPropertyInt(this$static.element, 'offsetHeight'));
  this$static.element.style['visibility'] = 'visible';
}

function $show_1(this$static){
  if (this$static.showing) {
    return;
  }
   else 
    this$static.attached && $removeFromParent_0(this$static);
  $setState(this$static.resizeAnimation, true, false);
}

function $updateHandlers(this$static){
  if (this$static.nativePreviewHandlerRegistration) {
    $removeHandler(this$static.nativePreviewHandlerRegistration.real);
    this$static.nativePreviewHandlerRegistration = null;
  }
  if (this$static.historyHandlerRegistration) {
    $removeHandler(this$static.historyHandlerRegistration.real);
    this$static.historyHandlerRegistration = null;
  }
  if (this$static.showing) {
    this$static.nativePreviewHandlerRegistration = addNativePreviewHandler(new PopupPanel$3(this$static));
    this$static.historyHandlerRegistration = addValueChangeHandler(new PopupPanel$4(this$static));
  }
}

function PopupPanel(){
  $clinit_PopupPanel();
  SimplePanel.call(this);
  this.glassResizer = new PopupPanel$1;
  this.isAnimationEnabled = false;
  this.leftPosition = -1;
  this.resizeAnimation = new PopupPanel$ResizeAnimation(this);
  this.topPosition = -1;
  $appendChild(($clinit_DOM() , this.element), impl_4.createElement_0());
  $setPopupPosition(this, 0, 0);
  impl_4.getStyleElement_0(getFirstChild(this.element)).className = 'gwt-PopupPanel';
  impl_4.getContainerElement_0((null , $getFirstChildElement(this.element))).className = 'popupContent';
}

function PopupPanel_0(autoHide){
  $clinit_PopupPanel();
  PopupPanel.call(this);
  this.autoHide = autoHide;
  this.autoHideOnHistoryEvents = autoHide;
}

defineClass(144, 116, $intern_43, PopupPanel, PopupPanel_0);
_.getContainerElement = function getContainerElement_0(){
  return impl_4.getContainerElement_0(getFirstChild(($clinit_DOM() , this.element)));
}
;
_.getStyleElement = function getStyleElement_0(){
  return impl_4.getStyleElement_0(getFirstChild(($clinit_DOM() , this.element)));
}
;
_.onUnload = function onUnload_0(){
  this.showing && $setState(this.resizeAnimation, false, true);
}
;
_.setHeight = function setHeight_0(height){
  this.desiredHeight = height;
  $maybeUpdateSize(this);
  height.length == 0 && (this.desiredHeight = null);
}
;
_.setWidget = function setWidget_0(w){
  $setWidget(this, w);
  $maybeUpdateSize(this);
}
;
_.setWidth = function setWidth_0(width_0){
  this.desiredWidth = width_0;
  $maybeUpdateSize(this);
  width_0.length == 0 && (this.desiredWidth = null);
}
;
_.autoHide = false;
_.autoHideOnHistoryEvents = false;
_.isAnimationEnabled = false;
_.isGlassEnabled = false;
_.leftPosition = 0;
_.modal = false;
_.previewAllNativeEvents = false;
_.showing = false;
_.topPosition = 0;
var impl_4;
var Lcom_google_gwt_user_client_ui_PopupPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'PopupPanel', 144);
function $onResize(){
  var height, width_0, winHeight, winWidth;
  null.$_nullMethod();
  winWidth = ($clinit_Window() , $getClientWidth($doc));
  winHeight = $getClientHeight($doc);
  null.$_nullMethod(($clinit_Style$Display() , 'none'));
  null.$_nullMethod(($clinit_Style$Unit() , '0.0px'));
  null.$_nullMethod('0.0px');
  width_0 = $getScrollWidth($doc);
  height = $getScrollHeight($doc);
  null.$_nullMethod($wnd.Math.max(width_0, winWidth) + 'px');
  null.$_nullMethod($wnd.Math.max(height, winHeight) + 'px');
  null.$_nullMethod('block');
}

function PopupPanel$1(){
}

defineClass(401, 1, {507:1, 123:1}, PopupPanel$1);
var Lcom_google_gwt_user_client_ui_PopupPanel$1_2_classLit = createForClass('com.google.gwt.user.client.ui', 'PopupPanel/1', 401);
function PopupPanel$3(this$0){
  this.this$01 = this$0;
}

defineClass(402, 1, {123:1, 508:1}, PopupPanel$3);
var Lcom_google_gwt_user_client_ui_PopupPanel$3_2_classLit = createForClass('com.google.gwt.user.client.ui', 'PopupPanel/3', 402);
function PopupPanel$4(this$0){
  this.this$01 = this$0;
}

defineClass(403, 1, $intern_8, PopupPanel$4);
_.onValueChange = function onValueChange_0(event_0){
  this.this$01.autoHideOnHistoryEvents && $hide(this.this$01);
}
;
var Lcom_google_gwt_user_client_ui_PopupPanel$4_2_classLit = createForClass('com.google.gwt.user.client.ui', 'PopupPanel/4', 403);
function $maybeShowGlass(this$static){
  if (this$static.showing) {
    if (this$static.curPanel.isGlassEnabled) {
      $appendChild($doc.body, this$static.curPanel.glass);
      this$static.resizeRegistration = addResizeHandler(this$static.curPanel.glassResizer);
      $onResize();
      this$static.glassShowing = true;
    }
  }
   else if (this$static.glassShowing) {
    $removeChild($doc.body, this$static.curPanel.glass);
    $removeHandler(this$static.resizeRegistration.real);
    this$static.resizeRegistration = null;
    this$static.glassShowing = false;
  }
}

function $onComplete(this$static){
  if (!this$static.showing) {
    $maybeShowGlass(this$static);
    this$static.isUnloading || $remove_0(($clinit_RootPanel() , get_1()), this$static.curPanel);
  }
  ($clinit_PopupPanel() , impl_4).setClip($getElement(this$static.curPanel), 'rect(auto, auto, auto, auto)');
  $getElement(this$static.curPanel).style['overflow'] = 'visible';
}

function $onInstantaneousRun(this$static){
  $maybeShowGlass(this$static);
  if (this$static.showing) {
    $getElement(this$static.curPanel).style['position'] = 'absolute';
    this$static.curPanel.topPosition != -1 && $setPopupPosition(this$static.curPanel, this$static.curPanel.leftPosition, this$static.curPanel.topPosition);
    $add_4(($clinit_RootPanel() , get_1()), this$static.curPanel);
  }
   else {
    this$static.isUnloading || $remove_0(($clinit_RootPanel() , get_1()), this$static.curPanel);
  }
  $getElement(this$static.curPanel).style['overflow'] = 'visible';
}

function $onUpdate(this$static, progress){
  var bottom, height, left, right, top_0, width_0;
  this$static.showing || (progress = 1 - progress);
  top_0 = 0;
  left = 0;
  right = 0;
  bottom = 0;
  height = round_int(progress * this$static.offsetHeight);
  width_0 = round_int(progress * this$static.offsetWidth);
  switch (0) {
    case 0:
      top_0 = this$static.offsetHeight - height >> 1;
      left = this$static.offsetWidth - width_0 >> 1;
      right = left + width_0;
      bottom = top_0 + height;
  }
  ($clinit_PopupPanel() , impl_4).setClip($getElement(this$static.curPanel), 'rect(' + top_0 + 'px, ' + right + 'px, ' + bottom + 'px, ' + left + 'px)');
}

function $setState(this$static, showing, isUnloading){
  var animate;
  this$static.isUnloading = isUnloading;
  $cancel_0(this$static);
  if (this$static.showTimer) {
    $cancel(this$static.showTimer);
    this$static.showTimer = null;
    $onComplete(this$static);
  }
  this$static.curPanel.showing = showing;
  $updateHandlers(this$static.curPanel);
  animate = !isUnloading && this$static.curPanel.isAnimationEnabled;
  this$static.showing = showing;
  if (animate) {
    if (showing) {
      $maybeShowGlass(this$static);
      $getElement(this$static.curPanel).style['position'] = 'absolute';
      this$static.curPanel.topPosition != -1 && $setPopupPosition(this$static.curPanel, this$static.curPanel.leftPosition, this$static.curPanel.topPosition);
      ($clinit_PopupPanel() , impl_4).setClip($getElement(this$static.curPanel), 'rect(0px, 0px, 0px, 0px)');
      $add_4(($clinit_RootPanel() , get_1()), this$static.curPanel);
      this$static.showTimer = new PopupPanel$ResizeAnimation$1(this$static);
      $schedule(this$static.showTimer, 1);
    }
     else {
      $run_7(this$static, now_1());
    }
  }
   else {
    $onInstantaneousRun(this$static);
  }
}

function PopupPanel$ResizeAnimation(panel){
  Animation_0.call(this, (!instance_0 && (instance_0 = !!$wnd.requestAnimationFrame && !!$wnd.cancelAnimationFrame?new AnimationSchedulerImplStandard:new AnimationSchedulerImplTimer) , instance_0));
  this.curPanel = panel;
}

defineClass(399, 188, {}, PopupPanel$ResizeAnimation);
_.curPanel = null;
_.glassShowing = false;
_.isUnloading = false;
_.offsetHeight = 0;
_.offsetWidth = -1;
_.showing = false;
var Lcom_google_gwt_user_client_ui_PopupPanel$ResizeAnimation_2_classLit = createForClass('com.google.gwt.user.client.ui', 'PopupPanel/ResizeAnimation', 399);
function PopupPanel$ResizeAnimation$1(this$1){
  this.this$11 = this$1;
  Timer.call(this);
}

defineClass(400, 145, {}, PopupPanel$ResizeAnimation$1);
_.run = function run_24(){
  this.this$11.showTimer = null;
  $run_7(this.this$11, now_1());
}
;
var Lcom_google_gwt_user_client_ui_PopupPanel$ResizeAnimation$1_2_classLit = createForClass('com.google.gwt.user.client.ui', 'PopupPanel/ResizeAnimation/1', 400);
function $clinit_RootPanel(){
  $clinit_RootPanel = emptyMethod;
  maybeDetachCommand = new RootPanel$1;
  rootPanels = new HashMap;
  widgetsToDetach = new HashSet;
}

function RootPanel(elem){
  ComplexPanel.call(this);
  $setElement_0(this, ($clinit_DOM() , elem));
  $onAttach(this);
}

function detachNow(widget){
  $clinit_RootPanel();
  try {
    $onDetach(widget);
  }
   finally {
    $remove_9(widgetsToDetach, widget);
  }
}

function detachWidgets(){
  $clinit_RootPanel();
  try {
    tryCommand(widgetsToDetach, maybeDetachCommand);
  }
   finally {
    $reset(widgetsToDetach.map_0);
    $reset(rootPanels);
  }
}

function get_1(){
  $clinit_RootPanel();
  var rp;
  rp = castTo($get(rootPanels, null), 122);
  if (rp) {
    return rp;
  }
  $size(rootPanels) == 0 && addCloseHandler(new RootPanel$2);
  rp = new RootPanel$DefaultRootPanel;
  $put_1(rootPanels, null, rp);
  $add_10(widgetsToDetach, rp);
  return rp;
}

defineClass(122, 426, $intern_44);
var maybeDetachCommand, rootPanels, widgetsToDetach;
var Lcom_google_gwt_user_client_ui_RootPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'RootPanel', 122);
function RootPanel$1(){
}

defineClass(428, 1, {}, RootPanel$1);
_.execute_2 = function execute_7(w){
  w.attached && $onDetach(w);
}
;
var Lcom_google_gwt_user_client_ui_RootPanel$1_2_classLit = createForClass('com.google.gwt.user.client.ui', 'RootPanel/1', 428);
function RootPanel$2(){
}

defineClass(429, 1, {506:1, 123:1}, RootPanel$2);
var Lcom_google_gwt_user_client_ui_RootPanel$2_2_classLit = createForClass('com.google.gwt.user.client.ui', 'RootPanel/2', 429);
function RootPanel$DefaultRootPanel(){
  RootPanel.call(this, ($clinit_RootPanel() , $doc.body));
}

defineClass(427, 122, $intern_44, RootPanel$DefaultRootPanel);
var Lcom_google_gwt_user_client_ui_RootPanel$DefaultRootPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'RootPanel/DefaultRootPanel', 427);
function $next(this$static){
  if (!this$static.hasElement || !this$static.this$01.widget) {
    throw toJs(new NoSuchElementException);
  }
  this$static.hasElement = false;
  return this$static.returned = this$static.this$01.widget;
}

function SimplePanel$1(this$0){
  this.this$01 = this$0;
  this.hasElement = !!this.this$01.widget;
}

defineClass(404, 1, {}, SimplePanel$1);
_.next_1 = function next_0(){
  return $next(this);
}
;
_.hasNext_0 = function hasNext(){
  return this.hasElement;
}
;
_.remove_1 = function remove_5(){
  !!this.returned && $remove_1(this.this$01, this.returned);
}
;
_.hasElement = false;
_.returned = null;
var Lcom_google_gwt_user_client_ui_SimplePanel$1_2_classLit = createForClass('com.google.gwt.user.client.ui', 'SimplePanel/1', 404);
function $add_6(this$static, w){
  var td, tr, td_0;
  tr = ($clinit_DOM() , $createTRElement($doc));
  td = (td_0 = $createTDElement($doc) , $setCellHorizontalAlignment(td_0, this$static.horzAlign) , $setCellVerticalAlignment(td_0, this$static.vertAlign) , td_0);
  $appendChild(tr, resolve(td));
  $appendChild(this$static.body_0, resolve(tr));
  $add_3(this$static, w, td);
}

function VerticalPanel(){
  ComplexPanel.call(this);
  this.table = ($clinit_DOM() , $createTableElement($doc));
  this.body_0 = $createTBodyElement($doc);
  $appendChild(this.table, resolve(this.body_0));
  $setElement(this, this.table);
  this.horzAlign = ($clinit_HasHorizontalAlignment() , ALIGN_DEFAULT);
  this.vertAlign = ($clinit_HasVerticalAlignment() , ALIGN_TOP);
  this.table['cellSpacing'] = '0';
  this.table['cellPadding'] = '0';
}

defineClass(417, 416, $intern_43, VerticalPanel);
_.remove_0 = function remove_6(w){
  var removed, td;
  td = getParent(($clinit_DOM() , w.element));
  removed = $remove(this, w);
  removed && $removeChild(this.body_0, $getParentElement(($clinit_DOMImpl() , td)));
  return removed;
}
;
var Lcom_google_gwt_user_client_ui_VerticalPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'VerticalPanel', 417);
function $add_7(this$static, w){
  $insert(this$static, w, this$static.size_0);
}

function $indexOf(this$static, w){
  var i;
  for (i = 0; i < this$static.size_0; ++i) {
    if (this$static.array[i] == w) {
      return i;
    }
  }
  return -1;
}

function $insert(this$static, w, beforeIndex){
  var i, i0, newArray;
  if (beforeIndex < 0 || beforeIndex > this$static.size_0) {
    throw toJs(new IndexOutOfBoundsException);
  }
  if (this$static.size_0 == this$static.array.length) {
    newArray = initUnidimensionalArray(Lcom_google_gwt_user_client_ui_Widget_2_classLit, $intern_0, 24, this$static.array.length * 2, 0, 1);
    for (i0 = 0; i0 < this$static.array.length; ++i0) {
      newArray[i0] = this$static.array[i0];
    }
    this$static.array = newArray;
  }
  ++this$static.size_0;
  for (i = this$static.size_0 - 1; i > beforeIndex; --i) {
    this$static.array[i] = this$static.array[i - 1];
  }
  this$static.array[beforeIndex] = w;
}

function $remove_2(this$static, index_0){
  var i;
  if (index_0 < 0 || index_0 >= this$static.size_0) {
    throw toJs(new IndexOutOfBoundsException);
  }
  --this$static.size_0;
  for (i = index_0; i < this$static.size_0; ++i) {
    this$static.array[i] = this$static.array[i + 1];
  }
  this$static.array[this$static.size_0] = null;
}

function $remove_3(this$static, w){
  var index_0;
  index_0 = $indexOf(this$static, w);
  if (index_0 == -1) {
    throw toJs(new NoSuchElementException);
  }
  $remove_2(this$static, index_0);
}

function WidgetCollection(parent_0){
  this.parent_0 = parent_0;
  this.array = initUnidimensionalArray(Lcom_google_gwt_user_client_ui_Widget_2_classLit, $intern_0, 24, 4, 0, 1);
}

defineClass(434, 1, {}, WidgetCollection);
_.iterator = function iterator_3(){
  return new WidgetCollection$WidgetIterator(this);
}
;
_.size_0 = 0;
var Lcom_google_gwt_user_client_ui_WidgetCollection_2_classLit = createForClass('com.google.gwt.user.client.ui', 'WidgetCollection', 434);
function $next_0(this$static){
  if (this$static.index_0 >= this$static.this$01.size_0) {
    throw toJs(new NoSuchElementException);
  }
  this$static.currentWidget = this$static.this$01.array[this$static.index_0];
  ++this$static.index_0;
  return this$static.currentWidget;
}

function WidgetCollection$WidgetIterator(this$0){
  this.this$01 = this$0;
}

defineClass(195, 1, {}, WidgetCollection$WidgetIterator);
_.next_1 = function next_1(){
  return $next_0(this);
}
;
_.hasNext_0 = function hasNext_0(){
  return this.index_0 < this.this$01.size_0;
}
;
_.remove_1 = function remove_7(){
  if (!this.currentWidget) {
    throw toJs(new IllegalStateException);
  }
  this.this$01.parent_0.remove_0(this.currentWidget);
  --this.index_0;
  this.currentWidget = null;
}
;
_.index_0 = 0;
var Lcom_google_gwt_user_client_ui_WidgetCollection$WidgetIterator_2_classLit = createForClass('com.google.gwt.user.client.ui', 'WidgetCollection/WidgetIterator', 195);
function PopupImpl(){
}

defineClass(120, 1, {120:1}, PopupImpl);
_.createElement_0 = function createElement(){
  return $createDivElement($doc);
}
;
_.getContainerElement_0 = function getContainerElement_1(popup){
  return popup;
}
;
_.getStyleElement_0 = function getStyleElement_1(popup){
  return $getParentElement(($clinit_DOMImpl() , popup));
}
;
_.setClip = function setClip(popup, rect){
  popup.style['clip'] = rect;
}
;
var Lcom_google_gwt_user_client_ui_impl_PopupImpl_2_classLit = createForClass('com.google.gwt.user.client.ui.impl', 'PopupImpl', 120);
function $clinit_PopupImplMozilla(){
  $clinit_PopupImplMozilla = emptyMethod;
  isFF2Mac = isFF2Mac_0();
}

function PopupImplMozilla(){
  $clinit_PopupImplMozilla();
}

function isFF2Mac_0(){
  function makeVersion(result){
    return parseInt(result[1]) * $intern_21 + parseInt(result[2]);
  }

  var ua = navigator.userAgent;
  if (ua.indexOf('Macintosh') != -1) {
    var result_0 = /rv:([0-9]+)\.([0-9]+)/.exec(ua);
    if (result_0 && result_0.length == 3) {
      if (makeVersion(result_0) <= 1008) {
        return true;
      }
    }
  }
  return false;
}

defineClass(430, 120, {120:1}, PopupImplMozilla);
_.createElement_0 = function createElement_0(){
  var outerElem;
  outerElem = ($clinit_DOM() , $createDivElement($doc));
  if (isFF2Mac) {
    outerElem.innerHTML = '<div><\/div>';
    $scheduleDeferred(($clinit_SchedulerImpl() , INSTANCE), new PopupImplMozilla$1(outerElem));
  }
  return outerElem;
}
;
_.getContainerElement_0 = function getContainerElement_2(outerElem){
  return isFF2Mac?$getFirstChildElement_0(($clinit_DOMImpl() , outerElem)):outerElem;
}
;
_.getStyleElement_0 = function getStyleElement_2(outerElem){
  return isFF2Mac?outerElem:$getParentElement(($clinit_DOMImpl() , outerElem));
}
;
_.setClip = function setClip_0(popup, rect){
  popup.style['clip'] = rect;
  popup.style['display'] = ($clinit_Style$Display() , 'none');
  popup.style['display'] = '';
}
;
var isFF2Mac = false;
var Lcom_google_gwt_user_client_ui_impl_PopupImplMozilla_2_classLit = createForClass('com.google.gwt.user.client.ui.impl', 'PopupImplMozilla', 430);
function PopupImplMozilla$1(val$outerElem){
  this.val$outerElem2 = val$outerElem;
}

defineClass(431, 1, {}, PopupImplMozilla$1);
_.execute = function execute_8(){
  this.val$outerElem2.style['overflow'] = ($clinit_Style$Overflow() , 'auto');
}
;
var Lcom_google_gwt_user_client_ui_impl_PopupImplMozilla$1_2_classLit = createForClass('com.google.gwt.user.client.ui.impl', 'PopupImplMozilla/1', 431);
function assertCompileTimeUserAgent(){
  var compileTimeValue, impl, runtimeValue;
  impl = castTo(create_com_google_gwt_useragent_client_UserAgent(), 201);
  compileTimeValue = impl.getCompileTimeValue();
  runtimeValue = impl.getRuntimeValue();
  if (!$equals(compileTimeValue, runtimeValue)) {
    throw toJs(new UserAgentAsserter$UserAgentAssertionError(compileTimeValue, runtimeValue));
  }
}

function Error_0(message, cause){
  Throwable.call(this, message, cause);
}

defineClass(125, 7, $intern_3);
var Ljava_lang_Error_2_classLit = createForClass('java.lang', 'Error', 125);
defineClass(26, 125, $intern_3);
var Ljava_lang_AssertionError_2_classLit = createForClass('java.lang', 'AssertionError', 26);
function UserAgentAsserter$UserAgentAssertionError(compileTimeValue, runtimeValue){
  Error_0.call(this, 'Possible problem with your *.gwt.xml module file.\nThe compile time user.agent value (' + compileTimeValue + ') ' + 'does not match the runtime user.agent value (' + runtimeValue + ').\n' + 'Expect more errors.' == null?'null':toString_13('Possible problem with your *.gwt.xml module file.\nThe compile time user.agent value (' + compileTimeValue + ') ' + 'does not match the runtime user.agent value (' + runtimeValue + ').\n' + 'Expect more errors.'), instanceOf('Possible problem with your *.gwt.xml module file.\nThe compile time user.agent value (' + compileTimeValue + ') ' + 'does not match the runtime user.agent value (' + runtimeValue + ').\n' + 'Expect more errors.', 7)?castTo('Possible problem with your *.gwt.xml module file.\nThe compile time user.agent value (' + compileTimeValue + ') ' + 'does not match the runtime user.agent value (' + runtimeValue + ').\n' + 'Expect more errors.', 7):null);
}

defineClass(202, 26, $intern_3, UserAgentAsserter$UserAgentAssertionError);
var Lcom_google_gwt_useragent_client_UserAgentAsserter$UserAgentAssertionError_2_classLit = createForClass('com.google.gwt.useragent.client', 'UserAgentAsserter/UserAgentAssertionError', 202);
function UserAgentImplGecko1_8(){
}

defineClass(392, 1, {201:1}, UserAgentImplGecko1_8);
_.getCompileTimeValue = function getCompileTimeValue(){
  return 'gecko1_8';
}
;
_.getRuntimeValue = function getRuntimeValue(){
  var ua = navigator.userAgent.toLowerCase();
  var docMode = $doc.documentMode;
  if (function(){
    return ua.indexOf('webkit') != -1;
  }
  ())
    return 'safari';
  if (function(){
    return ua.indexOf('msie') != -1 && docMode >= 10 && docMode < 11;
  }
  ())
    return 'ie10';
  if (function(){
    return ua.indexOf('msie') != -1 && docMode >= 9 && docMode < 11;
  }
  ())
    return 'ie9';
  if (function(){
    return ua.indexOf('msie') != -1 && docMode >= 8 && docMode < 11;
  }
  ())
    return 'ie8';
  if (function(){
    return ua.indexOf('gecko') != -1 || docMode >= 11;
  }
  ())
    return 'gecko1_8';
  return 'unknown';
}
;
var Lcom_google_gwt_useragent_client_UserAgentImplGecko1_18_2_classLit = createForClass('com.google.gwt.useragent.client', 'UserAgentImplGecko1_8', 392);
function UserAgentImplSafari(){
}

defineClass(391, 1, {201:1}, UserAgentImplSafari);
_.getCompileTimeValue = function getCompileTimeValue_0(){
  return 'safari';
}
;
_.getRuntimeValue = function getRuntimeValue_0(){
  var ua = navigator.userAgent.toLowerCase();
  var docMode = $doc.documentMode;
  if (function(){
    return ua.indexOf('webkit') != -1;
  }
  ())
    return 'safari';
  if (function(){
    return ua.indexOf('msie') != -1 && docMode >= 10 && docMode < 11;
  }
  ())
    return 'ie10';
  if (function(){
    return ua.indexOf('msie') != -1 && docMode >= 9 && docMode < 11;
  }
  ())
    return 'ie9';
  if (function(){
    return ua.indexOf('msie') != -1 && docMode >= 8 && docMode < 11;
  }
  ())
    return 'ie8';
  if (function(){
    return ua.indexOf('gecko') != -1 || docMode >= 11;
  }
  ())
    return 'gecko1_8';
  return 'unknown';
}
;
var Lcom_google_gwt_useragent_client_UserAgentImplSafari_2_classLit = createForClass('com.google.gwt.useragent.client', 'UserAgentImplSafari', 391);
function $toByteArray(this$static, input_0){
  input_0.push.apply(input_0, Array.from(new Int8Array(this$static.data_0)));
  return input_0;
}

function ByteString(array){
  this.data_0 = array;
}

defineClass(412, 1, {}, ByteString);
var Lcom_google_protobuf_ByteString_2_classLit = createForClass('com.google.protobuf', 'ByteString', 412);
function $removeHandler(this$static){
  $doRemove(this$static.this$01, this$static.val$type2, this$static.val$source3, this$static.val$handler4);
}

function SimpleEventBus$1(this$0, val$type, val$handler){
  this.this$01 = this$0;
  this.val$type2 = val$type;
  this.val$source3 = null;
  this.val$handler4 = val$handler;
}

defineClass(371, 1, {}, SimpleEventBus$1);
var Lcom_google_web_bindery_event_shared_SimpleEventBus$1_2_classLit = createForClass('com.google.web.bindery.event.shared', 'SimpleEventBus/1', 371);
function SimpleEventBus$2(this$0, val$type, val$handler){
  this.this$01 = this$0;
  this.val$type2 = val$type;
  this.val$source3 = null;
  this.val$handler4 = val$handler;
}

defineClass(372, 1, {456:1}, SimpleEventBus$2);
_.execute = function execute_9(){
  $doAddNow(this.this$01, this.val$type2, this.val$source3, this.val$handler4);
}
;
var Lcom_google_web_bindery_event_shared_SimpleEventBus$2_2_classLit = createForClass('com.google.web.bindery.event.shared', 'SimpleEventBus/2', 372);
function SimpleEventBus$3(this$0, val$type, val$source, val$handler){
  this.this$01 = this$0;
  this.val$type2 = val$type;
  this.val$source3 = val$source;
  this.val$handler4 = val$handler;
}

defineClass(373, 1, {456:1}, SimpleEventBus$3);
_.execute = function execute_10(){
  $doRemoveNow(this.this$01, this.val$type2, this.val$source3, this.val$handler4);
}
;
var Lcom_google_web_bindery_event_shared_SimpleEventBus$3_2_classLit = createForClass('com.google.web.bindery.event.shared', 'SimpleEventBus/3', 373);
function TitlePageIndicator(element){
  ViewGroup.call(this, element);
}

defineClass(450, 58, $intern_12, TitlePageIndicator);
var Lcom_viewpagerindicator_TitlePageIndicator_2_classLit = createForClass('com.viewpagerindicator', 'TitlePageIndicator', 450);
function $clinit_ComponentFactory(){
  $clinit_ComponentFactory = emptyMethod;
  LOOKUP_0 = new HashMap;
  $putStringValue(LOOKUP_0, 'Button', new ComponentFactory$0methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'ChatBot', new ComponentFactory$1methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'CheckBox', new ComponentFactory$2methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'Clock', new ComponentFactory$3methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'Image', new ComponentFactory$4methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'ImageBot', new ComponentFactory$5methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'Label', new ComponentFactory$6methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'ListPicker', new ComponentFactory$7methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'ListView', new ComponentFactory$8methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'Notifier', new ComponentFactory$9methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'PasswordTextBox', new ComponentFactory$10methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'Player', new ComponentFactory$11methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'Sound', new ComponentFactory$12methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'SpeechRecognizer', new ComponentFactory$13methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'TextToSpeech', new ComponentFactory$14methodref$ctor$Type);
  $putStringValue(LOOKUP_0, 'TextBox', new ComponentFactory$15methodref$ctor$Type);
}

function ComponentFactory(){
  $clinit_ComponentFactory();
}

function create_2(parent_0, type_0){
  $clinit_ComponentFactory();
  var constructor_0;
  constructor_0 = castTo($getStringValue(LOOKUP_0, $equals(type_0.substr(0, 42), 'com.google.appinventor.components.runtime.')?type_0.substr(42):type_0), 29);
  if (!constructor_0) {
    throw toJs(new IllegalArgumentException_0('Unsupported component type: ' + type_0));
  }
  return castTo(constructor_0.create_0(parent_0), 14);
}

function isSupported(type_0){
  $clinit_ComponentFactory();
  return $hasStringValue(LOOKUP_0, $equals(type_0.substr(0, 42), 'com.google.appinventor.components.runtime.')?type_0.substr(42):type_0);
}

function typeName(component){
  $clinit_ComponentFactory();
  var name_0;
  if (instanceOf(component, 124)) {
    return 'Form';
  }
  name_0 = $getName(getClass__Ljava_lang_Class___devirtual$(component));
  return $substring(name_0, $lastIndexOf(name_0, fromCodePoint(46)) + 1);
}

defineClass(472, 1, {}, ComponentFactory);
var LOOKUP_0;
var Ledu_mit_appinventor_webemu_ComponentFactory_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory', 472);
function ComponentFactory$0methodref$ctor$Type(){
}

defineClass(212, 1, $intern_45, ComponentFactory$0methodref$ctor$Type);
_.create_0 = function create_3(parent_0){
  return new Button_1(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$0methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/0methodref$ctor$Type', 212);
function ComponentFactory$10methodref$ctor$Type(){
}

defineClass(222, 1, $intern_45, ComponentFactory$10methodref$ctor$Type);
_.create_0 = function create_4(parent_0){
  return new PasswordTextBox(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$10methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/10methodref$ctor$Type', 222);
function ComponentFactory$11methodref$ctor$Type(){
}

defineClass(223, 1, $intern_45, ComponentFactory$11methodref$ctor$Type);
_.create_0 = function create_5(parent_0){
  return new Player(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$11methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/11methodref$ctor$Type', 223);
function ComponentFactory$12methodref$ctor$Type(){
}

defineClass(224, 1, $intern_45, ComponentFactory$12methodref$ctor$Type);
_.create_0 = function create_6(parent_0){
  return new Sound(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$12methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/12methodref$ctor$Type', 224);
function ComponentFactory$13methodref$ctor$Type(){
}

defineClass(225, 1, $intern_45, ComponentFactory$13methodref$ctor$Type);
_.create_0 = function create_7(parent_0){
  return new SpeechRecognizer(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$13methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/13methodref$ctor$Type', 225);
function ComponentFactory$14methodref$ctor$Type(){
}

defineClass(226, 1, $intern_45, ComponentFactory$14methodref$ctor$Type);
_.create_0 = function create_8(parent_0){
  return new TextToSpeech(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$14methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/14methodref$ctor$Type', 226);
function ComponentFactory$15methodref$ctor$Type(){
}

defineClass(227, 1, $intern_45, ComponentFactory$15methodref$ctor$Type);
_.create_0 = function create_9(parent_0){
  return new TextBox(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$15methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/15methodref$ctor$Type', 227);
function ComponentFactory$1methodref$ctor$Type(){
}

defineClass(213, 1, $intern_45, ComponentFactory$1methodref$ctor$Type);
_.create_0 = function create_10(parent_0){
  return new ChatBot(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$1methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/1methodref$ctor$Type', 213);
function ComponentFactory$2methodref$ctor$Type(){
}

defineClass(214, 1, $intern_45, ComponentFactory$2methodref$ctor$Type);
_.create_0 = function create_11(parent_0){
  return new CheckBox_1(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$2methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/2methodref$ctor$Type', 214);
function ComponentFactory$3methodref$ctor$Type(){
}

defineClass(215, 1, $intern_45, ComponentFactory$3methodref$ctor$Type);
_.create_0 = function create_12(parent_0){
  return new Clock(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$3methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/3methodref$ctor$Type', 215);
function ComponentFactory$4methodref$ctor$Type(){
}

defineClass(216, 1, $intern_45, ComponentFactory$4methodref$ctor$Type);
_.create_0 = function create_13(parent_0){
  return new Image_2(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$4methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/4methodref$ctor$Type', 216);
function ComponentFactory$5methodref$ctor$Type(){
}

defineClass(217, 1, $intern_45, ComponentFactory$5methodref$ctor$Type);
_.create_0 = function create_14(parent_0){
  return new ImageBot(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$5methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/5methodref$ctor$Type', 217);
function ComponentFactory$6methodref$ctor$Type(){
}

defineClass(218, 1, $intern_45, ComponentFactory$6methodref$ctor$Type);
_.create_0 = function create_15(parent_0){
  return new Label(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$6methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/6methodref$ctor$Type', 218);
function ComponentFactory$7methodref$ctor$Type(){
}

defineClass(219, 1, $intern_45, ComponentFactory$7methodref$ctor$Type);
_.create_0 = function create_16(parent_0){
  return new ListPicker(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$7methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/7methodref$ctor$Type', 219);
function ComponentFactory$8methodref$ctor$Type(){
}

defineClass(220, 1, $intern_45, ComponentFactory$8methodref$ctor$Type);
_.create_0 = function create_17(parent_0){
  return new ListView_1(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$8methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/8methodref$ctor$Type', 220);
function ComponentFactory$9methodref$ctor$Type(){
}

defineClass(221, 1, $intern_45, ComponentFactory$9methodref$ctor$Type);
_.create_0 = function create_18(parent_0){
  return new Notifier(parent_0);
}
;
var Ledu_mit_appinventor_webemu_ComponentFactory$9methodref$ctor$Type_2_classLit = createForClass('edu.mit.appinventor.webemu', 'ComponentFactory/9methodref$ctor$Type', 221);
function $clinit_Screen1(){
  $clinit_Screen1 = emptyMethod;
  $clinit_Form();
  LOG = getLogger(($ensureNamesAreInitialized(Ledu_mit_appinventor_webemu_Screen1_2_classLit) , Ledu_mit_appinventor_webemu_Screen1_2_classLit.typeName_0));
  $wnd.initRuntime();
}

function $callGenericHandler(this$static, component, name_0, notAlreadyHandled, args){
  var cb = this$static.environment[name_0];
  typeof cb === 'function' && cb.apply($wnd, [component, notAlreadyHandled].concat(Array.prototype.slice.call(args || [])));
}

function Screen1(){
  $clinit_Screen1();
  Form_0.call(this);
  this.environment = {};
}

function getActiveForm(){
  $clinit_Screen1();
  return activeForm;
}

defineClass(124, 56, {35:1, 14:1, 87:1, 63:1, 56:1, 124:1}, Screen1);
_.$define = function $define_0(){
  $info(LOG);
  this.title_1 = 'Screen1';
  this.appCompatDelegate?$setTitle_2(this.appCompatDelegate, 'Screen1'):!!this.titleBar && this.titleBar.setText('Screen1');
}
;
_.Initialize = function Initialize_0(){
  $wnd.evalScheme('(init-runtime)');
  $post(new Form$3(this));
}
;
_.Initialize_0 = function(){
  this.Initialize();
}
;
_.clear = function clear_1(){
  $clear(this);
}
;
_.dispatchEvent = function dispatchEvent_5(component, componentName, eventName, args){
  var registeredObject = $wnd._scm2host(this.environment[componentName]);
  if (registeredObject !== component) {
    return false;
  }
  var cb = this.environment[componentName + '$' + eventName];
  if (typeof cb !== 'function') {
    return false;
  }
  (args === null || args === undefined) && (args = []);
  !Array.isArray(args) && (args = Array.prototype.slice.call(args));
  cb.apply($wnd, args);
  return true;
}
;
_.dispatchEvent_0 = function(component, componentName, eventName, args){
  return this.dispatchEvent(component, componentName, eventName, args);
}
;
_.dispatchGenericEvent = function dispatchGenericEvent_0(component, eventName, notAlreadyHandled, args){
  $callGenericHandler(this, component, 'any$' + typeName(component) + '$' + eventName, notAlreadyHandled, args);
}
;
_.dispatchGenericEvent_0 = function(component, eventName, notAlreadyHandled, args){
  this.dispatchGenericEvent(component, eventName, notAlreadyHandled, args);
}
;
_.evalScheme = function evalScheme(code_0){
  $wnd.evalScheme(code_0);
}
;
_.isDeniedPermission = function isDeniedPermission_0(permission){
  return false;
}
;
_.isDeniedPermission_0 = function(permission){
  return this.isDeniedPermission(permission);
}
;
_.setFormName = function setFormName(formName){
  this.formName = formName;
}
;
var LOG;
var Ledu_mit_appinventor_webemu_Screen1_2_classLit = createForClass('edu.mit.appinventor.webemu', 'Screen1', 124);
function $clinit_WebEmulator(){
  $clinit_WebEmulator = emptyMethod;
  $clinit_AndroidManifest();
  colorPrimary = '#3F51B5';
}

function $getActivity(clazz){
  if (Ledu_mit_appinventor_webemu_Screen1_2_classLit == clazz) {
    return new Screen1;
  }
   else if (Lcom_google_appinventor_components_runtime_ListPickerActivity_2_classLit == clazz) {
    return new ListPickerActivity;
  }
  return null;
}

function $expand(this$static, i){
  var newbuf;
  if (this$static.count + i <= this$static.buf.length) {
    return;
  }
  newbuf = initUnidimensionalArray(B_classLit, $intern_11, 18, (this$static.count + i) * 2, 15, 1);
  arraycopy(this$static.buf, 0, newbuf, 0, this$static.count);
  this$static.buf = newbuf;
}

function $toByteArray_0(this$static){
  var newArray;
  newArray = initUnidimensionalArray(B_classLit, $intern_11, 18, this$static.count, 15, 1);
  arraycopy(this$static.buf, 0, newArray, 0, this$static.count);
  return newArray;
}

function $write(this$static, buffer, len){
  checkCriticalNotNull(buffer);
  checkOffsetAndCount(buffer.length, len);
  if (len == 0) {
    return;
  }
  $expand(this$static, len);
  arraycopy(buffer, 0, this$static.buf, this$static.count, len);
  this$static.count += len;
}

function ByteArrayOutputStream(){
  this.buf = initUnidimensionalArray(B_classLit, $intern_11, 18, 32, 15, 1);
}

defineClass(413, 459, {}, ByteArrayOutputStream);
_.toString_0 = function toString_15(){
  var lastArg;
  return valueOf_0($decodeString(this.buf, (lastArg = this.count , $clinit_EmulatedCharset() , lastArg)));
}
;
_.count = 0;
var Ljava_io_ByteArrayOutputStream_2_classLit = createForClass('java.io', 'ByteArrayOutputStream', 413);
function File_0(parent_0, name_0){
  $endsWith(parent_0.path)?(this.path = parent_0.path + ('' + name_0)):(this.path = parent_0.path + '/' + name_0);
}

function File_1(pathname){
  this.path = pathname;
}

function File_2(){
  var path;
  path = null.$_nullMethod();
  $equals(path.substr(0, 7), 'file://')?(this.path = path.substr(7)):$equals(path.substr(0, 5), 'file:')?(this.path = path.substr(5)):(this.path = path);
}

defineClass(22, 1, {}, File_0, File_1, File_2);
_.toString_0 = function toString_16(){
  return this.path;
}
;
_.path = '';
var Ljava_io_File_2_classLit = createForClass('java.io', 'File', 22);
function $write_0(this$static, b, len){
  $write(this$static.buffer_0, b, len);
}

function FileOutputStream(file){
  this.path = file.path;
  this.buffer_0 = new ByteArrayOutputStream;
}

defineClass(437, 459, {}, FileOutputStream);
var Ljava_io_FileOutputStream_2_classLit = createForClass('java.io', 'FileOutputStream', 437);
function IOException(message){
  Exception.call(this, message);
}

defineClass(23, 8, {23:1, 3:1, 8:1, 7:1}, IOException);
var Ljava_io_IOException_2_classLit = createForClass('java.io', 'IOException', 23);
function checkOffsetAndCount(length_0, count){
  if (count < 0 || count > length_0) {
    throw toJs(new IndexOutOfBoundsException);
  }
}

function AbstractStringBuilder(string){
  this.string = string;
}

defineClass(126, 1, $intern_13);
_.toString_0 = function toString_17(){
  return this.string;
}
;
var Ljava_lang_AbstractStringBuilder_2_classLit = createForClass('java.lang', 'AbstractStringBuilder', 126);
function ArithmeticException(){
  RuntimeException_0.call(this, 'divide by zero');
}

defineClass(364, 17, $intern_4, ArithmeticException);
var Ljava_lang_ArithmeticException_2_classLit = createForClass('java.lang', 'ArithmeticException', 364);
function IndexOutOfBoundsException(){
  RuntimeException.call(this);
}

function IndexOutOfBoundsException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(43, 17, $intern_4, IndexOutOfBoundsException, IndexOutOfBoundsException_0);
var Ljava_lang_IndexOutOfBoundsException_2_classLit = createForClass('java.lang', 'IndexOutOfBoundsException', 43);
function ArrayIndexOutOfBoundsException(){
  IndexOutOfBoundsException.call(this);
}

function ArrayIndexOutOfBoundsException_0(){
  IndexOutOfBoundsException_0.call(this, 'outer radii must have >= 8 values');
}

defineClass(189, 43, $intern_4, ArrayIndexOutOfBoundsException, ArrayIndexOutOfBoundsException_0);
var Ljava_lang_ArrayIndexOutOfBoundsException_2_classLit = createForClass('java.lang', 'ArrayIndexOutOfBoundsException', 189);
function ArrayStoreException(){
  RuntimeException.call(this);
}

function ArrayStoreException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(182, 17, $intern_4, ArrayStoreException, ArrayStoreException_0);
var Ljava_lang_ArrayStoreException_2_classLit = createForClass('java.lang', 'ArrayStoreException', 182);
function digit_0(c, radix){
  if (radix < 2 || radix > 36) {
    return -1;
  }
  if (c >= 48 && c < 48 + $wnd.Math.min(radix, 10)) {
    return c - 48;
  }
  if (c >= 97 && c < radix + 97 - 10) {
    return c - 97 + 10;
  }
  if (c >= 65 && c < radix + 65 - 10) {
    return c - 65 + 10;
  }
  return -1;
}

function toChars(codePoint, dst, dstIndex){
  checkCriticalArgument(codePoint >= 0 && codePoint <= 1114111);
  if (codePoint >= $intern_6) {
    dst[dstIndex++] = 55296 + (codePoint - $intern_6 >> 10 & 1023) & $intern_7;
    dst[dstIndex] = 56320 + (codePoint - $intern_6 & 1023) & $intern_7;
    return 2;
  }
   else {
    dst[dstIndex] = codePoint & $intern_7;
    return 1;
  }
}

function ClassCastException(){
  RuntimeException_0.call(this, null);
}

defineClass(133, 17, {3:1, 133:1, 8:1, 7:1}, ClassCastException);
var Ljava_lang_ClassCastException_2_classLit = createForClass('java.lang', 'ClassCastException', 133);
function Float(value_0){
  this.value_0 = value_0;
}

defineClass(91, 109, {3:1, 6:1, 91:1, 109:1}, Float);
_.equals_0 = function equals_6(o){
  return instanceOf(o, 91) && castTo(o, 91).value_0 == this.value_0;
}
;
_.hashCode_0 = function hashCode_6(){
  return round_int(this.value_0);
}
;
_.toString_0 = function toString_19(){
  return '' + this.value_0;
}
;
_.value_0 = 0;
var Ljava_lang_Float_2_classLit = createForClass('java.lang', 'Float', 91);
function IllegalArgumentException(){
  RuntimeException.call(this);
}

function IllegalArgumentException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(12, 17, $intern_46, IllegalArgumentException, IllegalArgumentException_0);
var Ljava_lang_IllegalArgumentException_2_classLit = createForClass('java.lang', 'IllegalArgumentException', 12);
function IllegalStateException(){
  RuntimeException.call(this);
}

function IllegalStateException_0(s){
  RuntimeException_0.call(this, s);
}

defineClass(42, 17, {3:1, 8:1, 42:1, 7:1}, IllegalStateException, IllegalStateException_0);
var Ljava_lang_IllegalStateException_2_classLit = createForClass('java.lang', 'IllegalStateException', 42);
function $clinit_Integer$BoxedValues(){
  $clinit_Integer$BoxedValues = emptyMethod;
  boxedValues = initUnidimensionalArray(Ljava_lang_Integer_2_classLit, $intern_0, 65, 256, 0, 1);
}

var boxedValues;
function abs_0(x_0){
  return compare_0(x_0, 0) < 0?neg_0(x_0):x_0;
}

defineClass(552, 1, {});
function $clinit_Number$__ParseLong(){
  $clinit_Number$__ParseLong = emptyMethod;
  var i;
  maxDigitsForRadix = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_11, 18, 15, [-1, -1, 30, 19, 15, 13, 11, 11, 10, 9, 9, 8, 8, 8, 8, 7, 7, 7, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 5]);
  maxDigitsRadixPower = initUnidimensionalArray(I_classLit, $intern_11, 18, 37, 15, 1);
  maxLengthForRadix = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_11, 18, 15, [-1, -1, 63, 40, 32, 28, 25, 23, 21, 20, 19, 19, 18, 18, 17, 17, 16, 16, 16, 15, 15, 15, 15, 14, 14, 14, 14, 14, 14, 13, 13, 13, 13, 13, 13, 13, 13]);
  maxValueForRadix = initUnidimensionalArray(J_classLit, $intern_11, 18, 37, 14, 1);
  for (i = 2; i <= 36; i++) {
    maxDigitsRadixPower[i] = round_int($wnd.Math.pow(i, maxDigitsForRadix[i]));
    maxValueForRadix[i] = div({l:$intern_31, m:$intern_31, h:524287}, maxDigitsRadixPower[i]);
  }
}

var maxDigitsForRadix, maxDigitsRadixPower, maxLengthForRadix, maxValueForRadix;
function NumberFormatException(message){
  IllegalArgumentException_0.call(this, message);
}

defineClass(41, 12, $intern_46, NumberFormatException);
var Ljava_lang_NumberFormatException_2_classLit = createForClass('java.lang', 'NumberFormatException', 41);
function $toString_1(this$static){
  return this$static.className_0 + '.' + this$static.methodName + '(' + (this$static.fileName != null?this$static.fileName:'Unknown Source') + (this$static.lineNumber >= 0?':' + this$static.lineNumber:'') + ')';
}

function StackTraceElement(methodName, fileName, lineNumber){
  this.className_0 = 'Unknown';
  this.methodName = methodName;
  this.fileName = fileName;
  this.lineNumber = lineNumber;
}

defineClass(53, 1, {3:1, 53:1}, StackTraceElement);
_.equals_0 = function equals_8(other){
  var st;
  if (instanceOf(other, 53)) {
    st = castTo(other, 53);
    return this.lineNumber == st.lineNumber && this.methodName == st.methodName && this.className_0 == st.className_0 && this.fileName == st.fileName;
  }
  return false;
}
;
_.hashCode_0 = function hashCode_8(){
  return hashCode_15(stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_Object_2_classLit, 1), $intern_0, 1, 5, [valueOf(this.lineNumber), this.className_0, this.methodName, this.fileName]));
}
;
_.toString_0 = function toString_21(){
  return $toString_1(this);
}
;
_.lineNumber = 0;
var Ljava_lang_StackTraceElement_2_classLit = createForClass('java.lang', 'StackTraceElement', 53);
function $append(this$static, x_0){
  this$static.string += '' + x_0;
  return this$static;
}

function StringBuffer(){
  AbstractStringBuilder.call(this, '');
}

defineClass(204, 126, $intern_13, StringBuffer);
var Ljava_lang_StringBuffer_2_classLit = createForClass('java.lang', 'StringBuffer', 204);
function $append_0(this$static, x_0){
  this$static.string += '' + x_0;
  return this$static;
}

function $append_1(this$static, x_0){
  this$static.string += '' + x_0;
  return this$static;
}

function StringBuilder(){
  AbstractStringBuilder.call(this, '');
}

function StringBuilder_0(s){
  AbstractStringBuilder.call(this, (checkCriticalNotNull(s) , s));
}

defineClass(104, 126, $intern_13, StringBuilder, StringBuilder_0);
var Ljava_lang_StringBuilder_2_classLit = createForClass('java.lang', 'StringBuilder', 104);
function StringIndexOutOfBoundsException(message){
  IndexOutOfBoundsException_0.call(this, message);
}

defineClass(254, 43, $intern_4, StringIndexOutOfBoundsException);
var Ljava_lang_StringIndexOutOfBoundsException_2_classLit = createForClass('java.lang', 'StringIndexOutOfBoundsException', 254);
function $clinit_System(){
  $clinit_System = emptyMethod;
  err = new PrintStream(null);
  new PrintStream(null);
}

function arraycopy(src_0, srcOfs, dest, destOfs, len){
  $clinit_System();
  var destArray, destComp, destEnd, destType, destlen, srcArray, srcComp, srcType, srclen;
  checkCriticalNotNull_0(src_0, 'src');
  checkCriticalNotNull_0(dest, 'dest');
  srcType = getClass__Ljava_lang_Class___devirtual$(src_0);
  destType = getClass__Ljava_lang_Class___devirtual$(dest);
  checkCriticalArrayType_0((srcType.modifiers & 4) != 0, 'srcType is not an array');
  checkCriticalArrayType_0((destType.modifiers & 4) != 0, 'destType is not an array');
  srcComp = srcType.componentType;
  destComp = destType.componentType;
  checkCriticalArrayType_0((srcComp.modifiers & 1) != 0?srcComp == destComp:(destComp.modifiers & 1) == 0, "Array types don't match");
  srclen = src_0.length;
  destlen = dest.length;
  if (srcOfs < 0 || destOfs < 0 || len < 0 || srcOfs + len > srclen || destOfs + len > destlen) {
    throw toJs(new IndexOutOfBoundsException);
  }
  if ((srcComp.modifiers & 1) == 0 && srcType != destType) {
    srcArray = castToArray(src_0);
    destArray = castToArray(dest);
    if (maskUndefined(src_0) === maskUndefined(dest) && srcOfs < destOfs) {
      srcOfs += len;
      for (destEnd = destOfs + len; destEnd-- > destOfs;) {
        setCheck(destArray, destEnd, srcArray[--srcOfs]);
      }
    }
     else {
      for (destEnd = destOfs + len; destOfs < destEnd;) {
        setCheck(destArray, destOfs++, srcArray[srcOfs++]);
      }
    }
  }
   else 
    len > 0 && copy_0(src_0, srcOfs, dest, destOfs, len, true);
}

defineClass(556, 1, {});
var err;
function UnsupportedOperationException(){
  RuntimeException.call(this);
}

function UnsupportedOperationException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(15, 17, $intern_4, UnsupportedOperationException, UnsupportedOperationException_0);
var Ljava_lang_UnsupportedOperationException_2_classLit = createForClass('java.lang', 'UnsupportedOperationException', 15);
function create_19(uri_0){
  return new $wnd.URL.parse(uri_0);
}

defineClass(62, 1, $intern_47);
_.equals_0 = function equals_9(o){
  var that;
  if (o === this) {
    return true;
  }
  if (!instanceOf(o, 62)) {
    return false;
  }
  that = castTo(o, 62);
  return $equals(this.name_0, that.name_0);
}
;
_.hashCode_0 = function hashCode_9(){
  return getHashCode_1(this.name_0);
}
;
_.toString_0 = function toString_22(){
  return this.name_0;
}
;
var Ljava_nio_charset_Charset_2_classLit = createForClass('java.nio.charset', 'Charset', 62);
function $addAll(this$static, c){
  var changed, e, e$iterator;
  checkCriticalNotNull(c);
  changed = false;
  for (e$iterator = c.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_1();
    changed = changed | this$static.add(e);
  }
  return changed;
}

function $advanceToFind(this$static, o, remove){
  var e, iter;
  for (iter = this$static.iterator(); iter.hasNext_0();) {
    e = iter.next_1();
    if (maskUndefined(o) === maskUndefined(e) || o != null && equals_Ljava_lang_Object__Z__devirtual$(o, e)) {
      remove && iter.remove_1();
      return true;
    }
  }
  return false;
}

function $containsAll(this$static, c){
  var e, e$iterator;
  checkCriticalNotNull(c);
  for (e$iterator = c.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_1();
    if (!this$static.contains(e)) {
      return false;
    }
  }
  return true;
}

function $removeAll(this$static, c){
  var changed, iter, o;
  checkCriticalNotNull(c);
  changed = false;
  for (iter = this$static.iterator(); iter.hasNext_0();) {
    o = iter.next_1();
    if (c.contains(o)) {
      iter.remove_1();
      changed = true;
    }
  }
  return changed;
}

function $toString_3(this$static){
  var e, e$iterator, joiner;
  joiner = new StringJoiner('[', ']');
  for (e$iterator = this$static.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_1();
    $add_11(joiner, e === this$static?'(this Collection)':e == null?'null':toString_13(e));
  }
  return !joiner.builder?joiner.emptyValue:joiner.suffix.length == 0?joiner.builder.string:joiner.builder.string + ('' + joiner.suffix);
}

defineClass(478, 1, {});
_.add = function add_4(o){
  throw toJs(new UnsupportedOperationException_0('Add not supported on this collection'));
}
;
_.addAll = function addAll_1(c){
  return $addAll(this, c);
}
;
_.clear = function clear_2(){
  var iter;
  for (iter = this.iterator(); iter.hasNext_0();) {
    iter.next_1();
    iter.remove_1();
  }
}
;
_.contains = function contains_0(o){
  return $advanceToFind(this, o, false);
}
;
_.containsAll = function containsAll_0(c){
  return $containsAll(this, c);
}
;
_.isEmpty = function isEmpty_0(){
  return this.size() == 0;
}
;
_.remove = function remove_8(o){
  return $advanceToFind(this, o, true);
}
;
_.removeAll = function removeAll_0(c){
  return $removeAll(this, c);
}
;
_.retainAll = function retainAll_0(c){
  var changed, iter, o;
  checkCriticalNotNull(c);
  changed = false;
  for (iter = this.iterator(); iter.hasNext_0();) {
    o = iter.next_1();
    if (!c.contains(o)) {
      iter.remove_1();
      changed = true;
    }
  }
  return changed;
}
;
_.toArray = function toArray_1(){
  return this.toArray_0(initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_0, 1, this.size(), 5, 1));
}
;
_.toArray_0 = function toArray_2(a){
  var i, it, size_0;
  size_0 = this.size();
  a.length < size_0 && (a = stampJavaTypeInfo_1(new Array(size_0), a));
  it = this.iterator();
  for (i = 0; i < size_0; ++i) {
    setCheck(a, i, it.next_1());
  }
  a.length > size_0 && setCheck(a, size_0, null);
  return a;
}
;
_.toString_0 = function toString_23(){
  return $toString_3(this);
}
;
var Ljava_util_AbstractCollection_2_classLit = createForClass('java.util', 'AbstractCollection', 478);
function $containsEntry(this$static, entry){
  var key, ourValue, value_0;
  key = entry.getKey();
  value_0 = entry.getValue();
  ourValue = this$static.get(key);
  if (!(maskUndefined(value_0) === maskUndefined(ourValue) || value_0 != null && equals_Ljava_lang_Object__Z__devirtual$(value_0, ourValue))) {
    return false;
  }
  if (ourValue == null && !this$static.containsKey(key)) {
    return false;
  }
  return true;
}

function $implFindEntry(this$static, key, remove){
  var entry, iter, k;
  for (iter = this$static.entrySet_0().iterator(); iter.hasNext_0();) {
    entry = castTo(iter.next_1(), 10);
    k = entry.getKey();
    if (maskUndefined(key) === maskUndefined(k) || key != null && equals_Ljava_lang_Object__Z__devirtual$(key, k)) {
      if (remove) {
        entry = new AbstractMap$SimpleEntry(entry.getKey(), entry.getValue());
        iter.remove_1();
      }
      return entry;
    }
  }
  return null;
}

function $putAll(this$static, map_0){
  var e, e$iterator;
  checkCriticalNotNull(map_0);
  for (e$iterator = map_0.entrySet_0().iterator(); e$iterator.hasNext_0();) {
    e = castTo(e$iterator.next_1(), 10);
    this$static.put(e.getKey(), e.getValue());
  }
}

function $toString_4(this$static, o){
  return o === this$static?'(this Map)':o == null?'null':toString_13(o);
}

function getEntryValueOrNull(entry){
  return !entry?null:entry.getValue();
}

defineClass(477, 1, {57:1});
_.getOrDefault = function getOrDefault(key, defaultValue){
  var currentValue;
  return currentValue = this.get(key) , currentValue == null && !this.containsKey(key)?defaultValue:currentValue;
}
;
_.putIfAbsent = function putIfAbsent(key, value_0){
  var currentValue;
  return currentValue = this.get(key) , currentValue != null?currentValue:this.put(key, value_0);
}
;
_.replace = function replace_0(key, value_0){
  return this.containsKey(key)?this.put(key, value_0):null;
}
;
_.clear = function clear_3(){
  this.entrySet_0().clear();
}
;
_.containsKey = function containsKey(key){
  return !!$implFindEntry(this, key, false);
}
;
_.containsValue = function containsValue(value_0){
  var entry, entry$iterator, v;
  for (entry$iterator = this.entrySet_0().iterator(); entry$iterator.hasNext_0();) {
    entry = castTo(entry$iterator.next_1(), 10);
    v = entry.getValue();
    if (maskUndefined(value_0) === maskUndefined(v) || value_0 != null && equals_Ljava_lang_Object__Z__devirtual$(value_0, v)) {
      return true;
    }
  }
  return false;
}
;
_.equals_0 = function equals_10(obj){
  var entry, entry$iterator, otherMap;
  if (obj === this) {
    return true;
  }
  if (!instanceOf(obj, 57)) {
    return false;
  }
  otherMap = castTo(obj, 57);
  if (this.size() != otherMap.size()) {
    return false;
  }
  for (entry$iterator = otherMap.entrySet_0().iterator(); entry$iterator.hasNext_0();) {
    entry = castTo(entry$iterator.next_1(), 10);
    if (!$containsEntry(this, entry)) {
      return false;
    }
  }
  return true;
}
;
_.get = function get_2(key){
  return getEntryValueOrNull($implFindEntry(this, key, false));
}
;
_.hashCode_0 = function hashCode_10(){
  return hashCode_16(this.entrySet_0());
}
;
_.isEmpty = function isEmpty_1(){
  return this.size() == 0;
}
;
_.keySet = function keySet(){
  return new AbstractMap$1(this);
}
;
_.put = function put(key, value_0){
  throw toJs(new UnsupportedOperationException_0('Put not supported on this map'));
}
;
_.putAll = function putAll(map_0){
  $putAll(this, map_0);
}
;
_.remove = function remove_9(key){
  return getEntryValueOrNull($implFindEntry(this, key, true));
}
;
_.size = function size_2(){
  return this.entrySet_0().size();
}
;
_.toString_0 = function toString_24(){
  var entry, entry$iterator, joiner;
  joiner = new StringJoiner('{', '}');
  for (entry$iterator = this.entrySet_0().iterator(); entry$iterator.hasNext_0();) {
    entry = castTo(entry$iterator.next_1(), 10);
    $add_11(joiner, $toString_4(this, entry.getKey()) + '=' + $toString_4(this, entry.getValue()));
  }
  return !joiner.builder?joiner.emptyValue:joiner.suffix.length == 0?joiner.builder.string:joiner.builder.string + ('' + joiner.suffix);
}
;
_.values = function values_15(){
  return new AbstractMap$2(this);
}
;
var Ljava_util_AbstractMap_2_classLit = createForClass('java.util', 'AbstractMap', 477);
function $containsKey_0(this$static, key){
  return instanceOfString(key)?$hasStringValue(this$static, key):!!$getEntry(this$static.hashCodeMap, key);
}

function $containsValue(this$static, value_0, entries){
  var entry, entry$iterator;
  for (entry$iterator = entries.iterator(); entry$iterator.hasNext_0();) {
    entry = castTo(entry$iterator.next_1(), 10);
    if (this$static.equals_1(value_0, entry.getValue())) {
      return true;
    }
  }
  return false;
}

function $get(this$static, key){
  return instanceOfString(key)?$getStringValue(this$static, key):getEntryValueOrNull($getEntry(this$static.hashCodeMap, key));
}

function $getStringValue(this$static, key){
  return key == null?getEntryValueOrNull($getEntry(this$static.hashCodeMap, null)):$get_1(this$static.stringMap, key);
}

function $hasStringValue(this$static, key){
  return key == null?!!$getEntry(this$static.hashCodeMap, null):$contains_1(this$static.stringMap, key);
}

function $put_1(this$static, key, value_0){
  return instanceOfString(key)?$putStringValue(this$static, key, value_0):$put_3(this$static.hashCodeMap, key, value_0);
}

function $putStringValue(this$static, key, value_0){
  return key == null?$put_3(this$static.hashCodeMap, null, value_0):$put_4(this$static.stringMap, key, value_0);
}

function $remove_4(this$static, key){
  return instanceOfString(key)?$removeStringValue(this$static, key):$remove_10(this$static.hashCodeMap, key);
}

function $removeStringValue(this$static, key){
  return key == null?$remove_10(this$static.hashCodeMap, null):$remove_11(this$static.stringMap, key);
}

function $reset(this$static){
  this$static.hashCodeMap = new InternalHashCodeMap(this$static);
  this$static.stringMap = new InternalStringMap(this$static);
  structureChanged(this$static);
}

function $size(this$static){
  return this$static.hashCodeMap.size_0 + this$static.stringMap.size_0;
}

defineClass(134, 477, {57:1});
_.clear = function clear_4(){
  $reset(this);
}
;
_.containsKey = function containsKey_0(key){
  return $containsKey_0(this, key);
}
;
_.containsValue = function containsValue_0(value_0){
  return $containsValue(this, value_0, this.stringMap) || $containsValue(this, value_0, this.hashCodeMap);
}
;
_.entrySet_0 = function entrySet(){
  return new AbstractHashMap$EntrySet(this);
}
;
_.get = function get_3(key){
  return $get(this, key);
}
;
_.put = function put_0(key, value_0){
  return $put_1(this, key, value_0);
}
;
_.remove = function remove_10(key){
  return $remove_4(this, key);
}
;
_.size = function size_3(){
  return $size(this);
}
;
var Ljava_util_AbstractHashMap_2_classLit = createForClass('java.util', 'AbstractHashMap', 134);
defineClass(479, 478, $intern_48);
_.equals_0 = function equals_11(o){
  var other;
  if (o === this) {
    return true;
  }
  if (!instanceOf(o, 40)) {
    return false;
  }
  other = castTo(o, 40);
  if (other.size() != this.size()) {
    return false;
  }
  return $containsAll(this, other);
}
;
_.hashCode_0 = function hashCode_11(){
  return hashCode_16(this);
}
;
_.removeAll = function removeAll_1(c){
  var iter, o, o$iterator, size_0;
  checkCriticalNotNull(c);
  size_0 = this.size();
  if (size_0 < c.size()) {
    for (iter = this.iterator(); iter.hasNext_0();) {
      o = iter.next_1();
      c.contains(o) && iter.remove_1();
    }
  }
   else {
    for (o$iterator = c.iterator(); o$iterator.hasNext_0();) {
      o = o$iterator.next_1();
      this.remove(o);
    }
  }
  return size_0 != this.size();
}
;
var Ljava_util_AbstractSet_2_classLit = createForClass('java.util', 'AbstractSet', 479);
function $contains(this$static, o){
  if (instanceOf(o, 10)) {
    return $containsEntry(this$static.this$01, castTo(o, 10));
  }
  return false;
}

function AbstractHashMap$EntrySet(this$0){
  this.this$01 = this$0;
}

defineClass(242, 479, $intern_48, AbstractHashMap$EntrySet);
_.clear = function clear_5(){
  this.this$01.clear();
}
;
_.contains = function contains_1(o){
  return $contains(this, o);
}
;
_.iterator = function iterator_4(){
  return new AbstractHashMap$EntrySetIterator(this.this$01);
}
;
_.remove = function remove_11(entry){
  var key;
  if ($contains(this, entry)) {
    key = castTo(entry, 10).getKey();
    this.this$01.remove(key);
    return true;
  }
  return false;
}
;
_.size = function size_4(){
  return this.this$01.size();
}
;
var Ljava_util_AbstractHashMap$EntrySet_2_classLit = createForClass('java.util', 'AbstractHashMap/EntrySet', 242);
function $computeHasNext(this$static){
  if (this$static.current.hasNext_0()) {
    return true;
  }
  if (this$static.current != this$static.stringMapEntries) {
    return false;
  }
  this$static.current = new InternalHashCodeMap$1(this$static.this$01.hashCodeMap);
  return this$static.current.hasNext_0();
}

function AbstractHashMap$EntrySetIterator(this$0){
  this.this$01 = this$0;
  this.stringMapEntries = new InternalStringMap$1(this.this$01.stringMap);
  this.current = this.stringMapEntries;
  this.hasNext = $computeHasNext(this);
  this.$modCount = this$0.$modCount;
}

defineClass(243, 1, {}, AbstractHashMap$EntrySetIterator);
_.next_1 = function next_2(){
  var rv;
  return checkStructuralChange(this.this$01, this) , checkCriticalElement(this.hasNext) , this.last = this.current , rv = castTo(this.current.next_1(), 10) , this.hasNext = $computeHasNext(this) , rv;
}
;
_.hasNext_0 = function hasNext_1(){
  return this.hasNext;
}
;
_.remove_1 = function remove_12(){
  checkCriticalState(!!this.last);
  checkStructuralChange(this.this$01, this);
  this.last.remove_1();
  this.last = null;
  this.hasNext = $computeHasNext(this);
  recordLastKnownStructure(this.this$01, this);
}
;
_.hasNext = false;
var Ljava_util_AbstractHashMap$EntrySetIterator_2_classLit = createForClass('java.util', 'AbstractHashMap/EntrySetIterator', 243);
function $indexOf_1(this$static, toFind){
  var i, n;
  for (i = 0 , n = this$static.size(); i < n; ++i) {
    if (equals_21(toFind, this$static.getAtIndex(i))) {
      return i;
    }
  }
  return -1;
}

defineClass(483, 478, $intern_22);
_.addAtIndex = function add_5(index_0, element){
  throw toJs(new UnsupportedOperationException_0('Add not supported on this list'));
}
;
_.add = function add_6(obj){
  this.addAtIndex(this.size(), obj);
  return true;
}
;
_.addAllAtIndex = function addAll_2(index_0, c){
  var changed, e, e$iterator;
  checkCriticalNotNull(c);
  changed = false;
  for (e$iterator = c.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_1();
    this.addAtIndex(index_0++, e);
    changed = true;
  }
  return changed;
}
;
_.clear = function clear_6(){
  this.removeRange(0, this.size());
}
;
_.equals_0 = function equals_12(o){
  var elem, elem$iterator, elemOther, iterOther, other;
  if (o === this) {
    return true;
  }
  if (!instanceOf(o, 25)) {
    return false;
  }
  other = castTo(o, 25);
  if (this.size() != other.size()) {
    return false;
  }
  iterOther = other.iterator();
  for (elem$iterator = this.iterator(); elem$iterator.hasNext_0();) {
    elem = elem$iterator.next_1();
    elemOther = iterOther.next_1();
    if (!(maskUndefined(elem) === maskUndefined(elemOther) || elem != null && equals_Ljava_lang_Object__Z__devirtual$(elem, elemOther))) {
      return false;
    }
  }
  return true;
}
;
_.hashCode_0 = function hashCode_12(){
  return hashCode_17(this);
}
;
_.indexOf = function indexOf_0(toFind){
  return $indexOf_1(this, toFind);
}
;
_.iterator = function iterator_5(){
  return new AbstractList$IteratorImpl(this);
}
;
_.lastIndexOf = function lastIndexOf_0(toFind){
  var i;
  for (i = this.size() - 1; i > -1; --i) {
    if (equals_21(toFind, this.getAtIndex(i))) {
      return i;
    }
  }
  return -1;
}
;
_.listIterator = function listIterator_1(){
  return new AbstractList$ListIteratorImpl(this, 0);
}
;
_.listIterator_0 = function listIterator_2(from){
  return new AbstractList$ListIteratorImpl(this, from);
}
;
_.removeAtIndex = function remove_13(index_0){
  throw toJs(new UnsupportedOperationException_0('Remove not supported on this list'));
}
;
_.removeRange = function removeRange(fromIndex, endIndex){
  var i, iter;
  iter = new AbstractList$ListIteratorImpl(this, fromIndex);
  for (i = fromIndex; i < endIndex; ++i) {
    checkCriticalElement(iter.i < iter.this$01_0.size());
    iter.this$01_0.getAtIndex(iter.last = iter.i++);
    $remove_5(iter);
  }
}
;
_.setAtIndex = function set_2(index_0, o){
  throw toJs(new UnsupportedOperationException_0('Set not supported on this list'));
}
;
_.subList = function subList_0(fromIndex, toIndex){
  return new AbstractList$SubList(this, fromIndex, toIndex);
}
;
var Ljava_util_AbstractList_2_classLit = createForClass('java.util', 'AbstractList', 483);
function $remove_5(this$static){
  checkCriticalState(this$static.last != -1);
  this$static.this$01_0.removeAtIndex(this$static.last);
  this$static.i = this$static.last;
  this$static.last = -1;
}

function AbstractList$IteratorImpl(this$0){
  this.this$01_0 = this$0;
}

defineClass(174, 1, {}, AbstractList$IteratorImpl);
_.hasNext_0 = function hasNext_2(){
  return this.i < this.this$01_0.size();
}
;
_.next_1 = function next_3(){
  return checkCriticalElement(this.i < this.this$01_0.size()) , this.this$01_0.getAtIndex(this.last = this.i++);
}
;
_.remove_1 = function remove_14(){
  $remove_5(this);
}
;
_.i = 0;
_.last = -1;
var Ljava_util_AbstractList$IteratorImpl_2_classLit = createForClass('java.util', 'AbstractList/IteratorImpl', 174);
function AbstractList$ListIteratorImpl(this$0, start_0){
  this.this$01 = this$0;
  AbstractList$IteratorImpl.call(this, this$0);
  checkCriticalPositionIndex(start_0, this$0.size());
  this.i = start_0;
}

defineClass(140, 174, {}, AbstractList$ListIteratorImpl);
_.remove_1 = function remove_15(){
  $remove_5(this);
}
;
_.hasPrevious = function hasPrevious(){
  return this.i > 0;
}
;
_.previous = function previous_0(){
  checkCriticalElement(this.i > 0);
  return this.this$01.getAtIndex(this.last = --this.i);
}
;
var Ljava_util_AbstractList$ListIteratorImpl_2_classLit = createForClass('java.util', 'AbstractList/ListIteratorImpl', 140);
function AbstractList$SubList(wrapped, fromIndex, toIndex){
  checkCriticalPositionIndexes(fromIndex, toIndex, wrapped.size());
  this.wrapped = wrapped;
  this.fromIndex = fromIndex;
  this.size_0 = toIndex - fromIndex;
}

defineClass(175, 483, $intern_22, AbstractList$SubList);
_.addAtIndex = function add_7(index_0, element){
  checkCriticalPositionIndex(index_0, this.size_0);
  this.wrapped.addAtIndex(this.fromIndex + index_0, element);
  ++this.size_0;
}
;
_.getAtIndex = function get_4(index_0){
  checkCriticalElementIndex(index_0, this.size_0);
  return this.wrapped.getAtIndex(this.fromIndex + index_0);
}
;
_.removeAtIndex = function remove_16(index_0){
  var result;
  checkCriticalElementIndex(index_0, this.size_0);
  result = this.wrapped.removeAtIndex(this.fromIndex + index_0);
  --this.size_0;
  return result;
}
;
_.setAtIndex = function set_3(index_0, element){
  checkCriticalElementIndex(index_0, this.size_0);
  return this.wrapped.setAtIndex(this.fromIndex + index_0, element);
}
;
_.size = function size_5(){
  return this.size_0;
}
;
_.fromIndex = 0;
_.size_0 = 0;
var Ljava_util_AbstractList$SubList_2_classLit = createForClass('java.util', 'AbstractList/SubList', 175);
function AbstractMap$1(this$0){
  this.this$01 = this$0;
}

defineClass(47, 479, $intern_48, AbstractMap$1);
_.clear = function clear_7(){
  this.this$01.clear();
}
;
_.contains = function contains_2(key){
  return this.this$01.containsKey(key);
}
;
_.iterator = function iterator_6(){
  var outerIter;
  return outerIter = this.this$01.entrySet_0().iterator() , new AbstractMap$1$1(outerIter);
}
;
_.remove = function remove_17(key){
  if (this.this$01.containsKey(key)) {
    this.this$01.remove(key);
    return true;
  }
  return false;
}
;
_.size = function size_6(){
  return this.this$01.size();
}
;
var Ljava_util_AbstractMap$1_2_classLit = createForClass('java.util', 'AbstractMap/1', 47);
function AbstractMap$1$1(val$outerIter){
  this.val$outerIter2 = val$outerIter;
}

defineClass(48, 1, {}, AbstractMap$1$1);
_.hasNext_0 = function hasNext_3(){
  return this.val$outerIter2.hasNext_0();
}
;
_.next_1 = function next_4(){
  var entry;
  return entry = castTo(this.val$outerIter2.next_1(), 10) , entry.getKey();
}
;
_.remove_1 = function remove_18(){
  this.val$outerIter2.remove_1();
}
;
var Ljava_util_AbstractMap$1$1_2_classLit = createForClass('java.util', 'AbstractMap/1/1', 48);
function AbstractMap$2(this$0){
  this.this$01 = this$0;
}

defineClass(131, 478, {}, AbstractMap$2);
_.clear = function clear_8(){
  this.this$01.clear();
}
;
_.contains = function contains_3(value_0){
  return this.this$01.containsValue(value_0);
}
;
_.iterator = function iterator_7(){
  var outerIter;
  return outerIter = this.this$01.entrySet_0().iterator() , new AbstractMap$2$1(outerIter);
}
;
_.size = function size_7(){
  return this.this$01.size();
}
;
var Ljava_util_AbstractMap$2_2_classLit = createForClass('java.util', 'AbstractMap/2', 131);
function AbstractMap$2$1(val$outerIter){
  this.val$outerIter2 = val$outerIter;
}

defineClass(132, 1, {}, AbstractMap$2$1);
_.hasNext_0 = function hasNext_4(){
  return this.val$outerIter2.hasNext_0();
}
;
_.next_1 = function next_5(){
  var entry;
  return entry = castTo(this.val$outerIter2.next_1(), 10) , entry.getValue();
}
;
_.remove_1 = function remove_19(){
  this.val$outerIter2.remove_1();
}
;
var Ljava_util_AbstractMap$2$1_2_classLit = createForClass('java.util', 'AbstractMap/2/1', 132);
function $setValue_2(this$static, value_0){
  var oldValue;
  oldValue = this$static.value_0;
  this$static.value_0 = value_0;
  return oldValue;
}

defineClass(244, 1, $intern_49);
_.equals_0 = function equals_13(other){
  var entry;
  if (!instanceOf(other, 10)) {
    return false;
  }
  entry = castTo(other, 10);
  return equals_21(this.key, entry.getKey()) && equals_21(this.value_0, entry.getValue());
}
;
_.getKey = function getKey(){
  return this.key;
}
;
_.getValue = function getValue(){
  return this.value_0;
}
;
_.hashCode_0 = function hashCode_13(){
  return hashCode_23(this.key) ^ hashCode_23(this.value_0);
}
;
_.setValue = function setValue(value_0){
  return $setValue_2(this, value_0);
}
;
_.toString_0 = function toString_25(){
  return this.key + '=' + this.value_0;
}
;
var Ljava_util_AbstractMap$AbstractEntry_2_classLit = createForClass('java.util', 'AbstractMap/AbstractEntry', 244);
function AbstractMap$SimpleEntry(key, value_0){
  this.key = key;
  this.value_0 = value_0;
}

defineClass(135, 244, $intern_49, AbstractMap$SimpleEntry);
var Ljava_util_AbstractMap$SimpleEntry_2_classLit = createForClass('java.util', 'AbstractMap/SimpleEntry', 135);
defineClass(481, 1, $intern_49);
_.equals_0 = function equals_14(other){
  var entry;
  if (!instanceOf(other, 10)) {
    return false;
  }
  entry = castTo(other, 10);
  return equals_21(this.val$entry2.value[0], entry.getKey()) && equals_21($getValue(this), entry.getValue());
}
;
_.hashCode_0 = function hashCode_14(){
  return hashCode_23(this.val$entry2.value[0]) ^ hashCode_23($getValue(this));
}
;
_.toString_0 = function toString_26(){
  return this.val$entry2.value[0] + '=' + $getValue(this);
}
;
var Ljava_util_AbstractMapEntry_2_classLit = createForClass('java.util', 'AbstractMapEntry', 481);
function $$init_3(this$static){
  this$static.array = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_0, 1, 0, 5, 1);
}

function $add_8(this$static, index_0, o){
  checkCriticalPositionIndex(index_0, this$static.array.length);
  insertTo(this$static.array, index_0, o);
}

function $add_9(this$static, o){
  this$static.array[this$static.array.length] = o;
  return true;
}

function $addAll_0(this$static, index_0, c){
  var cArray, len;
  checkCriticalPositionIndex(index_0, this$static.array.length);
  cArray = c.toArray();
  len = cArray.length;
  if (len == 0) {
    return false;
  }
  insertTo_0(this$static.array, index_0, cArray);
  return true;
}

function $addAll_1(this$static, c){
  var cArray, len;
  cArray = c.toArray();
  len = cArray.length;
  if (len == 0) {
    return false;
  }
  insertTo_0(this$static.array, this$static.array.length, cArray);
  return true;
}

function $get_0(this$static, index_0){
  checkCriticalElementIndex(index_0, this$static.array.length);
  return this$static.array[index_0];
}

function $indexOf_2(this$static, o, index_0){
  for (; index_0 < this$static.array.length; ++index_0) {
    if (equals_21(o, this$static.array[index_0])) {
      return index_0;
    }
  }
  return -1;
}

function $lastIndexOf_1(this$static, o){
  return $lastIndexOf_2(this$static, o, this$static.array.length - 1);
}

function $lastIndexOf_2(this$static, o, index_0){
  for (; index_0 >= 0; --index_0) {
    if (equals_21(o, this$static.array[index_0])) {
      return index_0;
    }
  }
  return -1;
}

function $remove_6(this$static, index_0){
  var previous;
  previous = (checkCriticalElementIndex(index_0, this$static.array.length) , this$static.array[index_0]);
  removeFrom(this$static.array, index_0, 1);
  return previous;
}

function $remove_7(this$static, o){
  var i;
  i = $indexOf_2(this$static, o, 0);
  if (i == -1) {
    return false;
  }
  checkCriticalElementIndex(i, this$static.array.length);
  removeFrom(this$static.array, i, 1);
  return true;
}

function $removeRange(this$static, fromIndex, endIndex){
  var count;
  checkCriticalPositionIndexes(fromIndex, endIndex, this$static.array.length);
  count = endIndex - fromIndex;
  removeFrom(this$static.array, fromIndex, count);
}

function $set_0(this$static, index_0, o){
  var previous;
  previous = (checkCriticalElementIndex(index_0, this$static.array.length) , this$static.array[index_0]);
  this$static.array[index_0] = o;
  return previous;
}

function $toArray(this$static){
  return clone(this$static.array, this$static.array.length);
}

function $toArray_0(this$static, out){
  var i, size_0;
  size_0 = this$static.array.length;
  out.length < size_0 && (out = stampJavaTypeInfo_1(new Array(size_0), out));
  for (i = 0; i < size_0; ++i) {
    setCheck(out, i, this$static.array[i]);
  }
  out.length > size_0 && setCheck(out, size_0, null);
  return out;
}

function ArrayList(){
  $$init_3(this);
}

function ArrayList_0(){
  $$init_3(this);
  checkCriticalArgument_0(true, 'Initial capacity must not be negative');
}

defineClass(28, 483, $intern_50, ArrayList, ArrayList_0);
_.addAtIndex = function add_8(index_0, o){
  $add_8(this, index_0, o);
}
;
_.add = function add_9(o){
  return $add_9(this, o);
}
;
_.addAllAtIndex = function addAll_3(index_0, c){
  return $addAll_0(this, index_0, c);
}
;
_.addAll = function addAll_4(c){
  return $addAll_1(this, c);
}
;
_.clear = function clear_9(){
  this.array = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_0, 1, 0, 5, 1);
}
;
_.contains = function contains_4(o){
  return $indexOf_2(this, o, 0) != -1;
}
;
_.getAtIndex = function get_5(index_0){
  return $get_0(this, index_0);
}
;
_.indexOf = function indexOf_1(o){
  return $indexOf_2(this, o, 0);
}
;
_.isEmpty = function isEmpty_2(){
  return this.array.length == 0;
}
;
_.iterator = function iterator_8(){
  return new ArrayList$1(this);
}
;
_.lastIndexOf = function lastIndexOf_1(o){
  return $lastIndexOf_1(this, o);
}
;
_.removeAtIndex = function remove_20(index_0){
  return $remove_6(this, index_0);
}
;
_.remove = function remove_21(o){
  return $remove_7(this, o);
}
;
_.removeRange = function removeRange_0(fromIndex, endIndex){
  $removeRange(this, fromIndex, endIndex);
}
;
_.setAtIndex = function set_4(index_0, o){
  return $set_0(this, index_0, o);
}
;
_.size = function size_8(){
  return this.array.length;
}
;
_.toArray = function toArray_3(){
  return $toArray(this);
}
;
_.toArray_0 = function toArray_4(out){
  return $toArray_0(this, out);
}
;
var Ljava_util_ArrayList_2_classLit = createForClass('java.util', 'ArrayList', 28);
function $next_1(this$static){
  checkCriticalElement(this$static.i < this$static.this$01.array.length);
  this$static.last = this$static.i++;
  return this$static.this$01.array[this$static.last];
}

function ArrayList$1(this$0){
  this.this$01 = this$0;
}

defineClass(59, 1, {}, ArrayList$1);
_.hasNext_0 = function hasNext_5(){
  return this.i < this.this$01.array.length;
}
;
_.next_1 = function next_6(){
  return $next_1(this);
}
;
_.remove_1 = function remove_22(){
  checkCriticalState(this.last != -1);
  $remove_6(this.this$01, this.i = this.last);
  this.last = -1;
}
;
_.i = 0;
_.last = -1;
var Ljava_util_ArrayList$1_2_classLit = createForClass('java.util', 'ArrayList/1', 59);
function fill(a){
  fill0_0(a, a.length);
}

function fill0(a, toIndex){
  var i;
  for (i = 0; i < toIndex; ++i) {
    a[i] = 0;
  }
}

function fill0_0(a, toIndex){
  var i;
  for (i = 0; i < toIndex; ++i) {
    a[i] = -1;
  }
}

function hashCode_15(a){
  var e, e$index, e$max, hashCode;
  hashCode = 1;
  for (e$index = 0 , e$max = a.length; e$index < e$max; ++e$index) {
    e = a[e$index];
    hashCode = 31 * hashCode + (e != null?hashCode__I__devirtual$(e):0);
    hashCode = hashCode | 0;
  }
  return hashCode;
}

function $toArray_1(this$static, out){
  var i, size_0;
  size_0 = this$static.array.length;
  out.length < size_0 && (out = stampJavaTypeInfo_1(new Array(size_0), out));
  for (i = 0; i < size_0; ++i) {
    setCheck(out, i, this$static.array[i]);
  }
  out.length > size_0 && setCheck(out, size_0, null);
  return out;
}

function Arrays$ArrayList(array){
  checkCriticalNotNull(array);
  this.array = array;
}

defineClass(113, 483, $intern_50, Arrays$ArrayList);
_.contains = function contains_5(o){
  return $indexOf_1(this, o) != -1;
}
;
_.getAtIndex = function get_6(index_0){
  return checkCriticalElementIndex(index_0, this.array.length) , this.array[index_0];
}
;
_.setAtIndex = function set_5(index_0, value_0){
  var was;
  was = (checkCriticalElementIndex(index_0, this.array.length) , this.array[index_0]);
  setCheck(this.array, index_0, value_0);
  return was;
}
;
_.size = function size_9(){
  return this.array.length;
}
;
_.toArray = function toArray_5(){
  return $toArray_1(this, initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_0, 1, this.array.length, 5, 1));
}
;
_.toArray_0 = function toArray_6(out){
  return $toArray_1(this, out);
}
;
var Ljava_util_Arrays$ArrayList_2_classLit = createForClass('java.util', 'Arrays/ArrayList', 113);
function $clone(this$static){
  var copy;
  copy = new Calendar;
  copy.dateTime = this$static.dateTime;
  return copy;
}

function $set_1(field, value_0){
  switch (field) {
    case 11:
      dateTime.setHours(value_0);
      break;
    case 12:
      dateTime.setMinutes(value_0);
      break;
    case 13:
      dateTime.setSeconds(value_0);
      break;
    default:console.warn('Unsupported Calendar field: ' + field);
  }
}

function $setTime(this$static, date){
  if (!date) {
    throw toJs(new NullPointerException_1('Date cannot be null'));
  }
  $setTimeInMillisNative(this$static, toInt_0(fromDouble_0(date.jsdate.getTime())));
}

function $setTimeInMillisNative(this$static, millis){
  this$static.dateTime.setTime(millis);
}

function Calendar(){
  this.dateTime = new Date;
}

defineClass(130, 1, {}, Calendar);
var Ljava_util_Calendar_2_classLit = createForClass('java.util', 'Calendar', 130);
function $clinit_Collections(){
  $clinit_Collections = emptyMethod;
  EMPTY_LIST = new Collections$EmptyList;
}

function addAll_5(c, a){
  $clinit_Collections();
  var e, e$index, e$max, result;
  result = false;
  for (e$index = 0 , e$max = a.length; e$index < e$max; ++e$index) {
    e = a[e$index];
    result = result | c.add(e);
  }
  return result;
}

function hashCode_16(collection){
  $clinit_Collections();
  var e, e$iterator, hashCode;
  hashCode = 0;
  for (e$iterator = collection.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_1();
    hashCode = hashCode + (e != null?hashCode__I__devirtual$(e):0);
    hashCode = hashCode | 0;
  }
  return hashCode;
}

function hashCode_17(list){
  $clinit_Collections();
  var e, e$iterator, hashCode;
  hashCode = 1;
  for (e$iterator = list.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_1();
    hashCode = 31 * hashCode + (e != null?hashCode__I__devirtual$(e):0);
    hashCode = hashCode | 0;
  }
  return hashCode;
}

function unmodifiableList(list){
  $clinit_Collections();
  return instanceOf(list, 102)?new Collections$UnmodifiableRandomAccessList(list):new Collections$UnmodifiableList(list);
}

var EMPTY_LIST;
function Collections$EmptyList(){
}

defineClass(271, 483, $intern_50, Collections$EmptyList);
_.contains = function contains_6(object){
  return false;
}
;
_.getAtIndex = function get_7(location_0){
  checkCriticalElementIndex(location_0, 0);
  return null;
}
;
_.iterator = function iterator_9(){
  return $clinit_Collections() , $clinit_Collections$EmptyListIterator() , INSTANCE_0;
}
;
_.listIterator = function listIterator_3(){
  return $clinit_Collections() , $clinit_Collections$EmptyListIterator() , INSTANCE_0;
}
;
_.size = function size_10(){
  return 0;
}
;
var Ljava_util_Collections$EmptyList_2_classLit = createForClass('java.util', 'Collections/EmptyList', 271);
function $clinit_Collections$EmptyListIterator(){
  $clinit_Collections$EmptyListIterator = emptyMethod;
  INSTANCE_0 = new Collections$EmptyListIterator;
}

function Collections$EmptyListIterator(){
}

defineClass(272, 1, {}, Collections$EmptyListIterator);
_.hasNext_0 = function hasNext_6(){
  return false;
}
;
_.hasPrevious = function hasPrevious_0(){
  return false;
}
;
_.next_1 = function next_7(){
  throw toJs(new NoSuchElementException);
}
;
_.previous = function previous_1(){
  throw toJs(new NoSuchElementException);
}
;
_.remove_1 = function remove_23(){
  throw toJs(new IllegalStateException);
}
;
var INSTANCE_0;
var Ljava_util_Collections$EmptyListIterator_2_classLit = createForClass('java.util', 'Collections/EmptyListIterator', 272);
function Collections$UnmodifiableCollection(coll){
  this.coll = coll;
}

defineClass(138, 1, {}, Collections$UnmodifiableCollection);
_.add = function add_10(o){
  throw toJs(new UnsupportedOperationException);
}
;
_.addAll = function addAll_6(c){
  throw toJs(new UnsupportedOperationException);
}
;
_.clear = function clear_10(){
  throw toJs(new UnsupportedOperationException);
}
;
_.contains = function contains_7(o){
  return this.coll.contains(o);
}
;
_.containsAll = function containsAll_1(c){
  return this.coll.containsAll(c);
}
;
_.isEmpty = function isEmpty_3(){
  return this.coll.isEmpty();
}
;
_.iterator = function iterator_10(){
  return new Collections$UnmodifiableCollectionIterator(this.coll.iterator());
}
;
_.remove = function remove_24(o){
  throw toJs(new UnsupportedOperationException);
}
;
_.removeAll = function removeAll_2(c){
  throw toJs(new UnsupportedOperationException);
}
;
_.retainAll = function retainAll_1(c){
  throw toJs(new UnsupportedOperationException);
}
;
_.size = function size_11(){
  return this.coll.size();
}
;
_.toArray = function toArray_7(){
  return this.coll.toArray();
}
;
_.toArray_0 = function toArray_8(a){
  return this.coll.toArray_0(a);
}
;
_.toString_0 = function toString_27(){
  return toString_13(this.coll);
}
;
var Ljava_util_Collections$UnmodifiableCollection_2_classLit = createForClass('java.util', 'Collections/UnmodifiableCollection', 138);
function $remove_8(){
  throw toJs(new UnsupportedOperationException);
}

function Collections$UnmodifiableCollectionIterator(it){
  this.it = it;
}

defineClass(172, 1, {}, Collections$UnmodifiableCollectionIterator);
_.hasNext_0 = function hasNext_7(){
  return this.it.hasNext_0();
}
;
_.next_1 = function next_8(){
  return this.it.next_1();
}
;
_.remove_1 = function remove_25(){
  $remove_8();
}
;
var Ljava_util_Collections$UnmodifiableCollectionIterator_2_classLit = createForClass('java.util', 'Collections/UnmodifiableCollectionIterator', 172);
function Collections$UnmodifiableList(list){
  Collections$UnmodifiableCollection.call(this, list);
  this.list = list;
}

defineClass(139, 138, $intern_22, Collections$UnmodifiableList);
_.addAtIndex = function add_11(index_0, element){
  throw toJs(new UnsupportedOperationException);
}
;
_.addAllAtIndex = function addAll_7(index_0, c){
  throw toJs(new UnsupportedOperationException);
}
;
_.equals_0 = function equals_15(o){
  return equals_Ljava_lang_Object__Z__devirtual$(this.list, o);
}
;
_.getAtIndex = function get_8(index_0){
  return this.list.getAtIndex(index_0);
}
;
_.hashCode_0 = function hashCode_18(){
  return hashCode__I__devirtual$(this.list);
}
;
_.indexOf = function indexOf_2(o){
  return this.list.indexOf(o);
}
;
_.isEmpty = function isEmpty_4(){
  return this.list.isEmpty();
}
;
_.lastIndexOf = function lastIndexOf_2(o){
  return this.list.lastIndexOf(o);
}
;
_.listIterator = function listIterator_4(){
  return new Collections$UnmodifiableListIterator(this.list.listIterator_0(0));
}
;
_.listIterator_0 = function listIterator_5(from){
  return new Collections$UnmodifiableListIterator(this.list.listIterator_0(from));
}
;
_.removeAtIndex = function remove_26(index_0){
  throw toJs(new UnsupportedOperationException);
}
;
_.setAtIndex = function set_6(index_0, element){
  throw toJs(new UnsupportedOperationException);
}
;
_.subList = function subList_1(fromIndex, toIndex){
  return new Collections$UnmodifiableList(this.list.subList(fromIndex, toIndex));
}
;
var Ljava_util_Collections$UnmodifiableList_2_classLit = createForClass('java.util', 'Collections/UnmodifiableList', 139);
function Collections$UnmodifiableListIterator(lit){
  Collections$UnmodifiableCollectionIterator.call(this, lit);
  this.lit = lit;
}

defineClass(173, 172, {}, Collections$UnmodifiableListIterator);
_.remove_1 = function remove_27(){
  $remove_8();
}
;
_.hasPrevious = function hasPrevious_1(){
  return this.lit.hasPrevious();
}
;
_.previous = function previous_2(){
  return this.lit.previous();
}
;
var Ljava_util_Collections$UnmodifiableListIterator_2_classLit = createForClass('java.util', 'Collections/UnmodifiableListIterator', 173);
function $put_2(){
  throw toJs(new UnsupportedOperationException);
}

function Collections$UnmodifiableMap(map_0){
  this.map_0 = map_0;
}

defineClass(273, 1, {57:1}, Collections$UnmodifiableMap);
_.getOrDefault = function getOrDefault_0(key, defaultValue){
  var currentValue;
  return currentValue = this.map_0.get(key) , currentValue == null && !this.map_0.containsKey(key)?defaultValue:currentValue;
}
;
_.putIfAbsent = function putIfAbsent_0(key, value_0){
  var currentValue;
  return currentValue = this.map_0.get(key) , currentValue != null?currentValue:$put_2();
}
;
_.replace = function replace_1(key, value_0){
  return this.map_0.containsKey(key)?$put_2():null;
}
;
_.clear = function clear_11(){
  throw toJs(new UnsupportedOperationException);
}
;
_.containsKey = function containsKey_1(key){
  return this.map_0.containsKey(key);
}
;
_.containsValue = function containsValue_1(val){
  return this.map_0.containsValue(val);
}
;
_.entrySet_0 = function entrySet_0(){
  !this.entrySet && (this.entrySet = new Collections$UnmodifiableMap$UnmodifiableEntrySet(this.map_0.entrySet_0()));
  return this.entrySet;
}
;
_.equals_0 = function equals_16(o){
  return equals_Ljava_lang_Object__Z__devirtual$(this.map_0, o);
}
;
_.get = function get_9(key){
  return this.map_0.get(key);
}
;
_.hashCode_0 = function hashCode_19(){
  return hashCode__I__devirtual$(this.map_0);
}
;
_.isEmpty = function isEmpty_5(){
  return this.map_0.isEmpty();
}
;
_.keySet = function keySet_0(){
  !this.keySet_0 && (this.keySet_0 = new Collections$UnmodifiableSet(this.map_0.keySet()));
  return this.keySet_0;
}
;
_.put = function put_1(key, value_0){
  return $put_2();
}
;
_.putAll = function putAll_0(t){
  throw toJs(new UnsupportedOperationException);
}
;
_.remove = function remove_28(key){
  throw toJs(new UnsupportedOperationException);
}
;
_.size = function size_12(){
  return this.map_0.size();
}
;
_.toString_0 = function toString_28(){
  return toString_13(this.map_0);
}
;
_.values = function values_16(){
  !this.values_0 && (this.values_0 = new Collections$UnmodifiableCollection(this.map_0.values()));
  return this.values_0;
}
;
var Ljava_util_Collections$UnmodifiableMap_2_classLit = createForClass('java.util', 'Collections/UnmodifiableMap', 273);
function Collections$UnmodifiableSet(set_0){
  Collections$UnmodifiableCollection.call(this, set_0);
}

defineClass(170, 138, $intern_48, Collections$UnmodifiableSet);
_.equals_0 = function equals_17(o){
  return equals_Ljava_lang_Object__Z__devirtual$(this.coll, o);
}
;
_.hashCode_0 = function hashCode_20(){
  return hashCode__I__devirtual$(this.coll);
}
;
var Ljava_util_Collections$UnmodifiableSet_2_classLit = createForClass('java.util', 'Collections/UnmodifiableSet', 170);
function $wrap(array, size_0){
  var i;
  for (i = 0; i < size_0; ++i) {
    setCheck(array, i, new Collections$UnmodifiableMap$UnmodifiableEntrySet$UnmodifiableEntry(castTo(array[i], 10)));
  }
}

function Collections$UnmodifiableMap$UnmodifiableEntrySet(s){
  Collections$UnmodifiableSet.call(this, s);
}

defineClass(274, 170, $intern_48, Collections$UnmodifiableMap$UnmodifiableEntrySet);
_.contains = function contains_8(o){
  return this.coll.contains(o);
}
;
_.containsAll = function containsAll_2(o){
  return this.coll.containsAll(o);
}
;
_.iterator = function iterator_11(){
  var it;
  it = this.coll.iterator();
  return new Collections$UnmodifiableMap$UnmodifiableEntrySet$1(it);
}
;
_.toArray = function toArray_9(){
  var array;
  array = this.coll.toArray();
  $wrap(array, array.length);
  return array;
}
;
_.toArray_0 = function toArray_10(a){
  var result;
  result = this.coll.toArray_0(a);
  $wrap(result, this.coll.size());
  return result;
}
;
var Ljava_util_Collections$UnmodifiableMap$UnmodifiableEntrySet_2_classLit = createForClass('java.util', 'Collections/UnmodifiableMap/UnmodifiableEntrySet', 274);
function Collections$UnmodifiableMap$UnmodifiableEntrySet$1(val$it){
  this.val$it2 = val$it;
}

defineClass(276, 1, {}, Collections$UnmodifiableMap$UnmodifiableEntrySet$1);
_.next_1 = function next_9(){
  return new Collections$UnmodifiableMap$UnmodifiableEntrySet$UnmodifiableEntry(castTo(this.val$it2.next_1(), 10));
}
;
_.hasNext_0 = function hasNext_8(){
  return this.val$it2.hasNext_0();
}
;
_.remove_1 = function remove_29(){
  throw toJs(new UnsupportedOperationException);
}
;
var Ljava_util_Collections$UnmodifiableMap$UnmodifiableEntrySet$1_2_classLit = createForClass('java.util', 'Collections/UnmodifiableMap/UnmodifiableEntrySet/1', 276);
function Collections$UnmodifiableMap$UnmodifiableEntrySet$UnmodifiableEntry(entry){
  this.entry = entry;
}

defineClass(171, 1, $intern_49, Collections$UnmodifiableMap$UnmodifiableEntrySet$UnmodifiableEntry);
_.equals_0 = function equals_18(o){
  return this.entry.equals_0(o);
}
;
_.getKey = function getKey_0(){
  return this.entry.getKey();
}
;
_.getValue = function getValue_0(){
  return this.entry.getValue();
}
;
_.hashCode_0 = function hashCode_21(){
  return this.entry.hashCode_0();
}
;
_.setValue = function setValue_0(value_0){
  throw toJs(new UnsupportedOperationException);
}
;
_.toString_0 = function toString_29(){
  return toString_13(this.entry);
}
;
var Ljava_util_Collections$UnmodifiableMap$UnmodifiableEntrySet$UnmodifiableEntry_2_classLit = createForClass('java.util', 'Collections/UnmodifiableMap/UnmodifiableEntrySet/UnmodifiableEntry', 171);
function Collections$UnmodifiableRandomAccessList(list){
  Collections$UnmodifiableList.call(this, list);
}

defineClass(275, 139, {25:1, 102:1}, Collections$UnmodifiableRandomAccessList);
var Ljava_util_Collections$UnmodifiableRandomAccessList_2_classLit = createForClass('java.util', 'Collections/UnmodifiableRandomAccessList', 275);
function checkStructuralChange(host, iterator){
  if (iterator.$modCount != host.$modCount) {
    throw toJs(new ConcurrentModificationException);
  }
}

function recordLastKnownStructure(host, iterator){
  iterator.$modCount = host.$modCount;
}

function structureChanged(host){
  var modCount, modCountable;
  modCountable = host;
  modCount = modCountable.$modCount | 0;
  modCountable.$modCount = modCount + 1;
}

function ConcurrentModificationException(){
  RuntimeException.call(this);
}

defineClass(425, 17, $intern_4, ConcurrentModificationException);
var Ljava_util_ConcurrentModificationException_2_classLit = createForClass('java.util', 'ConcurrentModificationException', 425);
function $fixDaylightSavings(this$static, requestedHours){
  var badHours, copy, day, newTime, originalTimeInMillis, timeDiff, timeDiffHours, timeDiffMinutes;
  requestedHours %= 24;
  if (this$static.jsdate.getHours() != requestedHours) {
    copy = new $wnd.Date(this$static.jsdate.getTime());
    copy.setDate(copy.getDate() + 1);
    timeDiff = this$static.jsdate.getTimezoneOffset() - copy.getTimezoneOffset();
    if (timeDiff > 0) {
      timeDiffHours = timeDiff / 60 | 0;
      timeDiffMinutes = timeDiff % 60;
      day = this$static.jsdate.getDate();
      badHours = this$static.jsdate.getHours();
      badHours + timeDiffHours >= 24 && ++day;
      newTime = new $wnd.Date(this$static.jsdate.getFullYear(), this$static.jsdate.getMonth(), day, requestedHours + timeDiffHours, this$static.jsdate.getMinutes() + timeDiffMinutes, this$static.jsdate.getSeconds(), this$static.jsdate.getMilliseconds());
      this$static.jsdate.setTime(newTime.getTime());
    }
  }
  originalTimeInMillis = this$static.jsdate.getTime();
  this$static.jsdate.setTime(originalTimeInMillis + 3600000);
  this$static.jsdate.getHours() != requestedHours && this$static.jsdate.setTime(originalTimeInMillis);
}

function $toString_5(this$static){
  var hourOffset, minuteOffset, offset;
  offset = -this$static.jsdate.getTimezoneOffset();
  hourOffset = (offset >= 0?'+':'') + (offset / 60 | 0);
  minuteOffset = padTwo($wnd.Math.abs(offset) % 60);
  return ($clinit_Date$StringData() , DAYS)[this$static.jsdate.getDay()] + ' ' + MONTHS[this$static.jsdate.getMonth()] + ' ' + padTwo(this$static.jsdate.getDate()) + ' ' + padTwo(this$static.jsdate.getHours()) + ':' + padTwo(this$static.jsdate.getMinutes()) + ':' + padTwo(this$static.jsdate.getSeconds()) + ' GMT' + hourOffset + minuteOffset + ' ' + this$static.jsdate.getFullYear();
}

function Date_0(year, month, date){
  this.jsdate = new $wnd.Date;
  this.jsdate.setFullYear(year + 1900, month, date);
  this.jsdate.setHours(0, 0, 0, 0);
  $fixDaylightSavings(this, 0);
}

function Date_1(date){
  this.jsdate = new $wnd.Date(toDouble_0(date));
}

function padTwo(number){
  return number < 10?'0' + number:'' + number;
}

defineClass(39, 1, {3:1, 6:1, 39:1}, Date_0, Date_1);
_.equals_0 = function equals_19(obj){
  return instanceOf(obj, 39) && eq(fromDouble_0(this.jsdate.getTime()), fromDouble_0(castTo(obj, 39).jsdate.getTime()));
}
;
_.hashCode_0 = function hashCode_22(){
  var time;
  time = fromDouble_0(this.jsdate.getTime());
  return toInt_0(xor_0(time, createLongEmul(shru(isSmallLong0(time)?toBigLong(time):time, 32))));
}
;
_.toString_0 = function toString_30(){
  return $toString_5(this);
}
;
var Ljava_util_Date_2_classLit = createForClass('java.util', 'Date', 39);
function $clinit_Date$StringData(){
  $clinit_Date$StringData = emptyMethod;
  DAYS = stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_5, 2, 6, ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
  MONTHS = stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_5, 2, 6, ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']);
}

var DAYS, MONTHS;
function EmptyStackException(){
  RuntimeException.call(this);
}

defineClass(438, 17, $intern_4, EmptyStackException);
var Ljava_util_EmptyStackException_2_classLit = createForClass('java.util', 'EmptyStackException', 438);
function GregorianCalendar(){
  Calendar.call(this);
}

function GregorianCalendar_0(year, month, dayOfMonth){
  Calendar.call(this);
  $setTimeInMillisNative(this, toInt_0(fromDouble_0((new Date_0(year, month, dayOfMonth)).jsdate.getTime())));
}

defineClass(72, 130, {}, GregorianCalendar, GregorianCalendar_0);
var Ljava_util_GregorianCalendar_2_classLit = createForClass('java.util', 'GregorianCalendar', 72);
function HashMap(){
  $reset(this);
}

function HashMap_0(ignored){
  checkCriticalArgument_0(ignored >= 0, 'Negative initial capacity');
  checkCriticalArgument_0(true, 'Non-positive load factor');
  $reset(this);
}

defineClass(16, 134, {3:1, 57:1}, HashMap, HashMap_0);
_.equals_1 = function equals_20(value1, value2){
  return maskUndefined(value1) === maskUndefined(value2) || value1 != null && equals_Ljava_lang_Object__Z__devirtual$(value1, value2);
}
;
_.getHashCode = function getHashCode(key){
  var hashCode;
  hashCode = hashCode__I__devirtual$(key);
  return hashCode | 0;
}
;
var Ljava_util_HashMap_2_classLit = createForClass('java.util', 'HashMap', 16);
function $add_10(this$static, o){
  var old;
  old = $put_1(this$static.map_0, o, this$static);
  return old == null;
}

function $contains_0(this$static, o){
  return $containsKey_0(this$static.map_0, o);
}

function $remove_9(this$static, o){
  return $remove_4(this$static.map_0, o) != null;
}

function HashSet(){
  this.map_0 = new HashMap;
}

function HashSet_0(c){
  this.map_0 = new HashMap_0(c.size());
  $addAll(this, c);
}

defineClass(21, 479, {3:1, 40:1}, HashSet, HashSet_0);
_.add = function add_12(o){
  return $add_10(this, o);
}
;
_.clear = function clear_12(){
  $reset(this.map_0);
}
;
_.contains = function contains_9(o){
  return $contains_0(this, o);
}
;
_.isEmpty = function isEmpty_6(){
  return $size(this.map_0) == 0;
}
;
_.iterator = function iterator_12(){
  var outerIter;
  return outerIter = (new AbstractMap$1(this.map_0)).this$01.entrySet_0().iterator() , new AbstractMap$1$1(outerIter);
}
;
_.remove = function remove_30(o){
  return $remove_9(this, o);
}
;
_.size = function size_13(){
  return $size(this.map_0);
}
;
var Ljava_util_HashSet_2_classLit = createForClass('java.util', 'HashSet', 21);
function $findEntryInChain(this$static, key, chain){
  var entry, entry$index, entry$max;
  for (entry$index = 0 , entry$max = chain.length; entry$index < entry$max; ++entry$index) {
    entry = chain[entry$index];
    if (this$static.host.equals_1(key, entry.getKey())) {
      return entry;
    }
  }
  return null;
}

function $getChainOrEmpty(this$static, hashCode){
  var chain;
  chain = this$static.backingMap.get(hashCode);
  return chain == null?new Array:chain;
}

function $getEntry(this$static, key){
  return $findEntryInChain(this$static, key, $getChainOrEmpty(this$static, key == null?0:this$static.host.getHashCode(key)));
}

function $put_3(this$static, key, value_0){
  var chain, chain0, entry, hashCode;
  hashCode = key == null?0:this$static.host.getHashCode(key);
  chain0 = (chain = this$static.backingMap.get(hashCode) , chain == null?new Array:chain);
  if (chain0.length == 0) {
    this$static.backingMap.set(hashCode, chain0);
  }
   else {
    entry = $findEntryInChain(this$static, key, chain0);
    if (entry) {
      return entry.setValue(value_0);
    }
  }
  setCheck(chain0, chain0.length, new AbstractMap$SimpleEntry(key, value_0));
  ++this$static.size_0;
  structureChanged(this$static.host);
  return null;
}

function $remove_10(this$static, key){
  var chain, chain0, entry, hashCode, i;
  hashCode = key == null?0:this$static.host.getHashCode(key);
  chain0 = (chain = this$static.backingMap.get(hashCode) , chain == null?new Array:chain);
  for (i = 0; i < chain0.length; i++) {
    entry = chain0[i];
    if (this$static.host.equals_1(key, entry.getKey())) {
      if (chain0.length == 1) {
        chain0.length = 0;
        $delete(this$static.backingMap, hashCode);
      }
       else {
        chain0.splice(i, 1);
      }
      --this$static.size_0;
      structureChanged(this$static.host);
      return entry.getValue();
    }
  }
  return null;
}

function InternalHashCodeMap(host){
  this.backingMap = newJsMap();
  this.host = host;
}

defineClass(278, 1, {}, InternalHashCodeMap);
_.iterator = function iterator_13(){
  return new InternalHashCodeMap$1(this);
}
;
_.size_0 = 0;
var Ljava_util_InternalHashCodeMap_2_classLit = createForClass('java.util', 'InternalHashCodeMap', 278);
function InternalHashCodeMap$1(this$0){
  this.this$01 = this$0;
  this.chains = this.this$01.backingMap.entries();
  this.chain = new Array;
}

defineClass(177, 1, {}, InternalHashCodeMap$1);
_.next_1 = function next_10(){
  return this.lastEntry = this.chain[this.itemIndex++] , this.lastEntry;
}
;
_.hasNext_0 = function hasNext_9(){
  var current;
  if (this.itemIndex < this.chain.length) {
    return true;
  }
  current = this.chains.next();
  if (!current.done) {
    this.chain = current.value[1];
    this.itemIndex = 0;
    return true;
  }
  return false;
}
;
_.remove_1 = function remove_31(){
  $remove_10(this.this$01, this.lastEntry.getKey());
  this.itemIndex != 0 && --this.itemIndex;
}
;
_.itemIndex = 0;
_.lastEntry = null;
var Ljava_util_InternalHashCodeMap$1_2_classLit = createForClass('java.util', 'InternalHashCodeMap/1', 177);
function $delete(this$static, key){
  var fn;
  fn = this$static['delete'];
  fn.call(this$static, key);
}

function $delete_0(this$static, key){
  var fn;
  fn = this$static['delete'];
  fn.call(this$static, key);
}

function $clinit_InternalJsMapFactory(){
  $clinit_InternalJsMapFactory = emptyMethod;
  jsMapCtor = getJsMapConstructor();
}

function canHandleObjectCreateAndProto(){
  if (!Object.create || !Object.getOwnPropertyNames) {
    return false;
  }
  var protoField = '__proto__';
  var map_0 = Object.create(null);
  if (map_0[protoField] !== undefined) {
    return false;
  }
  var keys_0 = Object.getOwnPropertyNames(map_0);
  if (keys_0.length != 0) {
    return false;
  }
  map_0[protoField] = 42;
  if (map_0[protoField] !== 42) {
    return false;
  }
  if (Object.getOwnPropertyNames(map_0).length == 0) {
    return false;
  }
  return true;
}

function getJsMapConstructor(){
  function isCorrectIterationProtocol(){
    try {
      return (new Map).entries().next().done;
    }
     catch (e) {
      return false;
    }
  }

  if (typeof Map === 'function' && Map.prototype.entries && isCorrectIterationProtocol()) {
    return Map;
  }
   else {
    return getJsMapPolyFill();
  }
}

function getJsMapPolyFill(){
  function Stringmap(){
    this.obj = this.createObject();
  }

  ;
  Stringmap.prototype.createObject = function(key){
    return Object.create(null);
  }
  ;
  Stringmap.prototype.get = function(key){
    return this.obj[key];
  }
  ;
  Stringmap.prototype.set = function(key, value_0){
    this.obj[key] = value_0;
  }
  ;
  Stringmap.prototype['delete'] = function(key){
    delete this.obj[key];
  }
  ;
  Stringmap.prototype.keys = function(){
    return Object.getOwnPropertyNames(this.obj);
  }
  ;
  Stringmap.prototype.entries = function(){
    var keys_0 = this.keys();
    var map_0 = this;
    var nextIndex = 0;
    return {next:function(){
      if (nextIndex >= keys_0.length)
        return {done:true};
      var key = keys_0[nextIndex++];
      return {value:[key, map_0.get(key)], done:false};
    }
    };
  }
  ;
  if (!canHandleObjectCreateAndProto()) {
    Stringmap.prototype.createObject = function(){
      return {};
    }
    ;
    Stringmap.prototype.get = function(key){
      return this.obj[':' + key];
    }
    ;
    Stringmap.prototype.set = function(key, value_0){
      this.obj[':' + key] = value_0;
    }
    ;
    Stringmap.prototype['delete'] = function(key){
      delete this.obj[':' + key];
    }
    ;
    Stringmap.prototype.keys = function(){
      var result = [];
      for (var key in this.obj) {
        key.charCodeAt(0) == 58 && result.push(key.substring(1));
      }
      return result;
    }
    ;
  }
  return Stringmap;
}

function newJsMap(){
  $clinit_InternalJsMapFactory();
  return new jsMapCtor;
}

var jsMapCtor;
function $contains_1(this$static, key){
  return !(this$static.backingMap.get(key) === undefined);
}

function $get_1(this$static, key){
  return this$static.backingMap.get(key);
}

function $put_4(this$static, key, value_0){
  var oldValue;
  oldValue = this$static.backingMap.get(key);
  this$static.backingMap.set(key, value_0 === undefined?null:value_0);
  if (oldValue === undefined) {
    ++this$static.size_0;
    structureChanged(this$static.host);
  }
   else {
    ++this$static.valueMod;
  }
  return oldValue;
}

function $remove_11(this$static, key){
  var value_0;
  value_0 = this$static.backingMap.get(key);
  if (value_0 === undefined) {
    ++this$static.valueMod;
  }
   else {
    $delete_0(this$static.backingMap, key);
    --this$static.size_0;
    structureChanged(this$static.host);
  }
  return value_0;
}

function InternalStringMap(host){
  this.backingMap = newJsMap();
  this.host = host;
}

defineClass(255, 1, {}, InternalStringMap);
_.iterator = function iterator_14(){
  return new InternalStringMap$1(this);
}
;
_.size_0 = 0;
_.valueMod = 0;
var Ljava_util_InternalStringMap_2_classLit = createForClass('java.util', 'InternalStringMap', 255);
function InternalStringMap$1(this$0){
  this.this$01 = this$0;
  this.entries_0 = this.this$01.backingMap.entries();
  this.current = this.entries_0.next();
}

defineClass(169, 1, {}, InternalStringMap$1);
_.next_1 = function next_11(){
  return this.last = this.current , this.current = this.entries_0.next() , new InternalStringMap$2(this.this$01, this.last, this.this$01.valueMod);
}
;
_.hasNext_0 = function hasNext_10(){
  return !this.current.done;
}
;
_.remove_1 = function remove_32(){
  $remove_11(this.this$01, this.last.value[0]);
}
;
var Ljava_util_InternalStringMap$1_2_classLit = createForClass('java.util', 'InternalStringMap/1', 169);
function $getValue(this$static){
  if (this$static.this$01.valueMod != this$static.val$lastValueMod3) {
    return $get_1(this$static.this$01, this$static.val$entry2.value[0]);
  }
  return this$static.val$entry2.value[1];
}

function InternalStringMap$2(this$0, val$entry, val$lastValueMod){
  this.this$01 = this$0;
  this.val$entry2 = val$entry;
  this.val$lastValueMod3 = val$lastValueMod;
}

defineClass(256, 481, $intern_49, InternalStringMap$2);
_.getKey = function getKey_1(){
  return this.val$entry2.value[0];
}
;
_.getValue = function getValue_1(){
  return $getValue(this);
}
;
_.setValue = function setValue_1(object){
  return $put_4(this.this$01, this.val$entry2.value[0], object);
}
;
_.val$lastValueMod3 = 0;
var Ljava_util_InternalStringMap$2_2_classLit = createForClass('java.util', 'InternalStringMap/2', 256);
function $$init_4(this$static){
  this$static.head = new LinkedHashMap$ChainEntry(this$static);
  this$static.map_0 = new HashMap;
}

function $clear_0(this$static){
  $reset(this$static.map_0);
  this$static.head.prev = this$static.head;
  this$static.head.next_0 = this$static.head;
}

function $recordAccess(this$static, entry){
  if (this$static.accessOrder) {
    $remove_13(entry);
    $addToEnd(entry);
  }
}

function $remove_12(this$static, key){
  var entry;
  entry = castTo($remove_4(this$static.map_0, key), 69);
  if (entry) {
    $remove_13(entry);
    return entry.value_0;
  }
  return null;
}

function LinkedHashMap(){
  HashMap.call(this);
  $$init_4(this);
  this.head.prev = this.head;
  this.head.next_0 = this.head;
}

function LinkedHashMap_0(toBeCopied){
  HashMap.call(this);
  $$init_4(this);
  this.head.prev = this.head;
  this.head.next_0 = this.head;
  $putAll(this, toBeCopied);
}

defineClass(168, 16, {3:1, 57:1}, LinkedHashMap, LinkedHashMap_0);
_.clear = function clear_13(){
  $clear_0(this);
}
;
_.containsKey = function containsKey_2(key){
  return $containsKey_0(this.map_0, key);
}
;
_.containsValue = function containsValue_2(value_0){
  var node;
  node = this.head.next_0;
  while (node != this.head) {
    if (equals_21(node.value_0, value_0)) {
      return true;
    }
    node = node.next_0;
  }
  return false;
}
;
_.entrySet_0 = function entrySet_1(){
  return new LinkedHashMap$EntrySet(this);
}
;
_.get = function get_10(key){
  var entry;
  entry = castTo($get(this.map_0, key), 69);
  if (entry) {
    $recordAccess(this, entry);
    return entry.value_0;
  }
  return null;
}
;
_.put = function put_2(key, value_0){
  var newEntry, old, oldValue;
  old = castTo($get(this.map_0, key), 69);
  if (!old) {
    newEntry = new LinkedHashMap$ChainEntry_0(this, key, value_0);
    $put_1(this.map_0, key, newEntry);
    $addToEnd(newEntry);
    return null;
  }
   else {
    oldValue = $setValue_2(old, value_0);
    $recordAccess(this, old);
    return oldValue;
  }
}
;
_.remove = function remove_33(key){
  return $remove_12(this, key);
}
;
_.size = function size_14(){
  return $size(this.map_0);
}
;
_.accessOrder = false;
var Ljava_util_LinkedHashMap_2_classLit = createForClass('java.util', 'LinkedHashMap', 168);
function $addToEnd(this$static){
  var tail;
  tail = this$static.this$01.head.prev;
  this$static.prev = tail;
  this$static.next_0 = this$static.this$01.head;
  tail.next_0 = this$static.this$01.head.prev = this$static;
}

function $remove_13(this$static){
  this$static.next_0.prev = this$static.prev;
  this$static.prev.next_0 = this$static.next_0;
  this$static.next_0 = this$static.prev = null;
}

function LinkedHashMap$ChainEntry(this$0){
  LinkedHashMap$ChainEntry_0.call(this, this$0, null, null);
}

function LinkedHashMap$ChainEntry_0(this$0, key, value_0){
  this.this$01 = this$0;
  AbstractMap$SimpleEntry.call(this, key, value_0);
}

defineClass(69, 135, {69:1, 10:1}, LinkedHashMap$ChainEntry, LinkedHashMap$ChainEntry_0);
var Ljava_util_LinkedHashMap$ChainEntry_2_classLit = createForClass('java.util', 'LinkedHashMap/ChainEntry', 69);
function $contains_2(this$static, o){
  if (instanceOf(o, 10)) {
    return $containsEntry(this$static.this$01, castTo(o, 10));
  }
  return false;
}

function LinkedHashMap$EntrySet(this$0){
  this.this$01 = this$0;
}

defineClass(251, 479, $intern_48, LinkedHashMap$EntrySet);
_.clear = function clear_14(){
  $clear_0(this.this$01);
}
;
_.contains = function contains_10(o){
  return $contains_2(this, o);
}
;
_.iterator = function iterator_15(){
  return new LinkedHashMap$EntrySet$EntryIterator(this);
}
;
_.remove = function remove_34(entry){
  var key;
  if ($contains_2(this, entry)) {
    key = castTo(entry, 10).getKey();
    $remove_12(this.this$01, key);
    return true;
  }
  return false;
}
;
_.size = function size_15(){
  return $size(this.this$01.map_0);
}
;
var Ljava_util_LinkedHashMap$EntrySet_2_classLit = createForClass('java.util', 'LinkedHashMap/EntrySet', 251);
function LinkedHashMap$EntrySet$EntryIterator(this$1){
  this.this$11 = this$1;
  this.next_0 = this$1.this$01.head.next_0;
  recordLastKnownStructure(this$1.this$01.map_0, this);
}

defineClass(252, 1, {}, LinkedHashMap$EntrySet$EntryIterator);
_.next_1 = function next_12(){
  return checkStructuralChange(this.this$11.this$01.map_0, this) , checkCriticalElement(this.next_0 != this.this$11.this$01.head) , this.last = this.next_0 , this.next_0 = this.next_0.next_0 , this.last;
}
;
_.hasNext_0 = function hasNext_11(){
  return this.next_0 != this.this$11.this$01.head;
}
;
_.remove_1 = function remove_35(){
  checkCriticalState(!!this.last);
  checkStructuralChange(this.this$11.this$01.map_0, this);
  $remove_13(this.last);
  $remove_4(this.this$11.this$01.map_0, this.last.key);
  recordLastKnownStructure(this.this$11.this$01.map_0, this);
  this.last = null;
}
;
var Ljava_util_LinkedHashMap$EntrySet$EntryIterator_2_classLit = createForClass('java.util', 'LinkedHashMap/EntrySet/EntryIterator', 252);
function $clinit_Locale(){
  $clinit_Locale = emptyMethod;
  ROOT = new Locale$1;
  ENGLISH = new Locale$2;
}

function $getCountry(this$static){
  if (this$static.country == null) {
    return '';
  }
  return $toUpperCase(this$static.country, ENGLISH);
}

function $getISO3Country(this$static){
  if (this$static.country == null) {
    return '';
  }
  return this$static.country;
}

function Locale(language){
  $clinit_Locale();
  Locale_0.call(this, language, null);
}

function Locale_0(language, country){
  var language_0, country_0;
  $clinit_Locale();
  this.language_0 = language;
  this.country = country;
  language_0 = this.language_0;
  country_0 = this.country;
  !country_0?(this.nativeLocale = new Intl.Locale(language_0)):(this.nativeLocale = new Intl.Locale(language_0, {region:country_0}));
}

function getDefault(){
  $clinit_Locale();
  var locale = new Intl.Locale(navigator.language || navigator.userLanguage || 'en-US');
  return new make(locale.language, locale.region);
}

function make(language, country){
  if (language == null && country == null) {
    return ROOT;
  }
  language == null && (language = '');
  country == null && (country = '');
  return new Locale_0(language, country);
}

defineClass(71, 1, {}, Locale, Locale_0);
_.toString_0 = function toString_31(){
  return this.nativeLocale.toString();
}
;
var ENGLISH, ROOT;
var Ljava_util_Locale_2_classLit = createForClass('java.util', 'Locale', 71);
function Locale$1(){
}

defineClass(205, 71, {}, Locale$1);
_.toString_0 = function toString_32(){
  return '';
}
;
var Ljava_util_Locale$1_2_classLit = createForClass('java.util', 'Locale/1', 205);
function Locale$2(){
}

defineClass(206, 71, {}, Locale$2);
_.toString_0 = function toString_33(){
  return 'en';
}
;
var Ljava_util_Locale$2_2_classLit = createForClass('java.util', 'Locale/2', 206);
function NoSuchElementException(){
  RuntimeException.call(this);
}

defineClass(83, 17, $intern_4, NoSuchElementException);
var Ljava_util_NoSuchElementException_2_classLit = createForClass('java.util', 'NoSuchElementException', 83);
function equals_21(a, b){
  return maskUndefined(a) === maskUndefined(b) || a != null && equals_Ljava_lang_Object__Z__devirtual$(a, b);
}

function hashCode_23(o){
  return o != null?hashCode__I__devirtual$(o):0;
}

function $clinit_Random(){
  $clinit_Random = emptyMethod;
  var i, i0, twoToTheXMinus24Tmp, twoToTheXMinus48Tmp;
  twoToTheXMinus24 = initUnidimensionalArray(D_classLit, $intern_11, 18, 25, 15, 1);
  twoToTheXMinus48 = initUnidimensionalArray(D_classLit, $intern_11, 18, 33, 15, 1);
  twoToTheXMinus48Tmp = 1.52587890625E-5;
  for (i0 = 32; i0 >= 0; i0--) {
    twoToTheXMinus48[i0] = twoToTheXMinus48Tmp;
    twoToTheXMinus48Tmp *= 0.5;
  }
  twoToTheXMinus24Tmp = 1;
  for (i = 24; i >= 0; i--) {
    twoToTheXMinus24[i] = twoToTheXMinus24Tmp;
    twoToTheXMinus24Tmp *= 0.5;
  }
}

function $nextInt(this$static, n){
  var bits, val;
  checkCriticalArgument(n > 0);
  if ((n & -n) == n) {
    return round_int(n * $nextInternal(this$static) * 4.6566128730773926E-10);
  }
  do {
    bits = $nextInternal(this$static);
    val = bits % n;
  }
   while (bits - val + (n - 1) < 0);
  return round_int(val);
}

function $nextInternal(this$static){
  var carry, dval, h, hi, l, lo;
  hi = this$static.seedhi * $intern_51 + this$static.seedlo * 1502;
  lo = this$static.seedlo * $intern_51 + 11;
  carry = $wnd.Math.floor(lo * $intern_52);
  hi += carry;
  lo -= carry * $intern_39;
  hi %= $intern_39;
  this$static.seedhi = hi;
  this$static.seedlo = lo;
  h = this$static.seedhi * 128;
  l = $wnd.Math.floor(this$static.seedlo * twoToTheXMinus48[31]);
  dval = h + l;
  dval >= 2147483648 && (dval -= 4294967296);
  return dval;
}

function Random(){
  $clinit_Random();
  var hi, lo, seed;
  seed = uniqueSeed++ + Date.now();
  hi = round_int($wnd.Math.floor(seed * $intern_52)) & $intern_16;
  lo = round_int(seed - hi * $intern_39);
  this.seedhi = hi ^ 1502;
  this.seedlo = lo ^ $intern_51;
}

defineClass(384, 1, {}, Random);
_.seedhi = 0;
_.seedlo = 0;
var twoToTheXMinus24, twoToTheXMinus48, uniqueSeed = 0;
var Ljava_util_Random_2_classLit = createForClass('java.util', 'Random', 384);
function $get_2(this$static, index_0){
  checkArrayElementIndex(index_0, this$static.arrayList.array.length);
  return $get_0(this$static.arrayList, index_0);
}

function checkArrayElementIndex(index_0, size_0){
  if (index_0 < 0 || index_0 >= size_0) {
    throw toJs(new ArrayIndexOutOfBoundsException);
  }
}

defineClass(365, 483, $intern_50);
_.addAtIndex = function add_13(index_0, o){
  checkArrayElementIndex(index_0, this.arrayList.array.length + 1);
  $add_8(this.arrayList, index_0, o);
}
;
_.add = function add_14(o){
  return $add_9(this.arrayList, o);
}
;
_.addAllAtIndex = function addAll_8(index_0, c){
  checkArrayElementIndex(index_0, this.arrayList.array.length + 1);
  return $addAll_0(this.arrayList, index_0, c);
}
;
_.addAll = function addAll_9(c){
  return $addAll_1(this.arrayList, c);
}
;
_.clear = function clear_15(){
  this.arrayList.array = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_0, 1, 0, 5, 1);
}
;
_.contains = function contains_11(elem){
  return $indexOf_2(this.arrayList, elem, 0) != -1;
}
;
_.containsAll = function containsAll_3(c){
  return $containsAll(this.arrayList, c);
}
;
_.getAtIndex = function get_11(index_0){
  return $get_2(this, index_0);
}
;
_.indexOf = function indexOf_3(elem){
  return $indexOf_2(this.arrayList, elem, 0);
}
;
_.isEmpty = function isEmpty_7(){
  return this.arrayList.array.length == 0;
}
;
_.iterator = function iterator_16(){
  return new ArrayList$1(this.arrayList);
}
;
_.lastIndexOf = function lastIndexOf_3(o){
  return $lastIndexOf_1(this.arrayList, o);
}
;
_.removeAtIndex = function remove_36(index_0){
  checkArrayElementIndex(index_0, this.arrayList.array.length);
  return $remove_6(this.arrayList, index_0);
}
;
_.removeAll = function removeAll_3(c){
  return $removeAll(this.arrayList, c);
}
;
_.removeRange = function removeRange_1(fromIndex, endIndex){
  $removeRange(this.arrayList, fromIndex, endIndex);
}
;
_.setAtIndex = function set_7(index_0, elem){
  checkArrayElementIndex(index_0, this.arrayList.array.length);
  return $set_0(this.arrayList, index_0, elem);
}
;
_.size = function size_16(){
  return this.arrayList.array.length;
}
;
_.subList = function subList_2(fromIndex, toIndex){
  return new AbstractList$SubList(this.arrayList, fromIndex, toIndex);
}
;
_.toArray = function toArray_11(){
  return $toArray(this.arrayList);
}
;
_.toArray_0 = function toArray_12(a){
  return $toArray_0(this.arrayList, a);
}
;
_.toString_0 = function toString_34(){
  return $toString_3(this.arrayList);
}
;
var Ljava_util_Vector_2_classLit = createForClass('java.util', 'Vector', 365);
function $peek(this$static){
  var sz;
  sz = this$static.arrayList.array.length;
  if (sz > 0) {
    return checkArrayElementIndex(sz - 1, this$static.arrayList.array.length) , $get_0(this$static.arrayList, sz - 1);
  }
   else {
    throw toJs(new EmptyStackException);
  }
}

function $push_0(this$static, o){
  $add_9(this$static.arrayList, o);
  return o;
}

function Stack(){
  this.arrayList = new ArrayList;
}

defineClass(366, 365, $intern_50, Stack);
var Ljava_util_Stack_2_classLit = createForClass('java.util', 'Stack', 366);
function $add_11(this$static, newElement){
  !this$static.builder?(this$static.builder = new StringBuilder_0(this$static.prefix)):$append_1(this$static.builder, this$static.delimiter);
  $append_0(this$static.builder, newElement);
  return this$static;
}

function StringJoiner(prefix, suffix){
  this.delimiter = ', ';
  this.prefix = prefix;
  this.suffix = suffix;
  this.emptyValue = this.prefix + ('' + this.suffix);
}

defineClass(162, 1, {}, StringJoiner);
_.toString_0 = function toString_35(){
  return !this.builder?this.emptyValue:this.suffix.length == 0?this.builder.string:this.builder.string + ('' + this.suffix);
}
;
var Ljava_util_StringJoiner_2_classLit = createForClass('java.util', 'StringJoiner', 162);
function $clinit_Level(){
  $clinit_Level = emptyMethod;
  ALL = new Level$LevelAll;
  CONFIG = new Level$LevelConfig;
  FINE = new Level$LevelFine;
  FINER = new Level$LevelFiner;
  FINEST = new Level$LevelFinest;
  INFO = new Level$LevelInfo;
  OFF = new Level$LevelOff;
  SEVERE = new Level$LevelSevere;
  WARNING = new Level$LevelWarning;
}

function parse_0(name_0){
  $clinit_Level();
  var value_0;
  value_0 = $toUpperCase(name_0, ($clinit_Locale() , ROOT));
  switch (value_0) {
    case 'ALL':
      return ALL;
    case 'CONFIG':
      return CONFIG;
    case 'FINE':
      return FINE;
    case 'FINER':
      return FINER;
    case 'FINEST':
      return FINEST;
    case 'INFO':
      return INFO;
    case 'OFF':
      return OFF;
    case 'SEVERE':
      return SEVERE;
    case 'WARNING':
      return WARNING;
    default:throw toJs(new IllegalArgumentException_0('Invalid level "' + name_0 + '"'));
  }
}

defineClass(482, 1, $intern_11);
_.getName = function getName_0(){
  return 'DUMMY';
}
;
_.intValue = function intValue(){
  return -1;
}
;
_.toString_0 = function toString_36(){
  return this.getName();
}
;
var ALL, CONFIG, FINE, FINER, FINEST, INFO, OFF, SEVERE, WARNING;
var Ljava_util_logging_Level_2_classLit = createForClass('java.util.logging', 'Level', 482);
function Level$LevelAll(){
}

defineClass(262, 482, $intern_11, Level$LevelAll);
_.getName = function getName_1(){
  return 'ALL';
}
;
_.intValue = function intValue_0(){
  return $intern_2;
}
;
var Ljava_util_logging_Level$LevelAll_2_classLit = createForClass('java.util.logging', 'Level/LevelAll', 262);
function Level$LevelConfig(){
}

defineClass(263, 482, $intern_11, Level$LevelConfig);
_.getName = function getName_2(){
  return 'CONFIG';
}
;
_.intValue = function intValue_1(){
  return 700;
}
;
var Ljava_util_logging_Level$LevelConfig_2_classLit = createForClass('java.util.logging', 'Level/LevelConfig', 263);
function Level$LevelFine(){
}

defineClass(264, 482, $intern_11, Level$LevelFine);
_.getName = function getName_3(){
  return 'FINE';
}
;
_.intValue = function intValue_2(){
  return 500;
}
;
var Ljava_util_logging_Level$LevelFine_2_classLit = createForClass('java.util.logging', 'Level/LevelFine', 264);
function Level$LevelFiner(){
}

defineClass(265, 482, $intern_11, Level$LevelFiner);
_.getName = function getName_4(){
  return 'FINER';
}
;
_.intValue = function intValue_3(){
  return 400;
}
;
var Ljava_util_logging_Level$LevelFiner_2_classLit = createForClass('java.util.logging', 'Level/LevelFiner', 265);
function Level$LevelFinest(){
}

defineClass(266, 482, $intern_11, Level$LevelFinest);
_.getName = function getName_5(){
  return 'FINEST';
}
;
_.intValue = function intValue_4(){
  return 300;
}
;
var Ljava_util_logging_Level$LevelFinest_2_classLit = createForClass('java.util.logging', 'Level/LevelFinest', 266);
function Level$LevelInfo(){
}

defineClass(267, 482, $intern_11, Level$LevelInfo);
_.getName = function getName_6(){
  return 'INFO';
}
;
_.intValue = function intValue_5(){
  return 800;
}
;
var Ljava_util_logging_Level$LevelInfo_2_classLit = createForClass('java.util.logging', 'Level/LevelInfo', 267);
function Level$LevelOff(){
}

defineClass(268, 482, $intern_11, Level$LevelOff);
_.getName = function getName_7(){
  return 'OFF';
}
;
_.intValue = function intValue_6(){
  return $intern_1;
}
;
var Ljava_util_logging_Level$LevelOff_2_classLit = createForClass('java.util.logging', 'Level/LevelOff', 268);
function Level$LevelSevere(){
}

defineClass(269, 482, $intern_11, Level$LevelSevere);
_.getName = function getName_8(){
  return 'SEVERE';
}
;
_.intValue = function intValue_7(){
  return $intern_21;
}
;
var Ljava_util_logging_Level$LevelSevere_2_classLit = createForClass('java.util.logging', 'Level/LevelSevere', 269);
function Level$LevelWarning(){
}

defineClass(270, 482, $intern_11, Level$LevelWarning);
_.getName = function getName_9(){
  return 'WARNING';
}
;
_.intValue = function intValue_8(){
  return 900;
}
;
var Ljava_util_logging_Level$LevelWarning_2_classLit = createForClass('java.util.logging', 'Level/LevelWarning', 270);
function $addLoggerImpl(this$static, logger){
  $putStringValue(this$static.loggerMap, ($clinit_Logger() , LOGGING_OFF)?null:logger.name_0, logger);
}

function $ensureLogger(this$static, name_0){
  var logger, newLogger, name_1, parentName;
  logger = castTo($getStringValue(this$static.loggerMap, name_0), 89);
  if (!logger) {
    newLogger = new Logger(name_0);
    name_1 = ($clinit_Logger() , LOGGING_OFF)?null:newLogger.name_0;
    parentName = $substring_0(name_1, 0, $wnd.Math.max(0, $lastIndexOf(name_1, fromCodePoint(46))));
    $setParent_0(newLogger, $ensureLogger(this$static, parentName));
    $putStringValue(this$static.loggerMap, LOGGING_OFF?null:newLogger.name_0, newLogger);
    return newLogger;
  }
  return logger;
}

function LogManager(){
  this.loggerMap = new HashMap;
}

function getLogManager(){
  var rootLogger;
  if (!singleton_0) {
    singleton_0 = new LogManager;
    rootLogger = new Logger('');
    $setLevel_0(rootLogger, ($clinit_Level() , INFO));
    $addLoggerImpl(singleton_0, rootLogger);
  }
  return singleton_0;
}

defineClass(261, 1, {}, LogManager);
var singleton_0;
var Ljava_util_logging_LogManager_2_classLit = createForClass('java.util.logging', 'LogManager', 261);
function $setLoggerName(this$static, newName){
  this$static.loggerName = newName;
}

function LogRecord(level, msg){
  this.level = level;
  this.msg = msg;
  this.millis = ($clinit_System() , fromDouble_0(Date.now()));
}

defineClass(395, 1, $intern_11, LogRecord);
_.loggerName = '';
_.millis = 0;
_.thrown = null;
var Ljava_util_logging_LogRecord_2_classLit = createForClass('java.util.logging', 'LogRecord', 395);
function $clinit_Logger(){
  $clinit_Logger = emptyMethod;
  LOGGING_OFF = false;
  ALL_ENABLED = true;
  INFO_ENABLED = true;
  WARNING_ENABLED = true;
  SEVERE_ENABLED = true;
}

function $actuallyLog(this$static, record){
  var handler, handler$array, handler$array0, handler$index, handler$index0, handler$max, handler$max0, logger;
  for (handler$array0 = $getHandlers(this$static) , handler$index0 = 0 , handler$max0 = handler$array0.length; handler$index0 < handler$max0; ++handler$index0) {
    handler = handler$array0[handler$index0];
    handler.publish(record);
  }
  logger = !LOGGING_OFF && this$static.useParentHandlers?LOGGING_OFF?null:this$static.parent_0:null;
  while (logger) {
    for (handler$array = $getHandlers(logger) , handler$index = 0 , handler$max = handler$array.length; handler$index < handler$max; ++handler$index) {
      handler = handler$array[handler$index];
      handler.publish(record);
    }
    logger = !LOGGING_OFF && logger.useParentHandlers?LOGGING_OFF?null:logger.parent_0:null;
  }
}

function $addHandler_0(this$static, handler){
  if (LOGGING_OFF) {
    return;
  }
  $add_9(this$static.handlers, handler);
}

function $getEffectiveLevel(this$static){
  var effectiveLevel, logger;
  if (this$static.level) {
    return this$static.level;
  }
  logger = LOGGING_OFF?null:this$static.parent_0;
  while (logger) {
    effectiveLevel = LOGGING_OFF?null:logger.level;
    if (effectiveLevel) {
      return effectiveLevel;
    }
    logger = LOGGING_OFF?null:logger.parent_0;
  }
  return $clinit_Level() , INFO;
}

function $getHandlers(this$static){
  if (LOGGING_OFF) {
    return initUnidimensionalArray(Ljava_util_logging_Handler_2_classLit, $intern_53, 90, 0, 0, 1);
  }
  return castTo($toArray_0(this$static.handlers, initUnidimensionalArray(Ljava_util_logging_Handler_2_classLit, $intern_53, 90, this$static.handlers.array.length, 0, 1)), 198);
}

function $info(this$static){
  if (!INFO_ENABLED) {
    return;
  }
  $log(this$static, ($clinit_Level() , INFO), '$define', null);
}

function $log(this$static, level, msg, thrown){
  var record;
  (ALL_ENABLED?level.intValue() >= $getEffectiveLevel(this$static).intValue():INFO_ENABLED?level.intValue() >= ($clinit_Level() , 800):WARNING_ENABLED?level.intValue() >= ($clinit_Level() , 900):SEVERE_ENABLED && level.intValue() >= ($clinit_Level() , $intern_21)) && (record = new LogRecord(level, msg) , record.thrown = thrown , $setLoggerName(record, LOGGING_OFF?null:this$static.name_0) , $actuallyLog(this$static, record) , undefined);
}

function $setLevel_0(this$static, newLevel){
  if (LOGGING_OFF) {
    return;
  }
  this$static.level = newLevel;
}

function $setParent_0(this$static, newParent){
  if (LOGGING_OFF) {
    return;
  }
  !!newParent && (this$static.parent_0 = newParent);
}

function $setUseParentHandlers(this$static){
  if (LOGGING_OFF) {
    return;
  }
  this$static.useParentHandlers = false;
}

function Logger(name_0){
  $clinit_Logger();
  if (LOGGING_OFF) {
    return;
  }
  this.name_0 = name_0;
  this.useParentHandlers = true;
  this.handlers = new ArrayList;
}

function getLogger(name_0){
  $clinit_Logger();
  if (LOGGING_OFF) {
    return new Logger(null);
  }
  return $ensureLogger(getLogManager(), name_0);
}

defineClass(89, 1, {89:1}, Logger);
_.useParentHandlers = false;
var ALL_ENABLED = false, INFO_ENABLED = false, LOGGING_OFF = false, SEVERE_ENABLED = false, WARNING_ENABLED = false;
var Ljava_util_logging_Logger_2_classLit = createForClass('java.util.logging', 'Logger', 89);
function clone(array, toIndex){
  var result;
  result = array.slice(0, toIndex);
  return stampJavaTypeInfo_0(result, array);
}

function copy_0(src_0, srcOfs, dest, destOfs, len, overwrite){
  var batchEnd, batchStart, destArray, end, spliceArgs;
  if (maskUndefined(src_0) === maskUndefined(dest)) {
    src_0 = src_0.slice(srcOfs, srcOfs + len);
    srcOfs = 0;
  }
  destArray = dest;
  for (batchStart = srcOfs , end = srcOfs + len; batchStart < end;) {
    batchEnd = $wnd.Math.min(batchStart + 10000, end);
    len = batchEnd - batchStart;
    spliceArgs = src_0.slice(batchStart, batchEnd);
    spliceArgs.splice(0, 0, destOfs, overwrite?len:0);
    Array.prototype.splice.apply(destArray, spliceArgs);
    batchStart = batchEnd;
    destOfs += len;
  }
}

function insertTo(array, index_0, value_0){
  array.splice(index_0, 0, value_0);
}

function insertTo_0(array, index_0, values){
  copy_0(values, 0, array, index_0, values.length, false);
}

function removeFrom(array, index_0, deleteCount){
  array.splice(index_0, deleteCount);
}

defineClass(554, 1, {});
function stampJavaTypeInfo_1(array, referenceType){
  return stampJavaTypeInfo_0(array, referenceType);
}

defineClass(501, 1, {});
var Ljavaemul_internal_ConsoleLogger_2_classLit = createForClass('javaemul.internal', 'ConsoleLogger', 501);
function $clinit_EmulatedCharset(){
  $clinit_EmulatedCharset = emptyMethod;
  new EmulatedCharset$UtfCharset;
  new EmulatedCharset$LatinCharset('ISO-LATIN-1');
  new EmulatedCharset$LatinCharset('ISO-8859-1');
}

function EmulatedCharset(name_0){
  this.name_0 = name_0;
}

defineClass(163, 62, $intern_47);
var Ljavaemul_internal_EmulatedCharset_2_classLit = createForClass('javaemul.internal', 'EmulatedCharset', 163);
function EmulatedCharset$LatinCharset(name_0){
  EmulatedCharset.call(this, name_0);
}

defineClass(164, 163, $intern_47, EmulatedCharset$LatinCharset);
var Ljavaemul_internal_EmulatedCharset$LatinCharset_2_classLit = createForClass('javaemul.internal', 'EmulatedCharset/LatinCharset', 164);
function $decodeString(bytes, len){
  var b, ch_0, charCount, chars, count, i, i0, number, outIdx;
  charCount = 0;
  for (i0 = 0; i0 < len;) {
    ++charCount;
    ch_0 = bytes[i0];
    if ((ch_0 & 192) == 128) {
      throw toJs(new IllegalArgumentException_0('Invalid UTF8 sequence'));
    }
     else if ((ch_0 & 128) == 0) {
      ++i0;
    }
     else if ((ch_0 & 224) == 192) {
      i0 += 2;
    }
     else if ((ch_0 & 240) == 224) {
      i0 += 3;
    }
     else if ((ch_0 & 248) == 240) {
      i0 += 4;
    }
     else {
      throw toJs(new IllegalArgumentException_0('Invalid UTF8 sequence'));
    }
    if (i0 > len) {
      throw toJs(new IndexOutOfBoundsException_0('Invalid UTF8 sequence'));
    }
  }
  chars = initUnidimensionalArray(C_classLit, $intern_11, 18, charCount, 15, 1);
  outIdx = 0;
  count = 0;
  for (i = 0; i < len;) {
    ch_0 = bytes[i++];
    if ((ch_0 & 128) == 0) {
      count = 1;
      ch_0 &= 127;
    }
     else if ((ch_0 & 224) == 192) {
      count = 2;
      ch_0 &= 31;
    }
     else if ((ch_0 & 240) == 224) {
      count = 3;
      ch_0 &= 15;
    }
     else if ((ch_0 & 248) == 240) {
      count = 4;
      ch_0 &= 7;
    }
     else if ((ch_0 & 252) == 248) {
      count = 5;
      ch_0 &= 3;
    }
    while (--count > 0) {
      b = bytes[i++];
      if ((b & 192) != 128) {
        throw toJs(new IllegalArgumentException_0('Invalid UTF8 sequence at ' + (i - 1) + ', byte=' + (number = b >>> 0 , number.toString(16))));
      }
      ch_0 = ch_0 << 6 | b & 63;
    }
    outIdx += toChars(ch_0, chars, outIdx);
  }
  return chars;
}

function EmulatedCharset$UtfCharset(){
  EmulatedCharset.call(this, 'UTF-8');
}

defineClass(239, 163, $intern_47, EmulatedCharset$UtfCharset);
var Ljavaemul_internal_EmulatedCharset$UtfCharset_2_classLit = createForClass('javaemul.internal', 'EmulatedCharset/UtfCharset', 239);
var C_classLit = createForPrimitive('char', 'C');
var I_classLit = createForPrimitive('int', 'I');
var J_classLit = createForPrimitive('long', 'J');
var B_classLit = createForPrimitive('byte', 'B');
var D_classLit = createForPrimitive('double', 'D');
var F_classLit = createForPrimitive('float', 'F');
$clinit_ComponentFactory();
_ = provide('appinventor.ComponentFactory', ComponentFactory);
_.create = create_2;
_.isSupported = isSupported;
_.typeName = typeName;
$clinit_EventDispatcher();
_ = provide('appinventor.EventDispatcher');
_.dispatchEvent = dispatchEvent_0;
_.dispatchFallibleEvent = dispatchFallibleEvent;
_.makeFullEventName = makeFullEventName;
_.registerEventForDelegation = registerEventForDelegation;
_.removeDispatchDelegate = removeDispatchDelegate;
_.unregisterAllEventsForDelegation = unregisterAllEventsForDelegation;
_.unregisterEventForDelegation = unregisterEventForDelegation;
$clinit_Screen1();
_ = provide('appinventor.Screen1', Screen1);
_.getActiveForm = getActiveForm;
_ = provide('com.google.appinventor.components.runtime.Clock');
_.AddDays = AddDays;
_.AddDuration = AddDuration;
_.AddHours = AddHours;
_.AddMinutes = AddMinutes;
_.AddMonths = AddMonths;
_.AddSeconds = AddSeconds;
_.AddWeeks = AddWeeks;
_.AddYears = AddYears;
_.DayOfMonth = DayOfMonth;
_.Duration = Duration;
_.DurationToDays = DurationToDays;
_.DurationToHours = DurationToHours;
_.DurationToMinutes = DurationToMinutes;
_.DurationToSeconds = DurationToSeconds;
_.DurationToWeeks = DurationToWeeks;
_.FormatDate = FormatDate;
_.FormatDateTime = FormatDateTime;
_.FormatTime = FormatTime;
_.GetMillis = GetMillis;
_.Hour = Hour;
_.MakeInstant = MakeInstant;
_.MakeInstantFromMillis = MakeInstantFromMillis;
_.Minute = Minute;
_.Month = Month;
_.MonthName = MonthName;
_.Now = Now;
_.Second = Second;
_.SystemTime = SystemTime;
_.Weekday = Weekday;
_.WeekdayName = WeekdayName;
_.Year = Year;
_ = provide('com.google.common.base.ExtraObjectsMethodsForWeb');
_.equal = equal;
_ = provide('com.google.common.base.Platform');
_.stringIsNullOrEmpty = stringIsNullOrEmpty;
$clinit_Boolean();
_ = provide('java.lang.Boolean');
_.$isInstance = $isInstance;
_ = provide('java.lang.CharSequence');
_.$isInstance = $isInstance_0;
_ = provide('java.lang.Comparable');
_.$isInstance = $isInstance_1;
_ = provide('java.lang.Double');
_.$isInstance = $isInstance_3;
_ = provide('java.lang.Number');
_.$isInstance = $isInstance_2;
_ = provide('java.lang.String');
_.$isInstance = $isInstance_4;
_ = provide('java.lang.Throwable');
_.of = of;
var $entry = ($clinit_Impl() , entry_0);
var gwtOnLoad = gwtOnLoad = gwtOnLoad_0;
addInitFunctions(init);
setGwtProperty('permProps', [[['locale', 'default'], ['user.agent', 'gecko1_8']], [['locale', 'default'], ['user.agent', 'safari']]]);
$sendStats('moduleStartup', 'moduleEvalEnd');
gwtOnLoad(__gwtModuleFunction.__errFn, __gwtModuleFunction.__moduleName, __gwtModuleFunction.__moduleBase, __gwtModuleFunction.__softPermutationId,__gwtModuleFunction.__computePropValue);
$sendStats('moduleStartup', 'end');
$gwt && $gwt.permProps && __gwtModuleFunction.__moduleStartupDone($gwt.permProps);
//# sourceURL=webemu-0.js

