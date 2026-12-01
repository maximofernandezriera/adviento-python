function renderPistas(pistas) {
  if (!pistas || pistas.length === 0) return "<p>Esta puerta todavía está en preparación.</p>";
  return pistas.map((pista, indice) => `
    <details>
      <summary>Pista ${indice + 1}</summary>
      <p>${escaparHtml(pista)}</p>
    </details>
  `).join("");
}

function renderDia(dia, config) {
  const desbloqueado = dia.estado === "listo" && estaDesbloqueado(dia);
  if (!desbloqueado) {
    const texto = dia.estado !== "listo"
      ? "Este reto forma parte del calendario, pero su notebook todavía está en preparación."
      : `Esta puerta se abrirá el ${fechaLegible(dia.fecha)}.`;
    return `
      <section class="panel bloqueado-panel">
        <p class="etiqueta">Día ${dia.dia}</p>
        <h1>${escaparHtml(dia.titulo)}</h1>
        <p>${texto}</p>
        <a class="boton" href="index.html#calendario">Volver al calendario</a>
      </section>
    `;
  }

  const colab = urlColab(config, dia.notebook);
  const github = urlGitHub(config, dia.notebook);
  const conceptos = dia.conceptos.map((concepto) => `<span class="chip">${escaparHtml(concepto)}</span>`).join("");

  return `
    <article class="dia-hero">
      <p class="etiqueta">Día ${dia.dia} · ${fechaLegible(dia.fecha)}</p>
      <h1>${escaparHtml(dia.titulo)}</h1>
      <div class="dia-meta">${conceptos}</div>
      <p class="dia-historia">${escaparHtml(dia.historia)}</p>
      <div class="dia-acciones">
        <a class="boton" href="${colab}" target="_blank" rel="noopener">Abrir en Colab</a>
        <a class="boton boton-secundario claro" href="${github}" target="_blank" rel="noopener">Ver notebook en GitHub</a>
      </div>
    </article>

    <section class="detalles-reto">
      <article class="tarjeta-texto">
        <h2>Objetivo</h2>
        <p>${escaparHtml(dia.objetivo)}</p>
        <h2>Reto base</h2>
        <p>${escaparHtml(dia.reto)}</p>
        <h2>Bonus</h2>
        <p>${escaparHtml(dia.bonus)}</p>
      </article>
      <aside class="tarjeta-texto pistas">
        <h2>Pistas escalonadas</h2>
        ${renderPistas(dia.pistas)}
      </aside>
    </section>

    <section class="tarjeta-texto">
      <h2>Cuando termines</h2>
      <p>Ejecuta todos los tests del notebook. Si el reto base pasa, verás un código de completación; si el bonus pasa, verás otro. Envía cada código en el formulario indicando clase, equipo y alias.</p>
      <p><a href="ranking.html">Ir al ranking y al formulario</a></p>
    </section>
  `;
}

async function iniciarDia() {
  const contenedor = document.getElementById("contenido-dia");
  const numero = Number(parametrosUrl().get("dia") || "1");
  try {
    const [datos, config] = await Promise.all([
      cargarJson("data/calendario.json"),
      cargarJson("data/config.json")
    ]);
    const dia = datos.dias.find((item) => item.dia === numero);
    if (!dia) throw new Error("Día desconocido");
    document.title = `Día ${dia.dia}: ${dia.titulo} — Adviento.py`;
    contenedor.innerHTML = renderDia(dia, config);
  } catch (error) {
    contenedor.innerHTML = `
      <section class="panel bloqueado-panel">
        <h1>No encuentro esa puerta</h1>
        <p>Revisa la dirección o vuelve al calendario.</p>
        <a class="boton" href="index.html#calendario">Volver al calendario</a>
      </section>
    `;
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", iniciarDia);
