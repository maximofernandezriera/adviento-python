/*
 * Adviento.py — montaje automático del formulario y la clasificación.
 *
 * Uso:
 * 1. Copia este archivo en https://script.google.com/ dentro de un proyecto nuevo.
 * 2. Ejecuta instalarAdviento() y acepta los permisos.
 * 3. Abre la hoja privada creada y copia las URLs que aparecen en la hoja CONTROL.
 * 4. Pega la URL del formulario y la URL pública de clasificación en data/config.json.
 *
 * No recoge correos electrónicos. La hoja pública solo contiene totales por equipo.
 */

const MEJORES_RETOS_CONTADOS = 12;
const PUNTOS_BASE = 2;
const PUNTOS_BONUS = 1;

const CODIGOS = {
  1: { base: "AVP-01-BASE-ETIQUETA", bonus: "AVP-01-BONUS-CORTO" },
  2: { base: "AVP-02-BASE-REVES", bonus: "AVP-02-BONUS-ALTERNOS" },
  3: { base: "AVP-03-BASE-LIMPIO", bonus: "AVP-03-BONUS-MAYUS" },
  4: { base: "AVP-04-BASE-ALMACEN", bonus: "AVP-04-BONUS-SELECCION" },
  5: { base: "AVP-05-BASE-PESO", bonus: "AVP-05-BONUS-MAXIMO" },
  6: { base: "AVP-06-BASE-CINTA", bonus: "AVP-06-BONUS-ETIQUETAS" },
  7: { base: "AVP-07-BASE-TRINEO", bonus: "AVP-07-BONUS-VIAJES" },
  8: { base: "AVP-08-BASE-FACTURA", bonus: "AVP-08-BONUS-MENSAJE" },
  9: { base: "AVP-09-BASE-SACO", bonus: "AVP-09-BONUS-REPETIDOS" },
  10: { base: "AVP-10-BASE-VOCALES", bonus: "AVP-10-BONUS-CONSONANTES" },
  11: { base: "AVP-11-BASE-INVENTARIO", bonus: "AVP-11-BONUS-STOCK" },
  12: { base: "AVP-12-BASE-PEDIDO", bonus: "AVP-12-BONUS-VALOR" },
  13: { base: "AVP-13-BASE-VALIDOS", bonus: "AVP-13-BONUS-RESUMEN" },
  14: { base: "AVP-14-BASE-FAX", bonus: "AVP-14-BONUS-URGENTES" },
  15: { base: "AVP-15-BASE-DUPLICADO", bonus: "AVP-15-BONUS-REPETIDOS" },
  16: { base: "AVP-16-BASE-ROBOT", bonus: "AVP-16-BONUS-RECORRIDO" },
  17: { base: "AVP-17-BASE-PIEZAS", bonus: "AVP-17-BONUS-FILTRO" },
  18: { base: "AVP-18-BASE-JEFE1", bonus: "AVP-18-BONUS-ALARMAS" },
  19: { base: "AVP-19-BASE-JEFE2", bonus: "AVP-19-BONUS-PRIORIDAD" },
  20: { base: "AVP-20-BASE-ERROR25", bonus: "AVP-20-BONUS-INFORME" }
};

const CAMPOS = {
  grupo: "Clase o grupo",
  equipo: "Equipo",
  alias: "Alias",
  dia: "Día del reto",
  tipo: "Tipo de reto",
  codigo: "Código de completación"
};

