# Guía de trabajo en equipo (Git + GitHub)

## Ramas
- `main`: el proyecto REAL (lo que ve la gente). Nadie sube directo aquí.
- `develop`: apartado de PRUEBAS. Aquí se junta todo antes de pasar a main.
- `feature/<nombre>-<tema>`: la rama de cada persona (ej. `feature/ana-carrito`).

Flujo: feature -> (Pull Request) -> develop -> (Pull Request) -> main -> etiqueta vN.

## Líder (una sola vez)
1. Crear repo en GitHub (público para usar Pages gratis), sin README.
2. En la carpeta del proyecto:
```
git init
git add .
git commit -m "Base del proyecto"
git branch -M main
git remote add origin https://github.com/USUARIO/novell.git
git push -u origin main
git checkout -b develop
git push -u origin develop
```
3. GitHub > Settings > Collaborators: invitar a los 2 compañeros.
4. Settings > Branches (o Rulesets): proteger `main` y `develop` -> exigir Pull Request con 1 aprobación.
5. Settings > Pages > Source: "GitHub Actions" (publica main automáticamente).
6. Crear un tablero en la pestaña Projects con columnas: No iniciado / En proceso / Realizado.

## Compañeros (una sola vez)
```
git config --global user.name "Tu Nombre"
git config --global user.email "tu@correo.com"
git clone https://github.com/USUARIO/novell.git
cd novell
git checkout develop
```

## Cada vez que trabajan
```
git checkout develop
git pull origin develop                 # traer lo último
git checkout -b feature/nombre-tema     # rama propia
# ...editar archivos...
git add .
git commit -m "Descripción corta del cambio"
git push -u origin feature/nombre-tema
```
Luego en GitHub: botón "Compare & pull request" -> base: `develop`.

## Líder revisa
1. Pestaña Pull requests > abrir el PR > "Files changed".
2. Comentar, pedir cambios o "Approve".
3. "Merge pull request" si se acepta. Si no, "Close".
4. Cuando develop esté probado: PR de `develop` hacia `main` y merge.
5. Crear la versión (ver abajo).

## Versiones
Cada vez que main cambie:
```
scripts\nueva-version.bat 2 "Agregado el carrito"
```
(equivale a `git tag -a v2 -m "..."` y `git push origin v2`).
Después anotar en `docs/CHANGELOG.md` y, si quieren, crear un "Release" en GitHub desde esa etiqueta.
Para volver a una versión vieja: `git checkout v1`.

## Conflictos
Si Git dice "conflict": abrir el archivo en VS Code, elegir qué código se queda ("Accept Current/Incoming/Both"), guardar, `git add .` y `git commit`.
