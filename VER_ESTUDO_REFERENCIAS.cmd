@echo off
setlocal
set "NARULEM_STUDY_PAGE=%~dp0..\..\work\dead-cells-study\index.html"
if not exist "%NARULEM_STUDY_PAGE%" (
  echo O estudo de referencias nao foi encontrado nesta pasta de trabalho.
  echo Consulte docs\REFERENCE_VIDEO_STUDY.md.
  pause
  exit /b 1
)
start "" "%NARULEM_STUDY_PAGE%"
endlocal
