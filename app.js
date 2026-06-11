"use strict";

const STORAGE = {
  expedientes: "mvpOnboarding.expedientes",
  audit: "mvpOnboarding.audit",
  queue: "mvpOnboarding.queue",
  role: "mvpOnboarding.role",
  theme: "mvpOnboarding.theme",
  form: "mvpOnboarding.formDraft",
  notifications: "mvpOnboarding.notifications",
  analytics: "mvpOnboarding.analytics",
  consent: "mvpOnboarding.consent"
};

const roles = {
  usuario: { label: "Usuario", deps: ["Usuario"], permissions: ["portal", "documents", "contract", "help"] },
  analista: { label: "Analista TH", deps: ["Talento Humano"], permissions: ["all"] },
  coordinador: { label: "Coordinador", deps: ["Talento Humano"], permissions: ["all"] },
  auditor: { label: "Auditor", deps: ["Auditoria"], permissions: ["audit", "metrics", "security", "all-read"] },
  admin: { label: "Admin", deps: ["Administracion"], permissions: ["all"] },
  juridica: { label: "Juridica", deps: ["Juridica"], permissions: ["contract", "documents", "inbox"] },
  pagos: { label: "Pagos", deps: ["Pagos"], permissions: ["integrations", "inbox"] },
  ti: { label: "TI / Seguridad", deps: ["TI"], permissions: ["integrations", "security", "inbox"] }
};

const navItems = [
  { id: "inbox", label: "Bandeja", icon: "inbox", eyebrow: "Bandeja operativa", title: "Resumen de expedientes" },
  { id: "portal", label: "Portal usuario", icon: "user-check", eyebrow: "Expediente digital", title: "Invitacion, OTP y timeline" },
  { id: "forms", label: "Datos", icon: "clipboard-list", eyebrow: "Captura asincrona", title: "Formulario por secciones" },
  { id: "documents", label: "Documentos", icon: "file-up", eyebrow: "Gestion documental", title: "Checklist y aprobacion documental" },
  { id: "contract", label: "Contrato", icon: "file-signature", eyebrow: "Firma digital", title: "Contrato y evidencias firmadas" },
  { id: "integrations", label: "Integraciones", icon: "plug", eyebrow: "Operacion legada", title: "Planillas y credenciales" },
  { id: "support", label: "Comunicaciones", icon: "messages-square", eyebrow: "Soporte", title: "Notificaciones y ayuda contextual" },
  { id: "metrics", label: "Metricas", icon: "bar-chart-3", eyebrow: "Dashboard", title: "Indicadores del piloto" },
  { id: "security", label: "Seguridad", icon: "shield-check", eyebrow: "Privacidad y accesibilidad", title: "Controles de acceso y retencion" },
  { id: "config", label: "Configuracion", icon: "settings", eyebrow: "Administracion", title: "Checklist documental configurable" }
];

const userStories = [
  ["US-001", "Crear expediente desde invitacion", "Portal usuario"],
  ["US-002", "Autenticacion por OTP", "Portal usuario"],
  ["US-003", "Consentimiento de tratamiento de datos", "Portal usuario"],
  ["US-004", "Timeline de expediente", "Portal usuario"],
  ["US-005", "Formulario por secciones con autoguardado", "Datos"],
  ["US-006", "Modo borrador offline/PWA", "Datos"],
  ["US-007", "Validaciones de campos en lenguaje simple", "Datos"],
  ["US-008", "Checklist documental configurable", "Documentos / Configuracion"],
  ["US-009", "Carga de documentos con reintentos", "Documentos"],
  ["US-010", "Prevalidacion de formato y tamano", "Documentos"],
  ["US-011", "Observaciones por documento", "Documentos"],
  ["US-012", "Aprobacion documental por dependencia", "Documentos"],
  ["US-013", "Generacion de contrato desde plantilla", "Contrato"],
  ["US-014", "Integracion con proveedor de firma digital", "Contrato"],
  ["US-015", "Repositorio de documentos firmados", "Contrato"],
  ["US-016", "Bandeja por rol/dependencia", "Bandeja"],
  ["US-017", "Alertas de SLA", "Bandeja"],
  ["US-018", "Bitacora de auditoria", "Bandeja"],
  ["US-019", "Exportacion validada a planillas", "Integraciones"],
  ["US-020", "Confirmacion de procesamiento de planillas", "Integraciones"],
  ["US-021", "Solicitud de credenciales", "Integraciones"],
  ["US-022", "Notificaciones multicanal", "Comunicaciones"],
  ["US-023", "Centro de ayuda contextual", "Comunicaciones"],
  ["US-024", "Canal de ventanilla asistida", "Comunicaciones"],
  ["US-025", "Dashboard de avance ejecutivo", "Metricas"],
  ["US-026", "Eventos analiticos del funnel", "Metricas"],
  ["US-027", "Reporte de calidad documental", "Metricas Post-MVP"],
  ["US-028", "Control de acceso por rol", "Seguridad"],
  ["US-029", "Cifrado y retencion documental", "Seguridad"],
  ["US-030", "Accesibilidad WCAG AA", "Seguridad"]
];

const initialDocs = [
  { id: "doc-id", name: "Documento de identidad", required: true, formats: "PDF/JPG/PNG", maxMb: 5, validator: "Talento Humano", validity: "Vigente", status: "Pendiente", progress: 0, attempts: 0, hash: "", comment: "" },
  { id: "doc-bank", name: "Certificacion bancaria", required: true, formats: "PDF", maxMb: 4, validator: "Pagos", validity: "30 dias", status: "Pendiente", progress: 0, attempts: 0, hash: "", comment: "" },
  { id: "doc-degree", name: "Titulo o acta", required: true, formats: "PDF/JPG/PNG", maxMb: 8, validator: "Talento Humano", validity: "No aplica", status: "Pendiente", progress: 0, attempts: 0, hash: "", comment: "" },
  { id: "doc-tax", name: "Registro tributario", required: false, formats: "PDF", maxMb: 3, validator: "Juridica", validity: "Anual", status: "Pendiente", progress: 0, attempts: 0, hash: "", comment: "" }
];

