@echo off
chcp 65001 >nul
setlocal EnableExtensions
title Landingpage veröffentlichen - ExcelAI Hub
cd /d "%~dp0"

set "LIVE_URL=https://johannkern.github.io/ExcelAI-Hub-Landingpage/"
set "ACTIONS_URL=https://github.com/JohannKern/ExcelAI-Hub-Landingpage/actions"
set "TARGET_BRANCH=main"
set "PROBELAUF="
if /i "%~1"=="/test" set "PROBELAUF=1"

echo ============================================================
echo    Landingpage veröffentlichen  -  ExcelAI Hub
echo ============================================================
if defined PROBELAUF echo    PROBELAUF - es wird nichts committet oder gepusht.
echo.

where git >nul 2>&1
if errorlevel 1 goto :kein_git
if not exist ".git" goto :kein_repo
if not exist ".github\workflows\deploy-pages.yml" echo [WARNUNG] Workflow .github\workflows\deploy-pages.yml fehlt.

for /f "delims=" %%b in ('git rev-parse --abbrev-ref HEAD 2^>nul') do set "BRANCH=%%b"
if not defined BRANCH goto :kein_branch

for /f "delims=" %%u in ('git config --get remote.origin.url 2^>nul') do set "REMOTE=%%u"
if not defined REMOTE goto :kein_remote

echo  Branch:  %BRANCH%
echo  Remote:  %REMOTE%
echo  Ziel:    %LIVE_URL%
echo.

if /i "%BRANCH%"=="%TARGET_BRANCH%" goto :branch_ok

echo [HINWEIS] Veröffentlicht wird aus dem Branch "%TARGET_BRANCH%".
set "ANTWORT="
set /p "ANTWORT=      Jetzt nach %TARGET_BRANCH% wechseln? [j/n]: "
if /i "%ANTWORT%"=="j" goto :wechseln
if /i "%ANTWORT%"=="ja" goto :wechseln
goto :abgebrochen

:wechseln
git checkout %TARGET_BRANCH%
if errorlevel 1 goto :wechselfehler
for /f "delims=" %%b in ('git rev-parse --abbrev-ref HEAD 2^>nul') do set "BRANCH=%%b"
echo.

:branch_ok
echo %REMOTE% | findstr /i /c:"ExcelAI-Hub-Landingpage" >nul
if not errorlevel 1 goto :remote_ok

echo [WARNUNG] Das Remote zeigt nicht auf "ExcelAI-Hub-Landingpage".
set "ANTWORT="
set /p "ANTWORT=      Trotzdem fortfahren? [j/n]: "
if /i "%ANTWORT%"=="j" goto :remote_ok
if /i "%ANTWORT%"=="ja" goto :remote_ok
goto :abgebrochen

:remote_ok
if defined PROBELAUF goto :probelauf

echo [1/3] Änderungen sammeln ...
git add -A
if errorlevel 1 goto :gitfehler

git diff --cached --quiet
if errorlevel 1 goto :committen
echo [2/3] Keine neuen Änderungen - vorhandene Commits werden übertragen.
goto :senden

:committen
echo [2/3] Änderungen festschreiben ...
set "MSG="
set /p "MSG=      Nachricht eingeben (Enter = automatisch): "
if not defined MSG set "MSG=Landingpage veröffentlicht %DATE% %TIME:~0,5%"
set "MSG=%MSG:"=%"
git commit -m "%MSG%" --quiet
if errorlevel 1 goto :gitfehler
echo       Gespeichert: %MSG%
echo.

:senden
echo [3/3] Zu GitHub übertragen - die Pages-Veröffentlichung startet automatisch ...
git push origin %TARGET_BRANCH%
if errorlevel 1 goto :pushfehler
goto :erfolg

:pushfehler
echo.
echo [HINWEIS] Der Push wurde abgelehnt - auf GitHub liegen neuere Änderungen.
set "ANTWORT="
set /p "ANTWORT=      Server-Änderungen einholen und erneut senden? [j/n]: "
if /i "%ANTWORT%"=="j" goto :nachziehen
if /i "%ANTWORT%"=="ja" goto :nachziehen
echo.
echo [INFO] Abgebrochen - der lokale Commit bleibt erhalten, nichts wurde gesendet.
goto :ende

:nachziehen
git pull --rebase --autostash origin %TARGET_BRANCH%
if errorlevel 1 goto :rebasefehler
git push origin %TARGET_BRANCH%
if errorlevel 1 goto :gitfehler

:erfolg
echo.
echo ------------------------------------------------------------
echo  Fertig: Die Änderungen sind auf GitHub.
echo  GitHub Pages veröffentlicht in der Regel in 1-2 Minuten:
echo  %LIVE_URL%
echo  Fortschritt: %ACTIONS_URL%
echo ------------------------------------------------------------
set "ANTWORT="
set /p "ANTWORT=      Live-Seite jetzt im Browser öffnen? [j/n]: "
if /i "%ANTWORT%"=="j" start "" "%LIVE_URL%"
if /i "%ANTWORT%"=="ja" start "" "%LIVE_URL%"
goto :ende

:probelauf
echo [Test] Offene Änderungen:
git status --short
echo.
echo [Test] Push und Anmeldung werden geprüft (kein Upload) ...
git push --dry-run origin %TARGET_BRANCH%
if errorlevel 1 goto :gitfehler
echo.
echo [Test] OK - Anmeldung und Verbindung funktionieren.
goto :ende

:kein_git
echo [FEHLER] Git ist nicht installiert oder nicht im PATH.
echo          Download: https://git-scm.com/download/win
goto :ende

:kein_repo
echo [FEHLER] Dieser Ordner ist kein Git-Repository.
echo          Die Datei muss im Ordner "landingpage" liegen.
goto :ende

:kein_remote
echo [FEHLER] Es ist kein Remote "origin" eingerichtet.
echo          Erwartet: https://github.com/JohannKern/ExcelAI-Hub-Landingpage.git
goto :ende

:kein_branch
echo [FEHLER] Der aktuelle Git-Branch konnte nicht ermittelt werden.
goto :ende

:wechselfehler
echo.
echo [FEHLER] Der Wechsel nach "%TARGET_BRANCH%" ist fehlgeschlagen.
echo          Bitte zuerst die lokalen Änderungen prüfen:
echo          git status
goto :ende

:rebasefehler
echo.
echo [FEHLER] Zusammenführen fehlgeschlagen. Bitte manuell prüfen:
echo          git status
echo          git rebase --abort
goto :ende

:gitfehler
echo.
echo [FEHLER] Die Veröffentlichung wurde nicht abgeschlossen (siehe Meldung oben).
goto :ende

:abgebrochen
echo.
echo [INFO] Abgebrochen - es wurde nichts veröffentlicht.
goto :ende

:ende
echo.
pause
endlocal
