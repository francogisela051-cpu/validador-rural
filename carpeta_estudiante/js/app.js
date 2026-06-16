// Semana 10 - Observación de resultados y salidas

const casosPrueba = [
  {
    id: 1,
    descripcion: "Datos normales",
    entrada: { dia: "Lunes", leche: "10", maiz: "20", responsable: "Ana" },
    esperadoTipo: "exito"
  },
  {
    id: 2,
    descripcion: "Campo obligatorio vacío",
    entrada: { dia: "", leche: "10", maiz: "20", responsable: "Ana" },
    esperadoTipo: "error"
  },
  {
    id: 3,
    descripcion: "Dato no numérico",
    entrada: { dia: "Martes", leche: "abc", maiz: "20", responsable: "Luis" },
    esperadoTipo: "error"
  },
  {
    id: 4,
    descripcion: "Cantidad negativa",
    entrada: { dia: "Miércoles", leche: "-5", maiz: "15", responsable: "Marta" },
    esperadoTipo: "error"
  },
  {
    id: 5,
    descripcion: "Cantidad en cero",
    entrada: { dia: "Jueves", leche: "0", maiz: "12", responsable: "Pedro" },
    esperadoTipo: "advertencia"
  },
  {
    id: 6,
    descripcion: "Producción baja",
    entrada: { dia: "Viernes", leche: "3", maiz: "8", responsable: "Sofía" },
    esperadoTipo: "advertencia"
  },
  {
    id: 7,
    descripcion: "Cantidad inusualmente alta",
    entrada: { dia: "Sábado", leche: "99999", maiz: "2000", responsable: "Elena" },
    esperadoTipo: "advertencia"
  }
];

const elementos = {
  dia: document.getElementById("dia"),
  leche: document.getElementById("leche"),
  maiz: document.getElementById("maiz"),
  responsable: document.getElementById("responsable"),
  salidaSistema: document.getElementById("salidaSistema"),
  interpretacion: document.getElementById("interpretacion"),
  validacionObjetivo: document.getElementById("validacionObjetivo"),
  tablaPruebas: document.getElementById("tablaPruebas"),
  btnValidar: document.getElementById("btnValidar"),
  btnCasos: document.getElementById("btnCasos"),
  btnLimpiar: document.getElementById("btnLimpiar")
};

function obtenerDatosFormulario() {
  return {
    dia: elementos.dia.value.trim(),
    leche: elementos.leche.value.trim(),
    maiz: elementos.maiz.value.trim(),
    responsable: elementos.responsable.value.trim()
  };
}

function formatearNumero(valor) {
  return Number.isInteger(valor) ? String(valor) : valor.toFixed(2).replace(/\.00$/, "");
}

function construirSalida(tipo, mensaje, entrada, total = null) {
  return {
    tipo,
    mensaje,
    entrada,
    total
  };
}

function procesarRegistro(datos) {
  const campos = [
    { nombre: "día o fecha", valor: datos.dia },
    { nombre: "leche", valor: datos.leche },
    { nombre: "maíz", valor: datos.maiz },
    { nombre: "responsable", valor: datos.responsable }
  ];

  const camposVacios = campos.filter((campo) => campo.valor === "");
  if (camposVacios.length > 0) {
    return construirSalida(
      "error",
      `Error: faltan campos obligatorios (${camposVacios.map((campo) => campo.nombre).join(", ")}).`,
      datos
    );
  }

  const leche = Number(datos.leche);
  const maiz = Number(datos.maiz);

  if (Number.isNaN(leche) || Number.isNaN(maiz)) {
    return construirSalida(
      "error",
      "Error: la leche y el maíz deben ser números válidos.",
      datos
    );
  }

  if (leche < 0 || maiz < 0) {
    return construirSalida(
      "error",
      "Error: no se permiten cantidades negativas en la producción.",
      datos
    );
  }

  const total = leche + maiz;
  const datosNormalizados = {
    ...datos,
    leche,
    maiz
  };

  if (leche === 0 || maiz === 0) {
    return construirSalida(
      "advertencia",
      `Advertencia: una de las cantidades es cero. Total registrado: ${formatearNumero(total)}.`,
      datosNormalizados,
      total
    );
  }

  if (leche < 5 || maiz < 5) {
    return construirSalida(
      "advertencia",
      `Advertencia: la producción es baja. Total registrado: ${formatearNumero(total)}.`,
      datosNormalizados,
      total
    );
  }

  if (leche > 10000 || maiz > 10000) {
    return construirSalida(
      "advertencia",
      `Advertencia: la cantidad es inusualmente alta. Total registrado: ${formatearNumero(total)}.`,
      datosNormalizados,
      total
    );
  }

  return construirSalida(
    "exito",
    `Registro procesado correctamente. Total reportado: ${formatearNumero(total)}.`,
    datosNormalizados,
    total
  );
}