const seedExpedientes = [
  {
    id: "EXP-1001",
    name: "Laura Gomez",
    email: "laura.gomez@example.com",
    phone: "+57 300 111 2233",
    roleName: "Docente catedra",
    contractType: "Prestacion de servicios",
    state: "Invitado",
    owner: "Ana Ruiz",
    dependency: "Talento Humano",
    slaHours: 18,
    createdAt: "2026-06-08",
    lastUpdate: "2026-06-11 08:30",
    nextStep: "Validar OTP y aceptar consentimiento",
    formProgress: 30,
    documents: clone(initialDocs),
    contract: { generated: false, signed: false, hash: "", receipt: "" },
    payroll: { exported: false, checksum: "", result: "Pendiente", reason: "" },
    credentials: { requested: false, status: "Pendiente" },
    assisted: false,
    timeline: [
      event("Sistema", "Expediente creado", "Borrador", "Invitado"),
      event("Sistema", "Invitacion enviada por email/SMS", "Nuevo", "Invitado")
    ]
  },
  {
    id: "EXP-1002",
    name: "Miguel Torres",
    email: "miguel.torres@example.com",
    phone: "+57 310 998 4433",
    roleName: "Investigador",
    contractType: "Termino fijo",
    state: "Documentos en revision",
    owner: "Camilo Perez",
    dependency: "Juridica",
    slaHours: 42,
    createdAt: "2026-06-05",
    lastUpdate: "2026-06-10 17:20",
    nextStep: "Aprobar documentos juridicos",
    formProgress: 100,
    documents: clone(initialDocs).map((doc, index) => ({ ...doc, status: index < 2 ? "Cargado" : doc.status, progress: index < 2 ? 100 : 0, attempts: index < 2 ? 1 : 0, hash: index < 2 ? shortHash(doc.id) : "" })),
    contract: { generated: false, signed: false, hash: "", receipt: "" },
    payroll: { exported: false, checksum: "", result: "Pendiente", reason: "" },
    credentials: { requested: false, status: "Pendiente" },
    assisted: false,
    timeline: [
      event("Miguel Torres", "Formulario completado", "Invitado", "Datos completos"),
      event("Miguel Torres", "Documentos cargados", "Datos completos", "Documentos en revision")
    ]
  },
  {
    id: "EXP-1003",
    name: "Diana Rojas",
    email: "diana.rojas@example.com",
    phone: "+57 315 555 6677",
    roleName: "Administrativa",
    contractType: "Termino indefinido",
    state: "Firma pendiente",
    owner: "Sofia Leon",
    dependency: "Talento Humano",
    slaHours: 8,
    createdAt: "2026-06-04",
    lastUpdate: "2026-06-11 07:05",
    nextStep: "Firmar contrato digital",
    formProgress: 100,
    documents: clone(initialDocs).map((doc) => ({ ...doc, status: "Aprobado", progress: 100, attempts: 1, hash: shortHash(doc.id) })),
    contract: { generated: true, signed: false, hash: shortHash("contract-1003"), receipt: "" },
    payroll: { exported: false, checksum: "", result: "Pendiente", reason: "" },
    credentials: { requested: false, status: "Pendiente" },
    assisted: false,
    timeline: [
      event("Juridica", "Contrato generado desde plantilla v1.4", "Documentos aprobados", "Firma pendiente")
    ]
  },
  {
    id: "EXP-1004",
    name: "Andres Molina",
    email: "andres.molina@example.com",
    phone: "+57 301 777 8888",
    roleName: "Contratista TI",
    contractType: "Prestacion de servicios",
    state: "Cerrado",
    owner: "Ana Ruiz",
    dependency: "TI",
    slaHours: 72,
    createdAt: "2026-06-01",
    lastUpdate: "2026-06-09 16:10",
    nextStep: "Sin pendientes",
    formProgress: 100,
    documents: clone(initialDocs).map((doc) => ({ ...doc, status: "Aprobado", progress: 100, attempts: 1, hash: shortHash(doc.id) })),
    contract: { generated: true, signed: true, hash: shortHash("contract-1004"), receipt: "REC-20260609-1004" },
    payroll: { exported: true, checksum: "CHK-9FA2-1004", result: "Aceptado", reason: "" },
    credentials: { requested: true, status: "Cumplido" },
    assisted: true,
    timeline: [
      event("Usuario", "Contrato firmado", "Firma pendiente", "Firmado"),
      event("Pagos", "Planilla aceptada", "Firmado", "Cerrado")
    ]
  }
];

let state = {
  view: "inbox",
  role: read(STORAGE.role, "analista"),
  theme: read(STORAGE.theme, "light"),
  search: "",
  selectedId: "EXP-1001",
  expedientes: read(STORAGE.expedientes, seedExpedientes),
  audit: read(STORAGE.audit, []),
  queue: read(STORAGE.queue, []),
  formDraft: read(STORAGE.form, { personal: {}, labor: {}, emergency: {} }),
  notifications: read(STORAGE.notifications, [
    { id: "N-1", channel: "Email", template: "Invitacion", to: "laura.gomez@example.com", status: "Enviado" },
    { id: "N-2", channel: "WhatsApp", template: "Firma pendiente", to: "+57 315 555 6677", status: "Pendiente" }
  ]),
  analytics: read(STORAGE.analytics, [
    { name: "inicio", count: 48 },
    { name: "paso_completado", count: 36 },
    { name: "carga_fallida", count: 9 },
    { name: "observacion", count: 7 },
    { name: "firma", count: 18 },
    { name: "cierre", count: 14 }
  ]),
  consent: read(STORAGE.consent, null)
};

const els = {};

document.addEventListener("DOMContentLoaded", () => {
  els.app = document.querySelector("#app");
  els.nav = document.querySelector("#nav");
  els.role = document.querySelector("#roleSelect");
  els.search = document.querySelector("#searchInput");
  els.themeToggle = document.querySelector("#themeToggle");
  els.title = document.querySelector("#viewTitle");
  els.eyebrow = document.querySelector("#viewEyebrow");
  els.menuToggle = document.querySelector("#menuToggle");
  els.sidebarNav = document.querySelector("#sidebarNav");
  els.resetBtn = document.querySelector("#resetBtn");

  els.role.value = state.role;
  applyTheme();
  bindShell();
  render();
});

function bindShell() {
  els.role.addEventListener("change", (eventTarget) => {
    state.role = eventTarget.target.value;
    write(STORAGE.role, state.role);
    addAudit("Sistema", "Cambio de rol activo a " + roles[state.role].label, "-", "-");
    toast("Rol activo: " + roles[state.role].label);
    render();
  });

  els.search.addEventListener("input", (eventTarget) => {
    state.search = eventTarget.target.value.trim().toLowerCase();
    renderView();
  });

  els.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    write(STORAGE.theme, state.theme);
    applyTheme();
    toast("Tema " + (state.theme === "dark" ? "oscuro" : "claro") + " activo");
  });

  els.menuToggle.addEventListener("click", () => {
    const next = els.sidebarNav.classList.toggle("hidden");
    els.menuToggle.setAttribute("aria-expanded", String(!next));
  });

  els.resetBtn.addEventListener("click", () => {
    Object.values(STORAGE).forEach((key) => localStorage.removeItem(key));
    state = {
      ...state,
      role: "analista",
      theme: "light",
      selectedId: "EXP-1001",
      expedientes: clone(seedExpedientes),
      audit: [],
      queue: [],
      formDraft: { personal: {}, labor: {}, emergency: {} },
      notifications: [],
      analytics: [
        { name: "inicio", count: 48 },
        { name: "paso_completado", count: 36 },
        { name: "carga_fallida", count: 9 },
        { name: "observacion", count: 7 },
        { name: "firma", count: 18 },
        { name: "cierre", count: 14 }
      ],
      consent: null
    };
    els.role.value = state.role;
    applyTheme();
    persistAll();
    toast("Demo reiniciada");
    render();
  });
}

function render() {
  renderNav();
  renderView();
  refreshIcons();
}

function renderNav() {
  els.nav.innerHTML = navItems.map((item) => `
    <button class="nav-button" type="button" data-view="${item.id}" aria-current="${state.view === item.id ? "page" : "false"}">
      <i data-lucide="${item.icon}" aria-hidden="true"></i>
      <span>${item.label}</span>
    </button>
  `).join("");

  els.nav.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.view = button.dataset.view;
      const item = navItems.find((entry) => entry.id === state.view);
      els.title.textContent = item.title;
      els.eyebrow.textContent = item.eyebrow;
      renderNav();
      renderView();
      if (window.innerWidth < 1024) els.sidebarNav.classList.add("hidden");
    });
  });
}

function applyTheme() {
  const isDark = state.theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  document.body.classList.toggle("dark", isDark);
  if (!els.themeToggle) return;
  els.themeToggle.setAttribute("aria-pressed", String(isDark));
  els.themeToggle.innerHTML = `
    <i data-lucide="${isDark ? "sun" : "moon"}" aria-hidden="true"></i>
    <span>${isDark ? "Modo claro" : "Modo oscuro"}</span>
  `;
  refreshIcons();
}

