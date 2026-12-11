@echo off
REM TEMA 14: crea una version nueva (solo el lider, estando en main actualizado)
REM Uso: scripts\nueva-version.bat 2 "Agregado el carrito"
git checkout main
git pull origin main
git tag -a v%1 -m "%~2"
git push origin v%1
echo Version v%1 creada. Agrega la entrada en docs/CHANGELOG.md
