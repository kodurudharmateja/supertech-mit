<%@page import="javax.servlet.http.HttpServletRequest"%>
<%@page import="com.google.appinventor.server.flags.Flag"%>
<%@page import="com.google.appinventor.server.util.UriBuilder"%>
<%@page contentType="text/html" pageEncoding="UTF-8" session="false" %>
<%@page import="org.apache.commons.lang3.StringEscapeUtils"%>
<!doctype html>
<%
   String error = StringEscapeUtils.escapeHtml4(request.getParameter("error"));
   String locale = StringEscapeUtils.escapeHtml4(request.getParameter("locale"));
   String redirect = StringEscapeUtils.escapeHtml4(request.getParameter("redirect"));
   String repo = StringEscapeUtils.escapeHtml4((String) request.getAttribute("repo"));
   String autoload = StringEscapeUtils.escapeHtml4((String) request.getAttribute("autoload"));
   String galleryId = StringEscapeUtils.escapeHtml4((String) request.getAttribute("galleryId"));
   boolean useGoogle = Flag.createFlag("auth.usegoogle", false).get();
   String googleClientId = Flag.createFlag("auth.googleclientid", "").get();
   boolean anonOK = Flag.createFlag("auth.useanon", false).get();
   boolean showLogin = Flag.createFlag("auth.showlogin", true).get();
   String newGalleryId = StringEscapeUtils.escapeHtml4(request.getParameter("ng"));
   String uiPreference = StringEscapeUtils.escapeHtml4(request.getParameter("ui"));
   if (locale == null) {
       locale = "en";
   }

%>
<html>
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <meta HTTP-EQUIV="pragma" CONTENT="no-cache"/>
    <meta HTTP-EQUIV="Cache-Control" CONTENT="no-cache, must-revalidate"/>
    <meta HTTP-EQUIV="expires" CONTENT="0"/>
    <meta name="google-signin-scope" content="profile email">
    <meta name="google-signin-client_id" content="<%= googleClientId %>">
    <script src="https://apis.google.com/js/platform.js" async defer></script>


    <title>AppLab</title>
    <link rel="icon" href="/favicon.ico">
    <link rel="stylesheet" href="/static/css/fonts.css">
