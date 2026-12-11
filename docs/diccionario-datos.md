# Diccionario de datos (Firestore) - TEMAS 2 y 15

Normalización aplicada: cada entidad en su propia colección; los pedidos guardan referencias (ids), no copias de usuario ni de producto (1FN: sin listas repetidas; 2FN/3FN: cada dato depende solo de su entidad).

| Colección | Campo | Tipo | Descripción |
|-----------|-------|------|-------------|
| usuarios | uid | string | ID de Firebase Auth (clave) |
| usuarios | nombre | string | Nombre completo |
| usuarios | correo | string | Correo único |
| usuarios | rol | string | "cliente" o "admin" |
| categorias | id | string | Clave |
| categorias | nombre | string | Moda, Tecnología, Hogar... |
| productos | id | string | Clave |
| productos | nombre | string | Nombre del producto |
| productos | categoriaId | string | Referencia a categorias |
| productos | precio | number | Precio unitario |
| productos | stock | number | Unidades disponibles |
| pedidos | id | string | Clave |
| pedidos | usuarioId | string | Referencia a usuarios |
| pedidos | fecha | timestamp | Fecha de creación |
| pedidos | estado | string | pendiente / enviado / entregado |
| detalle_pedido | pedidoId | string | Referencia a pedidos |
| detalle_pedido | productoId | string | Referencia a productos |
| detalle_pedido | cantidad | number | Unidades |
| detalle_pedido | precioUnitario | number | Precio al momento de comprar |
| reportes_problemas | id | string | Clave |
| reportes_problemas | correo | string | Quién reporta |
| reportes_problemas | mensaje | string | Descripción |
| reportes_problemas | fecha | timestamp | Cuándo se envió |
