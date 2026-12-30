# Starts AppLab next to any other local copy of App Inventor.
#
#   powershell -ExecutionPolicy Bypass -File run-applab.ps1          start
#   powershell -ExecutionPolicy Bypass -File run-applab.ps1 -Stop    stop
#
# It uses its own ports and its own schema ("supertech") in appinventor_db, so accounts
# and projects stay separate from the other copy. All servers' logs are in
# appinventor\build\supertech-logs. After changing the source, run "ant noplay" in the
# appinventor folder, then stop and start again.
param(
  [switch]$Stop,
  [int]$Port = 8889,
  [int]$BuildPort = 9991,
  [int]$WebPort = 8000
)
$ErrorActionPreference = 'Stop'

# The "supertech" schema and build folders keep the old product name on purpose: they hold
# the existing accounts, projects and session key.

$src = Join-Path $PSScriptRoot 'appinventor'
$opt = Join-Path $src 'build\supertech\appinventor'
$webapps = Join-Path $opt 'webapps'
$logs = Join-Path $src 'build\supertech-logs'
$pidFile = Join-Path $logs 'pids.json'
$java = Join-Path $env:JAVA_HOME 'bin\java.exe'
$javac = Join-Path $env:JAVA_HOME 'bin\javac.exe'
$ascii = New-Object System.Text.UTF8Encoding($false)

function Stop-AppLab {
  if (-not (Test-Path $pidFile)) { return }
  $entries = Get-Content $pidFile -Raw | ConvertFrom-Json
  foreach ($entry in $entries) {
    $p = Get-Process -Id $entry.Id -ErrorAction SilentlyContinue
    # The start time guards against Windows having reused the process id.
    if ($p -and $p.ProcessName -eq 'java' -and "$($p.StartTime.Ticks)" -eq $entry.Started) {
      Stop-Process -Id $entry.Id -Force
      $p.WaitForExit(10000) | Out-Null
    }
  }
  Remove-Item $pidFile
}

Stop-AppLab
if ($Stop) { Write-Output 'AppLab stopped.'; return }

$war = Join-Path $src 'appengine\build\war'
$runLib = Join-Path $src 'buildserver\build\run\lib'
if (-not (Test-Path "$war\WEB-INF\web.xml") -or -not (Test-Path "$runLib\BuildServer.jar")) {
  throw 'Not built yet. Run "ant noplay" in the appinventor folder first.'
}
foreach ($p in $Port, $BuildPort, $WebPort) {
  if (Get-NetTCPConnection -State Listen -LocalPort $p -ErrorAction SilentlyContinue) {
    throw "Port $p is already in use."
  }
}
New-Item -ItemType Directory -Force $logs, $webapps | Out-Null

# Database schema
$psql = Get-ChildItem 'C:\Program Files\PostgreSQL\*\bin\psql.exe' | Select-Object -Last 1
$env:PGPASSWORD = 'appinventor'
& $psql.FullName -w -q -h localhost -U appinventor -d appinventor_db -c 'SET client_min_messages = warning; CREATE SCHEMA IF NOT EXISTS supertech'
$dbOk = $LASTEXITCODE -eq 0
Remove-Item Env:PGPASSWORD
if (-not $dbOk) { throw 'Could not open the appinventor_db database.' }

# Server files
robocopy "$src\image\opt\appinventor" $opt /E /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw 'Could not copy the Jetty files.' }
Push-Location (Join-Path $src 'starter')
try { & ant -q } finally { Pop-Location }
if ($LASTEXITCODE -ne 0) { throw 'Could not build starter.jar.' }
Copy-Item "$src\build\starter.jar" $webapps -Force
Copy-Item "$PSScriptRoot\jettybase\appinventor.tpl" $webapps -Force
& (Join-Path $env:JAVA_HOME 'bin\jar.exe') --create --file "$webapps\appinventor.war" -C $war .
if ($LASTEXITCODE -ne 0) { throw 'Could not package the editor.' }

