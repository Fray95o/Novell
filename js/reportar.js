// TEMA 13: reportes al correo. Opción simple: Formspree (crear form en formspree.io y pegar la URL).
const ENDPOINT = "https://formspree.io/f/TU_ID_AQUI";

document.getElementById("form-reporte").addEventListener("submit", async (e) => {
  e.preventDefault();
  const salida = document.getElementById("resultado-reporte");
  try {
    const r = await fetch(ENDPOINT, { method: "POST", body: new FormData(e.target), headers: { Accept: "application/json" } });
    salida.textContent = r.ok ? "Reporte enviado. ¡Gracias!" : "No se pudo enviar.";
    if (r.ok) e.target.reset();
  } catch { salida.textContent = "Error de conexión."; }
});
