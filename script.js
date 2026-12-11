/* =========================================================
   ECOVOLT S.A. - LÓGICA DE 20 CASOS COLOMBIA, SIMULADOR EN TIEMPO REAL,
   MESA DE AYUDA VINCULADA, INVENTARIO CMDB Y BASE DE CONOCIMIENTO
   ========================================================= */

// 1. LOS 20 CASOS HIPOTÉTICOS EN COLOMBIA (Ciudades Principales y Corregimientos)
const casesData = [
  { id: "ECO-01", name: "Sede Principal Bogotá D.C.", dept: "Cundinamarca", zoneType: "Ciudad Principal", clientResp: "Carlos Andrés Mejía", kwhMonth: 1850, commonRate: 920, ecovoltRate: 310, solarW: 780, windKmh: 12, battery: 92, weather: "Optimo", machine: "Operativo", inventory: ["Inversor Híbrido Huawei 20kW", "24 Paneles Monocristalinos 550W", "Servidor Telemetría Dell PowerEdge", "Banco Litio 30kWh"] },
  { id: "ECO-02", name: "Centro Innovación Medellín", dept: "Antioquia", zoneType: "Ciudad Principal", clientResp: "Mariana Restrepo", kwhMonth: 1620, commonRate: 890, ecovoltRate: 295, solarW: 840, windKmh: 14, battery: 89, weather: "Optimo", machine: "Operativo", inventory: ["Inversor Solar Growatt 15kW", "20 Paneles Bifaciales 540W", "Gateway IoT Industrial", "Banco Litio 25kWh"] },
  { id: "ECO-03", name: "Planta Agroindustrial Cali", dept: "Valle del Cauca", zoneType: "Ciudad Principal", clientResp: "Jorge Enrique Salazar", kwhMonth: 2100, commonRate: 910, ecovoltRate: 305, solarW: 890, windKmh: 16, battery: 94, weather: "Optimo", machine: "Operativo", inventory: ["Inversor Trifásico 25kW", "30 Paneles Solares 550W", "Estación Meteorológica Davis", "Switch Cisco 24P"] },
  { id: "ECO-04", name: "Nodo Logístico Barranquilla", dept: "Atlántico", zoneType: "Ciudad Principal", clientResp: "Lucía Fernanda Paternina", kwhMonth: 2300, commonRate: 1080, ecovoltRate: 320, solarW: 960, windKmh: 28, battery: 96, weather: "Optimo", machine: "Operativo", inventory: ["Sistema Híbrido Solar-Eólico 30kW", "Aerogenerador Eje Vertical 5kW", "32 Paneles Solares", "Controlador Conmutación Rápida"] },
  { id: "ECO-05", name: "Sede Tecnológica Bucaramanga", dept: "Santander", zoneType: "Ciudad Principal", clientResp: "Andrés Felipe Mantilla", kwhMonth: 1480, commonRate: 880, ecovoltRate: 290, solarW: 820, windKmh: 15, battery: 87, weather: "Nublado", machine: "Operativo", inventory: ["Inversor Híbrido 15kW", "18 Paneles Monocristalinos", "Sensor Radiación Pirómetro", "Banco Baterías LiFePO4 20kWh"] },
  { id: "ECO-06", name: "Corregimiento El Encano (La Cocha)", dept: "Nariño", zoneType: "Corregimiento / Zona Rural", clientResp: "Humberto Jojoa", kwhMonth: 640, commonRate: 1120, ecovoltRate: 340, solarW: 520, windKmh: 24, battery: 78, weather: "Nublado", machine: "Operativo", inventory: ["Aerogenerador Rural 3kW", "10 Paneles Solares Alta Eficiencia", "Router Satelital Starlink", "Banco Baterías Gel 15kWh"] },
  { id: "ECO-07", name: "Corregimiento San Basilio de Palenque", dept: "Bolívar", zoneType: "Corregimiento / Zona Rural", clientResp: "Yolanda Cassiani", kwhMonth: 720, commonRate: 1150, ecovoltRate: 315, solarW: 980, windKmh: 19, battery: 95, weather: "Optimo", machine: "Operativo", inventory: ["Microrred Solar Comunitaria 10kW", "16 Paneles Solares 550W", "Inversor Off-Grid Victron", "Módulo Telemetría GSM"] },
  { id: "ECO-08", name: "Corregimiento Capurganá (Acandí)", dept: "Chocó", zoneType: "Corregimiento / Zona Rural", clientResp: "Dairo Mosquera", kwhMonth: 890, commonRate: 1350, ecovoltRate: 380, solarW: 790, windKmh: 22, battery: 68, weather: "Tormenta", machine: "FallaInversor", inventory: ["Sistema Autónomo Costero 12kW", "Protección Contra Descargas Atmosféricas", "18 Paneles Anticorrosión Salina", "Banco Litio Marino 20kWh"] },
  { id: "ECO-09", name: "Corregimiento Taganga", dept: "Magdalena", zoneType: "Corregimiento / Zona Rural", clientResp: "Mateo Iguarán", kwhMonth: 950, commonRate: 1100, ecovoltRate: 310, solarW: 990, windKmh: 31, battery: 97, weather: "Optimo", machine: "Operativo", inventory: ["Kit Híbrido Eólico-Solar 12kW", "Turbina Eólica 3kW", "14 Paneles Solares", "Sensor Velocidad Viento Anemómetro"] },
  { id: "ECO-10", name: "Municipio Uribia (Alta Guajira)", dept: "La Guajira", zoneType: "Corregimiento / Zona Rural", clientResp: "Jairo Pushaina", kwhMonth: 1150, commonRate: 1280, ecovoltRate: 285, solarW: 1050, windKmh: 42, battery: 98, weather: "Optimo", machine: "Operativo", inventory: ["Parque Híbrido Desértico 18kW", "2 Aerogeneradores 4kW", "20 Paneles Solares", "Estación Telemetría LoRaWAN"] },
  { id: "ECO-11", name: "Sede Empresarial Cartagena", dept: "Bolívar", zoneType: "Ciudad Principal", clientResp: "Valeria Mendoza", kwhMonth: 1980, commonRate: 1090, ecovoltRate: 325, solarW: 930, windKmh: 25, battery: 91, weather: "Optimo", machine: "Operativo", inventory: ["Inversor Comercial 20kW", "26 Paneles Solares", "Controlador Carga MPPT", "Servidor Local Edge"] },
  { id: "ECO-12", name: "Corregimiento Bahía Solano (El Valle)", dept: "Chocó", zoneType: "Corregimiento / Zona Rural", clientResp: "Efraín Córdoba", kwhMonth: 780, commonRate: 1380, ecovoltRate: 390, solarW: 610, windKmh: 20, battery: 74, weather: "Nublado", machine: "SensorDesconectado", inventory: ["Microrred Selva-Costa 10kW", "16 Paneles Solares", "Enlace Satelital Telemetría", "Banco Baterías Litio 18kWh"] },
  { id: "ECO-13", name: "Corregimiento Puerto Nariño", dept: "Amazonas", zoneType: "Corregimiento / Zona Rural", clientResp: "Rosa Elena Macuna", kwhMonth: 690, commonRate: 1420, ecovoltRate: 395, solarW: 740, windKmh: 9, battery: 82, weather: "Optimo", machine: "Operativo", inventory: ["Sistema Solar Aislado Amazónico 10kW", "16 Paneles Solares", "Inversor Onda Pura 10kW", "Caja Estanca IP67 Telemetría"] },
  { id: "ECO-14", name: "Sede Operativa Pereira", dept: "Risaralda", zoneType: "Ciudad Principal", clientResp: "Sebastián Orozco", kwhMonth: 1390, commonRate: 895, ecovoltRate: 300, solarW: 760, windKmh: 13, battery: 85, weather: "Optimo", machine: "Operativo", inventory: ["Inversor Híbrido 15kW", "18 Paneles Solares", "Medidor Bidireccional Inteligente", "Banco Baterías 20kWh"] },
  { id: "ECO-15", name: "Corregimiento Santa Elena", dept: "Antioquia", zoneType: "Corregimiento / Zona Rural", clientResp: "Gloria Inés Zapata", kwhMonth: 610, commonRate: 900, ecovoltRate: 315, solarW: 690, windKmh: 21, battery: 84, weather: "Nublado", machine: "Operativo", inventory: ["Sistema Híbrido Montaña 8kW", "Aerogenerador 2kW", "10 Paneles Solares", "Controlador Conmutación Automática"] },
  { id: "ECO-16", name: "Sede Agro-Solar Montería", dept: "Córdoba", zoneType: "Ciudad Principal", clientResp: " Hernán Darío Negrete", kwhMonth: 1790, commonRate: 1070, ecovoltRate: 305, solarW: 970, windKmh: 18, battery: 93, weather: "Optimo", machine: "Sobrecalentamiento", inventory: ["Planta Solar 20kW", "26 Paneles Solares", "Sistema Refrigeración Baterías", "Sensor Térmico IoT"] },
  { id: "ECO-17", name: "Corregimiento La Boquilla", dept: "Bolívar", zoneType: "Corregimiento / Zona Rural", clientResp: "Kelly Johanna Torres", kwhMonth: 820, commonRate: 1110, ecovoltRate: 320, solarW: 920, windKmh: 27, battery: 90, weather: "Optimo", machine: "Operativo", inventory: ["Kit Solar-Eólico Costero 10kW", "14 Paneles Solares", "Inversor Híbrido 10kW", "Router 4G LTE Industrial"] },
  { id: "ECO-18", name: "Corregimiento Minca (Sierra Nevada)", dept: "Magdalena", zoneType: "Corregimiento / Zona Rural", clientResp: "Esteban Villamizar", kwhMonth: 670, commonRate: 1140, ecovoltRate: 330, solarW: 810, windKmh: 23, battery: 88, weather: "Optimo", machine: "Operativo", inventory: ["Microrred Eco-Turística 9kW", "12 Paneles Solares", "Turbina Eólica 2kW", "Banco Litio 15kWh"] },
  { id: "ECO-19", name: "Sede Regional Villavicencio", dept: "Meta", zoneType: "Ciudad Principal", clientResp: "Paola Andrea Rincón", kwhMonth: 1710, commonRate: 930, ecovoltRate: 300, solarW: 910, windKmh: 17, battery: 91, weather: "Optimo", machine: "Operativo", inventory: ["Inversor Híbrido Llanos 20kW", "24 Paneles Solares", "Pararrayos y Supresor Picos", "Switch Industrial 16P"] },
  { id: "ECO-20", name: "Corregimiento Sibundoy (Alto Putumayo)", dept: "Putumayo", zoneType: "Corregimiento / Zona Rural", clientResp: "Taita Luis Chindoy", kwhMonth: 590, commonRate: 1260, ecovoltRate: 360, solarW: 540, windKmh: 19, battery: 64, weather: "SequiaViento", machine: "Operativo", inventory: ["Sistema Híbrido Andino-Amazónico 8kW", "12 Paneles Baja Luminosidad", "Banco Baterías Litio 16kWh", "Controlador Telemetría"] }
];

