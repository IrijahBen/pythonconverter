@echo off
cd /d "%~dp0"

echo [1/4] Installing packages...
call npm ci
if errorlevel 1 goto fail

echo [2/4] Building the site...
call npm run build
if errorlevel 1 goto fail

echo [3/4] Collecting files...
if exist deploy rmdir /s /q deploy
mkdir deploy
xcopy /e /i /y out deploy\out >nul
copy /y host\server.js deploy\ >nul
copy /y host\package.json deploy\ >nul

echo [4/4] Zipping...
if exist pyconverter.zip del pyconverter.zip
tar -a -c -f pyconverter.zip -C deploy server.js package.json out
if errorlevel 1 goto fail

echo.
echo Done. Upload pyconverter.zip
goto end

:fail
echo.
echo FAILED. Read the message above.
:end
pause