# Settings
$ini = [IO.File]::ReadAllText("$PSScriptRoot\jettybase\appinventor.ini.sample")
$settings = [ordered]@{
  'build.server.host'   = "localhost:$BuildPort"
  'build.server.return' = "127.0.0.1:$Port"
  'port.public'         = "$Port"
  # Same host name as the editor. Otherwise browsers block Test in Web from getting the
  # project's files, and the window stays empty.
  'web.emulator.url'    = "http://127.0.0.1:$WebPort"
  'jdbc.url'            = 'jdbc:postgresql://localhost/appinventor_db?currentSchema=supertech'
}
foreach ($key in $settings.Keys) {
  $pattern = '(?m)^' + [regex]::Escape($key) + ' = [^\r\n]*'
  if ($ini -notmatch $pattern) { throw "Setting $key not found in appinventor.ini.sample." }
  $ini = $ini -replace $pattern, "$key = $($settings[$key])"
}
[IO.File]::WriteAllText("$webapps\appinventor.ini", $ini, $ascii)

$httpIni = "$opt\start.d\http.ini"
$http = [IO.File]::ReadAllText($httpIni)
$http = $http -replace '(?m)^jetty\.http\.port=\d+', "jetty.http.port=$Port"
# Only this computer can connect: the settings contain development passwords.
$http = $http -replace '(?m)^# jetty\.http\.host=0\.0\.0\.0', 'jetty.http.host=127.0.0.1'
[IO.File]::WriteAllText($httpIni, $http, $ascii)

function Start-Server($name, $dir, $arguments) {
  $p = Start-Process $java -ArgumentList $arguments -WorkingDirectory $dir -WindowStyle Hidden `
    -RedirectStandardOutput "$logs\$name.out.log" -RedirectStandardError "$logs\$name.err.log" -PassThru
  $script:started += [pscustomobject]@{ Name = $name; Id = $p.Id; Started = "$($p.StartTime.Ticks)" }
  ConvertTo-Json @($script:started) | Set-Content $pidFile -Encoding utf8
}
$started = @()

Push-Location $webapps
try {
  if (-not (Test-Path 'authkey\meta')) {
    & $java -jar starter.jar makeauthkey
    if ($LASTEXITCODE -ne 0) { throw 'Could not create the session key.' }
  }
} finally { Pop-Location }

# starter.jar writes appinventor.xml and then runs Jetty as a child process. Jetty is
# started directly here so that its process id is known and -Stop can end it.
$xml = [IO.File]::ReadAllText("$webapps\appinventor.tpl")
$section = ''
foreach ($line in ($ini -split '\r?\n')) {
  if ($line -match '^\[(.+)\]') { $section = $Matches[1]; continue }
  if ($section -eq 'other' -and $line -match '^\s*([^#;=\s][^=]*?)\s*=\s*(.*?)\s*$') {
    $k = [Security.SecurityElement]::Escape($Matches[1])
    $v = [Security.SecurityElement]::Escape($Matches[2])
    $xml += "  <Call class=`"java.lang.System`" name=`"setProperty`"><Arg>$k</Arg><Arg>$v</Arg></Call>`n"
  }
}
$xml += "  <Call class=`"java.lang.System`" name=`"setProperty`"><Arg>storage.root</Arg><Arg>notused</Arg></Call>`n</Configure>`n"
[IO.File]::WriteAllText("$webapps\appinventor.xml", $xml, $ascii)

$webClasses = Join-Path $src 'build\supertech\webserver'
New-Item -ItemType Directory -Force $webClasses | Out-Null
& $javac -encoding UTF-8 -d $webClasses "$src\webruntime\WebEmulatorServer.java"
if ($LASTEXITCODE -ne 0) { throw 'Could not compile the Test in Web server.' }

Start-Server 'editor' $webapps @('-XX:+UseG1GC', '-Djetty.base=..', '-jar', '../jetty-home/start.jar')
Start-Server 'buildserver' $runLib @('-Dkeystore.pkcs12.legacy=true', '-Djava.awt.headless=true',
  '-Dfile.encoding=UTF-8', '-cp', '*', 'com.google.appinventor.buildserver.BuildServer',
  '--port', $BuildPort, '--dexCacheDir', "`"$src\build\buildserver\dexCache`"")
Start-Server 'web' "$src\webruntime" @('-cp', "`"$webClasses`"", 'WebEmulatorServer', '.', $WebPort)

$url = "http://127.0.0.1:$Port"
for ($i = 0; $i -lt 40; $i++) {
  Start-Sleep -Seconds 2
  if (-not (Get-Process -Id $started[0].Id -ErrorAction SilentlyContinue)) { break }
  try {
    if ((Invoke-WebRequest "$url/login/" -UseBasicParsing -TimeoutSec 10).StatusCode -eq 200) {
      Write-Output "AppLab is running at $url"
      return
    }
  } catch { }
}
throw "The editor did not answer. See the logs in $logs"
