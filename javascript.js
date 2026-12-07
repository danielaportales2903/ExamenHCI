// =========================================================
// DATOS INICIALES COMPARTIDOS ENTRE TODAS LAS PÁGINAS
// =========================================================
const DEFAULT_PATIENT = {
  nombre: "María Isabel",
  apellidos: "Santana López",
  dni: "71837412",
  sede: "San Miguel",
  correo: "maria.santana@correo.com",
  telefono: "987 654 321",
  foto: ""
};

const DEFAULT_EVENTS = [
  {
    id: 1,
    dia: 4,
    asunto: "Recojo Medicina",
    detalle: "Farmacia Central — Ventanilla 2",
    piso: "Piso 3",
    sede: "CL",
    hora: "08:30 AM",
    indicacion: "Presentar DNI y receta digital"
  },
  {
    id: 2,
    dia: 7,
    asunto: "Oftalmología",
    detalle: "Médico: Dr. Roberto López",
    piso: "Piso 8 (Consultorio 851)",
    sede: "CL",
    hora: "01:15 PM",
    indicacion: "No usar lentes de contacto 4 horas antes"
  },
  {
    id: 3,
    dia: 16,
    asunto: "Muestra Orina",
    detalle: "Laboratorio Clínico — Toma de Muestras",
    piso: "Piso 1",
    sede: "CL",
    hora: "07:45 AM",
    indicacion: "Traer primera orina de la mañana en frasco estéril"
  }
];

const DEFAULT_PATIENTS_DB = [
  {
    dni: "71837412",
    nombreCompleto: "Santana López, María Isabel",
    sede: "San Miguel",
    ultimaAtencion: "8/12/26",
    historial: [
      { fecha: "08/12/2026", diagnostico: "Evaluación Oftalmológica", tratamiento: "Gotas lubricantes cada 8h" },
      { fecha: "15/10/2026", diagnostico: "Chequeo Preventivo Laboral", tratamiento: "Análisis de sangre y orina normales" }
    ]
  },
  {
    dni: "71837469",
    nombreCompleto: "López Soto, Camilo Mariano",
    sede: "Cercado de Lima",
    ultimaAtencion: "7/9/24",
    historial: [
      { fecha: "07/09/2024", diagnostico: "Contractura cervical por oficina", tratamiento: "Fisioterapia 5 sesiones y relajante muscular" }
    ]
  },
  {
    dni: "71839204",
    nombreCompleto: "Quispe Vargas, Andrea Lucía",
    sede: "San Miguel",
    ultimaAtencion: "22/11/26",
    historial: [
      { fecha: "22/11/2026", diagnostico: "Control Medicina General", tratamiento: "Vitamina D por 30 días" }
    ]
  },
  {
    dni: "72451890",
    nombreCompleto: "Mendoza Rivas, Carlos Eduardo",
    sede: "Miraflores",
    ultimaAtencion: "02/12/26",
    historial: [
      { fecha: "02/12/2026", diagnostico: "Gastritis leve por estrés laboral", tratamiento: "Omeprazol 20mg en ayunas por 14 días" }
    ]
  },
  {
    dni: "70984321",
    nombreCompleto: "Huamán Salazar, Rosa Elena",
    sede: "Cercado de Lima",
    ultimaAtencion: "29/11/26",
    historial: [
      { fecha: "29/11/2026", diagnostico: "Chequeo de presión arterial", tratamiento: "Control semanal y reducción de sodio" }
    ]
  },
  {
    dni: "73104588",
    nombreCompleto: "Paredes Chávez, Jorge Luis",
    sede: "Surco",
    ultimaAtencion: "05/12/26",
    historial: [
      { fecha: "05/12/2026", diagnostico: "Lumbalgia mecánica", tratamiento: "Compresas tibias y ejercicios de estiramiento" }
    ]
  }
];