function instalarAdviento() {
  const privada = SpreadsheetApp.create("Adviento.py — respuestas privadas");
  const publica = SpreadsheetApp.create("Adviento.py — ranking público");
  const formulario = FormApp.create("Adviento.py — entrega de retos", true);

  formulario.setDescription("Entrega de códigos de Adviento.py. Actividad voluntaria; no uses apellidos ni datos personales.");
  formulario.setCollectEmail(false);
  formulario.setAllowResponseEdits(false);
  formulario.setLimitOneResponsePerUser(false);
  formulario.setConfirmationMessage("Entrega registrada. La clasificación se actualiza cada cinco minutos.");

  formulario.addTextItem().setTitle(CAMPOS.grupo).setRequired(true).setHelpText("Por ejemplo: Grupo A. Escríbelo igual que te indique tu profesor.");
  formulario.addTextItem().setTitle(CAMPOS.equipo).setRequired(true).setHelpText("Nombre de tu equipo, sin nombres reales de personas.");
  formulario.addTextItem().setTitle(CAMPOS.alias).setRequired(true).setHelpText("Tu alias. No uses apellidos.");
  formulario.addListItem().setTitle(CAMPOS.dia).setRequired(true).setChoiceValues(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"]);
  formulario.addListItem().setTitle(CAMPOS.tipo).setRequired(true).setChoiceValues(["base", "bonus"]);
  formulario.addTextItem().setTitle(CAMPOS.codigo).setRequired(true).setHelpText("Cópialo exactamente de la última celda de tests del notebook.");

  formulario.setDestination(FormApp.DestinationType.SPREADSHEET, privada.getId());

  prepararHojaControl(privada, publica, formulario);
  prepararHojaEquipos(privada);
  prepararHojaCodigos(privada);
  prepararHojaPublica(publica);

  DriveApp.getFileById(publica.getId()).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  PropertiesService.getScriptProperties().setProperties({
    HOJA_PRIVADA_ID: privada.getId(),
    HOJA_PUBLICA_ID: publica.getId(),
    FORMULARIO_ID: formulario.getId()
  });

  borrarTriggersDeRecalculo();
  ScriptApp.newTrigger("recalcularClasificacion").timeBased().everyMinutes(5).create();

  recalcularClasificacion();

  Logger.log("Formulario: " + formulario.getPublishedUrl());
  Logger.log("Hoja pública: " + publica.getUrl());
  Logger.log("Hoja privada: " + privada.getUrl());
}

function prepararHojaControl(privada, publica, formulario) {
  let hoja = privada.getSheetByName("CONTROL") || privada.insertSheet("CONTROL");
  hoja.clear();
  hoja.getRange(1, 1, 9, 2).setValues([
    ["Elemento", "Valor"],
    ["URL del formulario", formulario.getPublishedUrl()],
    ["URL de la hoja pública", publica.getUrl()],
    ["URL de esta hoja privada", privada.getUrl()],
    ["Actualización", "Automática cada cinco minutos"],
    ["Retos contados", MEJORES_RETOS_CONTADOS],
    ["Privacidad", "No compartas esta hoja privada con alumnado"],
    ["Equipos", "Rellena la pestaña EQUIPOS para calcular participación sobre la plantilla completa"],
    ["Siguiente paso", "Copia las dos primeras URLs en data/config.json del repositorio público"]
  ]);
  hoja.autoResizeColumns(1, 2);
}

function prepararHojaEquipos(privada) {
  let hoja = privada.getSheetByName("EQUIPOS") || privada.insertSheet("EQUIPOS");
  hoja.clear();
  hoja.getRange(1, 1, 2, 3).setValues([
    ["Clase o grupo", "Equipo", "Alias"],
    ["", "", ""]
  ]);
  hoja.autoResizeColumns(1, 3);
}

function prepararHojaCodigos(privada) {
  let hoja = privada.getSheetByName("CODIGOS") || privada.insertSheet("CODIGOS");
  hoja.clear();
  const filas = [["Día", "Tipo", "Código"]];
  Object.keys(CODIGOS).forEach((dia) => {
    filas.push([dia, "base", CODIGOS[dia].base]);
    filas.push([dia, "bonus", CODIGOS[dia].bonus]);
  });
  hoja.getRange(1, 1, filas.length, 3).setValues(filas);
  hoja.autoResizeColumns(1, 3);
}

function prepararHojaPublica(publica) {
  let hoja = publica.getSheetByName("Clasificación");
  if (!hoja) {
    hoja = publica.getSheets()[0];
    hoja.setName("Clasificación");
  }
  hoja.clear();
  hoja.getRange(1, 1, 1, 7).setValues([["Posición", "Clase o grupo", "Equipo", "Puntos medios", "Participación", "Miembros", "Actualizado"]]);
  hoja.getRange(1, 1, 1, 7).setFontWeight("bold");
  hoja.autoResizeColumns(1, 7);
}

function borrarTriggersDeRecalculo() {
  ScriptApp.getProjectTriggers().forEach((trigger) => {
    if (trigger.getHandlerFunction() === "recalcularClasificacion") {
      ScriptApp.deleteTrigger(trigger);
    }
  });
}

function normalizarTexto(valor) {
  return String(valor || "").trim().replace(/\s+/g, " ");
}

function claveTexto(valor) {
  return normalizarTexto(valor).toLowerCase();
}

function buscarHojaRespuestas(privada) {
  const hojas = privada.getSheets();
  for (const hoja of hojas) {
    const ultimaColumna = hoja.getLastColumn();
    if (ultimaColumna === 0) continue;
    const cabeceras = hoja.getRange(1, 1, 1, ultimaColumna).getValues()[0];
    if (cabeceras.includes(CAMPOS.codigo) && cabeceras.includes(CAMPOS.alias)) return hoja;
  }
  return null;
}

function leerRespuestas(privada) {
  const hoja = buscarHojaRespuestas(privada);
  if (!hoja) return [];
  const valores = hoja.getDataRange().getValues();
  if (valores.length < 2) return [];
  const cabeceras = valores[0];
  const indice = {};
  Object.keys(CAMPOS).forEach((campo) => {
    indice[campo] = cabeceras.indexOf(CAMPOS[campo]);
  });
  return valores.slice(1).map((fila) => ({
    grupo: normalizarTexto(fila[indice.grupo]),
    equipo: normalizarTexto(fila[indice.equipo]),
    alias: normalizarTexto(fila[indice.alias]),
    dia: Number(fila[indice.dia]),
    tipo: claveTexto(fila[indice.tipo]),
    codigo: normalizarTexto(fila[indice.codigo])
  }));
}

function esEntregaValida(entrega) {
  if (!entrega.grupo || !entrega.equipo || !entrega.alias || !entrega.dia) return false;
  const codigosDia = CODIGOS[entrega.dia];
  if (!codigosDia) return false;
  if (entrega.tipo !== "base" && entrega.tipo !== "bonus") return false;
  return codigosDia[entrega.tipo] === entrega.codigo;
}

function leerMiembrosEquipo(privada) {
  const hoja = privada.getSheetByName("EQUIPOS");
  if (!hoja) return [];
  const valores = hoja.getDataRange().getValues();
  if (valores.length < 2) return [];
  return valores.slice(1)
    .filter((fila) => normalizarTexto(fila[0]) && normalizarTexto(fila[1]) && normalizarTexto(fila[2]))
    .map((fila) => ({
      grupo: normalizarTexto(fila[0]),
      equipo: normalizarTexto(fila[1]),
      alias: normalizarTexto(fila[2])
    }));
}

function clavePersona(grupo, equipo, alias) {
  return [claveTexto(grupo), claveTexto(equipo), claveTexto(alias)].join("||");
}

function claveEquipo(grupo, equipo) {
  return [claveTexto(grupo), claveTexto(equipo)].join("||");
}

function puntosDePersona(entregasPorDia) {
  const puntosDias = Object.keys(entregasPorDia).map((dia) => {
    const tipos = entregasPorDia[dia];
    return (tipos.base ? PUNTOS_BASE : 0) + (tipos.bonus ? PUNTOS_BONUS : 0);
  });
  return puntosDias.sort((a, b) => b - a).slice(0, MEJORES_RETOS_CONTADOS).reduce((total, puntos) => total + puntos, 0);
}

function recalcularClasificacion() {
  const props = PropertiesService.getScriptProperties();
  const privadaId = props.getProperty("HOJA_PRIVADA_ID");
  const publicaId = props.getProperty("HOJA_PUBLICA_ID");
  if (!privadaId || !publicaId) throw new Error("Ejecuta primero instalarAdviento().");

  const privada = SpreadsheetApp.openById(privadaId);
  const publica = SpreadsheetApp.openById(publicaId);
  const respuestas = leerRespuestas(privada).filter(esEntregaValida);
  const miembrosRoster = leerMiembrosEquipo(privada);

  const personas = {};
  const equipos = {};

  function asegurarEquipo(grupo, equipo) {
    const clave = claveEquipo(grupo, equipo);
    if (!equipos[clave]) {
      equipos[clave] = {
        grupo,
        equipo,
        miembros: {},
        activos: {}
      };
    }
    return equipos[clave];
  }

  function asegurarPersona(grupo, equipo, alias) {
    const clave = clavePersona(grupo, equipo, alias);
    if (!personas[clave]) {
      personas[clave] = { grupo, equipo, alias, entregasPorDia: {} };
    }
    const datosEquipo = asegurarEquipo(grupo, equipo);
    datosEquipo.miembros[clave] = true;
    return personas[clave];
  }

  miembrosRoster.forEach((miembro) => {
    asegurarPersona(miembro.grupo, miembro.equipo, miembro.alias);
  });

  respuestas.forEach((entrega) => {
    const persona = asegurarPersona(entrega.grupo, entrega.equipo, entrega.alias);
    if (!persona.entregasPorDia[entrega.dia]) persona.entregasPorDia[entrega.dia] = {};
    persona.entregasPorDia[entrega.dia][entrega.tipo] = true;
    asegurarEquipo(entrega.grupo, entrega.equipo).activos[clavePersona(entrega.grupo, entrega.equipo, entrega.alias)] = true;
  });

  Object.keys(personas).forEach((clave) => {
    personas[clave].puntos = puntosDePersona(personas[clave].entregasPorDia);
  });

  const filas = Object.keys(equipos).map((clave) => {
    const datos = equipos[clave];
    const miembros = Object.keys(datos.miembros);
    const activos = Object.keys(datos.activos);
    const totalMiembros = Math.max(miembros.length, 1);
    const sumaPuntos = miembros.reduce((total, clavePersonaMiembro) => total + (personas[clavePersonaMiembro] ? personas[clavePersonaMiembro].puntos : 0), 0);
    return {
      grupo: datos.grupo,
      equipo: datos.equipo,
      puntos: Math.round((sumaPuntos / totalMiembros) * 10) / 10,
      participacion: Math.round((activos.length / totalMiembros) * 100),
      miembros: miembros.length
    };
  });

  filas.sort((a, b) => {
    if (a.grupo !== b.grupo) return a.grupo.localeCompare(b.grupo, "es");
    if (b.puntos !== a.puntos) return b.puntos - a.puntos;
    return b.participacion - a.participacion;
  });

  const ahora = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm");
  const salida = [["Posición", "Clase o grupo", "Equipo", "Puntos medios", "Participación", "Miembros", "Actualizado"]];
  let posicionesPorGrupo = {};
  filas.forEach((fila) => {
    posicionesPorGrupo[fila.grupo] = (posicionesPorGrupo[fila.grupo] || 0) + 1;
    salida.push([posicionesPorGrupo[fila.grupo], fila.grupo, fila.equipo, fila.puntos, fila.participacion + "%", fila.miembros, ahora]);
  });

  const hoja = publica.getSheetByName("Clasificación") || publica.insertSheet("Clasificación");
  hoja.clearContents();
  hoja.getRange(1, 1, salida.length, 7).setValues(salida);
  hoja.getRange(1, 1, 1, 7).setFontWeight("bold");
  hoja.autoResizeColumns(1, 7);
}

function borrarInstalacionDePrueba() {
  borrarTriggersDeRecalculo();
  PropertiesService.getScriptProperties().deleteAllProperties();
}