function renderView() {
  const item = navItems.find((entry) => entry.id === state.view);
  els.title.textContent = item.title;
  els.eyebrow.textContent = item.eyebrow;
  const renderer = {
    inbox: renderInbox,
    portal: renderPortal,
    forms: renderForms,
    documents: renderDocuments,
    contract: renderContract,
    integrations: renderIntegrations,
    support: renderSupport,
    metrics: renderMetrics,
    security: renderSecurity,
    config: renderConfig
  }[state.view];
  els.app.innerHTML = renderer();
  bindViewEvents();
  refreshIcons();
}

function renderInbox() {
  const expedientes = filteredExpedientes();
  const counts = countByState();
  return `
    <div class="grid gap-4 xl:grid-cols-[1fr_360px]">
      <section class="space-y-4">
        <div class="grid gap-3 md:grid-cols-4">
          ${metricCard("Activos", state.expedientes.filter((exp) => exp.state !== "Cerrado").length, "Expedientes en tramite", "folder-kanban")}
          ${metricCard("SLA critico", state.expedientes.filter((exp) => exp.slaHours <= 24 && exp.state !== "Cerrado").length, "Menos de 24 horas", "alarm-clock")}
          ${metricCard("Documentos", documentApprovalRate() + "%", "Aprobacion documental", "badge-check")}
          ${metricCard("Cierres", counts.Cerrado || 0, "Expedientes completados", "check-circle")}
        </div>

        <div class="panel">
          <div class="flex flex-col gap-3 border-b border-line p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 class="font-bold">Bandeja por rol/dependencia</h3>
              <p class="text-sm text-slate-600">Filtros por estado, SLA, fecha y tipo de tramite. Cubre US-016 y US-017.</p>
            </div>
            <button class="primary-button" type="button" data-action="create-invite">
              <i data-lucide="send" aria-hidden="true"></i>
              Crear invitacion
            </button>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Expediente</th>
                  <th>Estado</th>
                  <th>SLA</th>
                  <th>Responsable</th>
                  <th>Proximo paso</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                ${expedientes.map((exp) => `
                  <tr>
                    <td>
                      <button class="font-bold text-brand underline-offset-2 hover:underline" type="button" data-action="select-exp" data-id="${exp.id}">${exp.id}</button>
                      <p class="text-sm">${exp.name}</p>
                      <p class="text-xs text-slate-500">${exp.roleName} · ${exp.contractType}</p>
                    </td>
                    <td>${statusChip(exp.state)}</td>
                    <td>${slaChip(exp.slaHours)}</td>
                    <td><p>${exp.owner}</p><p class="text-xs text-slate-500">${exp.dependency}</p></td>
                    <td class="max-w-xs text-sm text-slate-700">${exp.nextStep}</td>
                    <td>
                      <div class="flex flex-wrap gap-2">
                        <button class="secondary-button" type="button" data-action="select-exp" data-id="${exp.id}">
                          <i data-lucide="eye" aria-hidden="true"></i> Ver
                        </button>
                        <button class="secondary-button" type="button" data-action="advance-exp" data-id="${exp.id}">
                          <i data-lucide="chevrons-right" aria-hidden="true"></i> Avanzar
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <aside class="space-y-4">
        ${selectedSummary()}
        ${auditPanel()}
      </aside>
    </div>
  `;
}

function renderPortal() {
  const exp = selectedExp();
  return `
    <div class="grid gap-4 xl:grid-cols-[1fr_420px]">
      <section class="space-y-4">
        <div class="panel p-4">
          <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <h3 class="text-lg font-bold">Crear expediente desde invitacion</h3>
              <p class="text-sm text-slate-600">US-001: genera expediente en estado Invitado y envia enlace con expiracion.</p>
            </div>
            <button class="primary-button" type="button" data-action="create-invite">
              <i data-lucide="mail-plus" aria-hidden="true"></i>
              Crear invitacion
            </button>
          </div>
          <div class="mt-4 grid gap-3 md:grid-cols-3">
            <label class="block text-sm font-semibold">Nombre<input id="inviteName" class="field mt-1 w-full" value="Nuevo Usuario" /></label>
            <label class="block text-sm font-semibold">Email<input id="inviteEmail" class="field mt-1 w-full" value="nuevo.usuario@example.com" /></label>
            <label class="block text-sm font-semibold">Celular<input id="invitePhone" class="field mt-1 w-full" value="+57 300 000 0000" /></label>
          </div>
        </div>

        <div class="panel p-4">
          <h3 class="text-lg font-bold">Autenticacion por OTP</h3>
          <p class="text-sm text-slate-600">US-002: valida OTP, limita reintentos y registra acceso. Codigo demo: 123456.</p>
          <div class="mt-4 flex flex-col gap-3 sm:flex-row">
            <label class="grow text-sm font-semibold">Codigo OTP<input id="otpInput" class="field mt-1 w-full" inputmode="numeric" maxlength="6" placeholder="123456" /></label>
            <button class="primary-button self-end" type="button" data-action="validate-otp">
              <i data-lucide="key-round" aria-hidden="true"></i>
              Validar OTP
            </button>
          </div>
          <p id="otpHelp" class="mt-2 text-sm text-slate-600">Reintentos disponibles: 3.</p>
        </div>

        <div class="panel p-4">
          <h3 class="text-lg font-bold">Consentimiento de datos</h3>
          <p class="text-sm text-slate-600">US-003: registra version de politica, fecha, IP/dispositivo y aceptacion.</p>
          <div class="mt-4 rounded-lg border border-line bg-mist p-3 text-sm">
            Politica v2026.06: autorizo tratamiento de datos para incorporacion, validacion documental, firma, pagos y creacion de credenciales.
          </div>
          <label class="mt-4 flex items-start gap-3 text-sm">
            <input id="consentCheck" type="checkbox" class="mt-1 h-4 w-4" ${state.consent ? "checked" : ""} />
            <span>Acepto la politica y entiendo que mis eventos quedan en auditoria.</span>
          </label>
          <button class="primary-button mt-3" type="button" data-action="accept-consent">
            <i data-lucide="shield-check" aria-hidden="true"></i>
            Registrar consentimiento
          </button>
          ${state.consent ? `<p class="mt-2 text-sm text-ok">Aceptado el ${state.consent.date} desde ${state.consent.device}.</p>` : ""}
        </div>
      </section>

      <aside class="panel p-4">
        <h3 class="text-lg font-bold">Timeline de expediente</h3>
        <p class="mb-4 text-sm text-slate-600">US-004: estados, fecha, responsable y proximo paso en lenguaje claro.</p>
        ${timeline(exp)}
      </aside>
    </div>
  `;
}

function renderForms() {
  const exp = selectedExp();
  const draft = state.formDraft;
  return `
    <div class="grid gap-4 xl:grid-cols-[1fr_360px]">
      <section class="panel p-4">
        <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 class="text-lg font-bold">Formulario por secciones</h3>
            <p class="text-sm text-slate-600">US-005 a US-007: autoguardado local/servidor simulado, borrador offline y errores claros.</p>
          </div>
          <button class="secondary-button" type="button" data-action="sync-queue">
            <i data-lucide="refresh-cw" aria-hidden="true"></i>
            Sincronizar cola
          </button>
        </div>

        <form id="draftForm" class="mt-4 grid gap-4">
          ${formSection("personal", "Datos personales", [
            ["fullName", "Nombre completo", exp.name],
            ["documentId", "Numero de documento", "1020304050"],
            ["address", "Direccion", "Calle 10 # 20-30"]
          ], draft.personal)}
          ${formSection("labor", "Datos laborales", [
            ["position", "Cargo", exp.roleName],
            ["contractType", "Tipo de contrato", exp.contractType],
            ["startDate", "Fecha de inicio", "2026-07-01"]
          ], draft.labor)}
          ${formSection("emergency", "Contacto de emergencia", [
            ["contactName", "Nombre", "Maria Gomez"],
            ["contactPhone", "Telefono", "+57 300 444 5566"],
            ["relationship", "Parentesco", "Familiar"]
          ], draft.emergency)}
        </form>
      </section>

      <aside class="space-y-4">
        <div class="panel p-4">
          <h3 class="font-bold">Estado de avance</h3>
          <div class="mt-3 flex items-center justify-between text-sm">
            <span>${exp.formProgress}% completado</span>
            <span>${state.queue.length} pendientes</span>
          </div>
          <div class="progress-shell mt-2"><div class="progress-bar" style="width:${exp.formProgress}%"></div></div>
          <button class="primary-button mt-4" type="button" data-action="complete-form">
            <i data-lucide="save" aria-hidden="true"></i>
            Guardar y completar
          </button>
        </div>
        ${queuePanel()}
      </aside>
    </div>
  `;
}

function renderDocuments() {
  const exp = selectedExp();
  return `
    <div class="grid gap-4 xl:grid-cols-[1fr_360px]">
      <section class="panel">
        <div class="border-b border-line p-4">
          <h3 class="text-lg font-bold">Checklist documental</h3>
          <p class="text-sm text-slate-600">US-008 a US-012: configuracion, carga con reintentos, prevalidacion, observacion y aprobacion por dependencia.</p>
        </div>
        <div class="divide-y divide-line">
          ${exp.documents.map((doc) => documentRow(exp, doc)).join("")}
        </div>
      </section>

      <aside class="space-y-4">
        ${selectedSummary()}
        ${queuePanel()}
      </aside>
    </div>
  `;
}

function renderContract() {
  const exp = selectedExp();
  return `
    <div class="grid gap-4 xl:grid-cols-[1fr_360px]">
      <section class="panel p-4">
        <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <h3 class="text-lg font-bold">Contrato desde plantilla versionada</h3>
            <p class="text-sm text-slate-600">US-013 a US-015: genera contrato, firma digital simulada y conserva evidencias.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button class="secondary-button" type="button" data-action="generate-contract">
              <i data-lucide="file-text" aria-hidden="true"></i>
              Generar contrato
            </button>
            <button class="primary-button" type="button" data-action="sign-contract">
              <i data-lucide="pen-line" aria-hidden="true"></i>
              Firmar
            </button>
          </div>
        </div>
        <div class="mt-4 rounded-lg border border-line bg-mist p-4">
          <div class="flex items-center justify-between gap-3">
            <p class="font-bold">Plantilla contrato v1.4</p>
            ${exp.contract.signed ? statusChip("Firmado") : exp.contract.generated ? statusChip("Firma pendiente") : statusChip("Pendiente")}
          </div>
          <div class="mt-4 grid gap-3 md:grid-cols-2">
            <p><span class="text-sm font-semibold text-slate-500">Contratista</span><br>${exp.name}</p>
            <p><span class="text-sm font-semibold text-slate-500">Tipo</span><br>${exp.contractType}</p>
            <p><span class="text-sm font-semibold text-slate-500">Hash</span><br>${exp.contract.hash || "Sin generar"}</p>
            <p><span class="text-sm font-semibold text-slate-500">Comprobante</span><br>${exp.contract.receipt || "Pendiente"}</p>
          </div>
        </div>
      </section>

      <aside class="panel p-4">
        <h3 class="font-bold">Repositorio firmado</h3>
        <div class="mt-3 space-y-3">
          ${state.expedientes.filter((item) => item.contract.signed).map((item) => `
            <div class="rounded-lg border border-line p-3">
              <p class="font-bold">${item.id} · ${item.name}</p>
              <p class="text-sm text-slate-600">Hash ${item.contract.hash}</p>
              <p class="text-sm text-slate-600">Comprobante ${item.contract.receipt}</p>
            </div>
          `).join("") || `<p class="text-sm text-slate-600">Aun no hay contratos firmados.</p>`}
        </div>
      </aside>
    </div>
  `;
}

function renderIntegrations() {
  const exp = selectedExp();
  return `
    <div class="grid gap-4 xl:grid-cols-3">
      <section class="panel p-4 xl:col-span-2">
        <h3 class="text-lg font-bold">Exportacion validada a planillas</h3>
        <p class="text-sm text-slate-600">US-019 y US-020: genera CSV/XLSX simulado con checksum y permite registrar respuesta.</p>
        <div class="mt-4 flex flex-wrap gap-2">
          <button class="primary-button" type="button" data-action="export-payroll">
            <i data-lucide="download" aria-hidden="true"></i>
            Exportar CSV
          </button>
          <button class="secondary-button" type="button" data-action="mark-payroll-ok">
            <i data-lucide="check" aria-hidden="true"></i>
            Marcar aceptado
          </button>
          <button class="secondary-button" type="button" data-action="mark-payroll-rejected">
            <i data-lucide="x" aria-hidden="true"></i>
            Marcar rechazado
          </button>
        </div>
        <div class="mt-4 grid gap-3 md:grid-cols-3">
          ${miniFact("Exportado", exp.payroll.exported ? "Si" : "No")}
          ${miniFact("Checksum", exp.payroll.checksum || "Pendiente")}
          ${miniFact("Resultado", exp.payroll.result)}
        </div>
      </section>

      <section class="panel p-4">
        <h3 class="text-lg font-bold">Solicitud de credenciales</h3>
        <p class="text-sm text-slate-600">US-021: tarea para TI/seguridad con datos minimos y estado.</p>
        <button class="primary-button mt-4" type="button" data-action="request-credentials">
          <i data-lucide="id-card" aria-hidden="true"></i>
          Solicitar credenciales
        </button>
        <div class="mt-4">
          ${statusChip(exp.credentials.status)}
          <p class="mt-2 text-sm text-slate-600">${exp.credentials.requested ? "Tarea creada para TI." : "Sin solicitud activa."}</p>
        </div>
      </section>

      <section class="panel p-4 xl:col-span-3">
        <h3 class="font-bold">Historial de integraciones</h3>
        <div class="table-wrap mt-3">
          <table class="data-table">
            <thead><tr><th>Expediente</th><th>Planilla</th><th>Checksum</th><th>Credenciales</th><th>Dependencia</th></tr></thead>
            <tbody>
              ${state.expedientes.map((item) => `<tr><td>${item.id}<br><span class="text-sm text-slate-500">${item.name}</span></td><td>${item.payroll.result}</td><td>${item.payroll.checksum || "-"}</td><td>${item.credentials.status}</td><td>${item.dependency}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderSupport() {
  const exp = selectedExp();
  return `
    <div class="grid gap-4 xl:grid-cols-[1fr_380px]">
      <section class="panel p-4">
        <h3 class="text-lg font-bold">Notificaciones multicanal</h3>
        <p class="text-sm text-slate-600">US-022: plantillas para invitacion, observacion, firma pendiente y cierre.</p>
        <div class="mt-4 grid gap-3 md:grid-cols-4">
          ${["Invitacion", "Observacion", "Firma pendiente", "Cierre"].map((template) => `
            <button class="secondary-button justify-start" type="button" data-action="send-notification" data-template="${template}">
              <i data-lucide="send" aria-hidden="true"></i>
              ${template}
            </button>
          `).join("")}
        </div>
        <div class="mt-4 space-y-2">
          ${state.notifications.map((item) => `
            <div class="flex flex-col gap-2 rounded-lg border border-line p-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p class="font-bold">${item.template} · ${item.channel}</p>
                <p class="text-sm text-slate-600">${item.to}</p>
              </div>
              ${statusChip(item.status)}
            </div>
          `).join("") || `<p class="text-sm text-slate-600">No hay notificaciones registradas.</p>`}
        </div>
      </section>

      <aside class="space-y-4">
        <section class="panel p-4">
          <h3 class="font-bold">Ayuda contextual</h3>
          <p class="mt-2 text-sm text-slate-600">US-023: instrucciones simples, ejemplos y contacto de soporte para el paso actual.</p>
          <div class="mt-3 rounded-lg border border-line bg-mist p-3 text-sm">
            Para ${exp.nextStep.toLowerCase()}, revise que los documentos sean legibles, no superen el tamano maximo y correspondan al titular.
          </div>
        </section>
        <section class="panel p-4">
          <h3 class="font-bold">Ventanilla asistida</h3>
          <p class="mt-2 text-sm text-slate-600">US-024: registra operador, asistencia y consentimiento del usuario.</p>
          <button class="primary-button mt-3" type="button" data-action="assisted-channel">
            <i data-lucide="headphones" aria-hidden="true"></i>
            Registrar asistencia
          </button>
          <p class="mt-2 text-sm ${exp.assisted ? "text-ok" : "text-slate-600"}">${exp.assisted ? "Asistencia registrada con consentimiento." : "Sin asistencia registrada."}</p>
        </section>
      </aside>
    </div>
  `;
}

function renderMetrics() {
  const states = countByState();
  const total = state.expedientes.length || 1;
  return `
    <div class="grid gap-4 xl:grid-cols-[1fr_420px]">
      <section class="space-y-4">
        <div class="grid gap-3 md:grid-cols-4">
          ${metricCard("Piloto", total, "Expedientes creados", "activity")}
          ${metricCard("Abandono", "11%", "Usuarios sin completar", "log-out")}
          ${metricCard("Tiempo medio", "3.8 dias", "De invitacion a cierre", "timer")}
          ${metricCard("SLA", "86%", "Cumplimiento actual", "gauge")}
        </div>
        <div class="panel p-4">
          <h3 class="text-lg font-bold">Dashboard de avance ejecutivo</h3>
          <p class="text-sm text-slate-600">US-025: expedientes por estado, tiempos, abandono, completados y SLA.</p>
          <div class="mt-4 grid gap-3">
            ${Object.entries(states).map(([name, count]) => barRow(name, count, Math.round((count / total) * 100))).join("")}
          </div>
        </div>
        <div class="panel p-4">
          <h3 class="text-lg font-bold">Eventos analiticos del funnel</h3>
          <p class="text-sm text-slate-600">US-026: inicio, paso completado, carga fallida, observacion, firma y cierre.</p>
          <div class="mt-4 grid gap-3 md:grid-cols-3">
            ${state.analytics.map((item) => metricCard(item.name, item.count, "Eventos registrados", "mouse-pointer-click")).join("")}
          </div>
        </div>
      </section>
      <aside class="panel p-4">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 class="font-bold">Calidad documental</h3>
            <p class="text-sm text-slate-600">US-027 Post-MVP: ranking de observaciones por tipo y dependencia.</p>
          </div>
          <span class="chip chip-info">Post-MVP</span>
        </div>
        <div class="mt-4 space-y-3">
          ${["Certificacion bancaria", "Documento de identidad", "Registro tributario"].map((name, index) => barRow(name, 7 - index * 2, 82 - index * 20)).join("")}
        </div>
      </aside>
    </div>
  `;
}

function renderSecurity() {
  const matrix = [
    ["usuario", "Portal, documentos propios, contrato"],
    ["analista", "Bandeja TH, observaciones, aprobaciones"],
    ["coordinador", "SLA, metricas, priorizacion"],
    ["auditor", "Bitacora y descargas auditadas"],
    ["admin", "Configuracion y RBAC"],
    ["juridica", "Contrato y documentos asignados"],
    ["pagos", "Planillas"],
    ["ti", "Credenciales y seguridad"]
  ];
  return `
    <div class="grid gap-4 xl:grid-cols-[1fr_380px]">
      <section class="panel p-4">
        <h3 class="text-lg font-bold">Control de acceso por rol</h3>
        <p class="text-sm text-slate-600">US-028: RBAC con roles usuario, analista, coordinador, auditor, admin y dependencias.</p>
        <div class="mt-4 grid gap-3 md:grid-cols-2">
          ${matrix.map(([role, desc]) => `
            <div class="rounded-lg border border-line p-3 ${role === state.role ? "" : "role-locked"}">
              <p class="font-bold">${roles[role].label}</p>
              <p class="text-sm text-slate-600">${desc}</p>
            </div>
          `).join("")}
        </div>
      </section>
      <aside class="space-y-4">
        <section class="panel p-4">
          <h3 class="font-bold">Cifrado y retencion</h3>
          <p class="mt-2 text-sm text-slate-600">US-029: cifrado en transito/reposo, politica de retencion y descargas auditadas.</p>
          <div class="mt-3 space-y-2">
            ${statusLine("TLS activo", true)}
            ${statusLine("Repositorio cifrado", true)}
            ${statusLine("Retencion 10 anos", true)}
            ${statusLine("Descargas auditadas", true)}
          </div>
        </section>
        <section class="panel p-4">
          <h3 class="font-bold">Accesibilidad WCAG AA</h3>
          <p class="mt-2 text-sm text-slate-600">US-030: contraste, teclado, labels, textos claros y responsive.</p>
          <div class="mt-3 space-y-2">
            ${statusLine("Foco visible", true)}
            ${statusLine("Labels en formularios", true)}
            ${statusLine("Responsive", true)}
            ${statusLine("Lenguaje simple", true)}
          </div>
        </section>
      </aside>
    </div>
  `;
}

function renderConfig() {
  return `
    <div class="space-y-4">
      <section class="panel">
        <div class="border-b border-line p-4">
          <h3 class="text-lg font-bold">Checklist documental configurable</h3>
          <p class="text-sm text-slate-600">US-008: obligatorio/opcional, formato, vigencia y dependencia validadora.</p>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Documento</th><th>Obligatorio</th><th>Formatos</th><th>Vigencia</th><th>Validador</th><th>Accion</th></tr></thead>
            <tbody>
              ${initialDocs.map((doc) => `
                <tr>
                  <td class="font-bold">${doc.name}</td>
                  <td>${doc.required ? "Si" : "Opcional"}</td>
                  <td>${doc.formats}</td>
                  <td>${doc.validity}</td>
                  <td>${doc.validator}</td>
                  <td><button class="secondary-button" type="button" data-action="toggle-required" data-doc="${doc.id}"><i data-lucide="settings-2" aria-hidden="true"></i> Simular cambio</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="panel">
        <div class="border-b border-line p-4">
          <h3 class="text-lg font-bold">Matriz de cobertura del backlog</h3>
          <p class="text-sm text-slate-600">Trazabilidad explicita de las 30 historias importadas desde el CSV.</p>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>US</th><th>Historia</th><th>Vista del prototipo</th><th>Estado</th></tr></thead>
            <tbody>
              ${userStories.map(([id, summary, view]) => `
                <tr>
                  <td class="font-bold text-brand">${id}</td>
                  <td>${summary}</td>
                  <td>${view}</td>
                  <td>${statusChip(id === "US-027" ? "Post-MVP visible" : "Cubierta")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function bindViewEvents() {
  document.querySelectorAll("[data-action]").forEach((element) => {
    element.addEventListener("click", handleAction);
  });

  const form = document.querySelector("#draftForm");
  if (form) {
    form.querySelectorAll("input").forEach((input) => {
      input.addEventListener("input", () => {
        const section = input.dataset.section;
        state.formDraft[section][input.name] = input.value;
        write(STORAGE.form, state.formDraft);
        enqueue("Autoguardado", "Borrador " + section + " pendiente/enviado segun conectividad");
        toast("Autoguardado local realizado");
        renderView();
      });
    });
  }
}

function handleAction(eventTarget) {
  const button = eventTarget.currentTarget;
  const action = button.dataset.action;
  const id = button.dataset.id || state.selectedId;
  const exp = state.expedientes.find((item) => item.id === id) || selectedExp();

  if (action === "select-exp") {
    state.selectedId = id;
    toast("Expediente seleccionado: " + id);
    renderView();
    return;
  }

  if (action === "create-invite") {
    createInvitation();
    return;
  }

  if (action === "advance-exp") {
    advanceExpediente(exp);
    return;
  }

  if (action === "validate-otp") {
    validateOtp();
    return;
  }

  if (action === "accept-consent") {
    acceptConsent();
    return;
  }

  if (action === "sync-queue") {
    state.queue = [];
    write(STORAGE.queue, state.queue);
    addAudit("Sistema", "Cola sincronizada", "Pendiente", "Enviado");
    toast("Cola sincronizada");
    renderView();
    return;
  }

  if (action === "complete-form") {
    exp.formProgress = 100;
    exp.state = "Datos completos";
    exp.nextStep = "Cargar documentos requeridos";
    pushTimeline(exp, "Usuario", "Formulario completado y sincronizado", "En captura", "Datos completos");
    persistAll();
    toast("Formulario completado");
    renderView();
    return;
  }

  if (action === "upload-doc") {
    uploadDocument(exp, button.dataset.doc);
    return;
  }

  if (action === "observe-doc") {
    openObservationModal(exp.id, button.dataset.doc);
    return;
  }

  if (action === "approve-doc") {
    approveDocument(exp, button.dataset.doc);
    return;
  }

  if (action === "generate-contract") {
    generateContract(exp);
    return;
  }

  if (action === "sign-contract") {
    signContract(exp);
    return;
  }

  if (action === "export-payroll") {
    exportPayroll(exp);
    return;
  }

  if (action === "mark-payroll-ok") {
    exp.payroll.result = "Aceptado";
    if (exp.state === "Firmado") exp.state = "Cerrado";
    pushTimeline(exp, "Pagos", "Planilla aceptada", "Firmado", exp.state);
    persistAll();
    toast("Planilla aceptada");
    renderView();
    return;
  }

  if (action === "mark-payroll-rejected") {
    exp.payroll.result = "Rechazado";
    exp.payroll.reason = "Cuenta bancaria no coincide con titular";
    pushTimeline(exp, "Pagos", "Planilla rechazada con motivo", exp.state, "Correccion requerida");
    exp.state = "Correccion requerida";
    persistAll();
    toast("Planilla rechazada con motivo");
    renderView();
    return;
  }

  if (action === "request-credentials") {
    exp.credentials = { requested: true, status: "Solicitado" };
    pushTimeline(exp, "TI", "Solicitud de credenciales creada", exp.state, exp.state);
    persistAll();
    toast("Solicitud enviada a TI");
    renderView();
    return;
  }

  if (action === "send-notification") {
    const template = button.dataset.template;
    state.notifications.unshift({ id: "N-" + Date.now(), channel: template === "Firma pendiente" ? "WhatsApp" : "Email", template, to: exp.email, status: "Enviado" });
    write(STORAGE.notifications, state.notifications);
    addAudit("Sistema", "Notificacion " + template + " enviada", "-", "-");
    toast("Notificacion enviada");
    renderView();
    return;
  }

  if (action === "assisted-channel") {
    exp.assisted = true;
    pushTimeline(exp, "Operador soporte", "Ventanilla asistida con consentimiento", exp.state, exp.state);
    persistAll();
    toast("Asistencia registrada");
    renderView();
    return;
  }

  if (action === "toggle-required") {
    toast("Cambio simulado en configuracion documental");
    addAudit("Admin", "Checklist documental actualizado", "Version actual", "Version borrador");
    renderView();
  }
}

function createInvitation() {
  const name = document.querySelector("#inviteName")?.value || "Nuevo Usuario";
  const email = document.querySelector("#inviteEmail")?.value || "nuevo.usuario@example.com";
  const phone = document.querySelector("#invitePhone")?.value || "+57 300 000 0000";
  const id = "EXP-" + Math.floor(1000 + Math.random() * 9000);
  const exp = {
    ...clone(seedExpedientes[0]),
    id,
    name,
    email,
    phone,
    state: "Invitado",
    owner: roles[state.role].label,
    createdAt: today(),
    lastUpdate: now(),
    timeline: [event("Sistema", "Invitacion creada con enlace de expiracion 72h", "Nuevo", "Invitado")]
  };
  state.expedientes.unshift(exp);
  state.selectedId = id;
  state.notifications.unshift({ id: "N-" + Date.now(), channel: "Email/SMS", template: "Invitacion", to: email, status: "Enviado" });
  addAudit("Sistema", "Invitacion enviada a " + email, "Nuevo", "Invitado");
  persistAll();
  toast("Invitacion creada: " + id);
  renderView();
}

let otpAttempts = 3;
function validateOtp() {
  const input = document.querySelector("#otpInput");
  const help = document.querySelector("#otpHelp");
  if (!input) return;
  if (input.value === "123456") {
    const exp = selectedExp();
    pushTimeline(exp, exp.name, "Acceso validado por OTP", exp.state, exp.state);
    track("inicio");
    persistAll();
    toast("OTP validado");
    renderView();
    return;
  }
  otpAttempts = Math.max(0, otpAttempts - 1);
  input.setAttribute("aria-invalid", "true");
  help.textContent = "Codigo incorrecto. Reintentos disponibles: " + otpAttempts + ". Use 123456 para demo.";
  addAudit("Sistema", "OTP fallido", "Intento", "Rechazado");
}

function acceptConsent() {
  const check = document.querySelector("#consentCheck");
  if (!check?.checked) {
    toast("Debe aceptar la politica para continuar");
    return;
  }
  state.consent = {
    version: "2026.06",
    date: now(),
    ip: "192.0.2.10",
    device: navigator.userAgent.split(" ").slice(0, 3).join(" ")
  };
  write(STORAGE.consent, state.consent);
  const exp = selectedExp();
  pushTimeline(exp, exp.name, "Consentimiento de datos aceptado v2026.06", exp.state, exp.state);
  persistAll();
  toast("Consentimiento registrado");
  renderView();
}

function uploadDocument(exp, docId) {
  const doc = exp.documents.find((item) => item.id === docId);
  if (!doc) return;
  doc.status = "Cargado";
  doc.progress = 100;
  doc.attempts += 1;
  doc.hash = shortHash(exp.id + doc.id + Date.now());
  doc.comment = "";
  enqueue("Carga documento", doc.name + " cargado con reintento #" + doc.attempts);
  pushTimeline(exp, exp.name, "Documento cargado: " + doc.name, exp.state, "Documentos en revision");
  exp.state = "Documentos en revision";
  exp.nextStep = "Esperar aprobacion de " + doc.validator;
  track("paso_completado");
  persistAll();
  toast("Documento cargado y prevalidado");
  renderView();
}

function openObservationModal(expId, docId) {
  const exp = state.expedientes.find((item) => item.id === expId);
  const doc = exp?.documents.find((item) => item.id === docId);
  if (!exp || !doc) return;
  const root = document.querySelector("#modalRoot");
  root.innerHTML = `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div class="modal-panel p-4">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 id="modalTitle" class="text-lg font-bold">Observar documento</h3>
            <p class="text-sm text-slate-600">${doc.name} · ${exp.id}</p>
          </div>
          <button class="icon-button" type="button" data-modal-close title="Cerrar">
            <i data-lucide="x" aria-hidden="true"></i>
            <span class="sr-only">Cerrar</span>
          </button>
        </div>
        <label class="mt-4 block text-sm font-semibold">Motivo especifico
          <textarea id="observationText" class="field mt-1 min-h-28 w-full" placeholder="Ej: El documento esta borroso en la parte inferior."></textarea>
        </label>
        <div class="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <button class="secondary-button" type="button" data-modal-close>Cancelar</button>
          <button class="primary-button" type="button" id="saveObservation">
            <i data-lucide="message-square-warning" aria-hidden="true"></i>
            Guardar observacion
          </button>
        </div>
      </div>
    </div>
  `;
  refreshIcons();
  root.querySelectorAll("[data-modal-close]").forEach((button) => button.addEventListener("click", closeModal));
  root.querySelector("#saveObservation").addEventListener("click", () => {
    const text = root.querySelector("#observationText").value.trim() || "Documento ilegible. Reemplazar archivo.";
    doc.status = "Observado";
    doc.comment = text;
    exp.state = "Correccion requerida";
    exp.nextStep = "Reemplazar " + doc.name;
    state.notifications.unshift({ id: "N-" + Date.now(), channel: "Email/WhatsApp", template: "Observacion", to: exp.email, status: "Enviado" });
    track("observacion");
    pushTimeline(exp, roles[state.role].label, "Documento observado: " + doc.name, "Documentos en revision", "Correccion requerida");
    persistAll();
    closeModal();
    toast("Observacion registrada y notificada");
    renderView();
  });
}

function closeModal() {
  document.querySelector("#modalRoot").innerHTML = "";
}

function approveDocument(exp, docId) {
  const doc = exp.documents.find((item) => item.id === docId);
  if (!doc) return;
  if (doc.status !== "Cargado" && doc.status !== "Observado") {
    toast("Primero cargue el documento");
    return;
  }
  doc.status = "Aprobado";
  doc.comment = "";
  pushTimeline(exp, roles[state.role].label, "Documento aprobado: " + doc.name, exp.state, exp.state);
  if (exp.documents.every((item) => item.status === "Aprobado" || !item.required)) {
    exp.state = "Documentos aprobados";
    exp.nextStep = "Generar contrato";
  }
  persistAll();
  toast("Documento aprobado");
  renderView();
}

function generateContract(exp) {
  if (!exp.documents.every((doc) => doc.status === "Aprobado" || !doc.required)) {
    toast("Faltan documentos obligatorios aprobados");
    return;
  }
  exp.contract.generated = true;
  exp.contract.hash = shortHash("contract-" + exp.id + Date.now());
  exp.state = "Firma pendiente";
  exp.nextStep = "Firmar contrato digital";
  pushTimeline(exp, "Juridica", "Contrato generado desde plantilla v1.4", "Documentos aprobados", "Firma pendiente");
  persistAll();
  toast("Contrato generado");
  renderView();
}

function signContract(exp) {
  if (!exp.contract.generated) {
    toast("Primero genere el contrato");
    return;
  }
  exp.contract.signed = true;
  exp.contract.receipt = "REC-" + today().replaceAll("-", "") + "-" + exp.id.slice(-4);
  exp.state = "Firmado";
  exp.nextStep = "Exportar planilla y solicitar credenciales";
  pushTimeline(exp, exp.name, "Contrato firmado digitalmente", "Firma pendiente", "Firmado");
  track("firma");
  persistAll();
  toast("Contrato firmado y evidencia guardada");
  renderView();
}

function exportPayroll(exp) {
  exp.payroll.exported = true;
  exp.payroll.checksum = "CHK-" + shortHash(exp.id + today()).slice(-8).toUpperCase();
  pushTimeline(exp, "Pagos", "Exportacion de planilla generada", exp.state, exp.state);
  persistAll();

  const rows = [
    ["expediente", "nombre", "documento", "contrato", "checksum", "responsable"],
    [exp.id, exp.name, state.formDraft.personal.documentId || "1020304050", exp.contractType, exp.payroll.checksum, roles[state.role].label]
  ];
  const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll("\"", "\"\"")}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "planilla_" + exp.id + ".csv";
  link.click();
  URL.revokeObjectURL(url);
  toast("CSV exportado con checksum");
  renderView();
}

function advanceExpediente(exp) {
  const order = ["Invitado", "Datos completos", "Documentos en revision", "Documentos aprobados", "Firma pendiente", "Firmado", "Cerrado"];
  const next = order[Math.min(order.indexOf(exp.state) + 1, order.length - 1)] || "Datos completos";
  const previous = exp.state;
  exp.state = next;
  exp.nextStep = nextStepFor(next);
  pushTimeline(exp, roles[state.role].label, "Avance manual de prototipo", previous, next);
  persistAll();
  toast("Expediente avanzado a " + next);
  renderView();
}

function formSection(section, title, fields, values) {
  return `
    <fieldset class="rounded-lg border border-line p-4">
      <legend class="px-1 font-bold">${title}</legend>
      <div class="mt-3 grid gap-3 md:grid-cols-3">
        ${fields.map(([name, label, fallback]) => {
          const value = values?.[name] || fallback;
          const invalid = name.toLowerCase().includes("phone") && !String(value).includes("+");
          return `
            <label class="text-sm font-semibold">${label}
              <input class="field mt-1 w-full" data-section="${section}" name="${name}" value="${escapeAttr(value)}" aria-invalid="${invalid ? "true" : "false"}" />
            </label>
          `;
        }).join("")}
      </div>
      <p class="mt-2 text-sm text-slate-600">${section === "emergency" ? "Los telefonos deben incluir indicativo. Ejemplo: +57 300 000 0000." : "Autoguardado activo: cambios quedan en cola y se sincronizan despues."}</p>
    </fieldset>
  `;
}

function documentRow(exp, doc) {
  return `
    <div class="p-4">
      <div class="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h4 class="font-bold">${doc.name}</h4>
            <span class="chip ${doc.required ? "chip-bad" : "chip-info"}">${doc.required ? "Obligatorio" : "Opcional"}</span>
            ${statusChip(doc.status)}
          </div>
          <p class="mt-1 text-sm text-slate-600">Formatos ${doc.formats} · max ${doc.maxMb}MB · vigencia ${doc.validity} · validador ${doc.validator}</p>
          ${doc.comment ? `<p class="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-2 text-sm text-amber-900">${doc.comment}</p>` : ""}
          <div class="mt-3 max-w-lg">
            <div class="flex items-center justify-between text-xs text-slate-500"><span>Progreso de carga</span><span>${doc.progress}% · ${doc.attempts} reintentos</span></div>
            <div class="progress-shell mt-1"><div class="progress-bar" style="width:${doc.progress}%"></div></div>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button class="secondary-button" type="button" data-action="upload-doc" data-doc="${doc.id}">
            <i data-lucide="upload-cloud" aria-hidden="true"></i>
            Cargar
          </button>
          <button class="secondary-button" type="button" data-action="observe-doc" data-doc="${doc.id}">
            <i data-lucide="message-square-warning" aria-hidden="true"></i>
            Observar
          </button>
          <button class="primary-button" type="button" data-action="approve-doc" data-doc="${doc.id}">
            <i data-lucide="check" aria-hidden="true"></i>
            Aprobar
          </button>
        </div>
      </div>
    </div>
  `;
}

function selectedSummary() {
  const exp = selectedExp();
  return `
    <section class="panel p-4">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 class="text-lg font-bold">${exp.id}</h3>
          <p class="text-sm text-slate-600">${exp.name} · ${exp.roleName}</p>
        </div>
        ${statusChip(exp.state)}
      </div>
      <div class="mt-4 grid gap-3 text-sm">
        ${miniFact("Dependencia", exp.dependency)}
        ${miniFact("Responsable", exp.owner)}
        ${miniFact("SLA", exp.slaHours + " horas")}
        ${miniFact("Proximo paso", exp.nextStep)}
      </div>
    </section>
  `;
}

function auditPanel() {
  const records = [...state.audit, ...state.expedientes.flatMap((exp) => exp.timeline.map((item) => ({ ...item, expId: exp.id })))].slice(-8).reverse();
  return `
    <section class="panel p-4">
      <h3 class="font-bold">Bitacora de auditoria</h3>
      <p class="text-sm text-slate-600">US-018: actor, accion, timestamp y estado anterior/nuevo.</p>
      <div class="mt-3 space-y-3">
        ${records.map((item) => `
          <div class="rounded-lg border border-line p-3 text-sm">
            <p class="font-bold">${item.action}</p>
            <p class="text-slate-600">${item.actor} · ${item.timestamp}</p>
            <p class="text-xs text-slate-500">${item.from} -> ${item.to}</p>
          </div>
        `).join("") || `<p class="text-sm text-slate-600">Sin eventos aun.</p>`}
      </div>
    </section>
  `;
}

function queuePanel() {
  return `
    <section class="panel p-4">
      <h3 class="font-bold">Cola offline/PWA</h3>
      <p class="text-sm text-slate-600">US-006 y US-009: datos no enviados quedan pendientes y se sincronizan.</p>
      <div class="mt-3 space-y-2">
        ${state.queue.map((item) => `
          <div class="rounded-lg border border-line p-3 text-sm">
            <p class="font-bold">${item.type}</p>
            <p class="text-slate-600">${item.detail}</p>
            <p class="text-xs text-slate-500">${item.status} · ${item.timestamp}</p>
          </div>
        `).join("") || `<p class="text-sm text-slate-600">No hay pendientes.</p>`}
      </div>
    </section>
  `;
}

function timeline(exp) {
  return `
    <div>
      ${exp.timeline.map((item) => `
        <div class="timeline-item">
          <p class="font-bold">${item.action}</p>
          <p class="text-sm text-slate-600">${item.actor} · ${item.timestamp}</p>
          <p class="text-xs text-slate-500">${item.from} -> ${item.to}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function metricCard(label, value, detail, icon) {
  return `
    <div class="panel p-4">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-sm font-semibold text-slate-500">${label}</p>
          <p class="mt-1 text-2xl font-bold">${value}</p>
          <p class="mt-1 text-sm text-slate-600">${detail}</p>
        </div>
        <span class="grid h-10 w-10 place-items-center rounded-lg bg-teal-50 text-brand">
          <i data-lucide="${icon}" aria-hidden="true"></i>
        </span>
      </div>
    </div>
  `;
}

function miniFact(label, value) {
  return `
    <div class="rounded-lg border border-line bg-mist p-3">
      <p class="text-xs font-bold uppercase text-slate-500">${label}</p>
      <p class="mt-1 font-semibold">${value}</p>
    </div>
  `;
}

function barRow(name, value, pct) {
  return `
    <div>
      <div class="mb-1 flex items-center justify-between gap-3 text-sm">
        <span class="font-semibold">${name}</span>
        <span>${value}</span>
      </div>
      <div class="progress-shell"><div class="progress-bar" style="width:${Math.max(5, pct)}%"></div></div>
    </div>
  `;
}

function statusLine(label, ok) {
  return `
    <div class="flex items-center justify-between gap-3 rounded-lg border border-line p-3">
      <span class="font-semibold">${label}</span>
      <span class="chip ${ok ? "chip-ok" : "chip-bad"}">${ok ? "Activo" : "Pendiente"}</span>
    </div>
  `;
}

function statusChip(status) {
  const lower = String(status).toLowerCase();
  let cls = "chip-info";
  if (lower.includes("aprob") || lower.includes("firmado") || lower.includes("cerrado") || lower.includes("aceptado") || lower.includes("cumplido")) cls = "chip-ok";
  if (lower.includes("pendiente") || lower.includes("revision") || lower.includes("invitado") || lower.includes("solicitado")) cls = "chip-warn";
  if (lower.includes("rechaz") || lower.includes("observ") || lower.includes("correccion")) cls = "chip-bad";
  return `<span class="chip ${cls}">${status}</span>`;
}

function slaChip(hours) {
  if (hours <= 12) return `<span class="chip chip-bad">${hours}h critico</span>`;
  if (hours <= 24) return `<span class="chip chip-warn">${hours}h proximo</span>`;
  return `<span class="chip chip-ok">${hours}h disponible</span>`;
}

function filteredExpedientes() {
  const term = state.search;
  return state.expedientes.filter((exp) => {
    const role = roles[state.role];
    const canSeeAll = role.permissions.includes("all") || role.permissions.includes("all-read");
    const byRole = canSeeAll || role.deps.includes(exp.dependency) || state.role === "usuario";
    const bySearch = !term || [exp.id, exp.name, exp.state, exp.dependency, exp.owner].join(" ").toLowerCase().includes(term);
    return byRole && bySearch;
  });
}

function selectedExp() {
  return state.expedientes.find((exp) => exp.id === state.selectedId) || state.expedientes[0];
}

function countByState() {
  return state.expedientes.reduce((acc, exp) => {
    acc[exp.state] = (acc[exp.state] || 0) + 1;
    return acc;
  }, {});
}

function documentApprovalRate() {
  const docs = state.expedientes.flatMap((exp) => exp.documents);
  const approved = docs.filter((doc) => doc.status === "Aprobado").length;
  return Math.round((approved / docs.length) * 100);
}

function nextStepFor(next) {
  return {
    Invitado: "Validar OTP y aceptar consentimiento",
    "Datos completos": "Cargar documentos requeridos",
    "Documentos en revision": "Aprobar u observar documentos",
    "Documentos aprobados": "Generar contrato",
    "Firma pendiente": "Firmar contrato digital",
    Firmado: "Exportar planilla y solicitar credenciales",
    Cerrado: "Sin pendientes"
  }[next] || "Revisar expediente";
}

function pushTimeline(exp, actor, action, from, to) {
  const item = event(actor, action, from, to);
  exp.timeline.push(item);
  exp.lastUpdate = item.timestamp;
  addAudit(actor, action, from, to);
}

function addAudit(actor, action, from, to) {
  state.audit.push(event(actor, action, from, to));
  write(STORAGE.audit, state.audit);
}

function enqueue(type, detail) {
  state.queue.unshift({ id: "Q-" + Date.now(), type, detail, status: "Pendiente/enviado", timestamp: now() });
  state.queue = state.queue.slice(0, 6);
  write(STORAGE.queue, state.queue);
}

function track(name) {
  const item = state.analytics.find((entry) => entry.name === name);
  if (item) item.count += 1;
  write(STORAGE.analytics, state.analytics);
}

function persistAll() {
  write(STORAGE.expedientes, state.expedientes);
  write(STORAGE.audit, state.audit);
  write(STORAGE.queue, state.queue);
  write(STORAGE.theme, state.theme);
  write(STORAGE.form, state.formDraft);
  write(STORAGE.notifications, state.notifications);
  write(STORAGE.analytics, state.analytics);
  write(STORAGE.consent, state.consent);
}

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : clone(fallback);
  } catch {
    return clone(fallback);
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function event(actor, action, from, to) {
  return { actor, action, from, to, timestamp: now() };
}

function now() {
  return new Date().toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" });
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function shortHash(input) {
  let hash = 0;
  for (let index = 0; index < String(input).length; index += 1) {
    hash = (hash << 5) - hash + String(input).charCodeAt(index);
    hash |= 0;
  }
  return "H" + Math.abs(hash).toString(16).padStart(8, "0").slice(0, 8);
}

function escapeAttr(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("\"", "&quot;").replaceAll("<", "&lt;");
}

function toast(message) {
  const region = document.querySelector("#toastRegion");
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  region.appendChild(node);
  setTimeout(() => node.remove(), 2800);
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}