const DEFAULT_DOCTOR_AGENDA = [
  {
    id: 101,
    dia: 7,
    hora: "09:00 AM",
    paciente: "Santana López, María Isabel",
    dni: "71837412",
    motivo: "Chequeo General Post-Laboratorio",
    sede: "San Miguel",
    consultorio: "Piso 2 - Cons. 204"
  },
  {
    id: 102,
    dia: 7,
    hora: "11:30 AM",
    paciente: "Quispe Vargas, Andrea Lucía",
    dni: "71839204",
    motivo: "Lectura de resultados clínicos",
    sede: "San Miguel",
    consultorio: "Piso 2 - Cons. 204"
  },
  {
    id: 103,
    dia: 11,
    hora: "10:00 AM",
    paciente: "López Soto, Camilo Mariano",
    dni: "71837469",
    motivo: "Control de terapia cervical",
    sede: "Cercado de Lima",
    consultorio: "Piso 3 - Cons. 310"
  },
  {
    id: 104,
    dia: 16,
    hora: "04:00 PM",
    paciente: "Huamán Salazar, Rosa Elena",
    dni: "70984321",
    motivo: "Control de presión arterial",
    sede: "Cercado de Lima",
    consultorio: "Piso 3 - Cons. 310"
  },
  {
    id: 105,
    dia: 22,
    hora: "08:30 AM",
    paciente: "Mendoza Rivas, Carlos Eduardo",
    dni: "72451890",
    motivo: "Evaluación digestiva de seguimiento",
    sede: "Miraflores",
    consultorio: "Piso 2 - Cons. 201"
  }
];

function getStorage(key, fallback) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
}

function setStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// =========================================================
// SINCRONIZACIÓN DE PERFIL EN TODAS LAS PÁGINAS DE PACIENTE
// =========================================================
const currentPatient = getStorage("cs_patient", DEFAULT_PATIENT);
const greetingEl = document.getElementById("headerGreeting");
const avatarEl = document.getElementById("headerAvatar");

if (greetingEl) {
  greetingEl.textContent = `Hola, ${currentPatient.nombre}`;
}
if (avatarEl && currentPatient.foto) {
  avatarEl.innerHTML = `<img src="${currentPatient.foto}" alt="Avatar" />`;
}

// =========================================================
// 1. PÁGINA INICIO PACIENTE (index.html)
// =========================================================
const welcomeTitle = document.getElementById("welcomeTitle");
if (welcomeTitle) {
  const events = getStorage("cs_events", DEFAULT_EVENTS);
  welcomeTitle.textContent = `¡Bienvenida a Conecta Salud, ${currentPatient.nombre}!`;
  document.getElementById("sumNombre").textContent = `${currentPatient.nombre} ${currentPatient.apellidos}`;
  document.getElementById("sumDni").textContent = currentPatient.dni;
  document.getElementById("sumSede").textContent = currentPatient.sede;
  document.getElementById("sumTotalCitas").textContent = events.length;
}

// =========================================================
// 2. PÁGINA DATOS DEL PACIENTE (datos-paciente.html)
// =========================================================
const formPaciente = document.getElementById("formPaciente");
if (formPaciente) {
  document.getElementById("nombre").value = currentPatient.nombre;
  document.getElementById("apellidos").value = currentPatient.apellidos;
  document.getElementById("dni").value = currentPatient.dni;
  document.getElementById("sede").value = currentPatient.sede;
  document.getElementById("correo").value = currentPatient.correo;
  document.getElementById("telefono").value = currentPatient.telefono;

  const photoBox = document.getElementById("photoPreviewBox");
  const fotoInput = document.getElementById("fotoInput");
  const photoPreview = document.getElementById("photoPreview");
  const photoPlaceholder = document.getElementById("photoPlaceholder");

  if (currentPatient.foto) {
    photoPreview.src = currentPatient.foto;
    photoPreview.style.display = "block";
    photoPlaceholder.style.display = "none";
  }

  photoBox.addEventListener("click", () => fotoInput.click());

  fotoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      photoPreview.src = reader.result;
      photoPreview.style.display = "block";
      photoPlaceholder.style.display = "none";
      currentPatient.foto = reader.result;
    };
    reader.readAsDataURL(file);
  });

  formPaciente.addEventListener("submit", (e) => {
    e.preventDefault();
    const updated = {
      nombre: document.getElementById("nombre").value.trim(),
      apellidos: document.getElementById("apellidos").value.trim(),
      dni: document.getElementById("dni").value.trim(),
      sede: document.getElementById("sede").value,
      correo: document.getElementById("correo").value.trim(),
      telefono: document.getElementById("telefono").value.trim(),
      foto: currentPatient.foto || ""
    };
    setStorage("cs_patient", updated);

    // También actualizar sus datos en la base de pacientes del médico
    const db = getStorage("cs_patients_db", DEFAULT_PATIENTS_DB);
    const idx = db.findIndex((p) => p.dni === updated.dni);
    if (idx !== -1) {
      db[idx].nombreCompleto = `${updated.apellidos}, ${updated.nombre}`;
      db[idx].sede = updated.sede;
      setStorage("cs_patients_db", db);
    }

    if (greetingEl) greetingEl.textContent = `Hola, ${updated.nombre}`;
    if (avatarEl && updated.foto) avatarEl.innerHTML = `<img src="${updated.foto}" alt="Avatar" />`;
    showToast("✅ Datos guardados y sincronizados en toda la web.");
  });
}