<% if (useGoogle) { %>
    <script src="//ajax.googleapis.com/ajax/libs/jquery/1.8.2/jquery.min.js"></script>
    <script language=javascript>
     var initialized = false;
     function onSignIn(googleUser) {
         console.log('onSignIn called, initialized = ' + initialized);
         if (!initialized) {
             // ignore onSignIn if we haven't completed the signout below
             // the idea here is to make sure when we visit this page (login)
             // that people get a login dialog and don't just immediately get
             // logged in because they still have authentication cookies in
             // Google Land
             return;
         }
         var profile = googleUser.getBasicProfile();
         /* console.log("ID: " + profile.getId()); // Don't send this directly to your server!
          * console.log('Full Name: ' + profile.getName());
          * console.log('Given Name: ' + profile.getGivenName());
          * console.log('Family Name: ' + profile.getFamilyName());
          * console.log("Image URL: " + profile.getImageUrl());
          * console.log("Email: " + profile.getEmail());*/
         // The ID token you need to pass to your backend:
         var id_token = googleUser.getAuthResponse().id_token;
         /* console.log("ID Token: " + id_token);*/
         xhr = new XMLHttpRequest();
         xhr.open('POST', '/login/');
         xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
         xhr.onreadystatechange = function() {
             if (this.readyState != 4) return;
             if (this.status == 200) {
                 // login OK, reload to the index page
                 window.location = "<%= new UriBuilder("/")
                                               .add("locale", locale)
                                               .add("repo", repo)
                                               .add("ng", newGalleryId)
                                               .add("galleryId", galleryId).build() %>";
             } else {
                 window.alert("Login Incorrect");
             }
         };
         xhr.send('idtoken=' + id_token);
    };
    function signOut() {
      gapi.auth2.init().then(function() {
        var auth2 = gapi.auth2.getAuthInstance();
        if (auth2.isSignedIn.get()) {
          auth2.signOut().then(function () {
            initialized = true;
            console.log('User signed out.');
          });
        } else {
          initialized = true;
          console.log("User wasn't logged in");
     }
     });
     };
     window.onload = function() {
         signOut();
     };
    </script>
<% } %>
  <style type="text/css">
    body {
      margin: 0;
      padding: 40px 16px;
      min-height: 100vh;
      box-sizing: border-box;
      background: radial-gradient(60% 50% at 85% 15%, rgba(75, 163, 232, 0.14), transparent 70%),
          radial-gradient(50% 45% at 10% 90%, rgba(240, 160, 48, 0.14), transparent 70%), #fafaf8;
      color: #1c2a3a;
      font-family: Poppins, system-ui, sans-serif;
    }
    .st-card {
      box-sizing: border-box;
      max-width: 620px;
      margin: 0 auto;
      padding: 32px 24px;
      background: #fff;
      border: 1px solid rgba(28, 42, 58, 0.08);
      border-radius: 24px;
      box-shadow: 0 12px 40px rgba(28, 42, 58, 0.1);
    }
    .st-logo {
      display: block;
      width: 170px;
      max-width: 100%;
      margin: 0 auto 8px;
    }
    .st-card h1 {
      font-size: 24px;
      font-weight: 600;
    }
    .st-card input[type=text], .st-card input[type=password] {
      padding: 8px;
      border: 1px solid #c5ccd4;
      border-radius: 10px;
      color: inherit;
      font: 400 15px Poppins, system-ui, sans-serif;
    }
    .st-card input[name=email], .st-card input[name=password] {
      box-sizing: border-box;
      width: min(360px, 60vw);
    }
    .st-code {
      padding: 20px 12px;
      border: 1px solid rgba(28, 42, 58, 0.1);
      border-radius: 16px;
      background: #fafaf8;
    }
    .st-code input[type=text] {
      width: 60px;
      margin: 8px 2px 0;
      text-align: center;
      text-transform: uppercase;
    }
    .st-card input[type=submit].st-second {
      border: 1px solid rgba(28, 42, 58, 0.15);
      background: #fff;
    }
    .st-card input[type=submit].st-second:hover {
      background: #e6f2fc;
    }
    .st-card input:focus-visible {
      outline: 2px solid #4ba3e8;
      outline-offset: 1px;
    }
    .st-card input[type=submit] {
      padding: 10px 22px;
      border: 0;
      border-radius: 999px;
      background: #f0a030;
      color: #1c2a3a;
      font: 600 16px Poppins, system-ui, sans-serif !important;
      cursor: pointer;
    }
    .st-card input[type=submit]:hover {
      background: #d98e20;
    }
    .st-card a {
      color: #1f74b8;
    }
    #customBtn {
      display: inline-block;
      background: #4285f4;
      color: white;
      width: 190px;
      border-radius: 5px;
      white-space: nowrap;
    }
    #customBtn:hover {
      cursor: pointer;
    }
    span.label {
      font-weight: bold;
    }
    span.icon {
      background: url('/images/g-normal.png') transparent 5px 50% no-repeat;
      display: inline-block;
      vertical-align: middle;
      width: 42px;
      height: 42px;
      border-right: #2265d4 1px solid;
    }
    span.buttonText {
      display: inline-block;
      vertical-align: middle;
      padding-left: 42px;
      padding-right: 42px;
      font-size: 14px;
      font-weight: bold;
      font-family: Poppins, sans-serif;
    }
  </style>
  </head>
<body>
<main class="st-card">
  <img class="st-logo" src="/static/images/applab-logo.png" alt="AppLab">
  <center>
    <h1>${pleaselogin}</h1>
  </center>
<% if (error != null) {
out.println("<center><font color=red><b>" + error + "</b></font></center><br/>");
   } %>