// 2. TICKETS DE MESA DE AYUDA VINCULADOS A LOS CASOS (12 tickets relacionados)
let ticketsData = [
  { id: "TKT-ECO-001", caseId: "ECO-08", site: "Corregimiento Capurganá (Chocó)", clientResp: "Dairo Mosquera", groupResp: "Alexander Medellín", category: "Energía / Inversores", priority: "Critica", tier: "Tier 3 (Infraestructura)", sla: "Resp: 15m | Sol: 2h", status: "En Proceso", desc: "Falla en inversor costero tras tormenta eléctrica; conmutación a baterías activa." },
  { id: "TKT-ECO-002", caseId: "ECO-16", site: "Sede Agro-Solar Montería", clientResp: "Hernán Darío Negrete", groupResp: "Nicolás Castaño", category: "Hardware / Telemetría", priority: "Alta", tier: "Tier 2 (Soporte Sitio)", sla: "Resp: 30m | Sol: 4h", status: "Abierto", desc: "Alerta térmica en banco de baterías por radiación sostenida de 970 W/m²." },
  { id: "TKT-ECO-003", caseId: "ECO-12", site: "Corregimiento Bahía Solano (Chocó)", clientResp: "Efraín Córdoba", groupResp: "Nicolás Castaño", category: "Redes / Conectividad", priority: "Alta", tier: "Tier 2 (Soporte Sitio)", sla: "Resp: 30m | Sol: 4h", status: "Escalado", desc: "Sensor de telemetría desconectado por intermitencia en enlace satelital." },
  { id: "TKT-ECO-004", caseId: "ECO-01", site: "Sede Principal Bogotá D.C.", clientResp: "Carlos Andrés Mejía", groupResp: "William Achury", category: "Software / Accesos", priority: "Baja", tier: "Tier 1 (Help Desk)", sla: "Resp: 4h | Sol: 24-48h", status: "Resuelto", desc: "Creación de perfiles de auditoría energética para gerencia." },
  { id: "TKT-ECO-005", caseId: "ECO-10", site: "Municipio Uribia (La Guajira)", clientResp: "Jairo Pushaina", groupResp: "Alexander Medellín", category: "Hardware / Telemetría", priority: "Media", tier: "Tier 2 (Soporte Sitio)", sla: "Resp: 1h | Sol: 8h", status: "Resuelto", desc: "Calibración preventiva de anemómetro ante ráfagas de 42 km/h." },
  { id: "TKT-ECO-006", caseId: "ECO-06", site: "Corregimiento El Encano (Nariño)", clientResp: "Humberto Jojoa", groupResp: "William Achury", category: "Redes / Conectividad", priority: "Media", tier: "Tier 2 (Soporte Sitio)", sla: "Resp: 1h | Sol: 8h", status: "En Proceso", desc: "Ajuste de antena satelital por neblina densa en laguna de La Cocha." },
  { id: "TKT-ECO-007", caseId: "ECO-04", site: "Nodo Logístico Barranquilla", clientResp: "Lucía Fernanda Paternina", groupResp: "Nicolás Castaño", category: "Software / Accesos", priority: "Baja", tier: "Tier 1 (Help Desk)", sla: "Resp: 4h | Sol: 24-48h", status: "Resuelto", desc: "Exportación automática de reportes mensuales de ahorro kWh." },
  { id: "TKT-ECO-008", caseId: "ECO-13", site: "Corregimiento Puerto Nariño (Amazonas)", clientResp: "Rosa Elena Macuna", groupResp: "Alexander Medellín", category: "Energía / Inversores", priority: "Alta", tier: "Tier 2 (Soporte Sitio)", sla: "Resp: 30m | Sol: 4h", status: "En Proceso", desc: "Mantenimiento preventivo de sellos IP67 por humedad amazónica." },
  { id: "TKT-ECO-009", caseId: "ECO-20", site: "Corregimiento Sibundoy (Putumayo)", clientResp: "Taita Luis Chindoy", groupResp: "William Achury", category: "Hardware / Telemetría", priority: "Media", tier: "Tier 1 (Help Desk)", sla: "Resp: 1h | Sol: 8h", status: "Abierto", desc: "Revisión de umbral de alerta de batería por días continuos de baja luminosidad." },
  { id: "TKT-ECO-010", caseId: "ECO-03", site: "Planta Agroindustrial Cali", clientResp: "Jorge Enrique Salazar", groupResp: "Nicolás Castaño", category: "Redes / Conectividad", priority: "Critica", tier: "Tier 3 (Infraestructura)", sla: "Resp: 15m | Sol: 2h", status: "Resuelto", desc: "Actualización de firmware en switch Cisco troncal de telemetría." },
  { id: "TKT-ECO-011", caseId: "ECO-07", site: "San Basilio de Palenque (Bolívar)", clientResp: "Yolanda Cassiani", groupResp: "Alexander Medellín", category: "Energía / Inversores", priority: "Baja", tier: "Tier 1 (Help Desk)", sla: "Resp: 4h | Sol: 24-48h", status: "Resuelto", desc: "Capacitación a líder comunitario en lectura de panel EcoVolt." },
  { id: "TKT-ECO-012", caseId: "ECO-18", site: "Corregimiento Minca (Magdalena)", clientResp: "Esteban Villamizar", groupResp: "William Achury", category: "Software / Accesos", priority: "Media", tier: "Tier 1 (Help Desk)", sla: "Resp: 1h | Sol: 8h", status: "Abierto", desc: "Configuración de notificaciones push al móvil para alertas nocturnas." }
];