// =========================================================
// 3. PÁGINA CITAS PACIENTE (citas.html - Calendario específico)
// =========================================================
const daysGrid = document.getElementById("daysGrid");
if (daysGrid) {
  let events = getStorage("cs_events", DEFAULT_EVENTS);
  let selectedDay = null;
  let activeEventId = null;

  const listaEventos = document.getElementById("listaEventos");
  const modalDetalle = document.getElementById("modalDetalle");

  function renderEvents() {
    listaEventos.innerHTML = "";
    const filtered = selectedDay ? events.filter((ev) => ev.dia === selectedDay) : events;

    if (filtered.length === 0) {
      listaEventos.innerHTML = `<p class="subtitle">No tienes citas programadas para el día ${selectedDay} de Diciembre.</p>`;
      return;
    }

    filtered.forEach((ev) => {
      const card = document.createElement("div");
      card.className = "event-card";
      card.innerHTML = `
        <div class="event-details">
          <p><strong>Asunto:</strong> ${ev.asunto}</p>
          <p>${ev.detalle}</p>
          <p style="font-size:0.88rem; color:#527087;"><strong>Indicación:</strong> ${ev.indicacion || "Llegar 10 min antes con DNI"}</p>
          <div class="event-meta">
            <span class="tag-pill">📅 ${ev.dia} Dic • ${ev.hora || "09:00 AM"}</span>
            <span class="tag-pill">📍 ${ev.piso}</span>
            <span class="tag-pill">🏥 Sede: ${ev.sede}</span>
          </div>
        </div>
        <button type="button" class="arrow-circle-btn" title="Ver detalle completo">→</button>
      `;
      card.querySelector("button").addEventListener("click", () => openEventModal(ev));
      listaEventos.appendChild(card);
    });
  }

  function renderCalendar() {
    daysGrid.innerHTML = "";
    const emptyCell = document.createElement("div");
    emptyCell.className = "day-cell empty";
    daysGrid.appendChild(emptyCell);

    const eventDays = new Set(events.map((e) => e.dia));

    for (let d = 1; d <= 30; d++) {
      const cell = document.createElement("div");
      cell.className = "day-cell";
      cell.textContent = d;

      if (eventDays.has(d)) cell.classList.add("has-event");
      if (selectedDay === d) cell.classList.add("selected-day");

      cell.addEventListener("click", () => {
        selectedDay = selectedDay === d ? null : d;
        renderCalendar();
        renderEvents();
      });

      daysGrid.appendChild(cell);
    }
  }

  function openEventModal(ev) {
    activeEventId = ev.id;
    document.getElementById("modalTitulo").textContent = ev.asunto;
    document.getElementById("modalCuerpo").innerHTML = `
      <p><strong>Paciente:</strong> ${currentPatient.nombre} ${currentPatient.apellidos} (DNI: ${currentPatient.dni})</p>
      <p><strong>Fecha:</strong> ${ev.dia} de Diciembre de 2026</p>
      <p><strong>Hora programada:</strong> ${ev.hora || "09:00 AM"}</p>
      <p><strong>Servicio / Especialista:</strong> ${ev.detalle}</p>
      <p><strong>Ubicación exacta:</strong> ${ev.piso} — Sede ${ev.sede}</p>
      <p><strong>Recomendación previa:</strong> ${ev.indicacion || "Presentar DNI físico o digital"}</p>
    `;
    modalDetalle.style.display = "flex";
  }

  document.getElementById("cerrarModalDetalle").onclick = () => (modalDetalle.style.display = "none");
  document.getElementById("btnOkDetalle").onclick = () => (modalDetalle.style.display = "none");

  document.getElementById("btnCancelarCita").onclick = () => {
    events = events.filter((e) => e.id !== activeEventId);
    setStorage("cs_events", events);
    modalDetalle.style.display = "none";
    renderCalendar();
    renderEvents();
    showToast("Cita cancelada correctamente.");
  };

  document.getElementById("btnVerTodas").onclick = () => {
    selectedDay = null;
    renderCalendar();
    renderEvents();
  };

  renderCalendar();
  renderEvents();
}

