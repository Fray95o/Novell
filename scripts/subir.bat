@echo off
REM TEMA 12: sube tus cambios a tu rama con un doble clic
set /p msg="Mensaje del commit: "
git add .
git commit -m "%msg%"
git push
pause