// 3. BASE DE CONOCIMIENTO POR TIPO DE TICKET Y COMPLEJIDAD
const kbArticles = [
  {
    type: "Solicitud de Accesos, Reportes y Capacitación",
    complexity: "Baja",
    tier: "Tier 1 — Mesa de Servicio (SPOC)",
    sla: "Respuesta: Máx 4h | Solución: 24 - 48h",
    description: "Peticiones estándar de usuarios administrativos o líderes comunitarios que no interrumpen la generación eléctrica.",
    steps: [
      "Validar identidad del solicitante y sede asignada en el directorio EcoVolt.",
      "Ejecutar aprovisionamiento de credenciales o envío de manual interactivo.",
      "Confirmar recepción conforme y cerrar ticket con encuesta de satisfacción."
    ]
  },
  {
    type: "Calibración de Sensores y Enlaces de Conectividad Rural",
    complexity: "Media",
    tier: "Tier 2 — Soporte Técnico en Sitio y Campo",
    sla: "Respuesta: Máx 1h | Solución: 8h",
    description: "Incidencias parciales en estaciones meteorológicas, routers 4G/satelitales o medidores individuales.",
    steps: [
      "Verificar paquete de datos de telemetría desde el panel central.",
      "Reiniciar módulo de comunicación IoT o realinear antena de enlace.",
      "Documentar parámetros de señal y actualizar estado del activo en CMDB."
    ]
  },
  {
    type: "Falla en Inversores, Bancos de Baterías o Conmutación",
    complexity: "Alta",
    tier: "Tier 2 / Tier 3 — Especialistas Energía & Campo",
    sla: "Respuesta: Máx 30m | Solución: 4h",
    description: "Impacto operativo severo por daño físico en componentes de potencia o sobrecalentamiento por clima extremo.",
    steps: [
      "Confirmar activación automática del respaldo de baterías (< 500 ms).",
      "Aislar el circuito afectado de forma remota y despachar técnico con repuesto.",
      "Realizar pruebas de voltaje, carga y temperatura antes de reincorporar el nodo."
    ]
  },
  {
    type: "Caída de Servidor Central o Interrupción Total de Microrred",
    complexity: "Critica",
    tier: "Tier 3 — Infraestructura, Redes y SysAdmin",
    sla: "Respuesta: Máx 15m | Solución: 2h",
    description: "Inoperatividad total que compromete la continuidad del servicio energético o la ingesta global de telemetría.",
    steps: [
      "Activar protocolo de emergencia RF-03 y notificar al líder de infraestructura.",
      "Diagnosticar clúster de servidores, switches troncales o protecciones contra descargas.",
      "Restaurar operación normal en menos de 2 horas y generar informe de causa raíz."
    ]
  }
];

