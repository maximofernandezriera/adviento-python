function solucionDisponible(dia) {
  if (dia.estado !== "listo") return false;
  const apertura = fechaHoraLocal(dia.fecha);
  const publicacion = new Date(apertura.getTime() + 24 * 60 * 60 * 1000);
  return esDemo() || fechaActualSimulada() >= publicacion;
}

async function iniciarSoluciones() {
  const zona = document.getElementById("lista-soluciones");
  try {
    const [datos, config] = await Promise.all([
      cargarJson("data/calendario.json"),
      cargarJson("data/config.json")
    ]);
    const items = datos.dias.filter((dia) => dia.estado === "listo").map((dia) => {
      const disponible = solucionDisponible(dia);
      const ruta = `soluciones/dia-${String(dia.dia).padStart(2, "0")}.ipynb`;
      const enlace = disponible ? urlColab(config, ruta) : "#";
      const estado = disponible ? "Abrir solución comentada" : `Disponible el día ${dia.dia + 1}`;
      return `
        <article class="solucion-item">
          <div>
            <h2>Día ${dia.dia}: ${escaparHtml(dia.titulo)}</h2>
            <p>${disponible ? "Solución comentada publicada." : "Todavía no está publicada."}</p>
          </div>
          ${disponible
            ? `<a class="boton boton-secundario claro" href="${enlace}" target="_blank" rel="noopener">${estado}</a>`
            : `<span class="chip">${estado}</span>`}
        </article>
      `;
    }).join("");
    zona.innerHTML = items || "<p>Todavía no hay soluciones preparadas.</p>";
  } catch (error) {
    zona.innerHTML = "<p>No se ha podido cargar la lista de soluciones.</p>";
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", iniciarSoluciones);
