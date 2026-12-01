async function cargarJson(ruta) {
  const respuesta = await fetch(ruta, { cache: "no-store" });
  if (!respuesta.ok) throw new Error(`No se puede cargar ${ruta}`);
  return respuesta.json();
}

function parametrosUrl() {
  return new URLSearchParams(window.location.search);
}

function fechaHoraLocal(fechaIso) {
  return new Date(`${fechaIso}T08:00:00`);
}

function fechaActualSimulada() {
  const params = parametrosUrl();
  if (params.get("fecha")) return new Date(`${params.get("fecha")}T09:00:00`);
  return new Date();
}

function esDemo() {
  return parametrosUrl().get("demo") === "1";
}

function estaDesbloqueado(dia) {
  if (esDemo() && dia.estado === "listo") return true;
  return fechaActualSimulada() >= fechaHoraLocal(dia.fecha);
}

function fechaLegible(fechaIso) {
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long" }).format(fechaHoraLocal(fechaIso));
}

function urlColab(config, notebook) {
  return `https://colab.research.google.com/github/${config.githubUsuario}/${config.githubRepo}/blob/${config.rama}/${notebook}`;
}

function urlGitHub(config, ruta) {
  return `https://github.com/${config.githubUsuario}/${config.githubRepo}/blob/${config.rama}/${ruta}`;
}

function activarModoProyeccion() {
  const boton = document.getElementById("boton-proyeccion");
  if (!boton) return;
  const guardado = localStorage.getItem("adviento-proyeccion") === "1";
  document.body.classList.toggle("modo-proyeccion", guardado);
  boton.textContent = guardado ? "Salir de proyección" : "Modo proyección";
  boton.addEventListener("click", () => {
    const activo = !document.body.classList.contains("modo-proyeccion");
    document.body.classList.toggle("modo-proyeccion", activo);
    localStorage.setItem("adviento-proyeccion", activo ? "1" : "0");
    boton.textContent = activo ? "Salir de proyección" : "Modo proyección";
  });
}

function escaparHtml(valor) {
  return String(valor)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

document.addEventListener("DOMContentLoaded", activarModoProyeccion);
