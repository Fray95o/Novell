// Cabecera, pie y avisos compartidos por todas las páginas (un solo lugar para editarlos).
const RAIZ = document.body.dataset.root || "";
const LOGO = `<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="13" fill="#2237FF"/><path d="M13 36V12h5l12 15V12h5v24h-5L18 21v15z" fill="#fff"/><circle cx="38.5" cy="10.5" r="4.5" fill="#FFD23F"/></svg>`;
const q = new URLSearchParams(location.search);

document.head.insertAdjacentHTML("beforeend",
  `<link rel="icon" href="${RAIZ}img/favicon.svg"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=DM+Sans:wght@400;500;700&display=swap">`);

const enlace = (ruta, texto, extra = "") =>
  `<a href="${RAIZ}${ruta}" class="${location.pathname.endsWith(ruta.split("/").pop()) && ruta !== "index.html" ? "activo" : ""} ${extra}">${texto}</a>`;

document.body.insertAdjacentHTML("afterbegin", `
  <div class="aviso">Envío gratis en compras desde $50</div>
  <header class="cabecera"><div class="wrap">
    <a class="logo" href="${RAIZ}index.html" aria-label="Novell, inicio">${LOGO}Novell</a>
    <form class="buscador" action="${RAIZ}pages/productos.html" role="search">
      <input name="q" placeholder="Busca productos, marcas y categorías" value="${q.get("q") || ""}" aria-label="Buscar">
      <button>Buscar</button>
    </form>
    <nav class="menu">
      ${enlace("pages/productos.html", "Productos", "ocultar")}
      ${enlace("pages/reportar.html", "Ayuda", "ocultar")}
      <a class="bolsa" id="bolsa" href="${RAIZ}pages/carrito.html">Carrito<b id="contador-carrito">0</b></a>
    </nav>
  </div></header>`);

document.body.insertAdjacentHTML("beforeend", `
  <footer class="pie"><div class="wrap">
    <div class="cols">
      <div><a class="logo" href="${RAIZ}index.html">${LOGO}Novell</a><p style="margin-top:12px;max-width:30ch">Lo nuevo de moda, tecnología y hogar, en un solo lugar.</p></div>
      <div><h4>Comprar</h4>${CATEGORIAS.slice(0, 3).map(c => `<a href="${RAIZ}pages/productos.html?cat=${c.nombre}">${c.nombre}</a>`).join("")}</div>
      <div><h4>Ayuda</h4><a href="${RAIZ}pages/reportar.html">Reportar un problema</a><a href="${RAIZ}pages/carrito.html">Mi carrito</a></div>
      <div><h4>Novell</h4><a href="${RAIZ}pages/productos.html">Todos los productos</a><a href="#">Versión 2</a></div>
    </div>
    <div class="legal">© 2026 Novell. Proyecto final.</div>
  </div></footer><div class="toast" id="toast" role="status"></div>`);

function aviso(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("ver");
  clearTimeout(aviso.t); aviso.t = setTimeout(() => t.classList.remove("ver"), 2200);
}