// =========================================================
// 4. PÁGINA RESERVAS PACIENTE (reservas.html - Reserva Express)
// =========================================================
const formReserva = document.getElementById("formReserva");
if (formReserva) {
  formReserva.addEventListener("submit", (e) => {
    e.preventDefault();
    const [asunto, detalle, piso, indicacion] = document.getElementById("motivoSimple").value.split("|");
    const sede = document.getElementById("sedeReserva").value;
    const dia = parseInt(document.getElementById("diaReserva").value, 10);
    const hora = document.getElementById("horaReserva").value;

    const events = getStorage("cs_events", DEFAULT_EVENTS);
    events.push({
      id: Date.now(),
      dia,
      asunto,
      detalle,
      piso,
      sede,
      hora,
      indicacion
    });
    setStorage("cs_events", events);

    // Sincronizar también en la agenda de citas que el médico tiene programadas
    const docAgenda = getStorage("cs_doctor_agenda", DEFAULT_DOCTOR_AGENDA);
    docAgenda.push({
      id: Date.now() + 1,
      dia,
      hora,
      paciente: `${currentPatient.apellidos}, ${currentPatient.nombre}`,
      dni: currentPatient.dni,
      motivo: asunto,
      sede,
      consultorio: piso
    });
    setStorage("cs_doctor_agenda", docAgenda);

    showToast(`✅ Cita "${asunto}" agendada para el ${dia} de Diciembre. Redirigiendo a tus citas...`);
    setTimeout(() => {
      window.location.href = "citas.html";
    }, 1100);
  });
}

// =========================================================
// 5. PÁGINA INICIO MÉDICO (medico-inicio.html)
// =========================================================
const medTotalPacientes = document.getElementById("medTotalPacientes");
if (medTotalPacientes) {
  const db = getStorage("cs_patients_db", DEFAULT_PATIENTS_DB);
  const agenda = getStorage("cs_doctor_agenda", DEFAULT_DOCTOR_AGENDA);
  medTotalPacientes.textContent = db.length;
  document.getElementById("medTotalAgenda").textContent = agenda.length;
}

// =========================================================
// 6. PÁGINA PACIENTES MÉDICO (medico-pacientes.html)
// =========================================================
const listaPacientesEl = document.getElementById("listaPacientes");
if (listaPacientesEl) {
  let patientsDB = getStorage("cs_patients_db", DEFAULT_PATIENTS_DB);
  let selectedPatientDni = null;

  const buscarDniInput = document.getElementById("buscarDni");
  const buscarSedeInput = document.getElementById("buscarSede");
  const modalHistorial = document.getElementById("modalHistorial");

  function renderPatients() {
    const dniQuery = buscarDniInput.value.trim().toLowerCase();
    const sedeQuery = buscarSedeInput.value.trim().toLowerCase();

    const filtered = patientsDB.filter(
      (p) =>
        p.dni.toLowerCase().includes(dniQuery) &&
        p.sede.toLowerCase().includes(sedeQuery)
    );

    listaPacientesEl.innerHTML = "";

    if (filtered.length === 0) {
      listaPacientesEl.innerHTML = `<p class="subtitle">No se encontraron pacientes con ese DNI o Sede.</p>`;
      return;
    }

    filtered.forEach((p) => {
      const card = document.createElement("div");
      card.className = "patient-record-card";
      card.innerHTML = `
        <div class="patient-main-info">
          <h3>${p.nombreCompleto}</h3>
          <p><strong>Sede:</strong> ${p.sede}</p>
          <p><strong>Última atención:</strong> ${p.ultimaAtencion}</p>
        </div>
        <div class="patient-dni-right">
          <span class="dni-badge">DNI: ${p.dni}</span>
          <button type="button" class="btn-secondary small-btn">Ver Historial Médico</button>
        </div>
      `;
      card.addEventListener("click", () => openHistoryModal(p.dni));
      listaPacientesEl.appendChild(card);
    });
  }

  function openHistoryModal(dni) {
    selectedPatientDni = dni;
    const patient = patientsDB.find((p) => p.dni === dni);
    if (!patient) return;

    document.getElementById("histNombrePaciente").textContent = patient.nombreCompleto;
    document.getElementById("histSubtitulo").textContent = `DNI: ${patient.dni} • Sede: ${patient.sede}`;

    const container = document.getElementById("histListaRegistros");
    container.innerHTML = patient.historial
      .map(
        (h) => `
        <div class="history-item">
          <strong>${h.fecha} — ${h.diagnostico}</strong>
          <p>${h.tratamiento}</p>
        </div>
      `
      )
      .join("");

    modalHistorial.style.display = "flex";
  }

  buscarDniInput.addEventListener("input", renderPatients);
  buscarSedeInput.addEventListener("input", renderPatients);

  document.getElementById("btnLimpiarFiltros").addEventListener("click", () => {
    buscarDniInput.value = "";
    buscarSedeInput.value = "";
    renderPatients();
  });

  document.getElementById("cerrarModalHistorial").onclick = () => (modalHistorial.style.display = "none");

  document.getElementById("formNuevaNota").addEventListener("submit", (e) => {
    e.preventDefault();
    const diag = document.getElementById("notaDiagnostico").value.trim();
    const trat = document.getElementById("notaTratamiento").value.trim();
    const patient = patientsDB.find((p) => p.dni === selectedPatientDni);
    if (!patient) return;

    patient.historial.unshift({
      fecha: "07/12/2026",
      diagnostico: diag,
      tratamiento: trat
    });
    patient.ultimaAtencion = "7/12/26";

    setStorage("cs_patients_db", patientsDB);
    document.getElementById("notaDiagnostico").value = "";
    document.getElementById("notaTratamiento").value = "";
    openHistoryModal(selectedPatientDni);
    renderPatients();
    showToast("✅ Atención guardada en el historial clínico.");
  });

  renderPatients();
}

