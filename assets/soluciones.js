function fechaSolucionPublicable(dia) {
  const apertura = fechaHoraLocal(dia.fecha);
  return new Date(apertura.getTime() + 24 * 60 * 60 * 1000);
}

function fechaPasada(fecha) {
  return esDemo() || fechaActualSimulada() >= fecha;
}

async function existeArchivo(ruta) {
  try {
    const respuesta = await fetch(ruta, { method: "HEAD", cache: "no-store" });
    return respuesta.ok;
  } catch (error) {
    return false;
  }
}

async function iniciarSoluciones() {
  const zona = document.getElementById("lista-soluciones");
  try {
    const [datos, config] = await Promise.all([
      cargarJson("data/calendario.json"),
      cargarJson("data/config.json")
    ]);
    const listos = datos.dias.filter((dia) => dia.estado === "listo");
    const elementos = await Promise.all(listos.map(async (dia) => {
      const ruta = `soluciones/dia-${String(dia.dia).padStart(2, "0")}.ipynb`;
      const fechaPublicacion = fechaSolucionPublicable(dia);
      const fechaPermitida = fechaPasada(fechaPublicacion);
      const archivoPublicado = fechaPermitida && await existeArchivo(ruta);
      const enlace = archivoPublicado ? urlColab(config, ruta) : "#";
      const estado = archivoPublicado
        ? "Abrir solución comentada"
        : fechaPermitida
          ? "Pendiente de publicación"
          : `Disponible el día ${dia.dia + 1}`;
      return `
        <article class="solucion-item">
          <div>
            <h2>Día ${dia.dia}: ${escaparHtml(dia.titulo)}</h2>
            <p>${archivoPublicado ? "Solución comentada publicada." : fechaPermitida ? "Ya puede publicarse; falta copiar el notebook resuelto." : "Todavía no está publicada."}</p>
          </div>
          ${archivoPublicado
            ? `<a class="boton boton-secundario claro" href="${enlace}" target="_blank" rel="noopener">${estado}</a>`
            : `<span class="chip">${estado}</span>`}
        </article>
      `;
    }));
    zona.innerHTML = elementos.join("") || "<p>Todavía no hay soluciones preparadas.</p>";
  } catch (error) {
    zona.innerHTML = "<p>No se ha podido cargar la lista de soluciones.</p>";
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", iniciarSoluciones);
