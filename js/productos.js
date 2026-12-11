// Datos de ejemplo. TEMA 2/18: luego se reemplazan por lecturas a Firebase (colección "productos").
const CATEGORIAS = [
  { nombre: "Moda", icono: "👗" }, { nombre: "Tecnología", icono: "📱" },
  { nombre: "Hogar", icono: "🛋️" }, { nombre: "Belleza", icono: "💄" },
  { nombre: "Deportes", icono: "🏀" }
];
const PRODUCTOS = [
  { id: "p1", nombre: "Chaqueta urbana", categoria: "Moda", precio: 39.9, antes: 59.9, rating: 4.7, icono: "🧥", fondo: "#FFE3EC", tag: "Oferta" },
  { id: "p2", nombre: "Audífonos inalámbricos", categoria: "Tecnología", precio: 29.5, antes: 49, rating: 4.6, icono: "🎧", fondo: "#DDE3FF", tag: "Oferta" },
  { id: "p3", nombre: "Lámpara de escritorio", categoria: "Hogar", precio: 18, rating: 4.4, icono: "💡", fondo: "#FFF3C4", tag: "Nuevo" },
  { id: "p4", nombre: "Zapatillas running", categoria: "Deportes", precio: 54, antes: 72, rating: 4.8, icono: "👟", fondo: "#D6F7EA", tag: "Oferta" },
  { id: "p5", nombre: "Cargador rápido 65W", categoria: "Tecnología", precio: 22, rating: 4.5, icono: "🔌", fondo: "#E6E9F5" },
  { id: "p6", nombre: "Juego de sábanas", categoria: "Hogar", precio: 34, antes: 45, rating: 4.3, icono: "🛏️", fondo: "#E9E2FF", tag: "Oferta" },
  { id: "p7", nombre: "Set de maquillaje", categoria: "Belleza", precio: 26.5, rating: 4.6, icono: "💄", fondo: "#FFD9E0", tag: "Nuevo" },
  { id: "p8", nombre: "Reloj inteligente", categoria: "Tecnología", precio: 64, antes: 89, rating: 4.5, icono: "⌚", fondo: "#D8F0FF", tag: "Oferta" },
  { id: "p9", nombre: "Vestido de verano", categoria: "Moda", precio: 31, rating: 4.4, icono: "👗", fondo: "#FFEBD2" },
  { id: "p10", nombre: "Balón profesional", categoria: "Deportes", precio: 19.9, rating: 4.7, icono: "🏀", fondo: "#FFE0CC" },
  { id: "p11", nombre: "Crema hidratante", categoria: "Belleza", precio: 14.5, rating: 4.8, icono: "🧴", fondo: "#E2F7D6", tag: "Nuevo" },
  { id: "p12", nombre: "Organizador de cocina", categoria: "Hogar", precio: 21, antes: 28, rating: 4.2, icono: "🧺", fondo: "#F1E7D8", tag: "Oferta" }
];