let selectedTicketId = null;

// =========================================================
// UTILIDADES DE FORMATO Y CÁLCULO
// =========================================================
function formatCOP(val) {
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(val);
}

function getCaseCalculations(c) {
  const commonCost = c.kwhMonth * c.commonRate;
  // Si la máquina tiene daño, la eficiencia baja y sube un poco el costo operativo
  const penaltyFactor = c.machine === "Operativo" ? 1 : 1.25;
  const ecovoltCost = Math.round(c.kwhMonth * c.ecovoltRate * penaltyFactor);
  const savings = commonCost - ecovoltCost;
  const savingsPct = Math.round((savings / commonCost) * 100);
  const currentKw = +((c.solarW / 100) + (c.windKmh * 0.18)).toFixed(1);
  return { commonCost, ecovoltCost, savings, savingsPct, currentKw };
}

// =========================================================
// NAVEGACIÓN SPA
// =========================================================
function initNavigation() {
  const navButtons = document.querySelectorAll(".nav-item");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");

  const titles = {
    dashboard: ["Dashboard Nacional y Comparativa Energética", "Consolidado de los 20 casos en ciudades y corregimientos de Colombia"],
    energia: ["Telemetría y Simulador en Tiempo Real (20 Casos)", "Modifica variables climáticas o de maquinaria para validar generación y alertas"],
    tickets: ["Mesa de Ayuda Interna (Service Desk)", "Tickets vinculados a las sedes con responsable cliente y responsable de grupo"],
    cmdb: ["Inventario de Activos por Sede (CMDB)", "Equipamiento tecnológico y energético desplegado en los 20 nodos"],
    kb: ["Base de Conocimiento por Complejidad", "Guías de atención ITIL clasificadas según el grado de complejidad del ticket"]
  };

  function switchView(view) {
    navButtons.forEach(b => b.classList.toggle("active", b.dataset.view === view));
    document.querySelectorAll(".view-section").forEach(s => s.classList.remove("active"));
    document.getElementById(`view-${view}`)?.classList.add("active");

    if (titles[view]) {
      document.getElementById("page-title").textContent = titles[view][0];
      document.getElementById("page-subtitle").textContent = titles[view][1];
    }

    sidebar.classList.remove("open");
    overlay.classList.remove("open");
    if (view === "dashboard") drawCharts();
  }

  navButtons.forEach(btn => btn.addEventListener("click", () => switchView(btn.dataset.view)));
  document.getElementById("btn-quick-ticket").addEventListener("click", () => switchView("tickets"));
  document.getElementById("menu-toggle").addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("open");
  });
  overlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("open");
  });

  window.switchViewGlobal = switchView;
}

