function renderFormulario(config) {
  const zona = document.getElementById("zona-formulario");
  if (config.formularioUrl) {
    zona.innerHTML = `
      <div>
        <h2>Enviar un reto completado</h2>
        <p>Usa tu clase, equipo y alias. No escribas apellidos.</p>
      </div>
      <a class="boton" href="${config.formularioUrl}" target="_blank" rel="noopener">Abrir formulario</a>
    `;
    return;
  }
  zona.innerHTML = `
    <div>
      <h2>Formulario pendiente de conectar</h2>
      <p>La estructura está preparada. Cuando la hoja de Google esté creada, este panel enlazará al formulario público.</p>
    </div>
    <a class="boton boton-secundario claro" href="docs/configuracion-google-forms.html">Ver montaje previsto</a>
  `;
}

function renderRankingProvisional(datos) {
  const filas = datos.equipos.map((equipo, indice) => `
    <tr>
      <td><span class="posicion">${indice + 1}</span></td>
      <td>${escaparHtml(equipo.grupo)}</td>
      <td><strong>${escaparHtml(equipo.equipo)}</strong></td>
      <td>${equipo.puntos}</td>
      <td>${equipo.participacion}%</td>
    </tr>
  `).join("");
  return `
    <p class="nota">${escaparHtml(datos.aviso)}</p>
    <table class="tabla-ranking">
      <thead>
        <tr><th></th><th>Grupo</th><th>Equipo</th><th>Puntos</th><th>Participación</th></tr>
      </thead>
      <tbody>${filas}</tbody>
    </table>
  `;
}

async function iniciarRanking() {
  const zona = document.getElementById("zona-ranking");
  try {
    const [config, puntos] = await Promise.all([
      cargarJson("data/config.json"),
      cargarJson("data/puntos.json")
    ]);
    renderFormulario(config);
    if (config.hojaPublicaUrl) {
      zona.innerHTML = `<iframe class="ranking-incrustado" src="${config.hojaPublicaUrl}" title="Clasificación pública por equipos"></iframe>`;
    } else {
      zona.innerHTML = renderRankingProvisional(puntos);
    }
  } catch (error) {
    zona.innerHTML = "<p>No se ha podido cargar la clasificación.</p>";
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", iniciarRanking);
