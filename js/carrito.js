// Carrito en localStorage. TEMA 18: luego el pedido se guarda en Firebase.
const $ = (id) => document.getElementById(id);
const dinero = (n) => "$" + n.toFixed(2);
const leerCarrito = () => JSON.parse(localStorage.getItem("carrito") || "[]");
const buscarProd = (id) => PRODUCTOS.find(p => p.id === id);

function guardarCarrito(c) {
  localStorage.setItem("carrito", JSON.stringify(c));
  $("contador-carrito").textContent = c.reduce((s, i) => s + i.cantidad, 0);
}

function agregarAlCarrito(id) {
  const c = leerCarrito(), item = c.find(i => i.id === id);
  item ? item.cantidad++ : c.push({ id, cantidad: 1 });
  guardarCarrito(c);
  const b = $("bolsa"); b.classList.remove("salta"); void b.offsetWidth; b.classList.add("salta");
  aviso(buscarProd(id).nombre + " agregado al carrito");
}

function cambiarCantidad(id, d) {
  const c = leerCarrito(), item = c.find(i => i.id === id);
  item.cantidad += d;
  guardarCarrito(c.filter(i => i.cantidad > 0)); pintarCarrito();
}
function quitar(id) { guardarCarrito(leerCarrito().filter(i => i.id !== id)); pintarCarrito(); }

const estrellas = (r) => `★ ${r.toFixed(1)}`;
const tarjeta = (p) => `
  <article class="prod">
    <div class="foto" style="background:${p.fondo}">${p.tag ? `<span class="etq ${p.tag === "Oferta" ? "oferta" : ""}">${p.tag}</span>` : ""}${p.icono}</div>
    <div class="info">
      <small>${p.categoria} · ${estrellas(p.rating)}</small>
      <h3>${p.nombre}</h3>
      <div class="precio">${dinero(p.precio)}${p.antes ? `<s>${dinero(p.antes)}</s>` : ""}</div>
      <button class="btn" onclick="agregarAlCarrito('${p.id}')">Agregar al carrito</button>
    </div>
  </article>`;

function pintarProductos() {
  const cont = $("lista-productos"); if (!cont) return;
  const fq = $("f-q"), fc = $("f-cat"), fo = $("f-orden");
  if (!cont.dataset.destacados && !fc.options.length) {
    fc.add(new Option("Todas las categorías", ""));
    CATEGORIAS.forEach(c => fc.add(new Option(c.nombre, c.nombre)));
    fq.value = q.get("q") || ""; fc.value = q.get("cat") || "";
    [fq, fc, fo].forEach(el => el.addEventListener("input", pintarProductos));
  }
  let lista = [...PRODUCTOS];
  if (cont.dataset.destacados) lista = lista.filter(p => p.tag === "Oferta").slice(0, 4);
  else {
    const t = fq.value.toLowerCase();
    lista = lista.filter(p => (!fc.value || p.categoria === fc.value) && p.nombre.toLowerCase().includes(t));
    if (fo.value === "menor") lista.sort((a, b) => a.precio - b.precio);
    if (fo.value === "mayor") lista.sort((a, b) => b.precio - a.precio);
    if (fo.value === "rating") lista.sort((a, b) => b.rating - a.rating);
  }
  cont.innerHTML = lista.map(tarjeta).join("") || `<div class="vacio" style="grid-column:1/-1">No encontramos productos. Prueba con otra búsqueda o categoría.</div>`;
}

function pintarCarrito() {
  const cont = $("detalle-carrito"); if (!cont) return;
  const c = leerCarrito();
  if (!c.length) {
    cont.innerHTML = `<div class="vacio"><h2>Tu carrito está vacío</h2><p>Agrega productos para verlos aquí.</p><a class="btn" href="productos.html">Ver productos</a></div>`;
    $("resumen").hidden = true; return;
  }
  $("resumen").hidden = false;
  let sub = 0;
  cont.innerHTML = c.map(i => {
    const p = buscarProd(i.id); sub += p.precio * i.cantidad;
    return `<div class="linea-c">
      <div class="mini" style="background:${p.fondo}">${p.icono}</div>
      <div><strong>${p.nombre}</strong><br><small>${dinero(p.precio)} c/u</small><br>
        <span class="cant"><button aria-label="Menos" onclick="cambiarCantidad('${p.id}',-1)">−</button><span>${i.cantidad}</span><button aria-label="Más" onclick="cambiarCantidad('${p.id}',1)">+</button></span>
        <button class="quitar" onclick="quitar('${p.id}')">Quitar</button></div>
      <strong>${dinero(p.precio * i.cantidad)}</strong></div>`;
  }).join("");
  const envio = sub >= 50 ? 0 : 4.99;
  $("r-sub").textContent = dinero(sub);
  $("r-envio").textContent = envio ? dinero(envio) : "Gratis";
  $("r-total").textContent = dinero(sub + envio);
}

guardarCarrito(leerCarrito());
pintarProductos();
pintarCarrito();