// =========================================================
// DASHBOARD Y TABLA COMPARATIVA (ENERGÍA COMÚN VS ECOVOLT)
// =========================================================
function renderDashboardAndComparison() {
  const zoneFilter = document.getElementById("filter-zone-type").value;
  const tbody = document.getElementById("comparison-table-body");

  let totalGen = 0;
  let totalCommon = 0;
  let totalEcovolt = 0;
  let sumBattery = 0;

  casesData.forEach(c => {
    const calc = getCaseCalculations(c);
    totalGen += calc.currentKw;
    totalCommon += calc.commonCost;
    totalEcovolt += calc.ecovoltCost;
    sumBattery += c.battery;
  });

  const totalSavings = totalCommon - totalEcovolt;
  const globalPct = Math.round((totalSavings / totalCommon) * 100);
  const avgBattery = Math.round(sumBattery / casesData.length);

  document.getElementById("kpi-total-gen").textContent = `${totalGen.toFixed(1)} kW`;
  document.getElementById("kpi-total-savings").textContent = formatCOP(totalSavings);
  document.getElementById("kpi-savings-pct").textContent = `▲ ${globalPct}% ahorro vs. Energía Común`;
  document.getElementById("kpi-avg-battery").textContent = `${avgBattery}%`;
  document.getElementById("kpi-battery-bar").style.width = `${avgBattery}%`;

  const filtered = zoneFilter === "Todos"
    ? casesData
    : casesData.filter(c => c.zoneType === zoneFilter);

  tbody.innerHTML = filtered.map(c => {
    const calc = getCaseCalculations(c);
    const hasAlert = c.machine !== "Operativo" || c.weather === "Tormenta" || c.battery < 25;
    return `
      <tr>
        <td><strong>${c.id}</strong></td>
        <td><strong>${c.name}</strong><br><small class="text-muted">${c.dept}</small></td>
        <td><span class="badge ${c.zoneType === 'Ciudad Principal' ? 'badge--info' : 'badge--media'}">${c.zoneType}</span></td>
        <td>${c.kwhMonth} kWh</td>
        <td>${formatCOP(calc.commonCost)}</td>
        <td><strong>${formatCOP(calc.ecovoltCost)}</strong></td>
        <td class="savings-highlight">+ ${formatCOP(calc.savings)}</td>
        <td><span class="badge badge--success">-${calc.savingsPct}%</span></td>
        <td><span class="badge ${hasAlert ? 'badge--danger' : 'badge--success'}">${hasAlert ? 'Alerta Activa' : 'Óptimo'}</span></td>
      </tr>
    `;
  }).join("");
}

// =========================================================
// TELEMETRÍA, SIMULADOR EN TIEMPO REAL Y MOTOR DE ALERTAS
// =========================================================
function evaluateAlerts() {
  const container = document.getElementById("realtime-alerts-container");
  const alerts = [];

  casesData.forEach(c => {
    // 1. Alertas por daño en maquinaria/hardware
    if (c.machine !== "Operativo") {
      const machineLabels = {
        FallaInversor: "Daño detectado en Inversor Fotovoltaico — Conmutación de respaldo activa.",
        Sobrecalentamiento: "Sobrecalentamiento crítico en Banco de Baterías — Requiere refrigeración/revisión.",
        SensorDesconectado: "Pérdida de señal en sensores de telemetría — Verificar enlace."
      };
      alerts.push({
        type: "critical",
        title: `🚨 ALERTA MAQUINARIA [${c.id} - ${c.name}]`,
        msg: machineLabels[c.machine],
        caseId: c.id
      });
    }

    // 2. Alertas climatológicas negativas
    if (c.weather === "Tormenta") {
      alerts.push({
        type: "critical",
        title: `⛈️ ALERTA CLIMA NEGATIVO [${c.id} - ${c.name}]`,
        msg: `Tormenta eléctrica / vientos fuertes (${c.windKmh} km/h). Sistema aislado en modo protección.`,
        caseId: c.id
      });
    } else if (c.weather === "SequiaViento" || c.battery < 30) {
      alerts.push({
        type: "warning",
        title: `⚠️ ALERTA BAJA GENERACIÓN [${c.id} - ${c.name}]`,
        msg: `Baja radiación (${c.solarW} W/m²) y batería al ${c.battery}%. Priorizando ahorro energético.`,
        caseId: c.id
      });
    }

    // 3. Alertas climatológicas positivas (excedente óptimo)
    if (c.machine === "Operativo" && c.weather === "Optimo" && c.solarW >= 950) {
      alerts.push({
        type: "positive",
        title: `☀️ ALERTA CLIMA POSITIVO [${c.id} - ${c.name}]`,
        msg: `Radiación máxima (${c.solarW} W/m²) y viento óptimo (${c.windKmh} km/h). Excedente almacenado al ${c.battery}%.`,
        caseId: c.id
      });
    }
  });

  // Actualizar contador en topbar
  const criticalCount = alerts.filter(a => a.type === "critical" || a.type === "warning").length;
  const pill = document.getElementById("active-alerts-pill");
  document.getElementById("topbar-alerts-count").textContent = criticalCount;
  pill.classList.toggle("has-alerts", criticalCount > 0);

  container.innerHTML = alerts.slice(0, 6).map(a => `
    <div class="alert-box alert-box--${a.type}">
      <div>
        <strong>${a.title}</strong>
        <p>${a.msg}</p>
      </div>
      <button class="btn btn--outline btn--sm" onclick="loadCaseIntoSimulator('${a.caseId}')">Inspeccionar</button>
    </div>
  `).join("");
}

