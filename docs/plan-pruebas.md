# Plan de pruebas - TEMA 17

## Caja negra (se prueba sin ver el código)
| ID | Prueba | Pasos | Resultado esperado | Resultado real | OK |
|----|--------|-------|--------------------|----------------|----|
| CN-01 | Agregar al carrito | Productos > Agregar | El contador sube en 1 | | |
| CN-02 | Vaciar carrito | Carrito > Vaciar | Total en 0 | | |
| CN-03 | Filtro | Elegir categoría "Moda" | Solo productos de Moda | | |
| CN-04 | Reporte vacío | Enviar sin correo | El formulario no deja enviar | | |
Herramienta sugerida: Selenium IDE (grabar y repetir flujos).

## Caja blanca (se prueba revisando el código)
| ID | Qué se revisa | Cómo |
|----|---------------|------|
| CB-01 | `agregarAlCarrito`: rama "ya existe" y rama "no existe" | Probar con producto nuevo y repetido |
| CB-02 | `pintarCarrito`: cálculo del total | Comparar con cuenta manual |
| CB-03 | Casos límite: carrito vacío, localStorage vacío | Borrar localStorage y recargar |
Herramienta sugerida: consola del navegador (F12) y, si quieren, Jest.

## Otras
Responsividad (F12 > modo móvil), compatibilidad (Chrome/Edge/Firefox), regresión (repetir las pruebas tras cada versión).
