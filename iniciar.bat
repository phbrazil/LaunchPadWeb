@echo off
title LaunchPad
cd /d "%~dp0"
if not defined PORT set PORT=3000

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js nao encontrado. Instale em https://nodejs.org e tente de novo.
  pause
  exit /b 1
)

curl.exe -sf -o nul http://localhost:%PORT%/api/audios
if not errorlevel 1 (
  echo O LaunchPad ja esta rodando.
  echo Saida de som neste PC: http://localhost:%PORT%/player
  pause
  exit /b 0
)

echo Para desligar o LaunchPad, feche esta janela.
echo.
rem Abre a pagina do PC depois que o servidor subir
start "" /b cmd /c "ping -n 3 127.0.0.1 >nul & start http://localhost:%PORT%/player"
node server.js

echo.
echo O LaunchPad parou.
pause