function renderTelemetryGrid() {
  const grid = document.getElementById("telemetry-cases-grid");
  grid.innerHTML = casesData.map(c => {
    const calc = getCaseCalculations(c);
    const hasIssue = c.machine !== "Operativo" || c.weather === "Tormenta" || c.weather === "SequiaViento";
    const weatherIcons = { Optimo: "☀️ Óptimo", Nublado: "⛅ Nublado", Tormenta: "⛈️ Tormenta", SequiaViento: "🌫️ Baja Rad." };

    return `
      <div class="node-card ${hasIssue ? 'has-issue' : ''}">
        <div class="node-card__top">
          <div>
            <span class="kpi-label">${c.id} • ${c.dept}</span>
            <h4>${c.name}</h4>
          </div>
          <span class="badge ${c.machine === 'Operativo' ? 'badge--success' : 'badge--danger'}">
            ${c.machine === 'Operativo' ? 'Operativo' : 'Falla Equipo'}
          </span>
        </div>
        <p class="text-muted">Clima: <strong>${weatherIcons[c.weather]}</strong> • Resp: ${c.clientResp}</p>
        <div class="node-metrics">
          <div><span>Solar</span><strong>${c.solarW} W/m²</strong></div>
          <div><span>Viento</span><strong>${c.windKmh} km/h</strong></div>
          <div><span>Batería</span><strong>${c.battery}%</strong></div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="savings-highlight">Generando: ${calc.currentKw} kW</span>
          <button class="btn btn--outline btn--sm" onclick="loadCaseIntoSimulator('${c.id}')">Modificar en Vivo</button>
        </div>
      </div>
    `;
  }).join("");
}

window.loadCaseIntoSimulator = function(caseId) {
  const c = casesData.find(item => item.id === caseId);
  if (!c) return;

  window.switchViewGlobal("energia");
  document.getElementById("sim-case-select").value = c.id;
  document.getElementById("sim-weather").value = c.weather;
  document.getElementById("sim-machine").value = c.machine;
  document.getElementById("sim-solar").value = c.solarW;
  document.getElementById("val-solar").textContent = c.solarW;
  document.getElementById("sim-wind").value = c.windKmh;
  document.getElementById("val-wind").textContent = c.windKmh;
  document.getElementById("sim-battery").value = c.battery;
  document.getElementById("val-battery").textContent = c.battery;

  document.querySelector(".simulator-card")?.scrollIntoView({ behavior: "smooth" });
};

function initSimulator() {
  const select = document.getElementById("sim-case-select");
  select.innerHTML = casesData.map(c => `<option value="${c.id}">${c.id} — ${c.name} (${c.dept})</option>`).join("");

  // Actualizar etiquetas de sliders en vivo
  ["solar", "wind", "battery"].forEach(key => {
    const input = document.getElementById(`sim-${key}`);
    input.addEventListener("input", () => {
      document.getElementById(`val-${key}`).textContent = input.value;
    });
  });

  select.addEventListener("change", () => loadCaseIntoSimulator(select.value));

  // Aplicar cambios al caso seleccionado
  document.getElementById("btn-apply-sim").addEventListener("click", () => {
    const c = casesData.find(item => item.id === select.value);
    if (!c) return;

    c.weather = document.getElementById("sim-weather").value;
    c.machine = document.getElementById("sim-machine").value;
    c.solarW = Number(document.getElementById("sim-solar").value);
    c.windKmh = Number(document.getElementById("sim-wind").value);
    c.battery = Number(document.getElementById("sim-battery").value);

    evaluateAlerts();
    renderTelemetryGrid();
    renderDashboardAndComparison();
    drawCharts();
    showToast(`Telemetría de ${c.name} actualizada en tiempo real`);
  });

  // Botón evento aleatorio
  document.getElementById("btn-random-event").addEventListener("click", () => {
    const randomCase = casesData[Math.floor(Math.random() * casesData.length)];
    const weathers = ["Optimo", "Nublado", "Tormenta", "SequiaViento"];
    const machines = ["Operativo", "Operativo", "FallaInversor", "Sobrecalentamiento", "SensorDesconectado"];

    randomCase.weather = weathers[Math.floor(Math.random() * weathers.length)];
    randomCase.machine = machines[Math.floor(Math.random() * machines.length)];
    randomCase.solarW = randomCase.weather === "Optimo" ? 980 : randomCase.weather === "Tormenta" ? 180 : 490;
    randomCase.windKmh = randomCase.weather === "Tormenta" ? 68 : 22;

    loadCaseIntoSimulator(randomCase.id);
    evaluateAlerts();
    renderTelemetryGrid();
    renderDashboardAndComparison();
    showToast(`Evento simulado en ${randomCase.name}`);
  });
}

// =========================================================
// MESA DE AYUDA VINCULADA A LOS 20 CASOS
// =========================================================
function renderTickets() {
  const filter = document.getElementById("filter-ticket-status").value;
  const tbody = document.getElementById("tickets-table-body");

  const filtered = filter === "Todos"
    ? ticketsData
    : ticketsData.filter(t => t.status === filter);

  tbody.innerHTML = filtered.map(t => {
    const statusBadge = t.status === "Resuelto" ? "badge--success"
      : t.status === "Escalado" ? "badge--danger"
      : t.status === "En Proceso" ? "badge--warning" : "badge--info";

    return `
      <tr>
        <td><strong>${t.id}</strong><br><small class="text-muted">${t.caseId}</small></td>
        <td><strong>${t.site}</strong><br><small class="text-muted">${t.category}</small></td>
        <td>${t.clientResp}</td>
        <td><strong>${t.groupResp}</strong></td>
        <td><span class="badge badge--${t.priority.toLowerCase()}">${t.priority}</span><br><small class="text-muted">${t.tier}</small></td>
        <td><span class="badge ${statusBadge}">${t.status}</span></td>
        <td><button class="btn btn--outline btn--sm" onclick="openTicketModal('${t.id}')">Gestionar</button></td>
      </tr>
    `;
  }).join("");

  const openCount = ticketsData.filter(t => t.status !== "Resuelto").length;
  document.getElementById("nav-ticket-count").textContent = openCount;
  document.getElementById("kpi-tickets-summary").textContent = `${ticketsData.length} Tickets (${openCount} activos)`;
}

