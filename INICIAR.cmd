@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Instale Node.js 24 LTS antes de continuar.
  pause
  exit /b 1
)
if not exist node_modules (
  call npm install
  if errorlevel 1 exit /b 1
)
echo Abra http://localhost:5173 no navegador quando os servicos iniciarem.
call npm run dev
pause