// =========================================================
// 7. PÁGINA CALENDARIO MÉDICO (medico-calendario.html)
// =========================================================
const medicoDaysGrid = document.getElementById("medicoDaysGrid");
if (medicoDaysGrid) {
  const agenda = getStorage("cs_doctor_agenda", DEFAULT_DOCTOR_AGENDA);
  let medSelectedDay = null;
  const listaAgendaMedico = document.getElementById("listaAgendaMedico");

  function renderMedicoAgenda() {
    listaAgendaMedico.innerHTML = "";
    const filtered = medSelectedDay ? agenda.filter((a) => a.dia === medSelectedDay) : agenda;

    if (filtered.length === 0) {
      listaAgendaMedico.innerHTML = `<p class="subtitle">No tienes pacientes programados para el día ${medSelectedDay} de Diciembre.</p>`;
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("div");
      card.className = "event-card";
      card.innerHTML = `
        <div class="event-details">
          <p><strong>Paciente a atender:</strong> ${item.paciente} <span style="color:#527087;">(DNI: ${item.dni})</span></p>
          <p><strong>Motivo:</strong> ${item.motivo}</p>
          <div class="event-meta">
            <span class="tag-pill">📅 ${item.dia} Dic • ${item.hora}</span>
            <span class="tag-pill">🏥 Sede: ${item.sede}</span>
            <span class="tag-pill">🚪 ${item.consultorio}</span>
          </div>
        </div>
        <a href="medico-pacientes.html" class="btn-secondary small-btn" title="Ir a historial">Historial</a>
      `;
      listaAgendaMedico.appendChild(card);
    });
  }

  function renderMedicoCalendar() {
    medicoDaysGrid.innerHTML = "";
    const emptyCell = document.createElement("div");
    emptyCell.className = "day-cell empty";
    medicoDaysGrid.appendChild(emptyCell);

    const busyDays = new Set(agenda.map((a) => a.dia));

    for (let d = 1; d <= 30; d++) {
      const cell = document.createElement("div");
      cell.className = "day-cell";
      cell.textContent = d;

      if (busyDays.has(d)) cell.classList.add("has-event");
      if (medSelectedDay === d) cell.classList.add("selected-day");

      cell.addEventListener("click", () => {
        medSelectedDay = medSelectedDay === d ? null : d;
        renderMedicoCalendar();
        renderMedicoAgenda();
      });

      medicoDaysGrid.appendChild(cell);
    }
  }

  document.getElementById("btnMedVerTodas").onclick = () => {
    medSelectedDay = null;
    renderMedicoCalendar();
    renderMedicoAgenda();
  };

  renderMedicoCalendar();
  renderMedicoAgenda();
}