function initTicketForm() {
  const caseSelect = document.getElementById("ticket-case");
  const clientInput = document.getElementById("ticket-client");

  caseSelect.innerHTML = casesData.map(c => `<option value="${c.id}">${c.id} — ${c.name}</option>`).join("");

  // Autocompletar el responsable cliente según la sede elegida
  function syncClient() {
    const found = casesData.find(c => c.id === caseSelect.value);
    if (found) clientInput.value = found.clientResp;
  }
  syncClient();
  caseSelect.addEventListener("change", syncClient);

  document.getElementById("ticket-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const selectedCase = casesData.find(c => c.id === caseSelect.value);
    const priority = document.getElementById("ticket-priority").value;

    const slaMap = {
      Critica: ["Resp: 15m | Sol: 2h", "Tier 3 (Infraestructura)"],
      Alta: ["Resp: 30m | Sol: 4h", "Tier 2 (Soporte Sitio)"],
      Media: ["Resp: 1h | Sol: 8h", "Tier 2 (Soporte Sitio)"],
      Baja: ["Resp: 4h | Sol: 24-48h", "Tier 1 (Help Desk)"]
    };

    const newTicket = {
      id: `TKT-ECO-${String(ticketsData.length + 1).padStart(3, "0")}`,
      caseId: selectedCase.id,
      site: selectedCase.name,
      clientResp: clientInput.value.trim(),
      groupResp: document.getElementById("ticket-engineer").value,
      category: document.getElementById("ticket-category").value,
      priority,
      tier: slaMap[priority][1],
      sla: slaMap[priority][0],
      status: "Abierto",
      desc: document.getElementById("ticket-desc").value.trim()
    };

    ticketsData.unshift(newTicket);
    document.getElementById("ticket-desc").value = "";
    renderTickets();
    drawCharts();
    showToast(`Ticket ${newTicket.id} asignado a ${newTicket.groupResp}`);
  });

  document.getElementById("filter-ticket-status").addEventListener("change", renderTickets);
}

window.openTicketModal = function(ticketId) {
  const t = ticketsData.find(item => item.id === ticketId);
  if (!t) return;
  selectedTicketId = ticketId;

  document.getElementById("modal-ticket-id").textContent = `${t.id} (${t.caseId})`;
  document.getElementById("modal-ticket-body").innerHTML = `
    <p><strong>Sede / Ubicación:</strong> ${t.site}</p>
    <p><strong>Cliente Responsable en Sitio:</strong> ${t.clientResp}</p>
    <p><strong>Responsable Equipo EcoVolt:</strong> ${t.groupResp}</p>
    <p><strong>Prioridad y SLA:</strong> <span class="badge badge--${t.priority.toLowerCase()}">${t.priority}</span> (${t.sla})</p>
    <p><strong>Nivel de Atención:</strong> ${t.tier}</p>
    <p><strong>Estado Actual:</strong> <strong>${t.status}</strong></p>
    <div class="modal-summary-box">
      <strong>Descripción del Reporte:</strong>
      <p class="mt-8">${t.desc}</p>
    </div>
  `;
  document.getElementById("ticket-modal").classList.add("open");
};

function initModal() {
  const modal = document.getElementById("ticket-modal");
  document.getElementById("modal-close").addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("open"); });

  document.getElementById("btn-advance-status").addEventListener("click", () => {
    const t = ticketsData.find(item => item.id === selectedTicketId);
    if (!t) return;

    const flow = ["Abierto", "En Proceso", "Escalado", "Resuelto"];
    const nextIdx = (flow.indexOf(t.status) + 1) % flow.length;
    t.status = flow[nextIdx];

    renderTickets();
    openTicketModal(t.id);
    showToast(`Estado actualizado a: ${t.status}`);
  });

  document.getElementById("btn-copy-summary").addEventListener("click", () => {
    const t = ticketsData.find(item => item.id === selectedTicketId);
    if (!t) return;
    const text = `${t.id} | Sede: ${t.site} | Cliente: ${t.clientResp} | Ing. EcoVolt: ${t.groupResp} | Estado: ${t.status} | SLA: ${t.sla}`;
    navigator.clipboard?.writeText(text);
    showToast("Resumen copiado al portapapeles");
  });
}

// =========================================================
// INVENTARIO CMDB POR CADA UNO DE LOS 20 CASOS
// =========================================================
function renderCMDB() {
  const caseFilter = document.getElementById("cmdb-case-filter").value;
  const searchTerm = document.getElementById("cmdb-search").value.toLowerCase();
  const tbody = document.getElementById("cmdb-table-body");

  const rows = [];
  casesData.forEach(c => {
    if (caseFilter !== "Todos" && c.id !== caseFilter) return;

    c.inventory.forEach((item, idx) => {
      const code = `${c.id}-INV-0${idx + 1}`;
      const match = code.toLowerCase().includes(searchTerm) ||
                    item.toLowerCase().includes(searchTerm) ||
                    c.name.toLowerCase().includes(searchTerm) ||
                    c.clientResp.toLowerCase().includes(searchTerm);

      if (match) {
        const isDamaged = idx === 0 && c.machine !== "Operativo";
        rows.push(`
          <tr>
            <td><strong>${code}</strong></td>
            <td><strong>${c.name}</strong><br><small class="text-muted">${c.zoneType}</small></td>
            <td>${item}</td>
            <td>${c.zoneType === 'Ciudad Principal' ? 'Infraestructura Urbana' : 'Microrred Rural / Campo'}</td>
            <td>${c.clientResp}</td>
            <td><span class="badge ${isDamaged ? 'badge--danger' : 'badge--success'}">${isDamaged ? 'En Mantenimiento' : 'Operativo'}</span></td>
          </tr>
        `);
      }
    });
  });

  tbody.innerHTML = rows.join("");
}