function interpretarMensaje(resultado) {
  const mapa = {
    error: "El sistema rechazó la entrada porque contiene datos inválidos o incompletos.",
    advertencia: "El sistema aceptó la entrada, pero detectó una condición que conviene revisar.",
    exito: "El sistema procesó la información sin problemas y el resultado es válido.",
    info: "El sistema muestra información útil para el seguimiento de la prueba."
  };

  return mapa[resultado.tipo] || "El sistema generó un mensaje no clasificado.";
}

function validarObjetivo(resultado, esperadoTipo) {
  const cumple = resultado.tipo === esperadoTipo;

  return {
    cumple,
    detalle: cumple
      ? `Cumple: se esperaba un mensaje de tipo "${esperadoTipo}" y el sistema devolvió "${resultado.tipo}".`
      : `No cumple: se esperaba un mensaje de tipo "${esperadoTipo}" pero el sistema devolvió "${resultado.tipo}".`
  };
}

function mostrarSalida(resultado, esperadoTipo = null) {
  elementos.salidaSistema.textContent = resultado.mensaje;
  elementos.salidaSistema.className = `salida salida--${resultado.tipo}`;
  elementos.interpretacion.textContent = interpretarMensaje(resultado);

  if (esperadoTipo) {
    const validacion = validarObjetivo(resultado, esperadoTipo);
    elementos.validacionObjetivo.textContent = validacion.detalle;
  } else {
    elementos.validacionObjetivo.textContent = "Validación pendiente: ejecuta un caso de prueba o compara con un objetivo esperado.";
  }

  console.log("Salida generada:", resultado);
}

function validarFormulario() {
  const datos = obtenerDatosFormulario();
  const resultado = procesarRegistro(datos);
  mostrarSalida(resultado);
}

function ejecutarCasosPrueba() {
  elementos.tablaPruebas.innerHTML = "";

  casosPrueba.forEach((caso) => {
    const resultado = procesarRegistro(caso.entrada);
    const validacion = validarObjetivo(resultado, caso.esperadoTipo);
    const interpretacion = interpretarMensaje(resultado);

    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${caso.id}. ${caso.descripcion}</td>
      <td>Día: ${caso.entrada.dia || "(vacío)"}<br>Leche: ${caso.entrada.leche}<br>Maíz: ${caso.entrada.maiz}<br>Responsable: ${caso.entrada.responsable}</td>
      <td>${caso.esperadoTipo}</td>
      <td>${resultado.tipo}</td>
      <td>${validacion.cumple ? "Sí" : "No"}</td>
      <td>${interpretacion}</td>
    `;
    elementos.tablaPruebas.appendChild(fila);
  });
}

function limpiar() {
  elementos.dia.value = "";
  elementos.leche.value = "";
  elementos.maiz.value = "";
  elementos.responsable.value = "";
  elementos.salidaSistema.textContent = "Aún no se ha ejecutado ninguna prueba.";
  elementos.salidaSistema.className = "salida";
  elementos.interpretacion.textContent = "Pendiente por analizar.";
  elementos.validacionObjetivo.textContent = "Pendiente por validar.";
  elementos.tablaPruebas.innerHTML = '<tr><td colspan="6">Sin pruebas ejecutadas.</td></tr>';
}

elementos.btnValidar.addEventListener("click", validarFormulario);
elementos.btnCasos.addEventListener("click", ejecutarCasosPrueba);
elementos.btnLimpiar.addEventListener("click", limpiar);
