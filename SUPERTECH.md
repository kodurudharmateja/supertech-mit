# Supertech

Supertech is a visual app builder based on
[MIT App Inventor](https://github.com/mit-cml/appinventor-sources), commit
`8e290f995744feb9376d7d5d23eb58d32af5f309`.

MIT App Inventor is Copyright Google Inc. and the Massachusetts Institute of
Technology, released under the Apache License, Version 2.0 (see `LICENSE`).
Supertech is not affiliated with or endorsed by MIT.

## What was changed from the original

- The product name in the editor, sign-in page, emails and help text, in every language.
- The logo, icon and favicon, and the look of the sign-in page.
- The colors of the editor.
- The About box, which now credits MIT App Inventor.
- "Test in Web (BETA)" in the Connect menu is switched on and has a page behind it.

The copyright headers, license files and the "Invented with MIT App Inventor"
credit in the About screen of built apps are unchanged.

## Still provided by MIT

- The Companion phone app used for live testing, and the server that pairs it.
- The tutorials and help pages that the menus link to.

## Test in Web

The menu item is part of MIT's released code. It appears when `web.emulator.url` is
set in `jettybase/appinventor.ini.sample`. MIT has not released the page that its own site opens, so
`appinventor/webruntime` is a different one. It starts from an unfinished public draft
by Jessica Luu and Evan Patton
([pull request 3671](https://github.com/mit-cml/appinventor-sources/pull/3671)), which
MIT has not merged. Supertech adds the code that runs the blocks: `yail-host.scm`,
`yail-core.scm` (taken from the Android `runtime.scm`) and most of `index.html`.

It can run these components: Button, ChatBot, CheckBox, Clock, Image, ImageBot, Label,
ListPicker, ListView, Notifier, PasswordTextBox, Player, Sound, SpeechRecognizer,
TextToSpeech and TextBox. Some of their properties are missing.

It cannot yet run other components (including layouts, Canvas and sensors), apps with
several screens, matrix blocks or extensions.

The compiled page is in `appinventor/webruntime/dist`. To change it, install
[Gambit Scheme](https://gambitscheme.org/) 4.9.7 and run `ant` in
`appinventor/webruntime`.

## Run it on Windows

After the installs, allow about 30 minutes for the first setup.

### 1. Install these first

- Git
- Java JDK 17 (the JDK, not the JRE). Set `JAVA_HOME` to its folder.
- Apache Ant 1.10. Add its `bin` folder to PATH.
- PostgreSQL 18, in its default folder and on its default port, 5432. Remember the
  password you choose during the install.

Open a new PowerShell window and check that each of these prints a version or a folder:

```powershell
git --version
ant -version
echo $env:JAVA_HOME
```

### 2. Download the code

```powershell
git clone -c core.longpaths=true https://github.com/kodurudharmateja/supertech-mit C:\supertech
```

### 3. Create the database (once)

Each command asks for your PostgreSQL password. If you installed another version, change
`18` in the path.

```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE USER appinventor PASSWORD 'appinventor'"
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE appinventor_db OWNER appinventor"
```

### 4. Build (once)

```powershell
cd C:\supertech\appinventor
ant MakeAuthKey
ant noplay
```

The last command takes about 5 to 10 minutes and must end with `BUILD SUCCESSFUL`.

### 5. Start

```powershell
cd C:\supertech
powershell -ExecutionPolicy Bypass -File run-supertech.ps1
```

Wait for "Supertech is running", then open http://127.0.0.1:8889 and choose
**Continue Without An Account**.

"Test in Web" (in the Connect menu) opens in a pop-up window, so allow pop-ups for this page.

### 6. Stop

```powershell
powershell -ExecutionPolicy Bypass -File run-supertech.ps1 -Stop
```

### If something goes wrong

- **"Port ... is already in use"**: another program uses that port. Close it and start again.
- **"Could not open the appinventor_db database"**: PostgreSQL isn't running, or step 3 didn't finish.
- **"Not built yet"**: step 4 didn't finish.
- **The editor did not answer**: look at the logs in `C:\supertech\appinventor\build\supertech-logs`.

## Run it on Linux or macOS

You need a Java 11 or 17 JDK, Apache Ant 1.10 and PostgreSQL.

1. Create the database (once):

   ```
   psql -U postgres -c "CREATE USER appinventor PASSWORD 'appinventor'"
   psql -U postgres -c "CREATE DATABASE appinventor_db OWNER appinventor"
   ```

2. Create a key (once), from the `appinventor` folder:

   ```
   ant MakeAuthKey
   ```

3. Build and start the editor, from the `appinventor` folder:

   ```
   ant devserver
   ```

4. To build APK files, also run this in a second terminal:

   ```
   ant RunLocalBuildServer
   ```

5. To use Test in Web, also run this in a third terminal:

   ```
   ant RunWebEmulator
   ```

6. Open http://localhost:8888

Supertech uses the same ports and the same database name as a local copy of MIT App
Inventor. Stop the other copy before you start this one. To keep their projects apart,
create a second database and set its name in `jettybase/appinventor.ini.sample` (`jdbc.url`).

## Before you put it on a public server

The database password and the secrets in `jettybase/appinventor.ini.sample` are
development defaults. Change them before putting this on a public server. Also review
`DownloadServlet`: like the original, it lets any website read a signed-in user's project
files.