function initCMDB() {
  const select = document.getElementById("cmdb-case-filter");
  select.innerHTML += casesData.map(c => `<option value="${c.id}">${c.id} — ${c.name}</option>`).join("");

  select.addEventListener("change", renderCMDB);
  document.getElementById("cmdb-search").addEventListener("input", renderCMDB);
}

// =========================================================
// BASE DE CONOCIMIENTO POR TIPO Y COMPLEJIDAD
// =========================================================
function renderKB() {
  const filter = document.getElementById("kb-complexity-filter").value;
  const grid = document.getElementById("kb-grid");

  const filtered = filter === "Todas"
    ? kbArticles
    : kbArticles.filter(k => k.complexity === filter);

  grid.innerHTML = filtered.map(art => `
    <article class="card">
      <div class="kb-card__header">
        <span class="badge badge--${art.complexity.toLowerCase()}">Complejidad ${art.complexity}</span>
        <small class="text-muted"><strong>${art.tier}</strong></small>
      </div>
      <h3>${art.type}</h3>
      <p class="text-muted mt-8">${art.description}</p>
      <p class="mt-8" style="font-size:0.8rem; color:var(--color-primary-dark); font-weight:600;">⏱️ ${art.sla}</p>
      <ol class="kb-steps">
        ${art.steps.map(s => `<li>${s}</li>`).join("")}
      </ol>
    </article>
  `).join("");
}

function initKB() {
  document.getElementById("kb-complexity-filter").addEventListener("change", renderKB);
}

// =========================================================
// GRÁFICOS EN CANVAS
// =========================================================
function drawCharts() {
  drawComparisonChart();
  drawTicketsChart();
}

function drawComparisonChart() {
  const canvas = document.getElementById("comparisonChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width = canvas.parentElement.clientWidth || 540;
  const height = canvas.height = 240;

  ctx.clearRect(0, 0, width, height);

  const sample = casesData.slice(0, 8);
  const padding = 38;
  const chartW = width - padding * 2;
  const chartH = height - padding * 2;
  const maxVal = 3500; // miles de COP

  ctx.strokeStyle = "#e2e8f0";
  for (let i = 0; i <= 4; i++) {
    const y = padding + (chartH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  const groupW = chartW / sample.length;
  sample.forEach((c, idx) => {
    const calc = getCaseCalculations(c);
    const commonK = calc.commonCost / 1000;
    const ecoK = calc.ecovoltCost / 1000;
    const x = padding + groupW * idx + groupW / 2;

    const hCommon = Math.min(chartH, (commonK / maxVal) * chartH);
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(x - 14, padding + chartH - hCommon, 12, hCommon);

    const hEco = Math.min(chartH, (ecoK / maxVal) * chartH);
    ctx.fillStyle = "#059669";
    ctx.fillRect(x + 2, padding + chartH - hEco, 12, hEco);

    ctx.fillStyle = "#475569";
    ctx.font = "11px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(c.id, x, height - 10);
  });

  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(padding, 10, 12, 12);
  ctx.fillStyle = "#0f172a";
  ctx.textAlign = "left";
  ctx.fillText("Energía Común", padding + 18, 20);

  ctx.fillStyle = "#059669";
  ctx.fillRect(padding + 130, 10, 12, 12);
  ctx.fillStyle = "#0f172a";
  ctx.fillText("Tecnología EcoVolt", padding + 148, 20);
}

function drawTicketsChart() {
  const canvas = document.getElementById("ticketsChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width = canvas.parentElement.clientWidth || 380;
  const height = canvas.height = 240;

  ctx.clearRect(0, 0, width, height);

  const members = [
    { name: "Alexander Medellín", color: "#059669" },
    { name: "Nicolás Castaño", color: "#0284c7" },
    { name: "William Achury", color: "#d97706" }
  ];

  const maxTickets = Math.max(5, ticketsData.length);
  members.forEach((m, i) => {
    const count = ticketsData.filter(t => t.groupResp === m.name).length;
    const y = 42 + i * 58;

    ctx.fillStyle = "#0f172a";
    ctx.font = "600 12px Inter, sans-serif";
    ctx.fillText(`${m.name}: ${count} tickets asignados`, 16, y - 8);

    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(16, y, width - 32, 26);

    ctx.fillStyle = m.color;
    ctx.fillRect(16, y, ((width - 32) * count) / maxTickets, 26);
  });
}

// =========================================================
// TOAST E INICIALIZACIÓN GLOBAL
// =========================================================
function showToast(msg) {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  renderDashboardAndComparison();
  document.getElementById("filter-zone-type").addEventListener("change", renderDashboardAndComparison);

  initSimulator();
  evaluateAlerts();
  renderTelemetryGrid();

  initTicketForm();
  renderTickets();
  initModal();

  initCMDB();
  renderCMDB();

  initKB();
  renderKB();

  drawCharts();
  window.addEventListener("resize", drawCharts);
});