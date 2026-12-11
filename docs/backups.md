# Backups - TEMA 3

| Tipo | Qué respalda | Cómo | Cuándo |
|------|--------------|------|--------|
| Código en la nube | Todo el código e historial | GitHub (push) | Cada cambio |
| Código por versión | Estado exacto de cada versión | Etiquetas v1, v2... / Releases | Cada versión |
| Local comprimido | Carpeta del proyecto | `scripts\backup.bat` | Semanal |
| Base de datos | Datos de Firestore | Exportar desde Firebase (o script JSON) | Semanal |
| Externo | Copia del zip | Google Drive / USB | Cada versión |

Regla 3-2-1: 3 copias, en 2 lugares distintos, 1 fuera del equipo.
