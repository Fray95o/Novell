@echo off
REM TEMA 3: backup local (zip con fecha) del proyecto, sin .git ni backups previos
set fecha=%date:~-4%%date:~3,2%%date:~0,2%
powershell -Command "Get-ChildItem -Exclude .git,backups | Compress-Archive -DestinationPath backups\backup_%fecha%.zip -Force"
echo Backup creado en backups\
pause