<% if (showLogin) { %>
<form method=POST action="/login">
<center><table>
<tr><td>${emailAddressLabel}</td><td><input type=text name=email value="" size="35"></td></tr>
<tr><td></td></td>
<tr><td>${passwordLabel}</td><td><input type=password name=password value="" size="35"></td></tr>
</table></center>
<% if (locale != null && !locale.equals("")) {
   %>
<input type=hidden name=locale value="<%= locale %>">
<% }
   if (repo != null && !repo.equals("")) {
   %>
<input type=hidden name=repo value="<%= repo %>">
<% }
   if (autoload != null && !autoload.equals("")) {
   %>
<input type=hidden name=autoload value="<%= autoload %>">
<% }
   if (galleryId != null && !galleryId.equals("")) {
   %>
<input type=hidden name=galleryId value="<%= galleryId %>">
<% }
   if (newGalleryId != null && !newGalleryId.equals("")) {
   %>
<input type=hidden name=ng value="<%= newGalleryId %>">
<% }
   if (uiPreference != null && !uiPreference.equals("")) {
   %>
<input type=hidden name=ui value="<%= uiPreference %>">
<% } %>
<% if (redirect != null && !redirect.equals("")) {
   %>
<input type=hidden name=redirect value="<%= redirect %>">
<% } %>
<p></p>
<center><input type=Submit value="${login}" style="font-size: 300%;"></center>
</form>
<p></p>
<center><p><a href="<%= new UriBuilder("/login/sendlink")
                              .add("locale", locale).build() %>"  style="text-decoration:none;">${passwordclickhereLabel}</a></p></center>
<% } %> <!-- End of showLogin block -->
<% if (anonOK) { %>
<center>
<center>
<form method=POST action="/login">
<input type=hidden name=noaccount value=true>
<input type=submit class="st-second" value="Continue Without An Account">
</form>
</center>
<p>or</p>
<div class="st-code">
<form method=POST action="/login">
<input type=hidden name=revisit value=true>
Your Revisit Code:<br/><input type=text name=A value="" size=6 maxlength=6>-<input type=text name=B value="" size=6 maxlength=6>-<input type=text name=C size=6 maxlength=6 value="">-
<input type=text name=D size=6 maxlength=6 value=""><br/><br/>
<input type=submit class="st-second" value="Enter with Revisit Code">
</form>
</div>
</center>
<% } %>
<% if (useGoogle) { %>
<br/><br/>
<center>
    <div class="g-signin2" data-onsuccess="onSignIn" data-theme="dark"></div>
    <br/>
</center>
<%    } %>
<footer>
<center><a href="<%= new UriBuilder("/login")
                           .add("locale", "zh_CN")
                           .add("repo", repo)
                           .add("autoload", autoload)
                           .add("galleryId", galleryId)
                           .add("ng", newGalleryId)
                           .add("ui", uiPreference)
                           .add("redirect", redirect).build() %>"  style="text-decoration:none;" >中文</a>&nbsp;
<a href="<%= new UriBuilder("/login")
                           .add("locale", "pt")
                           .add("repo", repo)
                           .add("autoload", autoload)
                           .add("galleryId", galleryId)
                           .add("ng", newGalleryId)
                           .add("ui", uiPreference)
                           .add("redirect", redirect).build() %>"  style="text-decoration:none;" >Português</a>&nbsp;
<a href="<%= new UriBuilder("/login")
                   .add("locale", "en")
                   .add("repo", repo)
                   .add("autoload", autoload)
                   .add("galleryId", galleryId)
                   .add("ng", newGalleryId)
                   .add("ui", uiPreference)
                   .add("redirect", redirect).build() %>"  style="text-decoration:none;" >English</a></center>
<p></p>

<p style="text-align: center; clear:both;"><a rel="license" href="http://creativecommons.org/licenses/by-sa/3.0/"
                                                 target="_blank"><img alt="Creative Commons License" src="/static/images/cc3.png"></a> <br>
  <a rel="license" href="http://creativecommons.org/licenses/by-sa/3.0/" target="_blank"></a></p>
</footer>
</main>
</body></html>
