function renderPuerta(dia) {
  const abierta = dia.estado === "listo" && estaDesbloqueado(dia);
  const enPreparacion = dia.estado !== "listo";
  const clases = ["puerta", abierta ? "abierta" : enPreparacion ? "preparacion" : "bloqueada"].join(" ");
  const estado = abierta
    ? "Abrir reto"
    : enPreparacion
      ? "En preparación"
      : `Se abre el ${fechaLegible(dia.fecha)}`;
  const contenido = `
    <span class="puerta-numero">${dia.dia}</span>
    <h3>${escaparHtml(dia.titulo)}</h3>
    <p>${escaparHtml(dia.conceptos.slice(0, 3).join(" · "))}</p>
    <span class="estado">${estado}</span>
  `;
  if (!abierta) return `<article class="${clases}">${contenido}</article>`;
  return `<a class="${clases}" href="dia.html?dia=${dia.dia}${esDemo() ? "&demo=1" : ""}">${contenido}</a>`;
}

async function iniciarCalendario() {
  try {
    const datos = await cargarJson("data/calendario.json");
    const grid = document.getElementById("grid-calendario");
    grid.innerHTML = datos.dias.map(renderPuerta).join("");

    const abiertos = datos.dias.filter((dia) => dia.estado === "listo" && estaDesbloqueado(dia));
    const listos = datos.dias.filter((dia) => dia.estado === "listo");
    const activos = datos.dias.filter((dia) => dia.estado === "listo" || fechaActualSimulada() < fechaHoraLocal(dia.fecha));

    document.getElementById("contador-listos").textContent = listos.length;
    document.getElementById("contador-abiertos").textContent = abiertos.length;
    document.getElementById("contador-falta").textContent = activos.length;

    const ultimo = abiertos.at(-1);
    document.getElementById("estado-mision").textContent = ultimo
      ? `La última puerta abierta es la del día ${ultimo.dia}: ${ultimo.titulo}.`
      : "La primera puerta se abre el 1 de diciembre.";
  } catch (error) {
    document.getElementById("estado-mision").textContent = "No se ha podido cargar el calendario.";
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", iniciarCalendario);
