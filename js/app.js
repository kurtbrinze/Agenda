/* Agenda — Rinze Studio */
(function () {
'use strict';

const VERSION = 'V.2026.44';
const CHANGELOG = [
  ['V.2026.44', '2026-12-22', 'Por programar: se lee el número de pendientes.'],
  ['V.2026.43', '2026-12-22', 'Por programar: las rutas de Temporadas aparecen en su día de entrega (antes, el de carga). Al programarlas la alerta pasa a verde.'],
  ['V.2026.42', '2026-12-16', 'Z18: total de parrillas a trasladar según los viajes programados (GMC, AXEL, GRANDE y apoyo), con las parrillas por viaje de la tabla de traslados de Control Producción.'],
  ['V.2026.41', '2026-12-12', 'Listas desplegables (camión, chofer, ayudantes, empaques, apoyo Z18) sin saltos: el selector se queda en su lugar al elegir, y la lista de ayudantes conserva su posición y lo buscado.'],
  ['V.2026.40', '2026-12-12', 'Ruta fija: el texto de «Activa» ya no se encima con los días. El Centro de Control muestra la versión correcta.'],
  ['V.2026.39', '2026-12-12', 'Editar ruta: botones de clientes en columnas (4 en PC, 3 en celular) con orden a tu gusto (botón «Ordenar»); el orden se sincroniza entre equipos.'],
  ['V.2026.38', '2026-12-12', 'Día: rutas en 2 columnas en el orden que tú les des (flechas y botón A–Z), con empaques y notas debajo; a la derecha traslados Z18, ausencias, reuniones y acciones del día.'],
  ['V.2026.37', '2026-12-11', 'Rutas del día en columnas (3 o 4) y en orden alfabético. Parámetros › Rutas fijas: una ruta con camión, chofer y ayudantes que se coloca sola en los días marcados de la semana actual.'],
  ['V.2026.36', '2026-12-08', 'Ausencias: botón para compartir la gráfica (línea de tiempo de 6 semanas) como imagen por WhatsApp; si el equipo no puede compartir, se descarga.'],
  ['V.2026.35', '2026-12-08', 'Consultas › Reporte de ausencias: configurable (filas y columnas por colaborador, motivo, mes, rol o área; en días o veces; filtros de motivos, rol, área y colaborador; días hábiles) y exportable a Excel con su detalle.'],
  ['V.2026.34', '2026-12-08', 'Colaboradores: cheque «Se le puede asignar ruta». Los ayudantes lo traen activo (se puede quitar); a un chofer u otro colaborador se le activa para elegirlo como ayudante en las rutas.'],
  ['V.2026.33', '2026-12-08', 'Por programar también en el celular: la Agenda del Centro deja la lista en la nube de la Agenda.'],
  ['V.2026.32', '2026-12-08', 'Por programar: las rutas de Temporadas (día de carga) y los pedidos con el cheque Agenda (día de despacho) aparecen en el día para programarlas. La Agenda pasa a abrirse desde el Centro (/apps/agenda) y trae sola la clave y los datos de antes.'],
  ['V.2026.31', '2026-12-07', 'Centro de Control: la tarjeta de la Agenda tiene flechas para ver otros días (una semana atrás y tres adelante).'],
  ['V.2026.30', '2026-12-07', 'Motivos de ausencia: al escribir el nombre y tocar Guardar ya no se pierde el clic.'],
  ['V.2026.29', '2026-12-07', 'Camiones: columnas ID y Candado; botones para exportar e importar la lista en Excel.'],
  ['V.2026.28', '2026-12-04', 'Hoy: las rutas y los empaques se suben y bajan con ▲ ▼.'],
  ['V.2026.27', '2026-12-02', 'Tablas: las columnas se mueven arrastrando el encabezado y las filas se ordenan tocándolo (regla de todas las apps del Centro).'],
  ['V.2026.26', '2026-12-02', 'Un chofer o ayudante ya asignado ese día (otra ruta o apoyo Z18) se puede volver a elegir, por ejemplo un viaje a Z18 y luego su ruta; queda avisado como doble asignación. Las ausencias siguen bloqueando.'],
  ['V.2026.25', '2026-12-02', 'Enviar por WhatsApp: solo el menú Compartir del sistema; ya no abre WhatsApp en el navegador.'],
  ['V.2026.24', '2026-12-02', 'Enviar por WhatsApp en la laptop abre el menú Compartir del sistema (la app de WhatsApp), igual que Entregas a CEDI y Resumen Rutas; ya no WhatsApp Web.'],
  ['V.2026.23', '2026-12-01', 'Ausencias: antes de la línea de tiempo, la lista de quién está fuera el día elegido (permisos, vacaciones, IGSS y otros) con choferes y ayudantes; se cambia el día con la fecha o tocando el día.'],
  ['V.2026.22', '2026-11-30', 'Ayudante fijo por chofer (Parámetros › Colaboradores): al elegir al chofer en una ruta se pone su ayudante; en el día se puede cambiar.'],
  ['V.2026.21', '2026-11-30', 'Debajo de la fecha del día: el lote de producción y la semana Walmart (SMWM). El desfase lo manda Lotes y Vencimientos desde el Centro.'],
  ['V.17', '2026-11-26', 'Motivos de ausencia configurables en Parámetros: nombre, color, días por defecto, aviso por WhatsApp y si bloquea rutas. Se pueden agregar motivos nuevos.'],
  ['V.16', '2026-11-26', 'Nuevo tipo de ausencia “Cita IGSS” en verde, separado de “Suspensión IGSS” (azul); con su botón, leyenda, plantilla de WhatsApp y aviso al registrarla.'],
  ['V.15', '2026-11-26', 'Centro de Control: al volver a la Agenda dentro del centro trae lo último de la nube; si ahí la sincronización está apagada, aviso para activarla. Además le manda al centro el resumen de hoy y del próximo día con actividad (rutas, empaques, personal, ausencias, reuniones y notas) para su tarjeta del inicio.'],
  ['V.14', '2026-11-26', 'Selección de colaboradores, camiones y productos en tablas con columnas y buscador (rutas, ayudantes, apoyo Z18, ausencias, camiones, empaques y consultas).'],
  ['V.13', '2026-11-25', 'Reuniones presenciales o virtuales: hora, lugar o enlace, ID y código de acceso; lectura automática de la invitación, botón Unirse, copiar datos, agregar al calendario (.ics) y consulta de reuniones.'],
  ['V.12', '2026-11-25', 'Tabla de camiones en Parámetros ordenada de mayor a menor capacidad de parrillas.'],
  ['V.11', '2026-11-25', 'Al programar rutas, choferes y ayudantes ya asignados ese día (rutas, otro camión o apoyo Z18) o con falta, permiso, vacaciones o IGSS aparecen tachados y no se pueden elegir.'],
  ['V.10', '2026-11-25', 'Al programar rutas, los camiones se listan de mayor a menor capacidad de parrillas.'],
  ['V.9', '2026-11-25', 'Traslados Z18 en orden fijo: GMC, AXEL, GRANDE (otros camiones de Z18 después).'],
  ['V.8', '2026-11-25', 'Selector de camión en columnas (camión y matrícula, chofer asignado, parrillas) con buscador al programar rutas.'],
  ['V.7', '2026-11-25', 'Plantillas de mensajes de WhatsApp por tipo de ausencia, con variables y vista previa (Ajustes).'],
  ['V.6', '2026-11-25', 'GRANDE (Z18) = 205BDM Poison. Camiones: buscador, filtros y casilla “En agenda”. Colaboradores: buscador y control de duplicados por tarjeta y nombre.'],
  ['V.5', '2026-11-25', 'Carga inicial desde Excel: 86 colaboradores con tarjeta y puesto, y 45 camiones con matrícula, capacidad y chofer. Puesto visible para todos los roles.'],
  ['V.4', '2026-11-25', 'Aviso por WhatsApp al autorizar permisos y vacaciones; número de tarjeta del colaborador; rol “Otro” con puesto (empacadores, verificadoras…) y filtro “Otros”.'],
  ['V.3', '2026-11-25', 'Sincronización compatible con el almacenamiento Blob conectado por OIDC.'],
  ['V.2', '2026-11-25', 'Logo oficial de Rinze Studio y registro de versiones en Ajustes.'],
  ['V.1', '2026-11-25', 'Primera versión: día tipo libreta, rutas, empaques, Z18, ausencias, semana, calendario, consultas, parámetros, PDF, respaldo y sincronización.'],
];
const LS_STATE = 'agenda.state.v1';
const LS_KEY = 'agenda.syncKey';
const LS_PENDING = 'agenda.pending';
const LS_LASTSYNC = 'agenda.lastSync';
const COLS = ['people', 'trucks', 'clients', 'products', 'holidays', 'absences', 'days', 'templates', 'meetings', 'abstypes', 'pend', 'fijas'];

/* ---------------- Utilidades ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clone = (o) => JSON.parse(JSON.stringify(o));
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const DIAS_C = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MES_C = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
/* Motivos de ausencia: se configuran en Parámetros (colección "abstypes").
   Los 5 de fábrica conservan su id para no romper el historial. */
const DEFAULT_TIPOS = [
  { id: 'falta', nombre: 'Falta', color: '#B3261E', dias: 1, aviso: false, bloquea: true, orden: 0 },
  { id: 'permiso', nombre: 'Permiso', color: '#2E6B3A', dias: 1, aviso: true, bloquea: true, orden: 1 },
  { id: 'vacaciones', nombre: 'Vacaciones', color: '#2B2A26', dias: 15, aviso: false, bloquea: true, orden: 2 },
  { id: 'igss', nombre: 'Suspensión IGSS', color: '#1F4E9A', dias: 1, aviso: false, bloquea: true, orden: 3 },
  { id: 'cita', nombre: 'Cita IGSS', color: '#138A4E', dias: 1, aviso: true, bloquea: true, orden: 4 },
];
const SYS_TIPOS = new Set(DEFAULT_TIPOS.map((t) => t.id));
const TIPOS_BASE = {};
const TIPOS = new Proxy(TIPOS_BASE, {
  get(o, k) { if (k in o) return o[k]; if (typeof k === 'string') return { label: k, color: '#6B5D43', dias: 1, aviso: false, bloquea: true, activo: false }; return undefined; },
});
function tipoRecs() {
  const sys = DEFAULT_TIPOS.map((d) => Object.assign({}, d, get('abstypes', d.id) || {}));
  const extra = all('abstypes').filter((t) => !SYS_TIPOS.has(t.id));
  return [...sys, ...extra].sort((a, b) => (a.orden ?? 99) - (b.orden ?? 99));
}
function textOn(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return '#FFFFFF';
  const n = parseInt(m[1], 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 160 ? '#2B2A26' : '#FFFFFF';
}
/* Mezcla un color con blanco hasta que se lea sobre el tema oscuro. */
function aclarar(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return '#D1D5DB';
  const n = parseInt(m[1], 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const luz = () => 0.299 * r + 0.587 * g + 0.114 * b;
  for (let i = 0; i < 8 && luz() < 150; i++) { r += (255 - r) * 0.22; g += (255 - g) * 0.22; b += (255 - b) * 0.22; }
  return '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
}
function rebuildTipos() {
  Object.keys(TIPOS_BASE).forEach((k) => delete TIPOS_BASE[k]);
  let css = '';
  tipoRecs().forEach((t) => {
    TIPOS_BASE[t.id] = { label: t.nombre, color: t.color, dias: +t.dias || 1, aviso: !!t.aviso, bloquea: t.bloquea !== false, activo: t.activo !== false, cls: t.id };
    const c = /^#[0-9a-f]{6}$/i.test(t.color) ? t.color : '#6B5D43', id = String(t.id).replace(/[^a-z0-9_-]/gi, '');
    /* Sobre el fondo oscuro, el texto usa el mismo color aclarado para que se lea. */
    const ct = aclarar(c);
    css += `.t-${id}{color:${ct}}.bg-${id}{background:${c}}.abs-btns .b-${id}{color:${ct};border-color:${ct}66}.tl .bar.bg-${id}{color:${textOn(c)}}.pill.t-${id}{border-color:${ct}}\n`
      /* En el tema claro se usa el color tal cual. */
      + `[data-tema="claro"] .t-${id}{color:${c}}[data-tema="claro"] .abs-btns .b-${id}{color:${c};border-color:${c}66}[data-tema="claro"] .pill.t-${id}{border-color:${c}}\n`;
  });
  let st = document.getElementById('tipo-colors');
  if (!st) { st = document.createElement('style'); st.id = 'tipo-colors'; document.head.appendChild(st); }
  if (st.textContent !== css) st.textContent = css;
}
const blocks = (a) => TIPOS[a.tipo].bloquea && (a.tipo !== 'vacaciones' || a.estado !== 'solicitada');
const tiposActivos = (cur) => Object.entries(TIPOS_BASE).filter(([k, t]) => t.activo || k === cur);
const ROLES = { chofer: 'Chofer', ayudante: 'Ayudante', ambos: 'Chofer y ayudante', otro: 'Otro' };
const PUESTOS = ['Empacador', 'Empacadora', 'Verificador', 'Verificadora', 'Bodeguero', 'Auxiliar', 'Supervisor'];
const isChofer = (p) => p.rol === 'chofer' || p.rol === 'ambos';
const isAyud = (p) => p.rol === 'ayudante' || p.rol === 'ambos';
/* Se le puede asignar ruta (como ayudante): los ayudantes sí por defecto; a cualquier otro se le activa con el cheque. */
const puedeRuta = (p) => (p.asignaRuta != null ? !!p.asignaRuta : isAyud(p));
const roleLabel = (p) => (p.rol === 'otro' ? (p.puesto || 'Otro') : ROLES[p.rol] || '');
const puestoOf = (p) => p.puesto || roleLabel(p);
const tarjeta = (p) => (p && p.tarjeta ? ' · #' + p.tarjeta : '');

function pad(n) { return String(n).padStart(2, '0'); }
function toISO(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function parse(iso) { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d, 12); }
function addDays(iso, n) { const d = parse(iso); d.setDate(d.getDate() + n); return toISO(d); }
function diffDays(a, b) { return Math.round((parse(b) - parse(a)) / 864e5); }
function todayISO() { return toISO(new Date()); }
function dow(iso) { return parse(iso).getDay(); }
function fmtLong(iso) { const d = parse(iso); return d.getDate() + ' ' + MESES[d.getMonth()] + ' ' + d.getFullYear(); }
function fmtShort(iso) { const d = parse(iso); return d.getDate() + ' ' + MES_C[d.getMonth()]; }
function fmtRange(a, b) {
  if (!b || a === b) return fmtShort(a);
  const da = parse(a), db = parse(b);
  if (da.getMonth() === db.getMonth() && da.getFullYear() === db.getFullYear()) return da.getDate() + ' – ' + db.getDate() + ' ' + MES_C[db.getMonth()];
  return fmtShort(a) + ' – ' + fmtShort(b);
}
function mondayOf(iso) { const w = dow(iso); return addDays(iso, w === 0 ? -6 : 1 - w); }

/* Semana Walmart: el año fiscal inicia el sábado más cercano al 1 de febrero */
function wmStart(y) {
  const f = new Date(y, 1, 1, 12);
  let diff = 6 - f.getDay();
  if (diff > 3) diff -= 7;
  return toISO(new Date(y, 1, 1 + diff, 12));
}
/* Lote del día = número de serie de Excel + desfase (C1) del mes. Lotes y Vencimientos
   manda los desfases por el Centro (cc:lotes); sin ellos se usa 25. */
const LOTES_K = 'agenda.lotes';
function loteDia(iso) {
  let L = {}; try { L = JSON.parse(localStorage.getItem(LOTES_K) || '{}') || {}; } catch (_) {}
  const k = iso.slice(0, 7); let v = 25;
  if (L.meses && L.meses[k] != null) v = Number(L.meses[k]);
  else (L.desfases || []).slice().sort((a, b) => (a.desde < b.desde ? -1 : 1)).forEach((x) => { if (x.desde <= k) v = Number(x.valor); });
  const [y, m, d] = iso.split('-').map(Number);
  return String(Math.round(Date.UTC(y, m - 1, d) / 864e5) + 25569 + v).padStart(6, '0');
}
function wmWeek(iso) {
  let y = parse(iso).getFullYear();
  if (iso < wmStart(y)) y--;
  const w = Math.floor(diffDays(wmStart(y), iso) / 7) + 1;
  return String(y) + pad(w);
}

/* ---------------- Íconos ---------------- */
const I = {
  left: '<path d="M15 6l-6 6 6 6"/>',
  right: '<path d="M9 6l6 6-6 6"/>',
  book: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M9 8h6M9 12h6"/>',
  week: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M21 20c0-2-1-4-3-4.5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5"/><path d="M12 18v.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  pdf: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 13h7M9 17h5"/>',
  wa: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.9z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/>',
  sync: '<path d="M20 11a8 8 0 0 0-14-5l-2 2M4 13a8 8 0 0 0 14 5l2-2"/><path d="M4 4v4h4M20 20v-4h-4"/>',
};
const ic = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const appIcon = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="var(--rz-elev,#1F232B)"/><rect x="14" y="9" width="23" height="30" rx="3" fill="#F3EAD6"/><path d="M19 17h13M19 22h13M19 27h9" stroke="#1B2A4A" stroke-width="2" stroke-linecap="round"/><path d="M11 14h6M11 20h6M11 26h6M11 32h6" stroke="#C9B98F" stroke-width="2.4" stroke-linecap="round"/></svg>`;
let rzN = 0;
/* Logo oficial Rinze Studio (icons/rinze-studio.svg) */
const rinze = (h = 22) => {
  const g = 'rzg' + rzN, t = 'rzt' + rzN, f = 'rzf' + (rzN++);
  const st = `fill="none" stroke="url(#${g})" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"`;
  return `<span class="rinze" title="Rinze Studio"><svg role="img" aria-label="Rinze Studio" height="${h}" width="${Math.round(h * 920 / 320)}" viewBox="0 0 920 320"><defs>
<linearGradient id="${g}" x1="10%" y1="10%" x2="90%" y2="90%"><stop offset="0%" style="stop-color:var(--rz-logo-1,#F3F4F6)"/><stop offset="45%" style="stop-color:var(--rz-logo-2,#9CA3AF)"/><stop offset="100%" style="stop-color:var(--rz-logo-2,#9CA3AF)"/></linearGradient>
<linearGradient id="${t}" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:var(--rz-logo-1,#F3F4F6)"/><stop offset="100%" style="stop-color:var(--rz-logo-2,#9CA3AF)"/></linearGradient>
<filter id="${f}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" result="blur"/><feComposite in="SourceGraphic" in2="blur" operator="over"/></filter></defs>
<g transform="translate(55,45)"><path d="M35 25L135 25A68 68 0 0 1 135 161L122 161L195 235L152 235L88 168L58 168L58 235L35 235L35 142L85 142" ${st}/><path d="M85 68L132 68A26 26 0 0 1 132 120L95 120" ${st}/><path d="M35 102L35 25L85 142" ${st}/>
<g fill="url(#${g})"><circle cx="35" cy="25" r="13"/><circle cx="85" cy="68" r="12"/><circle cx="85" cy="142" r="12"/><circle cx="122" cy="161" r="12"/><circle cx="35" cy="235" r="13"/><circle cx="195" cy="235" r="13"/></g></g>
<g transform="translate(315,45)" font-family="Inter,-apple-system,'Segoe UI',Roboto,sans-serif"><text x="0" y="138" font-size="136" font-weight="600" fill="var(--rz-tx,#F3F4F6)" letter-spacing="-2">Rinze</text><text x="6" y="218" font-size="52" font-weight="500" fill="url(#${t})" letter-spacing="22">STUDIO</text></g></svg></span>`;
};

/* ---------------- Estado ---------------- */
function emptyState() { const c = {}; COLS.forEach((k) => (c[k] = {})); return { v: 1, col: c }; }
let S = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(LS_STATE);
    if (raw) { const s = JSON.parse(raw); COLS.forEach((k) => (s.col[k] = s.col[k] || {})); return s; }
  } catch (e) { console.error(e); }
  return emptyState();
}
function persist(push = true) {
  localStorage.setItem(LS_STATE, JSON.stringify(S));
  if (push) { localStorage.setItem(LS_PENDING, '1'); schedulePush(); updateSyncUI(); }
}
function all(col) { return Object.values(S.col[col]).filter((r) => !r._d); }
function get(col, id) { const r = S.col[col][id]; return r && !r._d ? r : null; }
function put(col, rec, push = true) { rec._u = Date.now(); S.col[col][rec.id] = rec; persist(push); }
function del(col, id) { S.col[col][id] = { id, _d: 1, _u: Date.now() }; persist(); }

function mergeCols(a, b) {
  const out = {};
  COLS.forEach((c) => {
    out[c] = Object.assign({}, (a && a[c]) || {});
    const src = (b && b[c]) || {};
    Object.keys(src).forEach((id) => {
      const r = src[id], cur = out[c][id];
      if (!cur || (r._u || 0) > (cur._u || 0)) out[c][id] = r;
    });
  });
  return out;
}

const byName = (a, b) => String(a.nombre || a.codigo).localeCompare(String(b.nombre || b.codigo), 'es');
const people = () => all('people').sort(byName);
const activePeople = () => people().filter((p) => p.activo !== false);
const byCapacity = (a, b) => (+b.capacidad || 0) - (+a.capacidad || 0) || String(a.nombre).localeCompare(String(b.nombre), 'es', { numeric: true });
const trucks = () => all('trucks').sort((a, b) => String(a.nombre).localeCompare(String(b.nombre), 'es', { numeric: true }));
const truckOn = (t) => t.activo !== false;
const Z18_ORDEN = ['GMC', 'AXEL', 'GRANDE'];
/* Parrillas por viaje Z18 ↔ Z2: la tabla de camiones de traslado de Control Producción (Parámetros ›
   Traslados): total del camión menos el arrastre. Si este equipo no la tiene, los valores de esa tabla. */
const TRAS_DEF = [{ id: 'GMC', total: 312, arrastre: 21 }, { id: 'AXEL', total: 327, arrastre: 21 }, { id: 'Grande', total: 475, arrastre: 30 }, { id: '304', total: 306, arrastre: 21 }, { id: '5', total: 261, arrastre: 18 }, { id: '7', total: 238, arrastre: 16 }];
function trasCamiones() {
  let cfg = null; try { cfg = (JSON.parse(localStorage.getItem('panprod_params') || 'null') || {}).traslado; } catch (e) {}
  const cams = cfg && Array.isArray(cfg.camiones) && cfg.camiones.length ? cfg.camiones : TRAS_DEF, arr = !cfg || cfg.arrastre !== false;
  const m = new Map(); cams.forEach((c) => m.set(String(c.id).trim().toUpperCase(), Math.max(0, (+c.total || 0) - (arr ? (+c.arrastre || 0) : 0))));
  return { m, deProd: !!cfg };
}
function parrViaje(truckId, T) {
  const t = get('trucks', truckId) || {};
  for (const k of [t.nombre, t.placa, t.matricula, t.codigo]) { if (k && T.m.has(String(k).trim().toUpperCase())) return { cap: T.m.get(String(k).trim().toUpperCase()), de: 'prod' }; }
  const c = +(t.capacidad || t.parrillas || 0); return c ? { cap: c, de: 'agenda' } : { cap: 0, de: '' };
}
function z18TotalHtml(day) {
  const T = trasCamiones(), filas = [];
  Object.entries(day.z18.viajes || {}).forEach(([id, v]) => { if (+v > 0) filas.push({ id, v: +v }); });
  (day.z18.apoyo || []).forEach((a) => { if (a.truck && +a.viajes > 0) filas.push({ id: a.truck, v: +a.viajes, apoyo: true }); });
  if (!filas.length) return '';
  let tot = 0, falta = false;
  const li = filas.map((f) => { const p = parrViaje(f.id, T), x = f.v * p.cap; tot += x; if (!p.cap) falta = true;
    return `<tr><td>${esc(tname(f.id))}${f.apoyo ? ' <span class="muted">· apoyo</span>' : ''}</td><td class="r">${f.v}</td><td class="r">${p.cap ? p.cap + (p.de === 'agenda' ? '*' : '') : '<span class="muted">—</span>'}</td><td class="r"><b>${p.cap ? x.toLocaleString('es-GT') : '—'}</b></td></tr>`; }).join('');
  return `<div class="z18tot"><table class="tbl"><tr><th>Camión</th><th class="r">Viajes</th><th class="r">Parr./viaje</th><th class="r">Parrillas</th></tr>${li}<tr class="tot"><td><b>Total a trasladar</b></td><td class="r"><b>${filas.reduce((a, f) => a + f.v, 0)}</b></td><td></td><td class="r"><b>${tot.toLocaleString('es-GT')}</b></td></tr></table>
    <div class="muted" style="font-size:11px;margin-top:4px">Parrillas por viaje de la tabla de traslados de Control Producción (total − arrastre)${T.deProd ? '' : ', valores de la tabla base'}.${filas.some((f) => parrViaje(f.id, T).de === 'agenda') ? ' * capacidad del camión en la Agenda (no está en esa tabla).' : ''}${falta ? ' — sin capacidad: no suma.' : ''}</div></div>`;
}
const z18Rank = (t) => { const i = Z18_ORDEN.indexOf(String(t.nombre || '').toUpperCase()); return i < 0 ? 99 : i; };
const norm = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const clients = () => all('clients').filter((c) => c.activo !== false).sort(byName);
/* Orden a gusto de los botones de clientes (campo «orden» del cliente: se sincroniza, vale en PC, tablet y celular).
   Sin orden: al final, por nombre. */
const byOrden = (a, b) => (a.orden ?? 1e9) - (b.orden ?? 1e9) || byName(a, b);
const clientsOrd = () => clients().sort(byOrden);
function moverCliente(id, paso) {
  const l = clientsOrd(); const i = l.findIndex((c) => c.id === id), j = i + paso;
  if (i < 0 || j < 0 || j >= l.length) return;
  [l[i], l[j]] = [l[j], l[i]];
  l.forEach((c, k) => { if (c.orden !== k + 1) { const n = Object.assign({}, c, { orden: k + 1 }); put('clients', n, false); } });
  persist(true);
}
const products = () => all('products').sort((a, b) => (a.orden ?? 99) - (b.orden ?? 99) || byName(a, b));
const pname = (id) => (get('people', id) || {}).nombre || '—';
const tname = (id) => (get('trucks', id) || {}).nombre || '—';
const cname = (id) => (get('clients', id) || {}).nombre || '—';
const prodName = (id) => (get('products', id) || {}).codigo || '—';

/* Semilla inicial: ids fijos para que dos equipos no dupliquen registros al sincronizar */
function seed() {
  if (all('people').length || all('trucks').length || all('clients').length) return;
  const T = 1;
  const add = (col, rec) => { rec._u = T; S.col[col][rec.id] = rec; };
  [['Alfredo', 'chofer'], ['Yenner', 'ayudante'], ['Pineda', 'chofer'], ['Bryan', 'ayudante'], ['Adolfo', 'ayudante'], ['Boris', 'ambos'],
   ['Kevin', 'ayudante'], ['Mynor', 'chofer'], ['René', 'ayudante'], ['Sergio', 'ambos'], ['Edwin', 'ayudante'], ['Estrada', 'chofer'],
   ['Estuardo', 'ayudante'], ['Julio', 'ayudante'], ['Pedroza', 'chofer'], ['Gilmar', 'ayudante'], ['Rodolfo', 'ayudante'], ['Otoniel', 'chofer'],
   ['Eulalio', 'chofer'], ['Tyron', 'ayudante'], ['Wer', 'chofer'], ['Jorge', 'chofer'], ['Juan Alberto', 'chofer'], ['Felipe', 'chofer'],
   ['Natividad', 'ayudante'], ['Fernanda', 'ayudante']]
    .forEach(([n, r]) => add('people', { id: 'p-' + n.toLowerCase().replace(/[^a-z]/g, ''), nombre: n, rol: r, area: 'Despacho', activo: true }));
  [['GMC', ['z18']], ['AXEL', ['z18']], ['GRANDE', ['z18']]]
    .forEach(([n, u]) => add('trucks', { id: 't-' + n.toLowerCase(), nombre: n, matricula: '', capacidad: '', choferModo: 'varios', chofer: '', choferes: [], uso: u }));
  [['FRAGUA (CEDI)', false], ['BELCA', true], ['LAI LAI', false], ['FU LAI', false], ['MYNOR', false], ['ESTUARDO', false], ['XELA', false]]
    .forEach(([n, p]) => add('clients', { id: 'c-' + n.toLowerCase().replace(/[^a-z]/g, ''), nombre: n, usaParrillas: p, activo: true }));
  ['SR16', 'S16', 'S19M', 'S25 Olid', 'S25M', 'PL1U', 'PL1U pm', 'CZ5', '20CZ4']
    .forEach((c, i) => add('products', { id: 'pr-' + c.toLowerCase().replace(/[^a-z0-9]/g, ''), codigo: c, orden: i }));
  [['2026-01-01', 'Año Nuevo'], ['2026-04-02', 'Jueves Santo'], ['2026-04-03', 'Viernes Santo'], ['2026-04-04', 'Sábado Santo'], ['2026-05-01', 'Día del Trabajo'],
   ['2026-06-30', 'Día del Ejército'], ['2026-09-15', 'Independencia'], ['2026-10-20', 'Revolución de 1944'], ['2026-11-01', 'Todos los Santos'],
   ['2026-12-24', 'Nochebuena', true], ['2026-12-25', 'Navidad'], ['2026-12-31', 'Fin de año', true],
   ['2027-01-01', 'Año Nuevo'], ['2027-03-25', 'Jueves Santo'], ['2027-03-26', 'Viernes Santo'], ['2027-03-27', 'Sábado Santo'], ['2027-05-01', 'Día del Trabajo'],
   ['2027-06-30', 'Día del Ejército'], ['2027-09-15', 'Independencia'], ['2027-10-20', 'Revolución de 1944'], ['2027-11-01', 'Todos los Santos'],
   ['2027-12-24', 'Nochebuena', true], ['2027-12-25', 'Navidad'], ['2027-12-31', 'Fin de año', true]]
    .forEach(([f, n, m]) => add('holidays', { id: 'h-' + f, fecha: f, nombre: n, medio: !!m }));
  persist(false);
}

/* Migración V.5: carga inicial de colaboradores y camiones desde Excel */
const LS_MIG = 'agenda.migracion';
function migrateV5() {
  const C = window.AGENDA_CARGA;
  if (!C || +(localStorage.getItem(LS_MIG) || 0) >= 5) return;
  const now = Date.now();
  const live = (col, id) => { const r = S.col[col][id]; return r && !r._d; };
  C.people.forEach((p) => { if (!S.col.people[p.id]) S.col.people[p.id] = Object.assign({}, p, { _u: 2 }); });
  C.trucks.forEach((t) => { if (!S.col.trucks[t.id]) S.col.trucks[t.id] = Object.assign({}, t, { _u: 2 }); });
  const mapP = (id) => C.remapP[id] || id, mapT = (id) => C.remapT[id] || id;
  const touch = (col, r, fn) => { const before = JSON.stringify(r); fn(r); if (JSON.stringify(r) !== before) r._u = now; };
  const fixDay = (d) => {
    (d.rutas || []).forEach((r) => (r.camiones || []).forEach((c) => { c.truck = mapT(c.truck); c.chofer = mapP(c.chofer); c.ayudantes = [...new Set((c.ayudantes || []).map(mapP))]; }));
    if (d.z18) {
      const v = {}; Object.entries(d.z18.viajes || {}).forEach(([k, n]) => (v[mapT(k)] = n)); d.z18.viajes = v;
      (d.z18.apoyo || []).forEach((a) => { a.truck = mapT(a.truck); a.chofer = mapP(a.chofer); });
    }
  };
  Object.values(S.col.days).forEach((d) => { if (!d._d) touch('days', d, fixDay); });
  Object.values(S.col.templates).forEach((d) => { if (!d._d) touch('templates', d, fixDay); });
  Object.values(S.col.absences).forEach((a) => { if (!a._d) touch('absences', a, (x) => (x.personId = mapP(x.personId))); });
  Object.values(S.col.trucks).forEach((t) => { if (!t._d) touch('trucks', t, (x) => { x.chofer = mapP(x.chofer); x.choferes = [...new Set((x.choferes || []).map(mapP))]; }); });
  // Retira los registros de ejemplo que ya tienen su equivalente del Excel
  Object.keys(C.remapP).forEach((id) => { if (live('people', id)) S.col.people[id] = { id, _d: 1, _u: now }; });
  Object.keys(C.remapT).forEach((id) => { if (live('trucks', id)) S.col.trucks[id] = { id, _d: 1, _u: now }; });
  // Ejemplos sin equivalente: se retiran solo si no se usan en ningún día ni ausencia
  const used = new Set();
  Object.values(S.col.days).concat(Object.values(S.col.templates)).forEach((d) => { if (!d._d) { (d.rutas || []).forEach((r) => (r.camiones || []).forEach((c) => { used.add(c.chofer); (c.ayudantes || []).forEach((a) => used.add(a)); })); ((d.z18 || {}).apoyo || []).forEach((a) => used.add(a.chofer)); } });
  Object.values(S.col.absences).forEach((a) => { if (!a._d) used.add(a.personId); });
  C.dropP.forEach((id) => { if (live('people', id) && !used.has(id)) S.col.people[id] = { id, _d: 1, _u: now }; });
  if (live('people', 'p-eulalio')) { const e = S.col.people['p-eulalio']; if (!e.puesto) { e.puesto = 'Chofer'; e._u = now; } }
  localStorage.setItem(LS_MIG, '5');
  persist();
}

/* Migración V.6: GRANDE (Z18) es el 205BDM Poison */
function migrateV6() {
  if (+(localStorage.getItem(LS_MIG) || 0) >= 6) return;
  const now = Date.now(), NEW = 't-205bdm', OLD = 't-grande';
  const g = S.col.trucks[NEW];
  if (g && !g._d) { g.nombre = 'GRANDE'; g.nota = 'POISON'; g.uso = [...new Set([...(g.uso || []).filter((u) => u !== 'rutas'), 'z18', 'apoyo'])]; g._u = now; }
  const fix = (d) => {
    let ch = false;
    (d.rutas || []).forEach((r) => (r.camiones || []).forEach((c) => { if (c.truck === OLD) { c.truck = NEW; ch = true; } }));
    if (d.z18) {
      if (d.z18.viajes && OLD in d.z18.viajes) { d.z18.viajes[NEW] = d.z18.viajes[OLD]; delete d.z18.viajes[OLD]; ch = true; }
      (d.z18.apoyo || []).forEach((a) => { if (a.truck === OLD) { a.truck = NEW; ch = true; } });
    }
    if (ch) d._u = now;
  };
  Object.values(S.col.days).concat(Object.values(S.col.templates)).forEach((d) => { if (!d._d) fix(d); });
  if (S.col.trucks[OLD] && !S.col.trucks[OLD]._d) S.col.trucks[OLD] = { id: OLD, _d: 1, _u: now };
  localStorage.setItem(LS_MIG, '6');
  persist();
}

/* ---------------- Días ---------------- */
function emptyDay(iso) { return { id: iso, rutas: [], empaques: [], z18: { viajes: {}, apoyo: [] }, notas: [] }; }
function getDay(iso) { const d = get('days', iso); return d ? clone(d) : emptyDay(iso); }
function saveDay(day) { put('days', day); }
function dayHasContent(d) { return d && (d.rutas.length || d.empaques.length || d.notas.length || d.z18.apoyo.length || Object.values(d.z18.viajes || {}).some((v) => +v)); }
function holidayOf(iso) { return all('holidays').find((h) => h.fecha === iso); }
function absencesOn(iso) { return all('absences').filter((a) => a.desde <= iso && iso <= (a.hasta || a.desde)); }
function isOff(iso) { const d = get('days', iso); return dow(iso) === 0 && !(d && d.abierto); }

function dayPeople(day) {
  const ids = new Set();
  day.rutas.forEach((r) => r.camiones.forEach((c) => { if (c.chofer) ids.add(c.chofer); (c.ayudantes || []).forEach((a) => ids.add(a)); }));
  (day.z18.apoyo || []).forEach((a) => a.chofer && ids.add(a.chofer));
  return ids;
}
function conflicts(day) {
  const abs = absencesOn(day.id).filter(blocks);
  const ids = dayPeople(day);
  return abs.filter((a) => ids.has(a.personId));
}
function absentIds(iso) { return new Set(absencesOn(iso).filter(blocks).map((a) => a.personId)); }

/* ---------------- UI estado ---------------- */
const ui = {
  view: 'dia',
  date: todayISO(),
  tlStart: addDays(mondayOf(todayISO()), -7),
  paramTab: 'camiones',
  q: { tipo: 'colaborador', person: '', client: '', text: '', desde: addDays(todayISO(), -30), hasta: todayISO(), year: String(new Date().getFullYear()) },
  peopleFilter: 'todos',
  truckFilter: 'todos',
  truckQ: '',
  peopleQ: '',
};

const NAV = [
  ['dia', 'Hoy', 'book'], ['semana', 'Semana', 'week'], ['ausencias', 'Ausencias', 'cal'],
  ['consultas', 'Consultas', 'search'], ['parametros', 'Parámetros', 'people'], ['ajustes', 'Ajustes y PDF', 'gear'],
];

function renderShell() {
  $('#sidebar').innerHTML = `
    <div class="brand">${appIcon(36)}<b>Agenda</b></div>
    ${NAV.map(([k, l, i]) => `<button class="nav-item ${ui.view === k ? 'active' : ''}" data-nav="${k}">${ic(i)}${l}</button>`).join('')}
    <div class="side-foot"><span class="rz-solo-fuera">${rinze(30)}</span><button class="sync" data-act="sync-now"><span class="dot" data-syncdot></span><span data-synctext></span></button><span class="version rz-solo-fuera">Agenda ${VERSION}</span></div>`;
  $('#topbar').innerHTML = `<div class="brand">${appIcon(26)}<b>Agenda</b><span class="version">${VERSION}</span><button class="sync" data-act="sync-now" aria-label="Estado de sincronización"><span class="dot" data-syncdot></span></button></div>${rinze(22)}`;
  const bn = [['dia', 'Hoy', 'book'], ['semana', 'Semana', 'week'], ['ausencias', 'Ausencias', 'cal'], ['consultas', 'Consultas', 'search'], ['mas', 'Más', 'more']];
  $('#bottomnav').innerHTML = bn.map(([k, l, i]) => `<button class="bn-item ${ui.view === k || (k === 'mas' && ['parametros', 'ajustes'].includes(ui.view)) ? 'active' : ''}" data-nav="${k}">${ic(i)}${l}</button>`).join('');
  updateSyncUI();
}

function render() {
  rebuildTipos();
  aplicarFijasAuto();
  renderShell();
  const v = $('#view');
  const fn = { dia: viewDay, semana: viewWeek, ausencias: viewAbsences, consultas: viewQueries, parametros: viewParams, ajustes: viewSettings }[ui.view];
  v.innerHTML = fn();
  applyFilters();
  if (ui.view === 'dia') document.title = 'Agenda · ' + DIAS[dow(ui.date)] + ' ' + fmtShort(ui.date);
  else document.title = 'Agenda';
  resumenCentro();
}

/* ---------------- Centro de Control: resumen para su tarjeta ----------------
   Hoy y el próximo día con actividad: rutas (clientes, camión, chofer y
   ayudantes), empaques, personal asignado, ausencias, reuniones y notas.
   La Agenda no comparte sitio con el centro, así que va por postMessage y
   únicamente a la dirección del centro. Se manda cuando algo cambió o cuando
   el centro lo pide. */
const CENTRO = ['https://centrocontrolpana.vercel.app'];
let resumenPrevio = '';
/* ---------------- Por programar: Temporadas y Pedidos ----------------
   Con la Agenda dentro del Centro (/apps/agenda) se leen directo los datos de Temporadas (rz.temporadas)
   y de Pedidos (pedpana.col). Entran sólo las rutas de temporada marcadas «Agenda» en Temporadas (el día
   de ENTREGA en tienda; la clave es TE|… porque antes se usaba el de carga con T|…) y los pedidos con el cheque «Agenda» (el día de DESPACHO = día de entrega del pedido).
   Una ruta programada desde aquí queda ligada (origen) y el pendiente se da por hecho; «Ya está» lo
   cierra a mano. El cliente que se elija queda recordado para la próxima. */
const lsCache = {};
function leerLS(k) { // se parsea sólo si cambió (el resumen del centro lo pide para varios días)
  const raw = localStorage.getItem(k) || 'null';
  if (lsCache[k] && lsCache[k].raw === raw) return lsCache[k].v;
  let v = null; try { v = JSON.parse(raw); } catch (_) {}
  lsCache[k] = { raw, v }; return v;
}
const fmtN = (n) => Number(n || 0).toLocaleString('es-GT');
/* En el celular (o en la Agenda abierta aparte) no están los datos de Temporadas ni de Pedidos. Por eso la
   Agenda que sí los ve (la del Centro) deja la lista de pendientes en su propia nube ('pend' › feed) y las
   demás la leen de ahí. */
const hayFuentes = () => !!(localStorage.getItem('rz.temporadas') && localStorage.getItem('pedpana.col'));
function pendientesDe(f) {
  if (!hayFuentes()) { const fd = get('pend', 'feed'); return (fd && fd.items && fd.items[f]) || []; }
  return pendientesLocal(f);
}
let feedPrevio = '';
function publicarFeed() {
  try {
    if (!hayFuentes()) return;
    const items = {}, hoy = todayISO();
    for (let i = -3; i <= 35; i++) { const f = addDays(hoy, i), l = pendientesLocal(f); if (l.length) items[f] = l; }
    const j = JSON.stringify(items);
    if (j === feedPrevio) return;
    const cur = get('pend', 'feed');
    feedPrevio = j;
    if (cur && JSON.stringify(cur.items || {}) === j) return;
    put('pend', { id: 'feed', items, at: Date.now() });
  } catch (_) {}
}
function pendientesLocal(f) {
  const out = [];
  const T = leerLS('rz.temporadas');
  ((T && T.temporadas) || []).forEach((t) => {
    if (t.activa === false || !(t.agendaRutas || []).length) return;
    const rs = new Set(t.agendaRutas), g = {};
    (t.lineas || []).forEach((l) => {
      if ((l.entrega || l.carga) !== f || !rs.has(l.ruta || '')) return;
      const o = g[l.ruta || ''] || (g[l.ruta || ''] = { tiendas: new Set(), q: {} });
      o.tiendas.add(l.suc); Object.entries(l.q || {}).forEach(([c, n]) => { o.q[c] = (o.q[c] || 0) + (+n || 0); });
    });
    Object.entries(g).sort(([a], [b]) => a.localeCompare(b, 'es', { numeric: true })).forEach(([ruta, o]) => out.push({
      key: 'TE|' + t.id + '|' + ruta + '|' + f, map: 'T|' + String(t.cadena || t.nombre || '').toUpperCase(), origen: 'Temporada',
      titulo: [t.cadena, t.nombre].filter(Boolean).join(' · '),
      sub: (/^ruta\b/i.test(ruta) ? ruta : 'Ruta ' + ruta) + ' · ' + o.tiendas.size + (o.tiendas.size === 1 ? ' tienda' : ' tiendas') + ' · ' + Object.entries(o.q).filter(([, n]) => n).map(([c, n]) => c + ' ' + fmtN(n)).join(' · '),
    }));
  });
  const P = leerLS('pedpana.col'), g2 = {};
  Object.values((P && P.pedidos) || {}).forEach((p) => {
    if (!p || !p.agenda || p.borrado || p.estado === 'cancelado' || p.fecha !== f) return;
    const c = String(p.cliente || '').trim(); (g2[c] = g2[c] || []).push(p);
  });
  Object.entries(g2).sort(([a], [b]) => a.localeCompare(b, 'es')).forEach(([c, ps]) => out.push({
    key: 'P|' + c.toUpperCase() + '|' + f, map: 'P|' + c.toUpperCase(), origen: 'Pedido', titulo: c || '(sin cliente)',
    sub: ps.map((p) => (p.codigo || p.clave || '') + ' ' + fmtN(p.unidades || p.bolsas) + (p.unidades ? '' : ' b')).join(' · '),
  }));
  return out;
}
function pendHecho(key, day) {
  const r = get('pend', key); if (r && r.hecho) return 'manual';
  return ((day && day.rutas) || []).some((x) => (x.origen || []).includes(key)) ? 'ruta' : '';
}
function pendHtml(day) {
  const pend = pendientesDe(ui.date); if (!pend.length) return '';
  const falta = pend.filter((p) => !pendHecho(p.key, day)).length;
  return `<div class="pend-box${falta ? '' : ' listo'}"><div class="pend-h">Por programar${falta ? ` <span class="pend-n">${falta}</span>` : ' · ✓ todo programado'}</div>${pend.map((p) => {
    const st = pendHecho(p.key, day);
    return `<div class="pend${st ? ' ok' : ''}"><span class="tag">${p.origen}</span><div class="pend-t"><b>${esc(p.titulo)}</b><div class="muted">${esc(p.sub)}</div></div>
      ${st ? `<span class="pend-ok">✓ ${st === 'ruta' ? 'Programada' : 'Ya está'}</span>${st === 'manual' ? `<button class="btn sm ghost" data-act="pend-undo" data-k="${esc(p.key)}">Deshacer</button>` : ''}`
        : `<button class="btn sm" data-act="pend-prog" data-k="${esc(p.key)}">Programar</button><button class="btn sm ghost" data-act="pend-ok" data-k="${esc(p.key)}">Ya está</button>`}</div>`;
  }).join('')}</div>`;
}
window.addEventListener('storage', (e) => { if (e.key === 'rz.temporadas' || e.key === 'pedpana.col') { try { publicarFeed(); if (!modalCtx) render(); resumenCentro(); } catch (_) {} } });
window.addEventListener('rz-temp-cambio', () => { try { publicarFeed(); if (!modalCtx) render(); } catch (_) {} });

function resumenDia(iso) {
  const d = get('days', iso), hol = holidayOf(iso);
  const gente = new Set();
  const rutas = d ? d.rutas.map((r) => ({
    clientes: (r.clientes || []).map(cname).join(' + '),
    parrillas: r.parrillas || '',
    camiones: (r.camiones || []).map((c) => {
      if (c.chofer) gente.add(c.chofer);
      (c.ayudantes || []).forEach((a) => gente.add(a));
      return { camion: tname(c.truck), chofer: c.chofer ? pname(c.chofer) : '', ayudantes: (c.ayudantes || []).map(pname) };
    }),
  })) : [];
  if (d) (d.z18.apoyo || []).forEach((a) => { if (a.chofer) gente.add(a.chofer); (a.ayudantes || []).forEach((p) => gente.add(p)); });
  return {
    fecha: iso, feriado: hol ? hol.nombre : '', sinDespacho: isOff(iso),
    rutas,
    empaques: d ? d.empaques.map((e) => ({ prod: prodName(e.prod), cant: e.cant })) : [],
    personal: gente.size,
    ausencias: absencesOn(iso).filter((a) => a.tipo !== 'vacaciones' || a.estado !== 'solicitada')
      .map((a) => ({ nombre: pname(a.personId), tipo: (TIPOS[a.tipo] || {}).label || a.tipo })),
    reuniones: meetingsOn(iso).map((m) => ({ hora: m.hora || '', titulo: m.titulo || '' })),
    notas: d ? d.notas.map((n) => n.texto) : [],
    porProgramar: pendientesDe(iso).filter((p) => !pendHecho(p.key, d || emptyDay(iso))).map((p) => ({ origen: p.origen, titulo: p.titulo, sub: p.sub })),
  };
}
function resumenCentro(forzar) {
  try {
    if (!EMBEBIDA) return;
    const hoy = todayISO();
    let prox = addDays(hoy, 1);
    for (let i = 0; i < 14 && !dayHasContent(get('days', prox)); i++) prox = addDays(prox, 1);
    if (!dayHasContent(get('days', prox))) prox = addDays(hoy, 1);
    /* serie: una semana atrás y tres adelante, para las flechas de la tarjeta del centro. */
    const serie = []; for (let k = -7; k <= 21; k++) serie.push(resumenDia(addDays(hoy, k)));
    const datos = { dias: [resumenDia(hoy), resumenDia(prox)], serie };
    const firma = JSON.stringify(datos);
    if (!forzar && firma === resumenPrevio) return;
    resumenPrevio = firma;
    const msg = { tipo: 'cc:insight', id: 'agenda', insight: { v: 1, app: 'agenda', actualizado: new Date().toISOString(), datos } };
    const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    (local ? ['*'] : CENTRO).forEach((o) => window.parent.postMessage(msg, o));
  } catch (_) { /* el resumen nunca debe romper la Agenda */ }
}

function applyFilters() {
  [['trucks', '#trucks-tbl tr[data-s]', ui.truckQ], ['people', '#people-grid [data-s]', ui.peopleQ]].forEach(([k, sel, q]) => {
    const els = document.querySelectorAll(sel); if (!els.length && !document.querySelector(`[data-noresult="${k}"]`)) return;
    const words = norm(q).split(' ').filter(Boolean); let shown = 0;
    els.forEach((el) => { const ok = words.every((w) => el.dataset.s.includes(w)); el.style.display = ok ? '' : 'none'; if (ok) shown++; });
    const nr = document.querySelector(`[data-noresult="${k}"]`); if (nr) nr.classList.toggle('hidden', shown > 0);
  });
}
document.addEventListener('input', (ev) => {
  if (ev.target.matches('[data-ayfq]')) { const q = norm(ev.target.value); document.querySelectorAll('[data-ayfn]').forEach((b) => { b.hidden = !!q && !b.dataset.ayfn.includes(q); }); return; }
  if (ev.target.dataset && 'pksearch' in ev.target.dataset) {
    const words = norm(ev.target.value).split(' ').filter(Boolean);
    ev.target.closest('.pk-panel').querySelectorAll('.pk-row').forEach((b) => { b.style.display = words.every((w) => (b.dataset.s || '').includes(w)) ? '' : 'none'; });
    return;
  }
  if (ev.target.dataset && 'waTpl' in ev.target.dataset) { ui.waDraft = ev.target.value; const pv = $('#wa-preview'); if (pv) pv.textContent = fillTemplate(ui.waDraft, waSampleVars(ui.waKind || 'permiso')); return; }
  const k = ev.target.dataset && ev.target.dataset.filter; if (!k) return;
  if (k === 'trucks') ui.truckQ = ev.target.value; else ui.peopleQ = ev.target.value;
  applyFilters();
});

function go(view, opts = {}) {
  if (view === 'mas') return openMoreMenu();
  openPick = null;
  ui.view = view;
  Object.assign(ui, opts);
  render();
  window.scrollTo(0, 0);
}

/* Subir / bajar una ruta o un empaque del día. */
function movBtns(tipo, i, n) {
  return `<div class="mov"><button class="icon-btn mv" data-act="mov" data-t="${tipo}" data-i="${i}" data-p="-1" ${i === 0 ? 'disabled' : ''} aria-label="Subir" title="Subir">▲</button>
    <button class="icon-btn mv" data-act="mov" data-t="${tipo}" data-i="${i}" data-p="1" ${i === n - 1 ? 'disabled' : ''} aria-label="Bajar" title="Bajar">▼</button></div>`;
}
/* ---------------- Vista: Día ---------------- */
function viewDay() {
  const iso = ui.date, day = getDay(iso), hol = holidayOf(iso);
  const prevSame = addDays(iso, -7);
  const conf = conflicts(day);
  const absIds = absentIds(iso);
  const sunday = dow(iso) === 0;
  const tpl = get('templates', 'w' + dow(iso));
  let h = `
  <div class="dayhead">
    <div class="dnav">
      <button class="btn icon" data-act="day-prev" aria-label="Día anterior">${ic('left')}</button>
      <label class="datepick"><div class="dtitle">${DIAS[dow(iso)]} ${fmtLong(iso)}</div>
        <div class="dsub">Lote <b>${loteDia(iso)}</b> · SMWM <b>${wmWeek(iso)}</b>${iso === todayISO() ? ' · Hoy' : ''}</div>
        <input type="date" value="${iso}" data-change="day-pick" aria-label="Elegir fecha"></label>
      <button class="btn icon" data-act="day-next" aria-label="Día siguiente">${ic('right')}</button>
    </div>
    <div class="row acts">
      ${iso !== todayISO() ? '<button class="btn" data-act="day-today">Hoy</button>' : ''}
      <button class="btn" data-nav="semana">Ver semana</button>
      ${tpl ? `<button class="btn" data-act="tpl-apply">Plantilla ${DIAS[dow(iso)].toLowerCase()}</button>` : ''}
      <button class="btn dark" data-act="copy-from" data-from="${prevSame}">Copiar del ${DIAS[dow(prevSame)].toLowerCase()} ${parse(prevSame).getDate()}</button>
    </div>
  </div>`;
  if (hol) h += `<div class="alert hol">${ic('cal')}<span><b>Feriado:</b> ${esc(hol.nombre)}${hol.medio ? ' (medio día)' : ''}</span></div>`;
  if (sunday) h += `<div class="alert info">${ic('cal')}<span>Domingo: ${day.abierto ? '<b>despacho abierto</b>.' : 'sin despacho.'}</span><span class="spacer"></span><button class="btn sm" data-act="toggle-open">${day.abierto ? 'Cerrar despacho' : 'Abrir despacho'}</button></div>`;
  conf.forEach((a) => {
    h += `<div class="alert">${ic('warn')}<span><b>${esc(pname(a.personId))}</b> tiene ${TIPOS[a.tipo].label.toLowerCase()} (${fmtRange(a.desde, a.hasta)}) y está asignado hoy.</span></div>`;
  });

  // Rutas
  const rutas = day.rutas.map((r, i) => {
    const bad = r.camiones.some((c) => absIds.has(c.chofer) || (c.ayudantes || []).some((a) => absIds.has(a)));
    const need = trucksNeeded(r);
    const tags = [];
    if (r.parrillas) tags.push(`${esc(r.parrillas)} parrillas${r.camiones.length > 1 ? ' · ' + r.camiones.length + ' camiones' : ''}`);
    if ((r.origen || []).some((k) => k[0] === 'T')) tags.push('Temporada');
    if ((r.origen || []).some((k) => k[0] === 'P')) tags.push('Pedido');
    if ((r.origen || []).some((k) => k[0] === 'F')) tags.push('Fija');
    const lines = r.camiones.map((c) => {
      const pn = (id) => absIds.has(id) ? `<span class="strike">${esc(pname(id))}</span>` : esc(pname(id));
      const ay = (c.ayudantes || []).map(pn).join(', ');
      return `<div>${c.truck ? `<span class="muted">${esc(tname(c.truck))}:</span> ` : ''}${c.chofer ? pn(c.chofer) : '<span class="muted">sin chofer</span>'}${ay ? ' · <span class="muted">' + ay + '</span>' : ''}</div>`;
    }).join('');
    return `<div class="ruta-wrap"><button class="card ruta ${bad ? 'conflict' : ''}" data-act="ruta-edit" data-i="${i}">
      <div class="top"><b>${esc(r.clientes.map(cname).join(' + ') || 'Ruta sin cliente')}</b>${tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
      ${lines}${need && need > r.camiones.length ? `<div class="hint warn">Por capacidad se necesitan ${need} camiones</div>` : ''}</button>
      ${movBtns('ruta', i, day.rutas.length)}</div>`;
  }).join('');

  const prods = products();
  const emp = day.empaques.map((e, i) => `<div class="emp-row ${openPick === 'de:' + i ? 'pk-open' : ''}">
      <div class="pk-cell">${picker('de:' + i, { layout: 'prod', compact: true, label: 'Producto', rows: prods.map(prodRow), sel: e.prod, placeholder: 'Producto…' })}</div>
      <input class="inp" value="${esc(e.cant)}" placeholder="Cantidad" data-change="emp-cant" data-i="${i}" aria-label="Cantidad" inputmode="text">
      ${movBtns('emp', i, day.empaques.length)}
      <button class="icon-btn" data-act="emp-del" data-i="${i}" aria-label="Quitar">${ic('x')}</button></div>`).join('');

  const z18t = trucks().filter((t) => truckOn(t) && (t.uso || []).includes('z18')).sort((a, b) => z18Rank(a) - z18Rank(b));
  const z18 = z18t.map((t) => `<div class="z18box"><label for="z-${t.id}">${esc(t.nombre)}</label>
      <input id="z-${t.id}" class="inp num" type="number" min="0" inputmode="numeric" value="${day.z18.viajes[t.id] ?? ''}" placeholder="0" data-change="z18-v" data-t="${t.id}"></div>`).join('');
  const apoyoTrucks = trucks().filter((t) => truckOn(t) || (day.z18.apoyo || []).some((a) => a.truck === t.id));
  const choferes = activePeople().filter(isChofer);
  const naApo = (a) => { const m = unavailable(-1, { camiones: [] }, 0); if (a.chofer && m.get(a.chofer) && m.get(a.chofer).label === 'en apoyo Z18') m.delete(a.chofer); return m; };
  const apo = (day.z18.apoyo || []).map((a, i) => `<div class="apo-row ${openPick && openPick.endsWith(':' + i) && /^d[tc]:/.test(openPick) ? 'pk-open' : ''}">
      <div class="pk-cell">${picker('dt:' + i, { layout: 'truck', compact: true, label: 'Camión de apoyo', rows: apoyoTrucks.slice().sort(byCapacity).map((t) => truckRow(t)), sel: a.truck, placeholder: 'Camión…', none: 'Sin camión' })}</div>
      <div class="pk-cell">${(() => { const m = naApo(a); return picker('dc:' + i, { layout: 'person', compact: true, label: 'Chofer de apoyo', rows: sortAvail(choferes, m, a.chofer ? [a.chofer] : []).map((p) => personRow(p, m.get(p.id))), sel: a.chofer, placeholder: 'Chofer…', none: 'Sin chofer' }); })()}</div>
      <input class="inp num" type="number" min="0" value="${a.viajes ?? ''}" placeholder="0" data-change="apo-v" data-i="${i}" aria-label="Viajes">
      <button class="icon-btn" data-act="apo-del" data-i="${i}" aria-label="Quitar apoyo">${ic('x')}</button></div>`).join('');

  const notas = day.notas.map((n, i) => `<div class="card nota">${esc(n.texto)}<button class="icon-btn" data-act="nota-del" data-i="${i}" aria-label="Borrar nota">${ic('x')}</button></div>`).join('');

  const abs = absencesOn(iso).sort((a, b) => Object.keys(TIPOS).indexOf(a.tipo) - Object.keys(TIPOS).indexOf(b.tipo));
  const absH = abs.map((a) => `<button class="abs t-${a.tipo}" data-act="abs-edit" data-id="${a.id}"><span class="dot bg-${a.tipo}"></span><span><b>${esc(pname(a.personId))}</b> · ${TIPOS[a.tipo].label}${a.motivo ? ' · ' + esc(a.motivo) : (a.tipo === 'falta' ? ' · sin reportarse' : '')} · ${fmtRange(a.desde, a.hasta)}${a.tipo === 'vacaciones' ? (a.estado === 'solicitada' ? ' <span class="muted">(solicitadas, aprox.)</span>' : ' <span class="t-permiso">(confirmadas RRHH)</span>') : ''}${a.comunicado ? ' <span class="muted small">· enviado</span>' : ''}</span></button>`).join('');

  /* Izquierda: rutas (2 columnas, en el orden que tú les des) y debajo empaques y notas.
     Derecha: traslados Z18, ausencias, reuniones y acciones del día. */
  h += `<div class="paper">
    <div class="col">
      <section class="sec"><div class="sec-h"><h2>Rutas</h2><div class="row" style="margin:0;gap:6px">${day.rutas.length > 1 ? '<button class="btn sm" data-act="ruta-az" title="Ordenar las rutas de este día por nombre (después las puedes mover con las flechas)">A–Z</button>' : ''}<button class="btn sm" data-act="ruta-new">+ Ruta</button></div></div>
        ${pendHtml(day)}
        ${rutas ? '<div class="rutas-grid">' + rutas + '</div>' : '<div class="empty">Sin rutas. Usa “Copiar del ' + DIAS[dow(prevSame)].toLowerCase() + ' ' + parse(prevSame).getDate() + '” o agrega una ruta.</div>'}</section>
      <section class="sec"><div class="sec-h"><h2>Empaques</h2><button class="btn sm" data-act="emp-add">+ Producto</button></div>
        ${emp || '<div class="empty">Sin empaques registrados.</div>'}</section>
      <section class="sec"><div class="sec-h"><h2>Notas importantes</h2></div>
        ${notas}
        <textarea class="inp" id="nota-new" placeholder="Pruebas de producto, fechas, pendientes…" aria-label="Nueva nota"></textarea>
        <div class="row"><button class="btn" data-act="nota-add">Agregar nota</button></div></section>
    </div>
    <div class="col">
      <section class="sec"><div class="sec-h"><h2>Z18 · traslados Z2 ↔ Z18</h2></div>
        ${z18 ? `<div class="z18grid">${z18}</div>` : '<div class="empty">Marca camiones con uso “Z18” en Parámetros.</div>'}
        <div class="sec-h"><span class="flabel">APOYO</span><button class="btn sm" data-act="apo-add">+ Apoyo</button></div>
        ${apo || '<div class="empty">Sin apoyo.</div>'}
        <div id="z18tot">${z18TotalHtml(day)}</div></section>
      <section class="sec"><div class="sec-h"><h2>Faltas · Permisos · Vacaciones</h2></div>
        ${absH || '<div class="empty">Nadie ausente.</div>'}
        <div class="abs-btns">${tiposActivos().map(([k, t]) => `<button class="btn sm b-${k}" data-act="abs-new" data-tipo="${k}">+ ${esc(t.label)}</button>`).join('')}
        </div></section>
      <section class="sec"><div class="sec-h"><h2>Reuniones</h2><button class="btn sm" data-act="mtg-new">+ Reunión</button></div>
        ${meetingsOn(iso).map(meetingCard).join('') || '<div class="empty">Sin reuniones.</div>'}</section>
      <section class="sec"><div class="sec-h"><h2>Día</h2></div>
        <div class="row">
          <button class="btn sm" data-act="copy-from" data-from="${prevOperating(iso)}">Copiar de ${fmtShort(prevOperating(iso))}</button>
          <button class="btn sm" data-act="tpl-save">Guardar como plantilla del ${DIAS[dow(iso)].toLowerCase()}</button>
          <button class="btn sm danger" data-act="day-clear">Limpiar día</button>
        </div></section>
    </div>
  </div>`;
  return h;
}
function prevOperating(iso) { let d = addDays(iso, -1); for (let i = 0; i < 7 && isOff(d); i++) d = addDays(d, -1); return d; }
function trucksNeeded(r) {
  const p = parseInt(r.parrillas, 10);
  if (!p) return 0;
  const cap = r.camiones.map((c) => +((get('trucks', c.truck) || {}).capacidad || 0)).find((x) => x > 0);
  return cap ? Math.ceil(p / cap) : 0;
}

/* ---------------- Vista: Semana ---------------- */
function viewWeek() {
  const mon = mondayOf(ui.date);
  const days = [...Array(7)].map((_, i) => addDays(mon, i));
  const cells = days.map((iso) => {
    const d = get('days', iso), hol = holidayOf(iso), abs = absencesOn(iso), off = isOff(iso);
    const rutas = d ? d.rutas.map((r) => `<div>• ${esc(r.clientes.map(cname).join(' + '))}</div>`).join('') : '';
    const emp = d && d.empaques.length ? d.empaques.map((e) => `${esc(prodName(e.prod))} ${esc(e.cant)}`).join(', ') : '';
    const z = d ? Object.entries(d.z18.viajes || {}).filter(([, v]) => +v).sort(([a], [b]) => z18Rank(get('trucks', a) || {}) - z18Rank(get('trucks', b) || {})).map(([t, v]) => `${esc(tname(t))} ${v}`).join(' · ') : '';
    return `<button class="wday ${iso === todayISO() ? 'today' : ''} ${off ? 'off' : ''}" data-act="goto-day" data-d="${iso}">
      <h3>${DIAS_C[dow(iso)]} ${parse(iso).getDate()}</h3>
      ${hol ? `<span class="tag">${esc(hol.nombre)}</span>` : ''}
      ${rutas ? '<span class="lbl">RUTAS</span>' + rutas : (off ? '<span>Sin despacho</span>' : '<span class="muted">Sin rutas</span>')}
      ${emp ? '<span class="lbl">EMPAQUES</span><div>' + emp + '</div>' : ''}
      ${z ? '<span class="lbl">Z18</span><div>' + z + '</div>' : ''}
      ${meetingsOn(iso).length ? '<span class="lbl">REUNIONES</span>' + meetingsOn(iso).map((m) => `<div>${esc(m.hora || '')} ${esc(m.titulo)}${m.modalidad === 'virtual' ? ' · virtual' : ''}</div>`).join('') : ''}
      ${abs.length ? '<span class="lbl">AUSENCIAS</span>' + abs.map((a) => `<div class="t-${a.tipo}">${esc(pname(a.personId))} · ${TIPOS[a.tipo].label}</div>`).join('') : ''}
    </button>`;
  }).join('');
  return `<div class="dayhead"><div class="dnav">
      <button class="btn icon" data-act="week-prev" aria-label="Semana anterior">${ic('left')}</button>
      <div><div class="dtitle">Semana ${wmWeek(addDays(mon, 0))}${wmWeek(mon) !== wmWeek(addDays(mon, 6)) ? ' / ' + wmWeek(addDays(mon, 6)) : ''}</div><div class="dsub">${fmtRange(mon, addDays(mon, 6))} · semana Walmart (sábado a viernes)</div></div>
      <button class="btn icon" data-act="week-next" aria-label="Semana siguiente">${ic('right')}</button></div>
      <div class="row acts"><button class="btn" data-act="day-today">Hoy</button></div></div>
    <div class="week">${cells}</div>`;
}

/* ---------------- Vista: Ausencias (línea de tiempo) ---------------- */
function viewAbsences() {
  const N = 42, start = ui.tlStart, end = addDays(start, N - 1);
  const days = [...Array(N)].map((_, i) => addDays(start, i));
  const abs = all('absences').filter((a) => a.desde <= end && (a.hasta || a.desde) >= start);
  const pids = [...new Set(abs.map((a) => a.personId))].sort((a, b) => pname(a).localeCompare(pname(b), 'es'));
  const holSet = new Set(all('holidays').map((h) => h.fecha));
  const cls = (iso) => (iso === todayISO() ? 'tod' : dow(iso) === 0 ? 'sun' : holSet.has(iso) ? 'hol' : '');
  const cols = `grid-template-columns:150px repeat(${N}, minmax(22px,1fr))`;
  let head = `<div class="tl" style="${cols}"><div></div>`;
  const dsel = ui.absDia || todayISO();
  days.forEach((iso, i) => { head += `<div class="dh ${cls(iso)}${iso === dsel ? ' sel' : ''}" style="grid-column:${i + 2};cursor:pointer" data-act="abs-dia" data-d="${iso}" title="Ver quién falta el ${fmtShort(iso)}"><span>${DIAS_C[dow(iso)][0]}</span><b>${parse(iso).getDate()}</b>${parse(iso).getDate() === 1 || i === 0 ? `<span>${MES_C[parse(iso).getMonth()]}</span>` : ''}</div>`; });
  head += '</div>';
  const rows = pids.map((pid) => {
    let r = `<div class="tl" style="${cols}"><div class="name" style="grid-row:1;grid-column:1"><b>${esc(pname(pid))}</b></div>`;
    days.forEach((iso, i) => { r += `<div class="cell ${cls(iso)}" style="grid-row:1;grid-column:${i + 2}"></div>`; });
    abs.filter((a) => a.personId === pid).forEach((a) => {
      const s = Math.max(0, diffDays(start, a.desde)), e = Math.min(N - 1, diffDays(start, a.hasta || a.desde));
      const sol = a.tipo === 'vacaciones' && a.estado === 'solicitada';
      r += `<button class="bar bg-${a.tipo} ${sol ? 'sol' : ''}" style="grid-row:1;grid-column:${s + 2} / span ${e - s + 1}" data-act="abs-edit" data-id="${a.id}" title="${esc(TIPOS[a.tipo].label + ' ' + fmtRange(a.desde, a.hasta))}">${e - s >= 2 ? esc(TIPOS[a.tipo].label + (sol ? ' (aprox.)' : '')) : ''}</button>`;
    });
    return r + '</div>';
  }).join('');
  const pend = all('absences').filter((a) => a.tipo === 'vacaciones' && a.estado === 'solicitada').sort((a, b) => a.desde.localeCompare(b.desde));
  return `<div class="dayhead"><div class="dnav">
      <button class="btn icon" data-act="tl-prev" aria-label="Anterior">${ic('left')}</button>
      <div><div class="dtitle">Calendario de ausencias</div><div class="dsub">${fmtShort(start)} – ${fmtLong(end)}</div></div>
      <button class="btn icon" data-act="tl-next" aria-label="Siguiente">${ic('right')}</button></div>
      <div class="row acts"><button class="btn" data-act="tl-today">Hoy</button><button class="btn icon" data-act="abs-share" title="Compartir la gráfica de ausencias" aria-label="Compartir la gráfica de ausencias"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z"/></svg></button><button class="btn dark" data-act="abs-new" data-tipo="vacaciones">+ Solicitud de vacaciones</button><button class="btn" data-act="abs-new" data-tipo="falta">+ Otra ausencia</button></div></div>
    <div class="legend"><span><i class="bg-vacaciones"></i>Vacaciones confirmadas</span><span><i style="border:2px dashed var(--rz-tx2,#9CA3AF)"></i>Vacaciones solicitadas (aprox.)</span>${tiposActivos().filter(([k]) => k !== 'vacaciones').map(([k, t]) => `<span><i class="bg-${k}"></i>${esc(t.label)}</span>`).join('')}<span><i style="background:#1A1D22;border:1px solid #323741"></i>Domingo</span><span><i style="background:rgba(217,119,6,.15);border:1px solid rgba(217,119,6,.3)"></i>Feriado</span></div>
    ${absDiaHtml(dsel)}
    <div class="tl-wrap">${head}${rows || '<div class="empty" style="padding:16px">Sin ausencias en este período.</div>'}</div>
    <div class="panel" style="margin-top:16px"><h2 style="font-size:16px">Vacaciones pendientes de confirmar por RRHH</h2>
      ${pend.length ? pend.map((a) => `<div class="row"><span><b>${esc(pname(a.personId))}</b> · ${fmtRange(a.desde, a.hasta)}</span><span class="spacer"></span><button class="btn sm" data-act="abs-edit" data-id="${a.id}">Confirmar fechas</button></div>`).join('') : '<div class="empty">Ninguna.</div>'}</div>`;
}

/* Imagen de la línea de tiempo de ausencias (las mismas 6 semanas que se ven), para compartir por WhatsApp
   con la ventana de Compartir; si el equipo no puede compartir archivos, se descarga el PNG. Fondo blanco. */
function lienzoAusencias() {
  const N = 42, start = ui.tlStart, end = addDays(start, N - 1);
  const days = [...Array(N)].map((_, i) => addDays(start, i));
  const abs = all('absences').filter((a) => a.desde <= end && (a.hasta || a.desde) >= start);
  const pids = [...new Set(abs.map((a) => a.personId))].sort((a, b) => pname(a).localeCompare(pname(b), 'es'));
  const holSet = new Set(all('holidays').map((h) => h.fecha)), hoy = todayISO();
  const P = 18, NW = 150, CW = 24, RH = 26, TOP = 64, HH = 36;
  const tipos = [...new Set(abs.map((a) => a.tipo))];
  const LH = 22, legRows = Math.ceil((tipos.length + 1) / 5);
  const W = P * 2 + NW + N * CW, H = TOP + HH + Math.max(1, pids.length) * RH + 16 + legRows * LH + P;
  const cv = document.createElement('canvas'), g = cv.getContext('2d');
  cv.width = W * 2; cv.height = H * 2; g.scale(2, 2);
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
  const txt = (t, x, y, o = {}) => { g.font = (o.b ? 'bold ' : '') + (o.s || 12) + 'px Arial, sans-serif'; g.fillStyle = o.c || '#1f2328'; g.textAlign = o.a || 'left'; g.textBaseline = 'middle'; g.fillText(t, x, y); };
  txt('Ausencias', P, 22, { b: 1, s: 17 });
  txt(fmtShort(start) + ' – ' + fmtLong(end) + ' · ' + pids.length + ' colaboradores', P, 44, { s: 12, c: '#5b6270' });
  const x0 = P + NW, y0 = TOP;
  days.forEach((iso, i) => {
    const x = x0 + i * CW, fondo = iso === hoy ? '#e8f0fe' : dow(iso) === 0 ? '#eef0f3' : holSet.has(iso) ? '#fdf0dc' : null;
    if (fondo) { g.fillStyle = fondo; g.fillRect(x, y0, CW, HH + pids.length * RH); }
    txt(DIAS_C[dow(iso)][0], x + CW / 2, y0 + 10, { a: 'center', s: 10, c: '#7a818c' });
    txt(String(parse(iso).getDate()), x + CW / 2, y0 + 25, { a: 'center', s: 11, b: iso === hoy, c: iso === hoy ? '#1a56db' : '#1f2328' });
    if (parse(iso).getDate() === 1 || i === 0) { g.strokeStyle = '#c9ced6'; g.beginPath(); g.moveTo(x + 0.5, y0); g.lineTo(x + 0.5, y0 + HH + pids.length * RH); g.stroke(); }
  });
  pids.forEach((pid, k) => {
    const y = y0 + HH + k * RH;
    g.strokeStyle = '#e3e6ea'; g.beginPath(); g.moveTo(P, y + 0.5); g.lineTo(W - P, y + 0.5); g.stroke();
    let nom = pname(pid); g.font = 'bold 12px Arial, sans-serif'; while (g.measureText(nom).width > NW - 8 && nom.length > 3) nom = nom.slice(0, -2) + '…';
    txt(nom, P, y + RH / 2, { b: 1 });
    abs.filter((a) => a.personId === pid).forEach((a) => {
      const s = Math.max(0, diffDays(start, a.desde)), e = Math.min(N - 1, diffDays(start, a.hasta || a.desde));
      const sol = a.tipo === 'vacaciones' && a.estado === 'solicitada', col = (TIPOS[a.tipo] || {}).color || '#6B5D43';
      const bx = x0 + s * CW + 2, bw = (e - s + 1) * CW - 4, by = y + 4, bh = RH - 8;
      g.beginPath(); g.roundRect ? g.roundRect(bx, by, bw, bh, 4) : g.rect(bx, by, bw, bh);
      if (sol) { g.fillStyle = '#fff'; g.fill(); g.setLineDash([4, 3]); g.strokeStyle = col; g.lineWidth = 1.5; g.stroke(); g.setLineDash([]); g.lineWidth = 1; }
      else { g.fillStyle = col; g.fill(); }
      if (e - s >= 2) { g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip(); txt((TIPOS[a.tipo] || {}).label + (sol ? ' (aprox.)' : ''), bx + 6, by + bh / 2, { s: 11, b: 1, c: sol ? col : textOn(col) }); g.restore(); }
    });
  });
  if (!pids.length) txt('Sin ausencias en este período.', x0, y0 + HH + RH / 2, { c: '#7a818c' });
  let ly = y0 + HH + Math.max(1, pids.length) * RH + 16 + LH / 2, lx = P;
  const items = tipos.map((t) => [t === 'vacaciones' ? 'Vacaciones confirmadas' : (TIPOS[t] || {}).label, (TIPOS[t] || {}).color, false]);
  if (abs.some((a) => a.tipo === 'vacaciones' && a.estado === 'solicitada')) items.push(['Vacaciones solicitadas (aprox.)', (TIPOS.vacaciones || {}).color, true]);
  items.forEach(([l, c, d], i) => {
    if (i && i % 5 === 0) { ly += LH; lx = P; }
    if (d) { g.setLineDash([3, 2]); g.strokeStyle = c; g.strokeRect(lx + 0.5, ly - 6.5, 14, 12); g.setLineDash([]); } else { g.fillStyle = c; g.fillRect(lx, ly - 6, 14, 12); }
    txt(l, lx + 20, ly, { s: 11, c: '#3d434d' }); g.font = '11px Arial, sans-serif'; lx += 20 + g.measureText(l).width + 22;
  });
  return { cv, nombre: 'Ausencias ' + start + ' al ' + end + '.png' };
}
async function compartirAusencias() {
  const { cv, nombre } = lienzoAusencias();
  const blob = await new Promise((ok) => cv.toBlob(ok, 'image/png'));
  const file = new File([blob], nombre, { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'Ausencias' }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Imagen descargada: ' + nombre);
}

/* Quién está fuera un día: para decidir si se puede dar otro permiso. Se cambia el día con la fecha o tocando
   el día en la línea de tiempo. */
function absDiaHtml(iso) {
  const l = absencesOn(iso).map((a) => ({ a, p: get('people', a.personId) || {} }))
    .sort((x, y) => (TIPOS[x.a.tipo].label || '').localeCompare(TIPOS[y.a.tipo].label || '', 'es') || (x.p.nombre || '').localeCompare(y.p.nombre || '', 'es'));
  const cuenta = (f) => l.filter((x) => f(x.p)).length;
  const porTipo = {}; l.forEach((x) => { porTipo[x.a.tipo] = (porTipo[x.a.tipo] || 0) + 1; });
  const diasDe = (a) => diffDays(a.desde, a.hasta || a.desde) + 1;
  return `<div class="panel" style="margin-bottom:16px">
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px"><h2 style="font-size:16px;margin:0">Fuera el ${DIAS[dow(iso)].toLowerCase()} ${fmtLong(iso)}</h2>
      <div class="row" style="gap:8px;flex-wrap:nowrap;width:auto"><button class="btn sm icon" data-act="abs-dia" data-d="${addDays(iso, -1)}" aria-label="Día anterior">${ic('left')}</button>
      <input class="inp" type="date" value="${iso}" data-absdia style="max-width:170px" aria-label="Día">
      <button class="btn sm icon" data-act="abs-dia" data-d="${addDays(iso, 1)}" aria-label="Día siguiente">${ic('right')}</button></div></div>
    <div class="small muted" style="margin:6px 0 10px">${l.length ? `<b>${l.length}</b> fuera · ${cuenta(isChofer)} choferes · ${cuenta(isAyud)} ayudantes · ` + Object.entries(porTipo).map(([k, n]) => `${esc(TIPOS[k].label)} ${n}`).join(' · ') : 'Nadie con permiso, vacaciones, IGSS u otra ausencia ese día.'}</div>
    ${l.length ? `<div class="tbl-wrap"><table class="tbl"><tr><th>Colaborador</th><th>Puesto</th><th>Tipo</th><th>Desde</th><th>Hasta</th><th>Días</th><th>Estado</th><th>Motivo</th></tr>
      ${l.map(({ a, p }) => `<tr class="click" data-act="abs-edit" data-id="${a.id}"><td><b>${esc(p.nombre || '—')}</b>${p.tarjeta ? ` <span class="small muted">${esc(p.tarjeta)}</span>` : ''}</td><td>${esc(puestoOf(p))}</td>
        <td><span class="pill t-${a.tipo}">${esc(TIPOS[a.tipo].label)}</span></td><td>${fmtShort(a.desde)}</td><td>${fmtShort(a.hasta || a.desde)}</td><td>${diasDe(a)}</td>
        <td>${a.tipo === 'vacaciones' ? (a.estado === 'solicitada' ? 'Solicitada (aprox.)' : 'Confirmada') : '—'}</td><td>${esc(a.motivo || '')}</td></tr>`).join('')}</table></div>` : ''}
  </div>`;
}

/* ---------------- Vista: Consultas ---------------- */
function viewQueries() {
  const q = ui.q;
  const tabs = [['colaborador', 'Por colaborador'], ['cliente', 'Por cliente'], ['ausencias', 'Ausencias por fecha'], ['reporte', 'Reporte de ausencias'], ['reuniones', 'Reuniones'], ['notas', 'Buscar en notas']];
  let body = '';
  if (q.tipo === 'colaborador') {
    const years = yearsAvailable();
    body = `<div class="row" style="align-items:flex-start"><div style="flex:1;min-width:260px;max-width:560px">${picker('qp', { layout: 'person', label: 'Colaborador', rows: people().map((p) => personRow(p, absentIds(todayISO()).has(p.id) ? { kind: 'abs', label: 'Ausente hoy' } : null, { dis: false })), sel: q.person, placeholder: 'Elegir colaborador…' })}</div>
      <select class="sel" style="max-width:120px" data-change="q-year" aria-label="Año">${years.map((y) => `<option ${y === q.year ? 'selected' : ''}>${y}</option>`).join('')}</select></div>`;
    if (q.person) {
      const abs = all('absences').filter((a) => a.personId === q.person && (a.desde.startsWith(q.year) || (a.hasta || '').startsWith(q.year))).sort((a, b) => a.desde.localeCompare(b.desde));
      const cnt = {}; Object.keys(TIPOS).forEach((t) => (cnt[t] = 0));
      abs.forEach((a) => (cnt[a.tipo] += diffDays(a.desde, a.hasta || a.desde) + 1));
      const asg = all('days').filter((d) => d.id.startsWith(q.year)).sort((a, b) => b.id.localeCompare(a.id)).map((d) => {
        const roles = [];
        d.rutas.forEach((r) => r.camiones.forEach((c) => { if (c.chofer === q.person) roles.push('Chofer · ' + r.clientes.map(cname).join(' + ')); if ((c.ayudantes || []).includes(q.person)) roles.push('Ayudante · ' + r.clientes.map(cname).join(' + ')); }));
        (d.z18.apoyo || []).forEach((a) => { if (a.chofer === q.person) roles.push('Apoyo Z18 · ' + tname(a.truck) + ' · ' + (a.viajes || 0) + ' viajes'); });
        return roles.length ? { d: d.id, roles } : null;
      }).filter(Boolean);
      body += `<div class="stat">${Object.keys(TIPOS).map((t) => `<div><b class="t-${t}">${cnt[t]}</b>días de ${TIPOS[t].label.toLowerCase()}</div>`).join('')}<div><b>${asg.length}</b>días asignado</div></div>
        <h3 style="font-size:15px">Ausencias ${q.year}</h3>
        ${abs.length ? `<div class="tbl-wrap"><table class="tbl"><tr><th>Tipo</th><th>Fechas</th><th>Días</th><th>Motivo</th></tr>${abs.map((a) => `<tr class="click" data-act="abs-edit" data-id="${a.id}"><td class="t-${a.tipo}"><b>${TIPOS[a.tipo].label}</b>${a.tipo === 'vacaciones' && a.estado === 'solicitada' ? ' (aprox.)' : ''}</td><td>${fmtRange(a.desde, a.hasta)}</td><td>${diffDays(a.desde, a.hasta || a.desde) + 1}</td><td>${esc(a.motivo || '')}</td></tr>`).join('')}</table></div>` : '<div class="empty">Sin ausencias.</div>'}
        <h3 style="font-size:15px">Asignaciones ${q.year}</h3>
        ${asg.length ? `<div class="tbl-wrap"><table class="tbl"><tr><th>Fecha</th><th>Asignación</th></tr>${asg.slice(0, 200).map((x) => `<tr class="click" data-act="goto-day" data-d="${x.d}"><td>${DIAS_C[dow(x.d)]} ${fmtShort(x.d)}</td><td>${x.roles.map(esc).join('<br>')}</td></tr>`).join('')}</table></div>` : '<div class="empty">Sin asignaciones.</div>'}`;
    }
  } else if (q.tipo === 'cliente') {
    body = `<div class="row"><select class="sel" style="max-width:260px" data-change="q-client" aria-label="Cliente"><option value="">Elige cliente…</option>${all('clients').sort(byName).map((c) => `<option value="${c.id}" ${c.id === q.client ? 'selected' : ''}>${esc(c.nombre)}</option>`).join('')}</select>${rangeInputs()}</div>`;
    if (q.client) {
      const res = all('days').filter((d) => d.id >= q.desde && d.id <= q.hasta).sort((a, b) => b.id.localeCompare(a.id)).flatMap((d) => d.rutas.filter((r) => r.clientes.includes(q.client)).map((r) => ({ d: d.id, r })));
      body += `<div class="stat"><div><b>${res.length}</b>entregas</div></div>${res.length ? `<div class="tbl-wrap"><table class="tbl"><tr><th>Fecha</th><th>Ruta</th><th>Parrillas</th><th>Camión · chofer · ayudantes</th></tr>${res.map(({ d, r }) => `<tr class="click" data-act="goto-day" data-d="${d}"><td>${DIAS_C[dow(d)]} ${fmtShort(d)}</td><td>${esc(r.clientes.map(cname).join(' + '))}</td><td>${esc(r.parrillas || '')}</td><td>${r.camiones.map((c) => esc(tname(c.truck) + ' · ' + pname(c.chofer) + ((c.ayudantes || []).length ? ' · ' + c.ayudantes.map(pname).join(', ') : ''))).join('<br>')}</td></tr>`).join('')}</table></div>` : '<div class="empty">Sin entregas en el rango.</div>'}`;
    }
  } else if (q.tipo === 'ausencias') {
    const res = all('absences').filter((a) => a.desde <= q.hasta && (a.hasta || a.desde) >= q.desde).sort((a, b) => a.desde.localeCompare(b.desde));
    body = `<div class="row">${rangeInputs()}</div>${res.length ? `<div class="tbl-wrap"><table class="tbl"><tr><th>Colaborador</th><th>Tipo</th><th>Fechas</th><th>Motivo</th></tr>${res.map((a) => `<tr class="click" data-act="abs-edit" data-id="${a.id}"><td><b>${esc(pname(a.personId))}</b></td><td class="t-${a.tipo}">${TIPOS[a.tipo].label}${a.tipo === 'vacaciones' && a.estado === 'solicitada' ? ' (aprox.)' : ''}</td><td>${fmtRange(a.desde, a.hasta)}</td><td>${esc(a.motivo || '')}</td></tr>`).join('')}</table></div>` : '<div class="empty">Sin ausencias en el rango.</div>'}`;
  } else if (q.tipo === 'reporte') {
    body = vistaReporteAus();
  } else if (q.tipo === 'reuniones') {
    const t = norm(q.text);
    const res = all('meetings').filter((m) => m.fecha >= q.desde && m.fecha <= q.hasta && (!t || norm([m.titulo, m.lugar, m.plataforma, m.notas].join(' ')).includes(t))).sort((a, b) => (a.fecha + (a.hora || '')).localeCompare(b.fecha + (b.hora || '')));
    const prox = all('meetings').filter((m) => m.fecha >= todayISO()).sort((a, b) => (a.fecha + (a.hora || '')).localeCompare(b.fecha + (b.hora || ''))).slice(0, 5);
    body = `${prox.length ? `<h3 style="font-size:15px">Próximas</h3>${prox.map((m) => `<div class="row"><b style="min-width:110px">${DIAS_C[dow(m.fecha)]} ${fmtShort(m.fecha)}</b>${meetingCard(m)}</div>`).join('')}` : ''}
      <h3 style="font-size:15px">Buscar</h3><div class="row"><input class="inp" style="max-width:280px" placeholder="Título, lugar, plataforma…" value="${esc(q.text)}" data-change="q-text" aria-label="Buscar reunión">${rangeInputs()}</div>
      ${res.length ? `<div class="tbl-wrap"><table class="tbl"><tr><th>Fecha</th><th>Hora</th><th>Reunión</th><th>Modalidad</th></tr>${res.map((m) => `<tr class="click" data-act="mtg-edit" data-id="${m.id}"><td>${DIAS_C[dow(m.fecha)]} ${fmtShort(m.fecha)}</td><td>${esc(mtgHoras(m))}</td><td><b>${esc(m.titulo)}</b></td><td>${m.modalidad === 'virtual' ? 'Virtual · ' + esc(m.plataforma || '') : 'Presencial' + (m.lugar ? ' · ' + esc(m.lugar) : '')}</td></tr>`).join('')}</table></div>` : '<div class="empty">Sin reuniones en el rango.</div>'}`;
  } else {
    const t = q.text.trim().toLowerCase();
    const res = t ? all('days').flatMap((d) => d.notas.filter((n) => n.texto.toLowerCase().includes(t)).map((n) => ({ d: d.id, n }))).sort((a, b) => b.d.localeCompare(a.d)) : [];
    body = `<div class="row"><input class="inp" style="max-width:360px" placeholder="Ej. vainilla, prueba, molde…" value="${esc(q.text)}" data-change="q-text" aria-label="Buscar texto"><button class="btn">Buscar</button></div>
      ${t ? (res.length ? res.map(({ d, n }) => `<button class="card nota" style="text-align:left;cursor:pointer" data-act="goto-day" data-d="${d}"><b>${DIAS_C[dow(d)]} ${fmtLong(d)}</b>\n${esc(n.texto)}</button>`).join('') : '<div class="empty">Sin resultados.</div>') : ''}`;
  }
  return `<div class="dayhead"><div><div class="dtitle">Consultas</div></div></div>
    <div class="panel"><div class="tabs">${tabs.map(([k, l]) => `<button class="tab ${q.tipo === k ? 'on' : ''}" data-act="q-tab" data-k="${k}">${l}</button>`).join('')}</div>${body}</div>`;
}
/* ---------------- Reporte de ausencias (configurable) ----------------
   Cada ausencia se abre en días dentro del rango; se agrupa en filas y columnas (colaborador, motivo, mes,
   puesto/rol, área) y se mide en días o en veces (registros). Filtros: motivos, rol, área, colaborador,
   vacaciones solicitadas y días hábiles (sin domingos ni feriados). Se exporta a Excel tal como se ve. */
const REP_DIM = { persona: 'Colaborador', tipo: 'Motivo', mes: 'Mes', rol: 'Rol', area: 'Área', ninguna: '(sin columnas)' };
function repCfg() {
  const r = ui.q.rep || (ui.q.rep = { filas: 'persona', cols: 'tipo', medida: 'dias', tipos: [], rol: '', area: '', persona: '', solicitadas: true, habiles: false, detalle: false });
  return r;
}
const mesLbl = (ym) => { const [y, m] = ym.split('-'); return MESES[+m - 1].replace(/^./, (c) => c.toUpperCase()) + ' ' + y; };
function datosReporteAus() {
  const r = repCfg(), q = ui.q, tipos = new Set(r.tipos);
  const regs = [];
  all('absences').filter((a) => a.desde <= q.hasta && (a.hasta || a.desde) >= q.desde).forEach((a) => {
    if (tipos.size && !tipos.has(a.tipo)) return;
    if (!r.solicitadas && a.tipo === 'vacaciones' && a.estado === 'solicitada') return;
    const p = get('people', a.personId) || { nombre: '(sin colaborador)' };
    if (r.persona && a.personId !== r.persona) return;
    if (r.rol && !(r.rol === 'chofer' ? isChofer(p) : r.rol === 'ayudante' ? isAyud(p) : p.rol === 'otro')) return;
    if (r.area && (p.area || '') !== r.area) return;
    let f = a.desde < q.desde ? q.desde : a.desde; const fin = (a.hasta || a.desde) > q.hasta ? q.hasta : (a.hasta || a.desde);
    const dias = [];
    for (; f <= fin; f = addDays(f, 1)) { if (r.habiles && (dow(f) === 0 || holidayOf(f))) continue; dias.push(f); }
    if (!dias.length) return;
    regs.push({ a, p, dias });
  });
  const clave = (dim, x, f) => dim === 'persona' ? [x.a.personId, x.p.nombre] : dim === 'tipo' ? [x.a.tipo, (TIPOS[x.a.tipo] || {}).label || x.a.tipo] : dim === 'mes' ? [f.slice(0, 7), mesLbl(f.slice(0, 7))] : dim === 'rol' ? [x.p.rol || '', roleLabel(x.p) || '—'] : dim === 'area' ? [x.p.area || '', x.p.area || '(sin área)'] : ['', 'Total'];
  const filas = new Map(), cols = new Map(), celda = new Map(), vistos = new Map();
  const suma = (fk, ck, id, n) => { const k = fk + '\u0001' + ck; if (r.medida === 'veces') { const s2 = vistos.get(k) || vistos.set(k, new Set()).get(k); if (s2.has(id)) return; s2.add(id); n = 1; } celda.set(k, (celda.get(k) || 0) + n); };
  regs.forEach((x) => x.dias.forEach((f) => {
    const [fk, fl] = clave(r.filas, x, f), [ck, cl] = clave(r.cols, x, f);
    filas.set(fk, fl); cols.set(ck, cl);
    suma(fk, ck, x.a.id, 1); suma(fk, '\u0002', x.a.id, 1); suma('\u0002', ck, x.a.id, 1); suma('\u0002', '\u0002', x.a.id, 1);
  }));
  const ord = (dim, m) => [...m.entries()].sort((a, b) => dim === 'mes' ? a[0].localeCompare(b[0]) : dim === 'tipo' ? Object.keys(TIPOS).indexOf(a[0]) - Object.keys(TIPOS).indexOf(b[0]) : String(a[1]).localeCompare(String(b[1]), 'es'));
  const v = (fk, ck) => celda.get(fk + '\u0001' + ck) || 0;
  return { r, regs, F: ord(r.filas, filas), C: r.cols === 'ninguna' ? [] : ord(r.cols, cols), v, T: '\u0002' };
}
function vistaReporteAus() {
  const r = repCfg(), D = datosReporteAus(), areas = [...new Set(people().map((p) => p.area).filter(Boolean))].sort();
  const opt = (k, sel, keys) => keys.map((x) => `<option value="${x}" ${sel === x ? 'selected' : ''}>${REP_DIM[x]}</option>`).join('');
  const u = r.medida === 'veces' ? 'veces' : 'días';
  const tipos = Object.keys(TIPOS).filter((t) => !TIPOS[t].activo === false || r.tipos.includes(t));
  const cfg = `<div class="row" style="flex-wrap:wrap;gap:10px;align-items:flex-end">${rangeInputs()}
      <label class="small muted">Filas <select class="sel" data-change="rep" data-k="filas">${opt('filas', r.filas, ['persona', 'tipo', 'mes', 'rol', 'area'])}</select></label>
      <label class="small muted">Columnas <select class="sel" data-change="rep" data-k="cols">${opt('cols', r.cols, ['tipo', 'mes', 'persona', 'rol', 'area', 'ninguna'].filter((x) => x !== r.filas))}</select></label>
      <label class="small muted">Medir en <select class="sel" data-change="rep" data-k="medida"><option value="dias" ${r.medida === 'dias' ? 'selected' : ''}>Días</option><option value="veces" ${r.medida === 'veces' ? 'selected' : ''}>Veces (registros)</option></select></label>
      <label class="small muted">Rol <select class="sel" data-change="rep" data-k="rol"><option value="">Todos</option><option value="chofer" ${r.rol === 'chofer' ? 'selected' : ''}>Choferes</option><option value="ayudante" ${r.rol === 'ayudante' ? 'selected' : ''}>Ayudantes</option><option value="otro" ${r.rol === 'otro' ? 'selected' : ''}>Otros</option></select></label>
      ${areas.length ? `<label class="small muted">Área <select class="sel" data-change="rep" data-k="area"><option value="">Todas</option>${areas.map((a) => `<option ${r.area === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select></label>` : ''}
      <label class="small muted">Colaborador <select class="sel" data-change="rep" data-k="persona"><option value="">Todos</option>${people().sort(byName).map((p) => `<option value="${p.id}" ${r.persona === p.id ? 'selected' : ''}>${esc(p.nombre)}</option>`).join('')}</select></label></div>
    <div class="chips" style="margin:10px 0 4px"><span class="small muted">Motivos:</span>${tipos.map((t) => `<button type="button" class="chip ${!r.tipos.length || r.tipos.includes(t) ? 'on' : ''}" data-act="rep-tipo" data-k="${t}"><span class="pill t-${t}" style="padding:0 6px">${esc(TIPOS[t].label)}</span></button>`).join('')}${r.tipos.length ? '<button type="button" class="chip" data-act="rep-tipo" data-k="">Todos</button>' : ''}</div>
    <div class="row" style="gap:16px;flex-wrap:wrap;margin:6px 0 10px">
      <label class="small"><input type="checkbox" data-change="rep" data-k="habiles" ${r.habiles ? 'checked' : ''}> Solo días hábiles (sin domingos ni feriados)</label>
      <label class="small"><input type="checkbox" data-change="rep" data-k="solicitadas" ${r.solicitadas ? 'checked' : ''}> Incluir vacaciones solicitadas (aprox.)</label>
      <label class="small"><input type="checkbox" data-change="rep" data-k="detalle" ${r.detalle ? 'checked' : ''}> Ver el detalle de cada ausencia</label>
      <button class="btn sm dark" data-act="rep-excel" ${D.regs.length ? '' : 'disabled'}>Exportar a Excel</button></div>`;
  if (!D.regs.length) return cfg + '<div class="empty">Sin ausencias con estos filtros.</div>';
  const n = (x) => (x ? x.toLocaleString('en-US') : '');
  const cols = D.C;
  const tabla = `<div class="tbl-wrap"><table class="tbl"><tr><th>${REP_DIM[r.filas]}</th>${cols.map(([, l]) => `<th style="text-align:right">${esc(l)}</th>`).join('')}<th style="text-align:right">Total ${u}</th></tr>
    ${D.F.map(([fk, fl]) => `<tr><td><b>${esc(fl)}</b></td>${cols.map(([ck]) => `<td style="text-align:right">${n(D.v(fk, ck))}</td>`).join('')}<td style="text-align:right"><b>${n(D.v(fk, D.T))}</b></td></tr>`).join('')}
    <tr><td><b>Total</b></td>${cols.map(([ck]) => `<td style="text-align:right"><b>${n(D.v(D.T, ck))}</b></td>`).join('')}<td style="text-align:right"><b>${n(D.v(D.T, D.T))}</b></td></tr></table></div>`;
  const totDias = D.regs.reduce((a, x) => a + x.dias.length, 0), gente = new Set(D.regs.map((x) => x.a.personId)).size;
  const stat = `<div class="stat"><div><b>${D.regs.length}</b>ausencias</div><div><b>${totDias}</b>días${r.habiles ? ' hábiles' : ''}</div><div><b>${gente}</b>colaboradores</div></div>`;
  const det = r.detalle ? `<h3 style="font-size:15px;margin-top:16px">Detalle</h3><div class="tbl-wrap"><table class="tbl"><tr><th>Colaborador</th><th>Rol</th><th>Motivo</th><th>Desde</th><th>Hasta</th><th style="text-align:right">Días en el rango</th><th>Estado</th><th>Nota</th></tr>
    ${D.regs.slice().sort((a, b) => a.a.desde.localeCompare(b.a.desde)).map((x) => `<tr class="click" data-act="abs-edit" data-id="${x.a.id}"><td><b>${esc(x.p.nombre)}</b></td><td>${esc(roleLabel(x.p) || '')}</td><td><span class="pill t-${x.a.tipo}">${esc((TIPOS[x.a.tipo] || {}).label || x.a.tipo)}</span></td><td>${fmtShort(x.a.desde)}</td><td>${fmtShort(x.a.hasta || x.a.desde)}</td><td style="text-align:right">${x.dias.length}</td><td>${x.a.tipo === 'vacaciones' ? (x.a.estado === 'solicitada' ? 'Solicitada' : 'Confirmada') : '—'}</td><td>${esc(x.a.motivo || '')}</td></tr>`).join('')}</table></div>` : '';
  return cfg + stat + tabla + det;
}
async function exportarReporteAus() {
  try {
    const X = await cargarXLSX(), D = datosReporteAus(), r = D.r, u = r.medida === 'veces' ? 'veces' : 'días';
    const head = [REP_DIM[r.filas], ...D.C.map(([, l]) => l), 'Total ' + u];
    const aoa = [['Reporte de ausencias · ' + fmtShort(ui.q.desde) + ' al ' + fmtShort(ui.q.hasta)],
      ['Filas: ' + REP_DIM[r.filas] + ' · Columnas: ' + REP_DIM[r.cols] + ' · En ' + u + (r.habiles ? ' hábiles' : '') + (r.tipos.length ? ' · Motivos: ' + r.tipos.map((t) => TIPOS[t].label).join(', ') : '') + (r.rol ? ' · Rol: ' + r.rol : '') + (r.area ? ' · Área: ' + r.area : '') + (r.persona ? ' · ' + pname(r.persona) : '')], [], head,
      ...D.F.map(([fk, fl]) => [fl, ...D.C.map(([ck]) => D.v(fk, ck) || null), D.v(fk, D.T)]), ['Total', ...D.C.map(([ck]) => D.v(D.T, ck) || null), D.v(D.T, D.T)]];
    const ws = X.utils.aoa_to_sheet(aoa); ws['!cols'] = head.map((h, i) => ({ wch: i ? Math.max(9, String(h).length + 2) : 26 }));
    const det = [['Colaborador', 'Tarjeta', 'Rol', 'Área', 'Motivo', 'Desde', 'Hasta', 'Días en el rango', 'Estado', 'Nota'],
      ...D.regs.slice().sort((a, b) => a.a.desde.localeCompare(b.a.desde)).map((x) => [x.p.nombre, x.p.tarjeta || '', roleLabel(x.p) || '', x.p.area || '', (TIPOS[x.a.tipo] || {}).label || x.a.tipo, x.a.desde, x.a.hasta || x.a.desde, x.dias.length, x.a.tipo === 'vacaciones' ? (x.a.estado === 'solicitada' ? 'Solicitada' : 'Confirmada') : '', x.a.motivo || ''])];
    const ws2 = X.utils.aoa_to_sheet(det); ws2['!cols'] = [26, 10, 16, 14, 16, 12, 12, 14, 12, 30].map((w) => ({ wch: w }));
    const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, 'Reporte'); X.utils.book_append_sheet(wb, ws2, 'Detalle');
    X.writeFile(wb, `Ausencias ${ui.q.desde} al ${ui.q.hasta}.xlsx`);
    toast('Reporte exportado');
  } catch (e) { toast(e.message || 'No se pudo exportar'); }
}
function rangeInputs() {
  return `<label class="small muted">Desde <input class="inp" style="width:160px" type="date" value="${ui.q.desde}" data-change="q-desde"></label><label class="small muted">Hasta <input class="inp" style="width:160px" type="date" value="${ui.q.hasta}" data-change="q-hasta"></label>`;
}
function yearsAvailable() {
  const ys = new Set([String(new Date().getFullYear())]);
  all('days').forEach((d) => ys.add(d.id.slice(0, 4)));
  all('absences').forEach((a) => ys.add(a.desde.slice(0, 4)));
  return [...ys].sort().reverse();
}

/* ---------------- Vista: Parámetros ---------------- */
function viewParams() {
  const tabs = [['camiones', 'Camiones'], ['personal', 'Colaboradores'], ['clientes', 'Clientes'], ['fijas', 'Rutas fijas'], ['productos', 'Productos de empaque'], ['motivos', 'Motivos de ausencia'], ['feriados', 'Feriados']];
  let body = '';
  const t = ui.paramTab;
  if (t === 'camiones') {
    const tf = ui.truckFilter;
    const all_ = trucks().sort(byCapacity);
    const list = all_.filter((x) => tf === 'todos' || (tf === 'on' ? truckOn(x) : tf === 'off' ? !truckOn(x) : tf === 'z18' ? (x.uso || []).includes('z18') : x.choferModo === 'varios'));
    body = `<div class="sec-h"><h2>Camiones <span class="small muted">· ${all_.filter(truckOn).length} en agenda de ${all_.length}</span></h2><div class="row"><button class="btn sm" data-act="truck-export" title="Descargar la lista de camiones en Excel">Exportar Excel</button><button class="btn sm" data-act="truck-import" title="Subir un Excel con la lista de camiones (mismas columnas que la exportación)">Importar Excel</button><button class="btn sm dark" data-act="truck-new">+ Camión</button></div></div>
    <div class="row"><input class="inp" style="max-width:340px" type="search" placeholder="Buscar matrícula, ID, nombre o chofer…" value="${esc(ui.truckQ)}" data-filter="trucks" aria-label="Buscar camión">
      ${[['todos', 'Todos'], ['on', 'En agenda'], ['off', 'Fuera de agenda'], ['z18', 'Z18'], ['varios', 'Chofer varios']].map(([k, l]) => `<button class="tab ${tf === k ? 'on' : ''}" data-act="tf" data-k="${k}">${l}</button>`).join('')}</div>
    <div class="tbl-wrap"><table class="tbl" id="trucks-tbl"><tr><th style="width:70px">En agenda</th><th>Número / nombre</th><th>ID</th><th>Matrícula</th><th style="text-align:right">Capacidad máx. (parrillas)</th><th>Chofer asignado</th><th>Uso</th><th style="width:70px;text-align:center">Candado</th></tr>
    ${list.map((x) => { const chofer = x.choferModo === 'varios' ? 'varios ' + (x.choferes || []).map(pname).join(' ') : (x.chofer ? pname(x.chofer) : ''); return `<tr class="click ${truckOn(x) ? '' : 'off'}" data-act="truck-edit" data-id="${x.id}" data-s="${esc(norm([x.nombre, x.ident, x.matricula, chofer, x.nota].join(' ')))}">
      <td><label class="chk" title="Mostrar en la agenda"><input type="checkbox" data-act="truck-toggle" data-id="${x.id}" ${truckOn(x) ? 'checked' : ''} aria-label="${esc(x.nombre)} en agenda"></label></td>
      <td><b>${esc(x.nombre)}</b>${x.nota ? `<div class="small muted">${esc(x.nota)}</div>` : ''}</td><td class="mono">${esc(x.ident || '—')}</td><td class="mono">${esc(x.matricula || '—')}</td><td style="text-align:right"><b>${esc(x.capacidad || '—')}</b></td>
      <td>${x.choferModo === 'varios' ? `<span class="tag navy">VARIOS</span> <span class="muted">${esc((x.choferes || []).map(pname).join(', '))}</span>` : esc(x.chofer ? pname(x.chofer) : '—')}</td>
      <td class="muted">${esc((x.uso || []).map((u) => ({ rutas: 'Rutas', z18: 'Z18', apoyo: 'Apoyo' }[u])).join(' · '))}</td>
      <td style="text-align:center"><label class="chk" title="Tiene candado"><input type="checkbox" data-act="truck-lock" data-id="${x.id}" ${x.candado ? 'checked' : ''} aria-label="${esc(x.nombre)} tiene candado"></label></td></tr>`; }).join('')}</table>
    <div class="empty hidden" data-noresult="trucks">Sin coincidencias.</div></div>`;
  } else if (t === 'personal') {
    const f = ui.peopleFilter;
    const list = people().filter((p) => f === 'todos' || (f === 'chofer' ? isChofer(p) : f === 'ayudante' ? isAyud(p) : p.rol === 'otro'));
    const absT = absentIds(todayISO());
    body = `<div class="sec-h"><h2>Colaboradores <span class="small muted">· ${activePeople().length} activos</span></h2>
      <div class="row">${[['todos', 'Todos'], ['chofer', 'Choferes'], ['ayudante', 'Ayudantes'], ['otro', 'Otros']].map(([k, l]) => `<button class="tab ${f === k ? 'on' : ''}" data-act="pf" data-k="${k}">${l}</button>`).join('')}<button class="btn sm dark" data-act="person-new">+ Colaborador</button></div></div>
      <input class="inp" style="max-width:340px" type="search" placeholder="Buscar nombre, tarjeta o puesto…" value="${esc(ui.peopleQ)}" data-filter="people" aria-label="Buscar colaborador">
      <div class="pgrid" id="people-grid">${list.map((p) => { const a = absencesOn(todayISO()).find((x) => x.personId === p.id && absT.has(p.id)); return `<button class="pcard ${p.activo === false ? 'inactive' : ''}" data-act="person-edit" data-id="${p.id}" data-s="${esc(norm([p.nombre, p.tarjeta, p.puesto, roleLabel(p), p.area].join(' ')))}"><div class="row" style="justify-content:space-between;width:100%"><b>${esc(p.nombre)}</b>${a ? `<span class="pill t-${a.tipo}">${TIPOS[a.tipo].label}</span>` : ''}</div><span class="role ${p.rol}">${esc(roleLabel(p))}</span><span class="small muted">${p.tarjeta ? 'Tarjeta ' + esc(p.tarjeta) : 'Sin tarjeta'}${p.rol !== 'otro' && p.puesto && p.puesto !== ROLES[p.rol] ? ' · ' + esc(p.puesto) : ''}${p.area ? ' · ' + esc(p.area) : ''}</span>${!isAyud(p) && puedeRuta(p) ? '<span class="small" style="color:var(--rz-tx2,#9CA3AF)">Se le puede asignar ruta</span>' : isAyud(p) && !puedeRuta(p) ? '<span class="small" style="color:var(--rz-tx2,#9CA3AF)">No sale a ruta</span>' : ''}${isChofer(p) && (p.ayudantesFijos || []).length ? `<span class="small" style="color:var(--rz-tx2,#9CA3AF)">Ayudante fijo: ${esc(p.ayudantesFijos.map(pname).join(', '))}</span>` : ''}</button>`; }).join('')}</div><div class="empty hidden" data-noresult="people">Sin coincidencias. Revisa la ortografía o búscalo por número de tarjeta.</div>`;
  } else if (t === 'clientes') {
    body = `<div class="sec-h"><h2>Clientes</h2><button class="btn sm dark" data-act="client-new">+ Cliente</button></div>
      <div class="tbl-wrap"><table class="tbl"><tr><th>Cliente</th><th>Registra parrillas</th><th>Estado</th></tr>${all('clients').sort(byOrden).map((c) => `<tr class="click" data-act="client-edit" data-id="${c.id}"><td><b>${esc(c.nombre)}</b></td><td>${c.usaParrillas ? 'Sí' : '—'}</td><td>${c.activo === false ? 'Inactivo' : 'Activo'}</td></tr>`).join('')}</table></div>`;
  } else if (t === 'fijas') {
    const sem = semanaFijas();
    body = `<div class="sec-h"><h2>Rutas fijas</h2><button class="btn sm dark" data-act="fija-new">+ Ruta fija</button></div>
      <div class="hint">Rutas que salen siempre igual. Se colocan solas, con su camión, chofer y ayudantes, en los días marcados de la semana actual (${esc(fmtShort(sem[0]))} al ${esc(fmtShort(sem[sem.length - 1]))}). En el día se pueden cambiar o borrar como cualquier ruta, y si la borras de un día no vuelve a aparecer ese día.</div>
      <div class="tbl-wrap"><table class="tbl"><tr><th>Ruta</th><th>Días</th><th>Camión</th><th>Chofer</th><th>Ayudantes</th><th>Estado</th></tr>${fijas().map((x) => { const c = (x.camiones || [])[0] || {}; return `<tr class="click ${x.activa === false ? 'off' : ''}" data-act="fija-edit" data-id="${x.id}"><td><b>${esc(rutaNombre(x))}</b>${(x.camiones || []).length > 1 ? ` <span class="small muted">· ${x.camiones.length} camiones</span>` : ''}</td><td>${(x.dias || []).length === 6 ? 'Lunes a sábado' : DIAS_FIJA.filter(([w]) => (x.dias || []).includes(w)).map(([w]) => DIAS[w].slice(0, 3)).join(', ')}</td><td>${esc(c.truck ? tname(c.truck) : '—')}</td><td>${esc(c.chofer ? pname(c.chofer) : '—')}</td><td>${esc((c.ayudantes || []).map(pname).join(', ') || '—')}</td><td>${x.activa === false ? 'Pausada' : 'Activa'}</td></tr>`; }).join('') || '<tr><td colspan="6" class="muted">Aún no hay rutas fijas.</td></tr>'}</table></div>`;
  } else if (t === 'productos') {
    body = `<div class="sec-h"><h2>Productos de empaque</h2><button class="btn sm dark" data-act="prod-new">+ Producto</button></div>
      <div class="tbl-wrap"><table class="tbl"><tr><th>Código</th><th>Descripción</th><th>Orden</th></tr>${products().map((p) => `<tr class="click" data-act="prod-edit" data-id="${p.id}"><td><b>${esc(p.codigo)}</b></td><td>${esc(p.desc || '')}</td><td>${p.orden ?? ''}</td></tr>`).join('')}</table></div>`;
  } else if (t === 'motivos') {
    const usos = {}; all('absences').forEach((a) => (usos[a.tipo] = (usos[a.tipo] || 0) + 1));
    body = `<div class="sec-h"><h2>Motivos de ausencia</h2><button class="btn sm dark" data-act="tipo-new">+ Motivo</button></div>
      <div class="hint">Cambia el nombre o el color, cuántos días dura por defecto, si avisa por WhatsApp al registrarlo y si impide asignar rutas ese día. Los 5 motivos de fábrica no se borran, pero puedes ocultarlos.</div>
      <div class="tbl-wrap"><table class="tbl"><tr><th>Color</th><th>Motivo</th><th>Días por defecto</th><th>Aviso WhatsApp</th><th>Bloquea rutas</th><th>Registros</th><th>Estado</th></tr>
      ${tipoRecs().map((x) => `<tr class="click ${x.activo === false ? 'off' : ''}" data-act="tipo-edit" data-id="${x.id}"><td><span class="swatch" style="background:${esc(x.color)}"></span></td><td><b class="t-${x.id}">${esc(x.nombre)}</b>${SYS_TIPOS.has(x.id) ? ' <span class="small muted">· de fábrica</span>' : ''}</td><td>${+x.dias || 1}</td><td>${x.id === 'vacaciones' ? 'Al confirmar' : x.aviso ? 'Sí' : '—'}</td><td>${x.bloquea !== false ? 'Sí' : '—'}</td><td>${usos[x.id] || 0}</td><td>${x.activo === false ? 'Oculto' : 'Activo'}</td></tr>`).join('')}</table></div>`;
  } else {
    const hs = all('holidays').sort((a, b) => a.fecha.localeCompare(b.fecha));
    body = `<div class="sec-h"><h2>Feriados</h2><button class="btn sm dark" data-act="hol-new">+ Feriado</button></div>
      <div class="hint">Precargué los feriados nacionales de 2026 y 2027 (Semana Santa calculada). Revísalos y agrega los que falten.</div>
      <div class="tbl-wrap"><table class="tbl"><tr><th>Fecha</th><th>Feriado</th><th>Tipo</th></tr>${hs.map((h) => `<tr class="click" data-act="hol-edit" data-id="${h.id}"><td>${DIAS_C[dow(h.fecha)]} ${fmtLong(h.fecha)}</td><td><b>${esc(h.nombre)}</b></td><td>${h.medio ? 'Medio día' : 'Día completo'}</td></tr>`).join('')}</table></div>`;
  }
  return `<div class="dayhead"><div><div class="dtitle">Parámetros</div><div class="dsub">Se cargan una vez y se eligen de listas en la agenda</div></div>
    <div class="tabs">${tabs.map(([k, l]) => `<button class="tab ${t === k ? 'on' : ''}" data-act="ptab" data-k="${k}">${l}</button>`).join('')}</div></div>
    <div class="panel">${body}</div>`;
}

/* ---------------- Vista: Ajustes ---------------- */
function waSettings() {
  const k = ui.waKind || 'permiso';
  const tpl = ui.waDraft != null ? ui.waDraft : waTemplate(k);
  const custom = !!get('templates', 'wa-' + k);
  return `<div class="panel" id="wa-settings"><h2 style="font-size:16px">Mensajes de WhatsApp</h2>
    <div class="hint">Escribe el mensaje una vez por tipo. Toca una variable para insertarla donde está el cursor. Si una variable queda vacía (por ejemplo, sin tarjeta), esa línea no se envía. Usa *texto* para negrita.</div>
    <div class="tabs">${waKinds().map(([kk, l]) => `<button class="tab ${kk === k ? 'on' : ''}" data-act="wa-kind" data-k="${kk}">${l}</button>`).join('')}</div>
    <div class="grid2" style="align-items:start">
      <div class="field"><label for="wa-tpl">Plantilla${custom ? '' : ' (predeterminada)'}</label><textarea id="wa-tpl" class="inp" style="min-height:190px;font-family:ui-monospace,Menlo,monospace;font-size:13px" data-wa-tpl>${esc(tpl)}</textarea>
        <div class="chips">${WA_VARS.map(([v, l]) => `<button type="button" class="chip" data-act="wa-var" data-v="${v}" title="${l}">{${v}}</button>`).join('')}</div></div>
      <div class="field"><span class="flabel">Vista previa (ejemplo)</span><div class="card" id="wa-preview" style="white-space:pre-wrap;font-size:14px;line-height:1.5;background:var(--rz-ok-bg,rgba(22,163,74,.15));border-color:var(--rz-ok-borde,rgba(22,163,74,.3))">${esc(fillTemplate(tpl, waSampleVars(k)))}</div></div>
    </div>
    <div class="row"><button class="btn dark" data-act="wa-save">Guardar plantilla</button>${custom ? '<button class="btn" data-act="wa-reset">Restaurar predeterminada</button>' : ''}</div>
  </div>`;
}

function viewSettings() {
  const key = localStorage.getItem(LS_KEY) || '';
  const last = localStorage.getItem(LS_LASTSYNC);
  const y = String(new Date().getFullYear());
  return `<div class="dayhead"><div><div class="dtitle">Ajustes y PDF</div><div class="dsub">Agenda <b>${VERSION}</b></div></div></div>
  <div class="panel"><h2 style="font-size:16px">Sincronización entre laptop y celular</h2>
    <div class="hint">Usa la <b>misma clave</b> en cada equipo. Los datos se guardan en tu equipo y se copian a la nube de tu proyecto en Vercel. Mínimo 8 caracteres; no la compartas.</div>
    <div class="row"><input class="inp" id="sync-key" type="password" style="max-width:320px" placeholder="Clave de sincronización" value="${esc(key)}" autocomplete="new-password" aria-label="Clave de sincronización">
      <button class="btn dark" data-act="sync-save">${key ? 'Cambiar clave' : 'Activar sincronización'}</button>
      ${key ? '<button class="btn" data-act="sync-now">Sincronizar ahora</button><button class="btn danger" data-act="sync-off">Desactivar</button>' : ''}</div>
    <div class="small muted">${key ? (last ? 'Última sincronización: ' + new Date(+last).toLocaleString('es-GT') : 'Aún no se sincroniza.') : 'Sincronización desactivada: los datos quedan solo en este equipo.'}</div>
  </div>
  ${waSettings()}
  <div class="panel"><h2 style="font-size:16px">Exportar agenda a PDF</h2>
    <div class="hint">Se abre la vista de impresión: elige “Guardar como PDF”.</div>
    <div class="row">
      <select class="sel" id="pdf-year" style="max-width:120px" aria-label="Año">${yearsAvailable().map((yy) => `<option ${yy === y ? 'selected' : ''}>${yy}</option>`).join('')}</select>
      <select class="sel" id="pdf-month" style="max-width:180px" aria-label="Mes"><option value="">Año completo</option>${MESES.map((m, i) => `<option value="${i}">${m[0].toUpperCase() + m.slice(1)}</option>`).join('')}</select>
      <button class="btn dark" data-act="pdf">${ic('pdf')}Generar PDF</button></div>
  </div>
  <div class="panel"><h2 style="font-size:16px">Respaldo</h2>
    <div class="row"><button class="btn" data-act="backup">Descargar respaldo (.json)</button>
    <label class="btn">Restaurar respaldo<input type="file" accept="application/json,.json" data-change="restore" class="hidden"></label></div>
    <div class="hint">Restaurar combina el archivo con lo que ya tienes (gana el cambio más reciente).</div>
  </div>
  <div class="panel"><h2 style="font-size:16px">Empezar de nuevo</h2>
    <div class="hint">Borra los datos guardados en este equipo. Si la sincronización está activa, los datos en la nube no se borran y vuelven a descargarse.</div>
    <div class="row"><button class="btn danger" data-act="reset">Borrar datos de este equipo</button></div>
  </div>
  <div class="panel"><h2 style="font-size:16px">Versiones</h2>
    <div class="tbl-wrap"><table class="tbl"><tr><th>Versión</th><th>Fecha</th><th>Cambios</th></tr>${CHANGELOG.map(([v, f, t]) => `<tr><td><b>${v}</b>${v === VERSION ? ' <span class="pill t-permiso">actual</span>' : ''}</td><td>${fmtShort(f)} ${f.slice(0, 4)}</td><td>${esc(t)}</td></tr>`).join('')}</table></div></div>
  <div class="row small muted" style="gap:10px">${rinze(28)} Agenda ${VERSION}</div>`;
}

function openMoreMenu() {
  modal(`<h2>Más</h2>
    <button class="btn" data-nav="parametros" data-close>${ic('people')} Parámetros</button>
    <button class="btn" data-nav="ajustes" data-close>${ic('gear')} Ajustes, respaldo y PDF</button>
    <div class="modal-foot"><button class="btn" data-close>Cerrar</button></div>`);
}

/* ---------------- Modales ---------------- */
let modalCtx = null;
function modal(html, ctx = null) {
  const prev = $('#modal-root .modal'), mismo = !!(prev && ctx && modalCtx === ctx), keep = mismo ? prev.scrollTop : 0;
  modalCtx = ctx;
  $('#modal-root').innerHTML = `<div class="modal-bg" data-bg><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
  /* Al redibujar el mismo modal no se mueve el foco ni el scroll (antes, arriba del todo, saltaba al primer campo). */
  if (mismo) { $('#modal-root .modal').scrollTop = keep; return; }
  const f = $('#modal-root .modal input:not([type=hidden]):not([type=checkbox]), #modal-root .modal select');
  if (f && window.matchMedia('(min-width: 900px)').matches) f.focus();
}
function closeModal() { $('#modal-root').innerHTML = ''; modalCtx = null; openPick = null; }
function confirmBox(msg, okLabel = 'Aceptar', danger = false) {
  return new Promise((res) => {
    modal(`<h2>Confirmar</h2><div style="line-height:1.5">${msg}</div><div class="modal-foot"><button class="btn" data-cf="0">Cancelar</button><button class="btn ${danger ? 'warn' : 'dark'}" data-cf="1">${okLabel}</button></div>`, { confirm: res });
  });
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2400); }

const rutaNombre = (r) => (r.clientes || []).map(cname).join(' + ') || 'zzz';

/* ---------------- Rutas fijas (Parámetros) ----------------
   Una ruta que sale siempre igual (ej. FRAGUA todos los días, BELCA martes, jueves y sábado) con su camión,
   chofer y ayudantes. Se coloca sola en los días marcados de la semana actual, desde hoy hasta el sábado.
   Cada día recuerda qué rutas fijas ya recibió: si la borras de un día, no vuelve a aparecer ese día. */
const DIAS_FIJA = [[1, 'L'], [2, 'M'], [3, 'M'], [4, 'J'], [5, 'V'], [6, 'S']];
const fijas = () => all('fijas').sort((a, b) => rutaNombre(a).localeCompare(rutaNombre(b), 'es'));
function semanaFijas() {
  let ini = todayISO(); if (dow(ini) === 0) ini = addDays(ini, 1);
  const fin = addDays(mondayOf(ini), 5), out = [];
  for (let f = ini; f <= fin; f = addDays(f, 1)) out.push(f);
  return out;
}
const mismaRuta = (a, b) => [...(a.clientes || [])].sort().join('|') === [...(b.clientes || [])].sort().join('|');
const camionesDe = (fx) => clone(fx.camiones || [{ truck: '', chofer: '', ayudantes: [] }]);
/** Pone las rutas fijas en los días que faltan. Con `act` (id de una ruta fija recién editada) también
    actualiza esa ruta en los días de esta semana donde ya estaba. Devuelve cuántos días cambió. */
function aplicarFijas(act) {
  const fs = fijas().filter((x) => x.activa !== false);
  if (!fs.length && !act) return 0;
  let n = 0;
  semanaFijas().forEach((f) => {
    if (isOff(f)) return; const hol = holidayOf(f); if (hol && !hol.medio) return;
    const d = getDay(f); d.fijas = d.fijas || {}; let cambio = false;
    fs.forEach((fx) => {
      const tag = 'F' + fx.id, toca = (fx.dias || []).includes(dow(f));
      const k = d.rutas.findIndex((r) => (r.origen || []).includes(tag));
      if (act === fx.id && k >= 0) {
        if (!toca) { d.rutas.splice(k, 1); delete d.fijas[fx.id]; cambio = true; return; }
        d.rutas[k] = Object.assign({}, d.rutas[k], { clientes: [...fx.clientes], parrillas: fx.parrillas || '', camiones: camionesDe(fx) }); cambio = true; return;
      }
      if (!toca || d.fijas[fx.id]) return;
      d.fijas[fx.id] = 1; cambio = true;
      const ya = d.rutas.find((r) => mismaRuta(r, fx));
      if (ya) { ya.origen = [...new Set([...(ya.origen || []), tag])]; return; }
      d.rutas.push({ id: uid(), clientes: [...fx.clientes], parrillas: fx.parrillas || '', camiones: camionesDe(fx), origen: [tag] });
    });
    if (cambio) { saveDay(d); n++; }
  });
  return n;
}
let firmaFijas = '';
function aplicarFijasAuto() {
  const fs = all('fijas'), firma = todayISO() + '|' + fs.map((x) => x.id + ':' + x._u).join(',');
  if (firma === firmaFijas) return; firmaFijas = firma;
  try { if (aplicarFijas()) resumenCentro(); } catch (e) { console.warn('rutas fijas', e); }
}
function fijaModal(id) {
  const fx = id ? get('fijas', id) : null;
  const r = fx ? clone(fx) : { id: uid(), clientes: [], parrillas: '', camiones: [{ truck: '', chofer: '', ayudantes: [] }], dias: [1, 2, 3, 4, 5, 6], activa: true };
  modalCtx = { kind: 'ruta', idx: fx ? -1 : null, r, fija: true, nueva: !fx };
  openPick = null;
  drawRuta();
}

/* Editor de ruta */
function rutaModal(idx) {
  const day = getDay(ui.date);
  const r = idx == null ? { id: uid(), clientes: [], parrillas: '', camiones: [{ truck: '', chofer: '', ayudantes: [] }] } : clone(day.rutas[idx]);
  modalCtx = { kind: 'ruta', idx, r };
  openPick = idx == null ? 'rt:0' : null;
  drawRuta();
}
function drawRuta() {
  const { r, idx } = modalCtx;
  const abs = absentIds(ui.date);
  const cl = clientsOrd();
  const needParr = r.clientes.some((c) => (get('clients', c) || {}).usaParrillas) || r.parrillas;
  const need = trucksNeeded(r);
  const choferes = activePeople().filter(isChofer);
  const ayud = activePeople().filter(puedeRuta);
  const tr = trucks().sort(byCapacity).filter((t) => (truckOn(t) && (!(t.uso || []).length || (t.uso || []).includes('rutas') || (t.uso || []).includes('apoyo'))) || r.camiones.some((c) => c.truck === t.id));
  const used = assignedElsewhere(idx);
  const usedT = trucksElsewhere(idx);
  const camH = r.camiones.map((c, ci) => {
    const t = get('trucks', c.truck);
    const na = unavailable(idx, r, ci);
    let chOpts = choferes;
    if (t && t.choferModo === 'varios' && (t.choferes || []).length) chOpts = [...choferes.filter((p) => t.choferes.includes(p.id)), ...choferes.filter((p) => !t.choferes.includes(p.id))];
    return `<div class="truckrow">
      <div class="field"><span class="flabel">Camión ${r.camiones.length > 1 ? ci + 1 : ''}</span>${picker('rt:' + ci, { layout: 'truck', label: 'Camión', rows: tr.map((x) => truckRow(x, usedT)), sel: c.truck, placeholder: 'Elegir camión…', none: 'Sin camión' })}</div>
      <div class="field"><span class="flabel">Chofer del día</span>${picker('rc:' + ci, { layout: 'person', label: 'Chofer del día', rows: sortAvail(chOpts, na, c.chofer ? [c.chofer] : []).map((p) => personRow(p, na.get(p.id))), sel: c.chofer, placeholder: 'Elegir chofer…', none: 'Sin chofer' })}${c.chofer && na.get(c.chofer) ? `<div class="hint warn">${esc(pname(c.chofer))}: ${na.get(c.chofer).kind === 'abs' ? esc(na.get(c.chofer).label) : 'también ' + esc(na.get(c.chofer).label) + ' hoy (doble asignación)'}</div>` : ''}</div>
      <div class="field"><span class="flabel">Ayudantes</span>${(() => { const naA = new Map([...na, ...(c.chofer && !na.has(c.chofer) ? [[c.chofer, { kind: 'busy', label: 'es el chofer' }]] : [])]); return picker('ra:' + ci, { layout: 'person', multi: true, label: 'Ayudantes', rows: sortAvail(ayud, naA, c.ayudantes || []).map((p) => personRow(p, naA.get(p.id))), sel: c.ayudantes || [], placeholder: 'Elegir ayudantes…' }); })()}
        <div class="hint">En gris: con falta, permiso, vacaciones o IGSS (no se pueden). Los ya asignados hoy (otra ruta o apoyo Z18) sí se pueden elegir, por ejemplo un viaje a Z18 y luego su ruta.</div></div>
      ${r.camiones.length > 1 ? `<div class="row"><button class="btn sm danger" data-ract="truck-del" data-ci="${ci}">Quitar camión</button></div>` : ''}
    </div>`;
  }).join('');
  const fijaH = modalCtx.fija ? `<div class="field"><span class="flabel">Días que sale</span><div class="chips">${DIAS_FIJA.map(([w, l]) => `<button type="button" class="chip ${(r.dias || []).includes(w) ? 'on' : ''}" data-ract="fdia" data-w="${w}" title="${DIAS[w]}">${l} · ${DIAS[w].slice(0, 3)}</button>`).join('')}<button type="button" class="chip" data-ract="fdia" data-w="todos">Toda la semana</button></div>
      <label class="chk-l"><input type="checkbox" data-ract="factiva" ${r.activa !== false ? 'checked' : ''}> Activa: se coloca sola en la semana actual (desde hoy hasta el sábado)</label></div>` : '';
  modal(`<h2>${modalCtx.fija ? (modalCtx.nueva ? 'Nueva ruta fija' : 'Editar ruta fija') : idx == null ? 'Nueva ruta' : 'Editar ruta'}</h2>${fijaH}
    <div class="field"><div class="cli-h"><span class="flabel">${modalCtx.ordenando ? 'Ordena los botones con ‹ › (se guarda para todos los equipos)' : 'Clientes de la ruta (puedes unir varios)'}</span><button type="button" class="btn sm" data-ract="cli-ord">${modalCtx.ordenando ? 'Listo' : 'Ordenar'}</button></div>
      <div class="chips cli-grid${modalCtx.ordenando ? ' ord' : ''}">${modalCtx.ordenando
        ? cl.map((c, k) => `<div class="chip cli-mv"><button type="button" class="mv" data-ract="cli-mv" data-id="${c.id}" data-paso="-1" ${k ? '' : 'disabled'} aria-label="Antes">‹</button><span class="nm">${esc(c.nombre)}</span><button type="button" class="mv" data-ract="cli-mv" data-id="${c.id}" data-paso="1" ${k < cl.length - 1 ? '' : 'disabled'} aria-label="Después">›</button></div>`).join('')
        : cl.map((c) => `<button type="button" class="chip ${r.clientes.includes(c.id) ? 'on' : ''}" data-ract="cli" data-id="${c.id}"><span class="nm">${esc(c.nombre)}</span></button>`).join('') + '<button type="button" class="chip" data-ract="cli-new">+ Nuevo cliente</button>'}</div></div>
    ${`<div class="field"><label for="r-parr">Parrillas del pedido ${needParr ? '' : '(opcional)'}</label><input id="r-parr" class="inp" style="max-width:160px" inputmode="numeric" value="${esc(r.parrillas)}" data-rchange="parr"></div>`}
    ${need ? `<div class="hint ${need > r.camiones.length ? 'warn' : ''}">Con la capacidad del camión se necesitan ${need} camión(es).</div>` : ''}
    ${camH}
    <div class="row"><button class="btn sm" data-ract="truck-add">+ Otro camión</button></div>
    <div class="modal-foot">${idx != null ? `<button class="btn danger left" data-ract="del">${modalCtx.fija ? 'Borrar ruta fija' : 'Borrar ruta'}</button>` : ''}<button class="btn" data-close>Cancelar</button><button class="btn dark" data-ract="save">Guardar</button></div>`, modalCtx);
}
/* ---------------- Selector en columnas (reemplaza los desplegables) ---------------- */
let openPick = null;
const PK = {
  truck: { cls: 'pk-truck', head: ['Camión / matrícula', 'Chofer asignado', 'Parrillas'] },
  person: { cls: 'pk-person', head: ['Colaborador', 'Puesto', 'Estado'] },
  prod: { cls: 'pk-prod', head: ['Código', 'Descripción'] },
};
const pkCells = (cols) => cols.map((c, i) => `<span class="pk-c pk-c${i}">${c}</span>`).join('');
function personCols(p, u) {
  return [`<b>${esc(p.nombre)}</b>${p.tarjeta ? `<small class="mono">#${esc(p.tarjeta)}</small>` : ''}`, `<span class="small">${esc(puestoOf(p))}</span>`,
    u ? (u.kind === 'abs' ? `<span class="small t-falta">${esc(u.label)}</span>` : `<span class="small t-ocup">Ya ${esc(u.label)} · se puede</span>`) : '<span class="small t-permiso">Disponible</span>'];
}
const personRow = (p, u, extra = {}) => Object.assign({ id: p.id, cols: personCols(p, u), name: p.nombre, s: norm([p.nombre, p.tarjeta, p.puesto, roleLabel(p)].join(' ')), dis: !!u && u.kind === 'abs', ocupado: !!u && u.kind !== 'abs' }, extra);
const truckRow = (t, usedT) => ({ id: t.id, cols: truckColsArr(t, usedT), name: t.nombre, s: norm([t.nombre, t.matricula, t.choferModo === 'varios' ? 'varios' : pname(t.chofer), (t.choferes || []).map(pname).join(' '), t.nota].join(' ')) });
const prodRow = (p) => ({ id: p.id, cols: [`<b>${esc(p.codigo)}</b>`, `<span class="small muted">${esc(p.desc || '')}</span>`], name: p.codigo, s: norm([p.codigo, p.desc].join(' ')) });
/* key: identifica el selector; o: { layout, rows, sel (id o lista), multi, placeholder, none, compact, label } */
function picker(key, o) {
  const L = PK[o.layout], open = openPick === key;
  const selIds = o.multi ? (o.sel || []) : (o.sel ? [o.sel] : []);
  const cur = !o.multi && o.rows.find((r) => r.id === o.sel);
  let inner;
  if (o.multi) inner = `<span class="pk-sum">${selIds.length ? selIds.map((id) => esc((o.rows.find((r) => r.id === id) || {}).name || pname(id))).join(', ') : `<span class="muted">${esc(o.placeholder || 'Elegir…')}</span>`}</span>`;
  else if (cur && o.compact) inner = `<span class="pk-sum"><b>${esc(cur.name)}</b></span>`;
  else if (cur) inner = pkCells(cur.cols);
  else inner = `<span class="pk-sum muted">${esc(o.placeholder || 'Elegir…')}</span>`;
  const btn = `<button type="button" class="pk-btn ${L.cls} ${o.multi || o.compact || !cur ? 'sum' : ''} ${open ? 'open' : ''}" data-pk="${key}" aria-expanded="${open}" aria-label="${esc(o.label || 'Elegir')}">${inner}<span class="pk-caret" aria-hidden="true">${open ? '▴' : '▾'}</span></button>`;
  if (!open) return btn;
  const rows = o.rows.map((r) => { const on = selIds.includes(r.id), dis = r.dis && !on; return `<button type="button" class="pk-row ${on ? 'on' : ''} ${r.dis ? 'dis' : ''} ${r.ocupado ? 'ocup' : ''}" data-pkset="${key}" data-id="${r.id}" data-s="${esc(r.s || '')}" ${dis ? 'disabled' : ''}>${o.multi ? `<span class="pk-chk">${on ? '✓' : ''}</span>` : ''}${pkCells(r.cols)}</button>`; }).join('');
  return btn + `<div class="pk-panel ${L.cls} ${o.multi ? 'multi' : ''}" role="listbox" aria-label="${esc(o.label || '')}" aria-multiselectable="${!!o.multi}">
    <input class="inp" type="search" placeholder="Buscar…" data-pksearch aria-label="Buscar">
    <div class="pk-head">${o.multi ? '<span></span>' : ''}${L.head.map((h, i) => `<span class="pk-c pk-c${i}">${h}</span>`).join('')}</div>
    <div class="pk-list">${rows}${!o.multi && o.none ? `<button type="button" class="pk-row" data-pkset="${key}" data-id="" data-s="${esc(norm(o.none))}"><span class="muted">${esc(o.none)}</span></button>` : ''}</div>
    ${o.multi ? `<div class="row" style="justify-content:space-between"><span class="small muted">${selIds.length} seleccionado(s)</span><button type="button" class="btn sm dark" data-pk="${key}">Listo</button></div>` : ''}
  </div>`;
}
/* Redibuja sin saltos: el selector que se tocó queda en el mismo lugar de la pantalla (aunque su lista se
   cierre o se abra), y una lista que sigue abierta conserva su scroll y lo escrito en «Buscar». */
function redraw(key) {
  const k = modalCtx && modalCtx.kind;
  const fn = { ruta: drawRuta, abs: drawAbs, truck: drawTruck }[k];
  const sel = key != null ? `[data-pk="${CSS.escape(key)}"].pk-btn` : null;
  const b0 = sel && document.querySelector(sel);
  const top0 = b0 ? b0.getBoundingClientRect().top : null;
  const box0 = b0 && b0.closest('.modal');
  const lst0 = document.querySelector('.pk-panel .pk-list'), lstTop = lst0 ? lst0.scrollTop : 0;
  const q0 = document.querySelector('.pk-panel [data-pksearch]'), qv = q0 ? q0.value : '';
  const abiertoAntes = lst0 && lst0.closest('.pk-panel') && lst0.closest('.pk-panel').previousElementSibling;
  const keyAntes = abiertoAntes && abiertoAntes.dataset ? abiertoAntes.dataset.pk : null;
  const winY = window.scrollY;
  if (fn) fn(); else render();
  if (!fn) window.scrollTo(0, winY);
  if (top0 != null) {
    const b1 = document.querySelector(sel);
    if (b1) {
      const d = b1.getBoundingClientRect().top - top0;
      if (Math.abs(d) > 0.5) { const box = box0 ? document.querySelector('#modal-root .modal') : null; if (box) box.scrollTop += d; else window.scrollBy(0, d); }
    }
  }
  const ip = document.querySelector('.pk-panel [data-pksearch]');
  const lst1 = document.querySelector('.pk-panel .pk-list');
  const btn1 = lst1 && lst1.closest('.pk-panel').previousElementSibling;
  if (lst1 && keyAntes && btn1 && btn1.dataset.pk === keyAntes) {
    if (ip && qv) { ip.value = qv; ip.dispatchEvent(new Event('input', { bubbles: true })); }
    lst1.scrollTop = lstTop;
  }
  if (ip && window.matchMedia('(min-width: 900px)').matches) ip.focus({ preventScroll: true });
}
function onPick(key, id) {
  const [k, n] = key.split(':'); const i = +n;
  const toggle = (arr) => (arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);
  if (k === 'rt') { const c = modalCtx.r.camiones[i]; c.truck = id; const t = get('trucks', id); if (t && t.choferModo !== 'varios' && t.chofer && c.chofer !== t.chofer) { const ant = c.chofer; c.chofer = t.chofer; ponerAyudanteFijo(i, ant); } openPick = null; }
  else if (k === 'rc') { const ant = modalCtx.r.camiones[i].chofer; modalCtx.r.camiones[i].chofer = id; ponerAyudanteFijo(i, ant); openPick = null; }
  else if (k === 'ra') { const c = modalCtx.r.camiones[i]; c.ayudantes = toggle(c.ayudantes || []); }
  else if (k === 'ap') { modalCtx.a.personId = id; openPick = null; }
  else if (k === 'tc') { modalCtx.t.chofer = id; openPick = null; }
  else if (k === 'tv') { modalCtx.t.choferes = toggle(modalCtx.t.choferes || []); }
  else if (k === 'qp') { ui.q.person = id; openPick = null; }
  else {
    const d = getDay(ui.date);
    if (k === 'de') d.empaques[i].prod = id;
    if (k === 'dt') { d.z18.apoyo[i].truck = id; const t = get('trucks', id); if (t && t.choferModo !== 'varios' && t.chofer && !d.z18.apoyo[i].chofer) d.z18.apoyo[i].chofer = t.chofer; }
    if (k === 'dc') d.z18.apoyo[i].chofer = id;
    saveDay(d); openPick = null;
  }
  redraw(key);
}

/* Al elegir chofer: si el camión no tiene ayudantes (o tiene los fijos del chofer anterior), se ponen los
   ayudantes fijos del nuevo chofer que estén disponibles ese día. Siempre se pueden cambiar. */
function ponerAyudanteFijo(ci, choferAnt) {
  const c = modalCtx.r.camiones[ci], p = get('people', c.chofer);
  const fijos = (p && p.ayudantesFijos || []).filter((x) => { const q = get('people', x); return q && q.activo !== false; });
  const antFijos = ((get('people', choferAnt) || {}).ayudantesFijos || []);
  const actuales = c.ayudantes || [];
  if (actuales.length && !actuales.every((x) => antFijos.includes(x))) return;
  if (!fijos.length) { if (actuales.length) c.ayudantes = []; return; }
  const na = unavailable(modalCtx.idx, modalCtx.r, ci);
  const ok = fijos.filter((x) => !na.has(x)), no = fijos.filter((x) => na.has(x));
  c.ayudantes = ok;
  if (no.length) toast(no.map((x) => pname(x) + ' (' + na.get(x).label + ')').join(', ') + ': elige otro ayudante');
}
/* Personas no disponibles para el camión ci de la ruta en edición: ausentes o ya asignadas ese día */
function unavailable(idx, r, ci) {
  const m = new Map();
  getDay(ui.date).rutas.forEach((rr, i) => {
    if (i === idx) return;
    const lbl = 'en ' + (rr.clientes.map(cname).join(' + ') || 'otra ruta');
    rr.camiones.forEach((c) => { [c.chofer, ...(c.ayudantes || [])].forEach((id) => id && !m.has(id) && m.set(id, { kind: 'busy', label: lbl })); });
  });
  r.camiones.forEach((c, k) => { if (k !== ci) [c.chofer, ...(c.ayudantes || [])].forEach((id) => id && !m.has(id) && m.set(id, { kind: 'busy', label: 'en camión ' + (k + 1) })); });
  (getDay(ui.date).z18.apoyo || []).forEach((a) => a.chofer && !m.has(a.chofer) && m.set(a.chofer, { kind: 'busy', label: 'en apoyo Z18' }));
  absencesOn(ui.date).filter(blocks).forEach((a) => m.set(a.personId, { kind: 'abs', label: TIPOS[a.tipo].label }));
  return m;
}
/* Disponibles primero; los ya elegidos se quedan en su lugar */
function sortAvail(list, na, chosen) {
  const ok = (p) => !na.has(p.id) || chosen.includes(p.id);
  return [...list.filter(ok), ...list.filter((p) => !ok(p))];
}
function trucksElsewhere(idx) {
  const s = new Set();
  getDay(ui.date).rutas.forEach((r, i) => { if (i !== idx) r.camiones.forEach((c) => c.truck && s.add(c.truck)); });
  return s;
}
function truckChofer(t) {
  if (t.choferModo === 'varios') return '<span class="tag navy">VARIOS</span>' + ((t.choferes || []).length ? ' <span class="muted small">' + esc(t.choferes.map(pname).join(', ')) + '</span>' : '');
  return t.chofer ? esc(pname(t.chofer)) : '<span class="muted">—</span>';
}
function truckColsArr(t, usedT) {
  return [`<b>${esc(t.nombre)}</b>${t.matricula && !String(t.nombre).includes(t.matricula) ? `<small class="mono">${esc(t.matricula)}</small>` : ''}${usedT && usedT.has(t.id) ? '<small class="t-falta">en otra ruta</small>' : ''}`,
    `<span class="small">${truckChofer(t)}</span>`,
    t.capacidad ? '<b>' + esc(t.capacidad) + '</b><small>parr.</small>' : '<span class="muted">—</span>'];
}
function truckCols(t, usedT) { const c = truckColsArr(t, usedT); return `<span class="tc-name">${c[0]}</span><span class="tc-chofer">${c[1]}</span><span class="tc-parr">${c[2]}</span>`; }
function assignedElsewhere(idx) {
  const day = getDay(ui.date); const s = new Set();
  day.rutas.forEach((r, i) => { if (i === idx) return; r.camiones.forEach((c) => { if (c.chofer) s.add(c.chofer); (c.ayudantes || []).forEach((a) => s.add(a)); }); });
  return s;
}
function rutaAction(act, el) {
  const { r } = modalCtx;
  const ci = +el.dataset.ci;
  if (act === 'cli-ord') { modalCtx.ordenando = !modalCtx.ordenando; }
  else if (act === 'cli-mv') { moverCliente(el.dataset.id, +el.dataset.paso); }
  else if (act === 'cli') { const id = el.dataset.id; r.clientes = r.clientes.includes(id) ? r.clientes.filter((x) => x !== id) : [...r.clientes, id]; }
  else if (act === 'cli-new') { const n = prompt('Nombre del nuevo cliente'); if (n && n.trim()) { const c = { id: uid(), nombre: n.trim().toUpperCase(), usaParrillas: false, activo: true, orden: clients().reduce((m, x) => Math.max(m, x.orden || 0), 0) + 1 }; put('clients', c); r.clientes.push(c.id); } }
  else if (act === 'ayu') { const id = el.dataset.id, c = r.camiones[ci]; c.ayudantes = (c.ayudantes || []).includes(id) ? c.ayudantes.filter((x) => x !== id) : [...(c.ayudantes || []), id]; }
  else if (act === 'truck-add') { r.camiones.push({ truck: '', chofer: '', ayudantes: [] }); openPick = 'rt:' + (r.camiones.length - 1); }
  else if (act === 'truck-del') { r.camiones.splice(ci, 1); openPick = null; }
  else if (act === 'fdia') { const w = el.dataset.w; r.dias = w === 'todos' ? [1, 2, 3, 4, 5, 6] : ((r.dias || []).includes(+w) ? r.dias.filter((x) => x !== +w) : [...(r.dias || []), +w].sort()); }
  else if (act === 'factiva') { r.activa = el.checked; }
  else if (act === 'save' && modalCtx.fija) {
    if (!r.clientes.length) return toast('Elige al menos un cliente');
    if (!(r.dias || []).length) return toast('Marca al menos un día');
    put('fijas', r); const n = r.activa !== false ? aplicarFijas(r.id) : 0;
    closeModal(); render(); resumenCentro(); toast(n ? `Ruta fija guardada: quedó en ${n} día(s) de esta semana` : 'Ruta fija guardada'); return;
  } else if (act === 'del' && modalCtx.fija) {
    confirmBox('¿Borrar esta ruta fija? Los días donde ya se colocó la conservan.', 'Borrar', true).then((ok) => { if (ok) put('fijas', { id: r.id, _d: 1 }); closeModal(); render(); });
    return;
  }
  else if (act === 'save') {
    if (!r.clientes.length) return toast('Elige al menos un cliente');
    const day = getDay(ui.date);
    const pd = modalCtx.pend;
    if (pd) { r.origen = [...new Set([...(r.origen || []), pd.key])]; put('pend', { id: 'map:' + pd.map, cliente: r.clientes[0] }); }
    if (modalCtx.idx == null) day.rutas.push(r); else day.rutas[modalCtx.idx] = r;
    saveDay(day); closeModal(); render(); resumenCentro(); return;
  } else if (act === 'del') {
    const rIdx = modalCtx.idx;
    confirmBox('¿Borrar esta ruta del día?', 'Borrar', true).then((ok) => { if (ok) { const day = getDay(ui.date); day.rutas.splice(rIdx, 1); saveDay(day); } render(); });
    return;
  }
  drawRuta();
}
function rutaChange(field, el) {
  const { r } = modalCtx; const ci = +el.dataset.ci;
  if (field === 'parr') { r.parrillas = el.value.trim(); drawRuta(); const i = $('#r-parr'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } return; }
  if (field === 'truck') {
    r.camiones[ci].truck = el.value;
    const t = get('trucks', el.value);
    if (t && t.choferModo !== 'varios' && t.chofer && !r.camiones[ci].chofer) r.camiones[ci].chofer = t.chofer;
  }
  if (field === 'chofer') r.camiones[ci].chofer = el.value;
  drawRuta();
}

/* Editor de ausencia */
function absModal(id, tipo) {
  const a = id ? clone(get('absences', id)) : { id: uid(), personId: '', tipo: tipo || 'falta', desde: ui.view === 'dia' ? ui.date : todayISO(), hasta: '', motivo: '', estado: 'solicitada' };
  if (!a.hasta) a.hasta = addDays(a.desde, TIPOS[a.tipo].dias - 1);
  modalCtx = { kind: 'abs', a, isNew: !id };
  openPick = id ? null : 'ap';
  drawAbs();
}
function drawAbs() {
  const { a, isNew } = modalCtx;
  const dias = diffDays(a.desde, a.hasta) + 1;
  modal(`<h2>${isNew ? 'Registrar ausencia' : 'Editar ausencia'}</h2>
    <div class="field"><span class="flabel">Tipo</span><div class="chips">${tiposActivos(a.tipo).map(([k, t]) => `<button type="button" class="chip ${a.tipo === k ? 'on' : ''}" data-aact="tipo" data-k="${k}"><span class="dot bg-${k}"></span>${t.label}</button>`).join('')}</div></div>
    <div class="field"><span class="flabel">Colaborador</span>${picker('ap', { layout: 'person', label: 'Colaborador', rows: people().filter((p) => p.activo !== false || p.id === a.personId).map((p) => { const ex = absencesOn(a.desde).find((x) => x.personId === p.id && x.id !== a.id); return personRow(p, ex ? { kind: 'abs', label: TIPOS[ex.tipo].label } : null, { dis: false }); }), sel: a.personId, placeholder: 'Elegir colaborador…' })}</div>
    <div class="grid2"><div class="field"><label for="a-d">Desde</label><input id="a-d" class="inp" type="date" value="${a.desde}" data-achange="desde"></div>
    <div class="field"><label for="a-h">Hasta</label><input id="a-h" class="inp" type="date" value="${a.hasta}" data-achange="hasta"></div></div>
    <div class="hint">${dias} día(s) calendario${TIPOS[a.tipo].dias > 1 ? ' · normalmente ' + TIPOS[a.tipo].dias : ''}</div>
    ${a.tipo === 'vacaciones' ? `<div class="field"><span class="flabel">Estado</span><div class="seg"><button type="button" class="btn ${a.estado === 'solicitada' ? 'navy' : ''}" data-aact="estado" data-k="solicitada">Solicitadas (aprox.)</button><button type="button" class="btn ${a.estado === 'confirmada' ? 'navy' : ''}" data-aact="estado" data-k="confirmada">Confirmadas por RRHH</button></div></div>` : ''}
    <div class="field"><label for="a-m">${a.tipo === 'falta' ? 'Motivo (vacío si no se reportó)' : a.tipo === 'cita' ? 'Detalle (hora, clínica…)' : a.tipo === 'igss' ? 'Detalle (opcional)' : 'Motivo'}</label><input id="a-m" class="inp" value="${esc(a.motivo)}" data-achange="motivo"></div>
    ${!isNew ? `<div class="row"><button type="button" class="btn sm wa" data-act="wa" data-id="${a.id}">${ic('wa')}Enviar por WhatsApp</button>${a.comunicado ? '<span class="small t-permiso">Enviado ' + new Date(a.comunicado).toLocaleDateString('es-GT') + '</span>' : ''}</div>` : ''}
    <div class="modal-foot">${!isNew ? '<button class="btn danger left" data-aact="del">Borrar</button>' : ''}<button class="btn" data-close>Cancelar</button><button class="btn dark" data-aact="save">Guardar</button></div>`, modalCtx);
}
function absAction(act, el) {
  const { a } = modalCtx;
  if (act === 'tipo') { const old = a.tipo; a.tipo = el.dataset.k; if (old !== a.tipo && modalCtx.isNew) a.hasta = addDays(a.desde, TIPOS[a.tipo].dias - 1); drawAbs(); }
  else if (act === 'estado') { a.estado = el.dataset.k; drawAbs(); }
  else if (act === 'del') { const id = a.id; confirmBox('¿Borrar esta ausencia?', 'Borrar', true).then((ok) => { if (ok) del('absences', id); render(); }); }
  else if (act === 'save') {
    if (!a.personId) return toast('Elige el colaborador');
    if (a.hasta < a.desde) return toast('La fecha final es antes de la inicial');
    if (a.tipo !== 'vacaciones') delete a.estado;
    const before = get('absences', a.id);
    const after = (rec) => { if (shouldNotify(rec, before)) waModal(rec.id, true); };
    const doSave = () => { put('absences', a); closeModal(); render(); toast('Ausencia guardada'); after(a); };
    if (a.tipo === 'vacaciones') {
      const over = all('absences').filter((x) => x.tipo === 'vacaciones' && x.id !== a.id && x.personId !== a.personId && x.desde <= a.hasta && (x.hasta || x.desde) >= a.desde);
      if (over.length) {
        const saved = clone(a);
        const msg = `<div class="alert" style="margin:0">${ic('warn')}<span>Estas vacaciones se traslapan con:<br>${over.map((x) => `<b>${esc(pname(x.personId))}</b> · ${fmtRange(x.desde, x.hasta)} ${x.estado === 'solicitada' ? '(aprox.)' : '(confirmadas)'} · ${diffDays(saved.desde > x.desde ? saved.desde : x.desde, saved.hasta < (x.hasta || x.desde) ? saved.hasta : (x.hasta || x.desde)) + 1} día(s) en común`).join('<br>')}</span></div><p>Si son de áreas que no se afectan, puedes guardarlas igual.</p>`;
        confirmBox(msg, 'Guardar de todos modos', true).then((ok) => { if (ok) { put('absences', saved); toast('Ausencia guardada'); render(); after(saved); } else { modalCtx = { kind: 'abs', a: saved, isNew: !get('absences', saved.id) }; drawAbs(); } });
        return;
      }
    }
    doSave();
  }
}

/* Reuniones */
const PLATAFORMAS = ['Microsoft Teams', 'Zoom', 'Google Meet', 'Webex', 'Otra'];
function meetingsOn(iso) { return all('meetings').filter((m) => m.fecha === iso).sort((a, b) => (a.hora || '').localeCompare(b.hora || '')); }
function mtgHoras(m) { return (m.hora || '') + (m.horaFin ? ' – ' + m.horaFin : ''); }
function detectPlatform(url) {
  const u = String(url || '').toLowerCase();
  if (u.includes('teams.microsoft') || u.includes('teams.live')) return 'Microsoft Teams';
  if (u.includes('zoom.us')) return 'Zoom';
  if (u.includes('meet.google')) return 'Google Meet';
  if (u.includes('webex')) return 'Webex';
  return '';
}
/* Lee una invitación pegada (Teams, Zoom, Meet, Webex) y extrae enlace, ID y código */
function parseInvite(txt) {
  const out = {};
  const url = (txt.match(/https?:\/\/[^\s<>"')\]]+/gi) || []).find((x) => /teams|zoom|meet\.google|webex/i.test(x)) || (txt.match(/https?:\/\/[^\s<>"')\]]+/i) || [])[0];
  if (url) { out.url = url.replace(/[.,;]+$/, ''); out.plataforma = detectPlatform(out.url) || 'Otra'; }
  const id = txt.match(/(?:ID de (?:la )?reuni[oó]n|Meeting ID|Id\. de reuni[oó]n|N[uú]mero de reuni[oó]n)\s*[:：]?\s*([0-9][0-9 ]{5,}[0-9])/i);
  if (id) out.idReunion = id[1].replace(/\s+/g, ' ').trim();
  const code = txt.match(/(?:C[oó]digo de acceso|Contrase[nñ]a|Passcode|Password|C[oó]digo)\s*[:：]?\s*([^\s]{3,})/i);
  if (code) out.codigo = code[1].trim();
  return out;
}
function meetingCard(m) {
  const v = m.modalidad === 'virtual';
  return `<div class="card mtg"><button class="mtg-main" data-act="mtg-edit" data-id="${m.id}">
      <span class="mtg-time">${esc(m.hora || '—')}${m.horaFin ? `<small>${esc(m.horaFin)}</small>` : ''}</span>
      <span class="mtg-info"><b>${esc(m.titulo)}</b><span class="small ${v ? 't-igss' : 'muted'}">${v ? 'Virtual · ' + esc(m.plataforma || 'enlace') : 'Presencial' + (m.lugar ? ' · ' + esc(m.lugar) : '')}</span>
      ${v && (m.idReunion || m.codigo) ? `<span class="small muted">${m.idReunion ? 'ID ' + esc(m.idReunion) : ''}${m.idReunion && m.codigo ? ' · ' : ''}${m.codigo ? 'Código ' + esc(m.codigo) : ''}</span>` : ''}</span></button>
    ${v && m.url ? `<a class="btn sm navy" href="${esc(m.url)}" target="_blank" rel="noopener">Unirse</a>` : ''}</div>`;
}
function mtgModal(id) {
  const m = id ? clone(get('meetings', id)) : { id: uid(), fecha: ui.view === 'dia' ? ui.date : todayISO(), hora: '', horaFin: '', titulo: '', modalidad: 'presencial', lugar: '', plataforma: 'Microsoft Teams', url: '', idReunion: '', codigo: '', notas: '' };
  modalCtx = { kind: 'mtg', m, isNew: !id }; drawMtg();
}
function drawMtg() {
  const { m, isNew } = modalCtx, v = m.modalidad === 'virtual';
  const inp = (k, l, type = 'text', extra = '') => `<div class="field"><label for="m-${k}">${l}</label><input id="m-${k}" class="inp" type="${type}" value="${esc(m[k] ?? '')}" data-mchange="${k}" ${extra}></div>`;
  modal(`<h2>${isNew ? 'Nueva reunión' : 'Editar reunión'}</h2>
    ${inp('titulo', 'Asunto')}
    <div class="grid2">${inp('fecha', 'Fecha', 'date')}<div class="grid2">${inp('hora', 'Inicio', 'time')}${inp('horaFin', 'Fin', 'time')}</div></div>
    <div class="field"><span class="flabel">Modalidad</span><div class="seg"><button type="button" class="btn ${!v ? 'navy' : ''}" data-mact="mod" data-k="presencial">Presencial</button><button type="button" class="btn ${v ? 'navy' : ''}" data-mact="mod" data-k="virtual">Virtual</button></div></div>
    ${v ? `<div class="field"><label for="m-inv">Pegar invitación (opcional)</label><textarea id="m-inv" class="inp" style="min-height:60px" placeholder="Pega aquí el texto de la invitación de Teams, Zoom o Meet y se llenan los datos solos"></textarea><div class="row"><button type="button" class="btn sm" data-mact="parse">Leer invitación</button></div></div>
      <div class="field"><span class="flabel">Plataforma</span><div class="chips">${PLATAFORMAS.map((x) => `<button type="button" class="chip ${m.plataforma === x ? 'on' : ''}" data-mact="plat" data-k="${x}">${x}</button>`).join('')}</div></div>
      ${inp('url', 'Enlace (URL) de la reunión', 'url', 'inputmode="url" placeholder="https://…"')}
      <div class="grid2">${inp('idReunion', 'ID de la reunión', 'text', 'inputmode="numeric" autocomplete="off"')}${inp('codigo', 'Código de acceso', 'text', 'autocomplete="off"')}</div>`
    : inp('lugar', 'Lugar', 'text', 'placeholder="Sala, oficina, planta…"')}
    <div class="field"><label for="m-notas">Notas o participantes</label><textarea id="m-notas" class="inp" data-mchange="notas">${esc(m.notas || '')}</textarea></div>
    ${!isNew ? `<div class="row">${v && m.url ? `<a class="btn sm navy" href="${esc(m.url)}" target="_blank" rel="noopener">Unirse</a>` : ''}<button type="button" class="btn sm" data-mact="copy">Copiar datos</button><button type="button" class="btn sm" data-mact="ics">Agregar a mi calendario</button></div>` : ''}
    <div class="modal-foot">${!isNew ? '<button class="btn danger left" data-mact="del">Borrar</button>' : ''}<button class="btn" data-close>Cancelar</button><button class="btn dark" data-mact="save">Guardar</button></div>`, modalCtx);
}
function mtgText(m) {
  const L = [m.titulo, DIAS[dow(m.fecha)] + ' ' + fmtLong(m.fecha) + (m.hora ? ', ' + mtgHoras(m) : '')];
  if (m.modalidad === 'virtual') { L.push('Virtual' + (m.plataforma ? ' · ' + m.plataforma : '')); if (m.url) L.push(m.url); if (m.idReunion) L.push('ID de la reunión: ' + m.idReunion); if (m.codigo) L.push('Código de acceso: ' + m.codigo); }
  else if (m.lugar) L.push('Lugar: ' + m.lugar);
  if (m.notas) L.push(m.notas);
  return L.join('\n');
}
function mtgICS(m) {
  const dt = (iso, hm) => iso.replace(/-/g, '') + (hm ? 'T' + hm.replace(':', '') + '00' : '');
  const icsEsc = (x) => String(x || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, (c) => '\\' + c);
  const start = m.hora ? 'DTSTART;TZID=America/Guatemala:' + dt(m.fecha, m.hora) : 'DTSTART;VALUE=DATE:' + dt(m.fecha);
  const end = m.hora ? 'DTEND;TZID=America/Guatemala:' + dt(m.fecha, m.horaFin || (() => { const [h, mi] = m.hora.split(':').map(Number); return pad(Math.min(23, h + 1)) + ':' + pad(mi); })()) : 'DTEND;VALUE=DATE:' + dt(addDays(m.fecha, 1));
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rinze Studio//Agenda//ES', 'BEGIN:VEVENT', 'UID:' + m.id + '@agenda', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', start, end,
    'SUMMARY:' + icsEsc(m.titulo), 'LOCATION:' + icsEsc(m.modalidad === 'virtual' ? (m.url || m.plataforma) : m.lugar), 'DESCRIPTION:' + icsEsc(mtgText(m)), m.url ? 'URL:' + m.url : '',
    'BEGIN:VALARM', 'TRIGGER:-PT15M', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(m.titulo), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean);
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'reunion-' + m.fecha + '.ics'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
async function mtgAction(act, el) {
  const { m } = modalCtx;
  if (act === 'mod') m.modalidad = el.dataset.k;
  else if (act === 'plat') m.plataforma = el.dataset.k;
  else if (act === 'parse') {
    const r = parseInvite($('#m-inv').value || '');
    if (!Object.keys(r).length) return toast('No encontré enlace, ID ni código en el texto');
    Object.assign(m, r); toast('Datos leídos de la invitación');
  } else if (act === 'copy') { try { await navigator.clipboard.writeText(mtgText(m)); toast('Datos copiados'); } catch (e) { toast('No se pudo copiar'); } return; }
  else if (act === 'ics') return mtgICS(m);
  else if (act === 'del') { const id = m.id; return confirmBox('¿Borrar esta reunión?', 'Borrar', true).then((ok) => { if (ok) del('meetings', id); render(); }); }
  else if (act === 'save') {
    if (!String(m.titulo).trim()) return toast('Escribe el asunto de la reunión');
    if (!m.fecha) return toast('Elige la fecha');
    if (m.hora && m.horaFin && m.horaFin < m.hora) return toast('La hora de fin es antes del inicio');
    m.titulo = m.titulo.trim();
    if (m.modalidad === 'virtual') { m.lugar = ''; if (m.url && !/^https?:\/\//i.test(m.url)) m.url = 'https://' + m.url.trim(); if (m.url && (!m.plataforma || m.plataforma === 'Otra')) m.plataforma = detectPlatform(m.url) || m.plataforma || 'Otra'; }
    else { m.url = ''; m.idReunion = ''; m.codigo = ''; }
    put('meetings', m); closeModal(); render(); toast('Reunión guardada'); return;
  }
  drawMtg();
}

/* Aviso por WhatsApp */
function waTitle(a) {
  if (a.tipo === 'permiso') return 'Permiso autorizado';
  if (a.tipo === 'vacaciones') return a.estado === 'solicitada' ? 'Solicitud de vacaciones' : 'Vacaciones autorizadas';
  if (a.tipo === 'igss') return 'Suspensión IGSS';
  if (a.tipo === 'cita') return 'Cita IGSS';
  return 'Falta registrada';
}
/* Plantillas de WhatsApp: se guardan en "templates" con id wa-<clave> para sincronizarse */
const WA_TITLES = { permiso: 'Permiso autorizado', vacaciones: 'Vacaciones autorizadas', solicitud: 'Solicitud de vacaciones', falta: 'Falta registrada' };
function waKinds() {
  const out = [];
  Object.entries(TIPOS_BASE).forEach(([k, t]) => {
    if (!t.activo) return;
    if (k === 'vacaciones') out.push(['vacaciones', 'Vacaciones autorizadas'], ['solicitud', 'Solicitud de vacaciones']);
    else out.push([k, k === 'falta' ? 'Falta' : WA_TITLES[k] || t.label]);
  });
  return out;
}
function waDefault(kind) { return WA_DEFAULT[kind] || '*' + (TIPOS[kind].label) + '*\nColaborador: {nombre}\nTarjeta: {tarjeta}\nPuesto: {puesto}\n{fechas}\nMotivo: {motivo}'; }
const WA_DEFAULT = {
  permiso: '*Permiso autorizado*\nColaborador: {nombre}\nTarjeta: {tarjeta}\nPuesto: {puesto}\n{fechas}\nMotivo: {motivo}',
  vacaciones: '*Vacaciones autorizadas*\nColaborador: {nombre}\nTarjeta: {tarjeta}\nPuesto: {puesto}\n{fechas}\nObservaciones: {motivo}',
  solicitud: '*Solicitud de vacaciones*\nColaborador: {nombre}\nTarjeta: {tarjeta}\nPuesto: {puesto}\n{fechas}\nFechas aproximadas, pendientes de confirmar por RRHH',
  falta: '*Falta registrada*\nColaborador: {nombre}\nTarjeta: {tarjeta}\nPuesto: {puesto}\n{fechas}\nMotivo: {motivo}',
  igss: '*Suspensión IGSS*\nColaborador: {nombre}\nTarjeta: {tarjeta}\nPuesto: {puesto}\n{fechas}\nDetalle: {motivo}',
  cita: '*Cita IGSS*\nColaborador: {nombre}\nTarjeta: {tarjeta}\nPuesto: {puesto}\n{fechas}\nDetalle: {motivo}',
};
const WA_VARS = [
  ['nombre', 'Nombre'], ['tarjeta', 'Tarjeta'], ['puesto', 'Puesto'], ['area', 'Área'], ['fechas', 'Fechas (frase completa)'],
  ['desde', 'Fecha inicio'], ['hasta', 'Fecha fin'], ['dias', 'Días'], ['motivo', 'Motivo'], ['tipo', 'Tipo'], ['hoy', 'Fecha de hoy'],
];
function waKind(a) { return a.tipo === 'vacaciones' ? (a.estado === 'solicitada' ? 'solicitud' : 'vacaciones') : a.tipo; }
function waTemplate(kind) { const t = get('templates', 'wa-' + kind); return t && typeof t.texto === 'string' ? t.texto : waDefault(kind); }
function waVars(a) {
  const p = get('people', a.personId) || {};
  const h = a.hasta || a.desde, n = diffDays(a.desde, h) + 1;
  const largo = (iso) => DIAS[dow(iso)].toLowerCase() + ' ' + fmtLong(iso);
  return {
    nombre: p.nombre || '', tarjeta: p.tarjeta || '', puesto: p.rol ? puestoOf(p) : '', area: p.area || '',
    fechas: n === 1 ? 'Fecha: ' + largo(a.desde) : 'Del ' + largo(a.desde) + ' al ' + largo(h) + ' (' + n + ' días)',
    desde: largo(a.desde), hasta: largo(h), dias: String(n),
    motivo: a.motivo || (a.tipo === 'falta' ? 'no se reportó' : ''), tipo: TIPOS[a.tipo].label, hoy: fmtLong(todayISO()),
  };
}
/* Reemplaza {variables}; una línea cuyas variables quedan todas vacías se omite */
function fillTemplate(tpl, vars) {
  return tpl.split('\n').map((line) => {
    const keys = [...line.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).filter((k) => k in vars);
    if (keys.length && keys.every((k) => !vars[k])) return null;
    return line.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  }).filter((l) => l !== null).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
function waTitle(a) { const k = waKind(a); return WA_TITLES[k] || TIPOS[a.tipo].label; }
function waText(a) { return fillTemplate(waTemplate(waKind(a)), waVars(a)); }
const WA_SAMPLE = { personId: '', tipo: 'permiso', desde: todayISO(), hasta: todayISO(), motivo: 'Cita médica', estado: 'confirmada' };
function waSampleVars(kind) {
  const tipo = kind === 'solicitud' || kind === 'vacaciones' ? 'vacaciones' : kind;
  const a = Object.assign({}, WA_SAMPLE, { tipo, estado: kind === 'solicitud' ? 'solicitada' : 'confirmada', hasta: tipo === 'vacaciones' ? addDays(todayISO(), 14) : todayISO(), motivo: tipo === 'vacaciones' ? '' : WA_SAMPLE.motivo });
  return Object.assign(waVars(a), { nombre: 'María López', tarjeta: '10452', puesto: 'Verificadora', area: 'Despacho' });
}
function shouldNotify(a, before) {
  if (a.tipo !== 'vacaciones' && TIPOS[a.tipo].aviso) return !before || before.tipo !== a.tipo || !a.comunicado;
  if (a.tipo === 'vacaciones' && a.estado === 'confirmada') return !before || before.estado !== 'confirmada' || before.tipo !== 'vacaciones';
  return false;
}
function waModal(id, auto) {
  const a = get('absences', id); if (!a) return;
  modalCtx = { kind: 'wa', id };
  modal(`<h2>${auto ? 'Comunicar por WhatsApp' : 'Enviar por WhatsApp'}</h2>
    <div class="hint">Mensaje armado con la plantilla “${esc(waTitle(a))}”. Luego elige WhatsApp y marca los dos chats; puedes seleccionar ambos a la vez. <a href="#" data-act="wa-edit-tpl" data-id="${a.id}">Editar plantilla</a></div>
    <textarea id="wa-text" class="inp" style="min-height:170px">${esc(waText(a))}</textarea>
    ${a.comunicado ? `<div class="small t-permiso">Ya enviado el ${new Date(a.comunicado).toLocaleString('es-GT', { dateStyle: 'medium', timeStyle: 'short' })}</div>` : ''}
    <div class="modal-foot"><button class="btn" data-close>${auto ? 'Ahora no' : 'Cerrar'}</button><button class="btn" data-wact="copy">Copiar</button><button class="btn wa" data-wact="send">${ic('wa')}Enviar por WhatsApp</button></div>`, modalCtx);
}
async function waAction(act) {
  const id = modalCtx.id, text = $('#wa-text').value.trim();
  if (!text) return;
  if (act === 'copy') {
    try { await navigator.clipboard.writeText(text); toast('Mensaje copiado'); } catch (e) { $('#wa-text').select(); toast('Selecciona y copia el texto'); }
    return;
  }
  /* Igual que Control de Producción: el menú Compartir del sistema (WhatsApp u otra app). Sin WhatsApp
     Web: si el equipo no tiene el menú, el mensaje queda copiado para pegarlo. */
  let ok = false;
  if (navigator.share && (!navigator.canShare || navigator.canShare({ text }))) {
    try { await navigator.share({ text }); ok = true; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  if (!ok) {
    try { await navigator.clipboard.writeText(text); } catch (e) { toast('No se pudo compartir ni copiar: selecciona el texto y cópialo'); return; }
  }
  const a = get('absences', id);
  if (a) { const c = clone(a); c.comunicado = Date.now(); put('absences', c); }
  closeModal(); render(); toast(ok ? 'Mensaje compartido' : 'Este equipo no abrió el menú Compartir: el mensaje quedó copiado, pégalo en WhatsApp con Ctrl+V');
}

/* Editor de motivos de ausencia */
const COLORES = ['#B3261E', '#D9480F', '#B7791F', '#2E6B3A', '#138A4E', '#0E7C7B', '#1F4E9A', '#5B3FA8', '#A3367A', '#2B2A26', '#6B5D43', '#7A7A7A'];
function tipoModal(id) {
  const base = id ? tipoRecs().find((x) => x.id === id) : null;
  const t = base ? clone(base) : { id: 't' + uid(), nombre: '', color: '#0E7C7B', dias: 1, aviso: false, bloquea: true, activo: true, orden: tipoRecs().length };
  modalCtx = { kind: 'tipo', t, isNew: !id }; drawTipo();
}
function drawTipo() {
  const { t, isNew } = modalCtx, sys = SYS_TIPOS.has(t.id);
  const tog = (k, l, a, b) => `<div class="field"><span class="flabel">${l}</span><div class="seg"><button type="button" class="btn ${t[k] !== false && t[k] ? 'navy' : ''}" data-yact="set" data-k="${k}" data-v="1">${a}</button><button type="button" class="btn ${!(t[k] !== false && t[k]) ? 'navy' : ''}" data-yact="set" data-k="${k}" data-v="">${b}</button></div></div>`;
  modal(`<h2>${isNew ? 'Nuevo motivo' : 'Editar motivo'}${sys ? ' <span class="small muted">(de fábrica)</span>' : ''}</h2>
    <div class="field"><label for="y-n">Nombre</label><input id="y-n" class="inp" value="${esc(t.nombre)}" data-ychange="nombre" placeholder="Ej. Licencia, Capacitación, Cita médica"></div>
    <div class="field"><span class="flabel">Color</span><div class="chips">${COLORES.map((c) => `<button type="button" class="swatch-btn ${String(t.color).toUpperCase() === c ? 'on' : ''}" style="background:${c}" data-yact="color" data-k="${c}" aria-label="Color ${c}"></button>`).join('')}
      <label class="swatch-btn custom" title="Otro color"><input type="color" value="${esc(t.color)}" data-ychange="color" aria-label="Otro color"></label></div>
      <div class="row"><span class="pill t-x" style="color:${esc(t.color)};border-color:${esc(t.color)}">${esc(t.nombre || 'Vista previa')}</span><span class="bar-prev" style="background:${esc(t.color)};color:${textOn(t.color)}">${esc(t.nombre || 'Vista previa')}</span></div></div>
    <div class="field"><label for="y-d">Días por defecto al registrarlo</label><input id="y-d" class="inp" type="number" min="1" max="60" style="max-width:120px" value="${+t.dias || 1}" data-ychange="dias"></div>
    ${t.id === 'vacaciones' ? '<div class="hint">Vacaciones avisa por WhatsApp al confirmarlas por RRHH y revisa traslapes; eso no cambia.</div>' : tog('aviso', 'Al registrarlo, abrir el aviso por WhatsApp', 'Sí', 'No')}
    ${tog('bloquea', 'Impide asignarle rutas ese día', 'Sí', 'No')}
    ${tog('activo', 'Estado', 'Activo', 'Oculto')}
    <div class="modal-foot">${!isNew && !sys ? '<button class="btn danger left" data-yact="del">Borrar</button>' : ''}<button class="btn" data-close>Cancelar</button><button class="btn dark" data-yact="save">Guardar</button></div>`, modalCtx);
}
function tipoAction(act, el) {
  const { t } = modalCtx;
  if (act === 'set') t[el.dataset.k] = !!el.dataset.v;
  else if (act === 'color') t.color = el.dataset.k;
  else if (act === 'del') {
    const id = t.id, n = all('absences').filter((a) => a.tipo === id).length;
    if (n) return toast('Tiene ' + n + ' registro(s): ocúltalo en lugar de borrarlo');
    return confirmBox('¿Borrar este motivo?', 'Borrar', true).then((ok) => { if (ok) del('abstypes', id); render(); });
  } else if (act === 'save') {
    t.nombre = String(t.nombre || '').trim();
    if (!t.nombre) return toast('Escribe el nombre del motivo');
    if (tipoRecs().some((x) => x.id !== t.id && norm(x.nombre) === norm(t.nombre))) return toast('Ya existe un motivo con ese nombre');
    t.dias = Math.max(1, Math.min(60, parseInt(t.dias, 10) || 1));
    put('abstypes', t); closeModal(); render(); toast('Motivo guardado'); return;
  }
  drawTipo();
}

/* Camiones ⇄ Excel: misma lista de columnas para exportar e importar. */
const XLSX_URL = 'https://centrocontrolpana.vercel.app/documentos/xlsx.full.min.js';
function cargarXLSX() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  return new Promise((ok, mal) => { const s = document.createElement('script'); s.src = XLSX_URL; s.onload = () => ok(window.XLSX); s.onerror = () => mal(new Error('No se pudo cargar el lector de Excel (¿sin internet?)')); document.head.appendChild(s); });
}
const T_COLS = ['Número / nombre', 'ID', 'Matrícula', 'Capacidad máx. (parrillas)', 'Chofer asignado', 'Choferes posibles', 'Uso', 'En agenda', 'Candado', 'Nota'];
const USOS = { rutas: 'Rutas', z18: 'Z18', apoyo: 'Apoyo' };
async function exportarCamiones() {
  try {
    const X = await cargarXLSX();
    const filas = trucks().sort(byCapacity).map((x) => [x.nombre, x.ident || '', x.matricula || '', x.capacidad === '' || x.capacidad == null ? '' : (isNaN(+x.capacidad) ? x.capacidad : +x.capacidad),
      x.choferModo === 'varios' ? 'VARIOS' : (x.chofer ? pname(x.chofer) : ''), x.choferModo === 'varios' ? (x.choferes || []).map(pname).join(', ') : '',
      (x.uso || []).map((u) => USOS[u] || u).join(', '), truckOn(x) ? 'Sí' : 'No', x.candado ? 'Sí' : 'No', x.nota || '']);
    const ws = X.utils.aoa_to_sheet([T_COLS, ...filas]);
    ws['!cols'] = [14, 12, 12, 12, 26, 34, 16, 10, 10, 28].map((w) => ({ wch: w }));
    const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, 'Camiones');
    X.writeFile(wb, `Camiones ${todayISO()}.xlsx`);
    toast(filas.length + ' camiones exportados');
  } catch (e) { toast(e.message || 'No se pudo exportar'); }
}
function importarCamiones() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.xlsx,.xls,.csv';
  inp.onchange = async () => {
    const f = inp.files && inp.files[0]; if (!f) return;
    try {
      const X = await cargarXLSX();
      const wb = X.read(await f.arrayBuffer(), { type: 'array' });
      const rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '', raw: false });
      const hi = rows.findIndex((r) => r.some((c) => norm(c).startsWith('numero')) && r.some((c) => norm(c) === 'matricula'));
      if (hi < 0) return toast('No encontré las columnas «Número / nombre» y «Matrícula». Usa el Excel exportado.');
      const H = rows[hi].map(norm), col = (pre) => H.findIndex((h) => h.startsWith(pre));
      const c = { n: col('numero'), id: H.indexOf('id'), m: col('matricula'), cap: col('capacidad'), ch: col('chofer asignado'), chs: col('choferes'), uso: col('uso'), ag: col('en agenda'), cand: col('candado'), nota: col('nota') };
      const choferes = activePeople().filter(isChofer), porNombre = (n) => { const k = norm(n); return k ? (choferes.find((p) => norm(p.nombre) === k) || people().find((p) => norm(p.nombre) === k)) : null; };
      const si = (v) => /^(si|sí|x|1|true|verdadero)$/i.test(String(v).trim());
      const existentes = trucks(), cambios = [], faltan = new Set(); let nuevos = 0;
      rows.slice(hi + 1).forEach((r) => {
        const nombre = String(r[c.n] || '').trim(); if (!nombre) return;
        const mat = c.m >= 0 ? String(r[c.m] || '').toUpperCase().trim() : '';
        let t = existentes.find((x) => norm(x.nombre) === norm(nombre)) || (mat && existentes.find((x) => (x.matricula || '').toUpperCase() === mat));
        const esNuevo = !t; t = t ? clone(t) : { id: uid(), nombre, matricula: '', capacidad: '', choferModo: 'fijo', chofer: '', choferes: [], uso: ['rutas'] };
        if (esNuevo) nuevos++;
        t.nombre = nombre; if (c.m >= 0) t.matricula = mat;
        if (c.id >= 0) t.ident = String(r[c.id] || '').trim();
        if (c.cap >= 0) t.capacidad = String(r[c.cap] || '').trim();
        if (c.ag >= 0 && String(r[c.ag]).trim()) t.activo = si(r[c.ag]);
        if (c.cand >= 0) t.candado = si(r[c.cand]);
        if (c.nota >= 0) t.nota = String(r[c.nota] || '').trim();
        if (c.uso >= 0 && String(r[c.uso]).trim()) t.uso = String(r[c.uso]).split(/[,·;/]+/).map((u) => Object.keys(USOS).find((k) => norm(USOS[k]) === norm(u))).filter(Boolean);
        if (c.ch >= 0) {
          const v = String(r[c.ch] || '').trim();
          if (norm(v) === 'varios') {
            t.choferModo = 'varios';
            if (c.chs >= 0) t.choferes = String(r[c.chs] || '').split(',').map((n) => { const p = porNombre(n); if (!p && n.trim()) faltan.add(n.trim()); return p && p.id; }).filter(Boolean);
          } else if (v) { const p = porNombre(v); if (p) { t.choferModo = 'fijo'; t.chofer = p.id; } else faltan.add(v); }
          else { t.choferModo = 'fijo'; t.chofer = ''; }
        }
        cambios.push(t);
      });
      if (!cambios.length) return toast('El archivo no trae camiones');
      const ok = await confirmBox(`Importar ${cambios.length} camiones: ${cambios.length - nuevos} se actualizan y ${nuevos} ${nuevos === 1 ? "es nuevo" : "son nuevos"}. Se buscan por número/nombre o matrícula; los que no estén en el archivo no se tocan.${faltan.size ? `<br><br>Choferes que no encontré en Colaboradores (se deja el chofer que ya tenía): ${esc([...faltan].join(', '))}` : ''}`, 'Importar');
      if (!ok) return;
      cambios.forEach((t, i) => put('trucks', t, i === cambios.length - 1));
      toast(cambios.length + ' camiones importados'); render();
    } catch (e) { toast(e.message || 'No se pudo leer el archivo'); }
  };
  inp.click();
}

/* Editores de parámetros */
function truckModal(id) {
  const t = id ? clone(get('trucks', id)) : { id: uid(), nombre: '', matricula: '', capacidad: '', choferModo: 'fijo', chofer: '', choferes: [], uso: ['rutas'] };
  modalCtx = { kind: 'truck', t, isNew: !id }; drawTruck();
}
function drawTruck() {
  const { t, isNew } = modalCtx;
  const ch = activePeople().filter(isChofer);
  modal(`<h2>${isNew ? 'Nuevo camión' : 'Editar camión: ' + esc(t.nombre)}</h2>
    <div class="grid2"><div class="field"><label for="t-n">Número o nombre</label><input id="t-n" class="inp" value="${esc(t.nombre)}" data-tchange="nombre"></div>
    <div class="field"><label for="t-m">Matrícula</label><input id="t-m" class="inp" value="${esc(t.matricula)}" data-tchange="matricula" style="text-transform:uppercase"></div></div>
    <div class="grid2"><div class="field"><label for="t-i">ID (número identificador de la unidad)</label><input id="t-i" class="inp" value="${esc(t.ident || '')}" data-tchange="ident"></div>
    <div class="field"><span class="flabel">Candado</span><div class="seg"><button type="button" class="btn ${t.candado ? 'navy' : ''}" data-tact="cand" data-k="1">Tiene candado</button><button type="button" class="btn ${!t.candado ? 'navy' : ''}" data-tact="cand" data-k="">Sin candado</button></div></div></div>
    <div class="field"><label for="t-o">Nota</label><input id="t-o" class="inp" value="${esc(t.nota || '')}" data-tchange="nota"></div>
    <div class="field"><label for="t-c">Capacidad máxima (parrillas)</label><input id="t-c" class="inp" inputmode="numeric" style="max-width:160px" value="${esc(t.capacidad)}" data-tchange="capacidad"></div>
    <div class="field"><span class="flabel">En agenda</span><div class="seg"><button type="button" class="btn ${t.activo !== false ? 'navy' : ''}" data-tact="act" data-k="1">Visible al asignar</button><button type="button" class="btn ${t.activo === false ? 'navy' : ''}" data-tact="act" data-k="">Oculto</button></div></div>
    <div class="field"><span class="flabel">Uso</span><div class="chips">${[['rutas', 'Rutas'], ['z18', 'Z18 (viajes fijos)'], ['apoyo', 'Apoyo']].map(([k, l]) => `<button type="button" class="chip ${(t.uso || []).includes(k) ? 'on' : ''}" data-tact="uso" data-k="${k}">${l}</button>`).join('')}</div></div>
    <div class="field"><span class="flabel">Chofer asignado</span><div class="seg"><button type="button" class="btn ${t.choferModo !== 'varios' ? 'navy' : ''}" data-tact="modo" data-k="fijo">Chofer fijo</button><button type="button" class="btn ${t.choferModo === 'varios' ? 'navy' : ''}" data-tact="modo" data-k="varios">Varios</button></div></div>
    ${t.choferModo === 'varios' ? picker('tv', { layout: 'person', multi: true, label: 'Choferes posibles', rows: sortAvail(ch, new Map(), t.choferes || []).map((p) => personRow(p, null)), sel: t.choferes || [], placeholder: 'Elegir choferes posibles…' }) + '<div class="hint">Al usar este camión eliges el chofer del día; los marcados aparecen primero.</div>'
      : picker('tc', { layout: 'person', label: 'Chofer fijo', rows: ch.map((p) => personRow(p, null)), sel: t.chofer, placeholder: 'Elegir chofer fijo…', none: 'Sin chofer fijo' })}
    <div class="modal-foot">${!isNew ? '<button class="btn danger left" data-tact="del">Borrar</button>' : ''}<button class="btn" data-close>Cancelar</button><button class="btn dark" data-tact="save">Guardar</button></div>`, modalCtx);
}
function truckAction(act, el) {
  const { t } = modalCtx;
  if (act === 'uso') { const k = el.dataset.k; t.uso = (t.uso || []).includes(k) ? t.uso.filter((x) => x !== k) : [...(t.uso || []), k]; }
  else if (act === 'modo') t.choferModo = el.dataset.k;
  else if (act === 'act') t.activo = !!el.dataset.k;
  else if (act === 'cand') t.candado = !!el.dataset.k;
  else if (act === 'ch') { const id = el.dataset.id; t.choferes = (t.choferes || []).includes(id) ? t.choferes.filter((x) => x !== id) : [...(t.choferes || []), id]; }
  else if (act === 'del') { const id = t.id; return confirmBox('¿Borrar este camión? Los días ya registrados lo mostrarán como “—”.', 'Borrar', true).then((ok) => { if (ok) del('trucks', id); render(); }); }
  else if (act === 'save') { if (!t.nombre.trim()) return toast('Escribe el número o nombre'); t.nombre = t.nombre.trim(); t.matricula = (t.matricula || '').toUpperCase().trim(); t.ident = String(t.ident || '').trim(); put('trucks', t); closeModal(); render(); return; }
  drawTruck();
}
function simpleModal(kind, id) {
  const defs = {
    person: { col: 'people', title: 'colaborador', blank: { nombre: '', tarjeta: '', rol: 'ayudante', puesto: '', area: 'Despacho', activo: true } },
    client: { col: 'clients', title: 'cliente', blank: { nombre: '', usaParrillas: false, activo: true } },
    prod: { col: 'products', title: 'producto', blank: { codigo: '', desc: '', orden: products().length } },
    hol: { col: 'holidays', title: 'feriado', blank: { fecha: todayISO(), nombre: '', medio: false } },
  }[kind];
  const r = id ? clone(get(defs.col, id)) : Object.assign({ id: uid() }, defs.blank);
  modalCtx = { kind: 'simple', sk: kind, def: defs, r, isNew: !id };
  drawSimple();
}
function drawSimple() {
  const { sk, def, r, isNew } = modalCtx;
  let f = '';
  const inp = (k, l, type = 'text', extra = '') => `<div class="field"><label for="s-${k}">${l}</label><input id="s-${k}" class="inp" type="${type}" value="${esc(r[k] ?? '')}" data-schange="${k}" ${extra}></div>`;
  const tog = (k, l, a, b) => `<div class="field"><span class="flabel">${l}</span><div class="seg"><button type="button" class="btn ${r[k] ? 'navy' : ''}" data-sact="set" data-k="${k}" data-v="1">${a}</button><button type="button" class="btn ${!r[k] ? 'navy' : ''}" data-sact="set" data-k="${k}" data-v="">${b}</button></div></div>`;
  if (sk === 'person') f = inp('nombre', 'Nombre') + inp('tarjeta', 'Número de tarjeta', 'text', 'inputmode="numeric" autocomplete="off"')
    + `<div class="field"><span class="flabel">Rol</span><div class="chips">${Object.entries(ROLES).map(([k, l]) => `<button type="button" class="chip ${r.rol === k ? 'on' : ''}" data-sact="rol" data-k="${k}">${l}</button>`).join('')}</div></div>`
    + inp('puesto', r.rol === 'otro' ? 'Puesto (empacador, verificadora…)' : 'Puesto (opcional)', 'text', 'list="puestos"') + `<datalist id="puestos">${[...new Set([...PUESTOS, ...all('people').map((x) => x.puesto).filter(Boolean)])].sort().map((x) => `<option value="${esc(x)}">`).join('')}</datalist>`
    + inp('area', 'Área')
    + ((r.rol === 'chofer' || r.rol === 'ambos') ? (() => {
      /* Ayudante fijo: al poner a este chofer en una ruta, sus ayudantes se llenan solos (se pueden cambiar en el día). */
      const sel = r.ayudantesFijos || [];
      const ays = people().filter((x) => x.id !== r.id && x.activo !== false && puedeRuta(x)).sort(byName);
      return `<div class="field"><span class="flabel">Ayudante fijo <span class="small muted">· se pone solo al elegir a este chofer en una ruta; en el día se puede cambiar</span></span>
        <input class="inp" type="search" placeholder="Buscar ayudante…" data-ayfq style="max-width:260px;margin-bottom:6px" aria-label="Buscar ayudante">
        <div class="chips" style="max-height:150px;overflow:auto">${ays.map((x) => `<button type="button" class="chip ${sel.includes(x.id) ? 'on' : ''}" data-sact="ayf" data-k="${x.id}" data-ayfn="${esc(norm(x.nombre))}">${esc(x.nombre)}</button>`).join('')}</div></div>`;
    })() : '')
    + `<div class="field"><label class="row" style="gap:8px;cursor:pointer;align-items:center"><input type="checkbox" data-sact="ruta" ${puedeRuta(r) ? 'checked' : ''} style="width:18px;height:18px"> <span><b>Se le puede asignar ruta</b> <span class="small muted">· aparece para elegirlo como ayudante en las rutas${isAyud(r) ? ' (los ayudantes lo tienen activo; quítalo si no debe salir a ruta)' : ''}</span></span></label></div>`
    + tog('activo', 'Estado', 'Activo', 'Inactivo');
  if (sk === 'client') f = inp('nombre', 'Nombre') + tog('usaParrillas', 'Registra parrillas del pedido', 'Sí', 'No') + tog('activo', 'Estado', 'Activo', 'Inactivo');
  if (sk === 'prod') f = inp('codigo', 'Código') + inp('desc', 'Descripción (opcional)') + inp('orden', 'Orden en la lista', 'number');
  if (sk === 'hol') f = inp('fecha', 'Fecha', 'date') + inp('nombre', 'Nombre') + tog('medio', 'Duración', 'Medio día', 'Día completo');
  modal(`<h2>${isNew ? 'Nuevo ' + def.title : 'Editar ' + def.title}</h2>${f}
    <div class="modal-foot">${!isNew ? '<button class="btn danger left" data-sact="del">Borrar</button>' : ''}<button class="btn" data-close>Cancelar</button><button class="btn dark" data-sact="save">Guardar</button></div>`, modalCtx);
}
function simpleAction(act, el) {
  const { r, def, sk } = modalCtx;
  if (act === 'set') r[el.dataset.k] = !!el.dataset.v;
  else if (act === 'ruta') { r.asignaRuta = el.checked; }
  else if (act === 'rol') { r.rol = el.dataset.k; if (r.rol === 'otro' && r.area === 'Despacho') r.area = ''; }
  else if (act === 'ayf') { const id = el.dataset.k, a = r.ayudantesFijos || []; r.ayudantesFijos = a.includes(id) ? a.filter((x) => x !== id) : [...a, id]; }
  else if (act === 'del') { const id = r.id; return confirmBox('¿Borrar este registro?', 'Borrar', true).then((ok) => { if (ok) del(def.col, id); render(); }); }
  else if (act === 'save') {
    if (sk === 'prod') { if (!String(r.codigo).trim()) return toast('Escribe el código'); r.orden = +r.orden || 0; }
    else if (!String(r.nombre).trim()) return toast('Escribe el nombre');
    if (sk === 'hol' && !r.fecha) return toast('Elige la fecha');
    if (r.nombre) r.nombre = r.nombre.trim();
    if (sk === 'person') {
      r.tarjeta = String(r.tarjeta || '').trim(); r.puesto = String(r.puesto || '').trim();
      const others = people().filter((x) => x.id !== r.id);
      const sameT = r.tarjeta && others.find((x) => String(x.tarjeta || '') === r.tarjeta);
      if (sameT) return toast('La tarjeta ' + r.tarjeta + ' ya es de ' + sameT.nombre);
      const sameN = others.filter((x) => norm(x.nombre) === norm(r.nombre));
      if (sameN.length) {
        const rec = clone(r);
        confirmBox(`Ya existe <b>${esc(sameN.map((x) => x.nombre + (x.tarjeta ? ' (tarjeta ' + x.tarjeta + ')' : '')).join(', '))}</b>. ¿Es otra persona con el mismo nombre?`, 'Sí, guardar', true)
          .then((ok) => { if (ok) { put(def.col, rec); render(); } else { modalCtx = { kind: 'simple', sk, def, r: rec, isNew: !get(def.col, rec.id) }; drawSimple(); } });
        return;
      }
    }
    put(def.col, r); closeModal(); render(); return;
  }
  drawSimple();
}

/* ---------------- Acciones del día ---------------- */
async function copyFrom(src) {
  const s = get('days', src);
  if (!s || !dayHasContent(s)) return toast('El ' + DIAS[dow(src)].toLowerCase() + ' ' + fmtShort(src) + ' no tiene datos');
  const day = getDay(ui.date);
  if (dayHasContent(day) && !(await confirmBox('Este día ya tiene datos. ¿Reemplazar rutas, empaques y Z18 con los del ' + DIAS[dow(src)].toLowerCase() + ' ' + fmtShort(src) + '? Las notas se conservan.', 'Reemplazar', true))) { render(); return; }
  closeModal();
  const c = clone(s);
  day.rutas = c.rutas.map((r) => Object.assign(r, { id: uid() }));
  day.empaques = c.empaques.map((e) => Object.assign(e, { id: uid() }));
  day.z18 = { viajes: c.z18.viajes || {}, apoyo: (c.z18.apoyo || []).map((a) => Object.assign(a, { id: uid() })) };
  saveDay(day); render(); toast('Copiado. Revisa los cambios del día.');
}
async function applyTemplate() {
  const t = get('templates', 'w' + dow(ui.date)); if (!t) return;
  const day = getDay(ui.date);
  if (dayHasContent(day) && !(await confirmBox('¿Reemplazar rutas, empaques y Z18 con la plantilla?', 'Reemplazar', true))) { render(); return; }
  closeModal();
  const c = clone(t);
  day.rutas = c.rutas.map((r) => Object.assign(r, { id: uid() }));
  day.empaques = c.empaques.map((e) => Object.assign(e, { id: uid() }));
  day.z18 = { viajes: c.z18.viajes || {}, apoyo: (c.z18.apoyo || []).map((a) => Object.assign(a, { id: uid() })) };
  saveDay(day); render(); toast('Plantilla aplicada');
}

/* ---------------- Eventos ---------------- */
document.addEventListener('click', async (ev) => {
  const el = ev.target.closest('[data-yact],[data-pk],[data-pkset],[data-nav],[data-act],[data-close],[data-cf],[data-ract],[data-aact],[data-tact],[data-sact],[data-wact],[data-mact],[data-bg]');
  if (!el) return;
  if (el.tagName === 'A' && el.getAttribute('href') === '#') ev.preventDefault();
  if (el.dataset.pk != null) { const k = el.dataset.pk; openPick = openPick === k ? null : k; return redraw(k); }
  if (el.dataset.pkset != null) return onPick(el.dataset.pkset, el.dataset.id);
  if (el.hasAttribute('data-bg')) { if (ev.target === el) { if (modalCtx && modalCtx.confirm) { modalCtx.confirm(false); } closeModal(); } return; }
  if (el.dataset.cf != null) { const cb = modalCtx && modalCtx.confirm; closeModal(); cb && cb(el.dataset.cf === '1'); return; }
  if (el.dataset.ract) return rutaAction(el.dataset.ract, el);
  if (el.dataset.aact) return absAction(el.dataset.aact, el);
  if (el.dataset.tact) return truckAction(el.dataset.tact, el);
  if (el.dataset.sact) return simpleAction(el.dataset.sact, el);
  if (el.dataset.wact) return waAction(el.dataset.wact);
  if (el.dataset.mact) return mtgAction(el.dataset.mact, el);
  if (el.dataset.yact) return tipoAction(el.dataset.yact, el);
  if (el.hasAttribute('data-close') && !el.dataset.nav) return closeModal();
  if (el.dataset.nav) { if (el.hasAttribute('data-close')) closeModal(); return go(el.dataset.nav); }
  const a = el.dataset.act, i = +el.dataset.i;
  const day = () => getDay(ui.date);
  switch (a) {
    case 'day-prev': ui.date = addDays(ui.date, -1); render(); break;
    case 'day-next': ui.date = addDays(ui.date, 1); render(); break;
    case 'day-today': ui.date = todayISO(); render(); break;
    case 'week-prev': ui.date = addDays(ui.date, -7); render(); break;
    case 'week-next': ui.date = addDays(ui.date, 7); render(); break;
    case 'goto-day': ui.date = el.dataset.d; go('dia'); break;
    case 'copy-from': copyFrom(el.dataset.from); break;
    case 'tpl-apply': applyTemplate(); break;
    case 'tpl-save': { const d = day(); if (!dayHasContent(d)) return toast('El día está vacío'); put('templates', { id: 'w' + dow(ui.date), rutas: d.rutas, empaques: d.empaques, z18: d.z18 }); toast('Plantilla del ' + DIAS[dow(ui.date)].toLowerCase() + ' guardada'); render(); break; }
    case 'day-clear': if (await confirmBox('¿Borrar rutas, empaques, Z18 y notas de este día?', 'Limpiar', true)) { const d = emptyDay(ui.date); d.abierto = day().abierto; saveDay(d); } render(); break;
    case 'toggle-open': { const d = day(); d.abierto = !d.abierto; saveDay(d); render(); break; }
    case 'ruta-new': rutaModal(null); break;
    case 'fija-new': fijaModal(null); break;
    case 'ruta-az': { const d = getDay(ui.date); d.rutas.sort((x, y) => rutaNombre(x).localeCompare(rutaNombre(y), 'es')); saveDay(d); render(); resumenCentro(); toast('Rutas ordenadas de la A a la Z'); break; }
    case 'fija-edit': fijaModal(el.dataset.id); break;
    case 'pend-prog': {
      const p = pendientesDe(ui.date).find((x) => x.key === el.dataset.k); if (!p) break;
      rutaModal(null); modalCtx.pend = p;
      const m = get('pend', 'map:' + p.map); if (m && m.cliente && get('clients', m.cliente)) modalCtx.r.clientes = [m.cliente];
      drawRuta(); break;
    }
    case 'pend-ok': put('pend', { id: el.dataset.k, hecho: true }); render(); resumenCentro(); break;
    case 'pend-undo': put('pend', { id: el.dataset.k, hecho: false }); render(); resumenCentro(); break;
    case 'ruta-edit': rutaModal(i); break;
    case 'emp-add': { const d = day(); const used = new Set(d.empaques.map((e) => e.prod)); const p = products().find((x) => !used.has(x.id)) || products()[0]; if (!p) return toast('Agrega productos en Parámetros'); d.empaques.push({ id: uid(), prod: p.id, cant: '' }); saveDay(d); render(); const ins = document.querySelectorAll('[data-change="emp-cant"]'); ins.length && ins[ins.length - 1].focus(); break; }
    case 'mov': {
      const d = day(), arr = el.dataset.t === 'ruta' ? d.rutas : d.empaques, j = i + Number(el.dataset.p);
      if (j < 0 || j >= arr.length) break;
      [arr[i], arr[j]] = [arr[j], arr[i]]; saveDay(d); render(); break;
    }
    case 'emp-del': { const d = day(); d.empaques.splice(i, 1); saveDay(d); render(); break; }
    case 'apo-add': { const d = day(); d.z18.apoyo = d.z18.apoyo || []; d.z18.apoyo.push({ id: uid(), truck: '', chofer: '', viajes: '' }); saveDay(d); render(); break; }
    case 'apo-del': { const d = day(); d.z18.apoyo.splice(i, 1); saveDay(d); render(); break; }
    case 'nota-add': { const t = $('#nota-new').value.trim(); if (!t) return; const d = day(); d.notas.push({ id: uid(), texto: t }); saveDay(d); render(); break; }
    case 'nota-del': if (await confirmBox('¿Borrar esta nota?', 'Borrar', true)) { const d = day(); d.notas.splice(i, 1); saveDay(d); } render(); break;
    case 'abs-new': absModal(null, el.dataset.tipo); break;
    case 'abs-edit': absModal(el.dataset.id); break;
    case 'wa': waModal(el.dataset.id, false); break;
    case 'mtg-new': mtgModal(null); break;
    case 'tipo-new': tipoModal(null); break;
    case 'tipo-edit': tipoModal(el.dataset.id); break;
    case 'mtg-edit': mtgModal(el.dataset.id); break;
    case 'wa-kind': ui.waKind = el.dataset.k; ui.waDraft = null; render(); document.getElementById('wa-settings').scrollIntoView({ block: 'start' }); break;
    case 'wa-var': { const ta = $('#wa-tpl'); const ins = '{' + el.dataset.v + '}'; const a0 = ta.selectionStart ?? ta.value.length, b0 = ta.selectionEnd ?? ta.value.length; ta.value = ta.value.slice(0, a0) + ins + ta.value.slice(b0); ta.focus(); ta.setSelectionRange(a0 + ins.length, a0 + ins.length); ta.dispatchEvent(new Event('input', { bubbles: true })); break; }
    case 'wa-save': { const k = ui.waKind || 'permiso'; const v = $('#wa-tpl').value.trim(); if (!v) return toast('La plantilla está vacía'); put('templates', { id: 'wa-' + k, texto: v }); ui.waDraft = null; toast('Plantilla guardada'); render(); document.getElementById('wa-settings').scrollIntoView({ block: 'start' }); break; }
    case 'wa-reset': if (await confirmBox('¿Volver a la plantilla predeterminada de este tipo?', 'Restaurar', true)) { del('templates', 'wa-' + (ui.waKind || 'permiso')); ui.waDraft = null; } render(); document.getElementById('wa-settings').scrollIntoView({ block: 'start' }); break;
    case 'wa-edit-tpl': { const a = get('absences', el.dataset.id); closeModal(); ui.waKind = a ? waKind(a) : 'permiso'; ui.waDraft = null; go('ajustes'); setTimeout(() => { const w = document.getElementById('wa-settings'); w && w.scrollIntoView({ block: 'start' }); }, 50); break; }
    case 'tl-prev': ui.tlStart = addDays(ui.tlStart, -28); render(); break;
    case 'tl-next': ui.tlStart = addDays(ui.tlStart, 28); render(); break;
    case 'tl-today': ui.tlStart = addDays(mondayOf(todayISO()), -7); ui.absDia = todayISO(); render(); break;
    case 'abs-dia': ui.absDia = el.dataset.d; render(); break;
    case 'abs-share': compartirAusencias(); break;
    case 'q-tab': ui.q.tipo = el.dataset.k; render(); break;
    case 'rep-tipo': { const r = repCfg(), k = el.dataset.k; if (!k) r.tipos = []; else { const base = r.tipos.length ? r.tipos : Object.keys(TIPOS).filter((t) => !TIPOS[t].activo === false); r.tipos = base.includes(k) ? base.filter((x) => x !== k) : [...base, k]; if (r.tipos.length === Object.keys(TIPOS).filter((t) => !TIPOS[t].activo === false).length) r.tipos = []; } render(); break; }
    case 'rep-excel': exportarReporteAus(); break;
    case 'ptab': ui.paramTab = el.dataset.k; render(); break;
    case 'pf': ui.peopleFilter = el.dataset.k; render(); break;
    case 'tf': ui.truckFilter = el.dataset.k; render(); break;
    case 'truck-lock': { ev.stopPropagation(); const t = get('trucks', el.dataset.id); if (t) { const c = clone(t); c.candado = el.checked; put('trucks', c); toast(c.nombre + (c.candado ? ' con candado' : ' sin candado')); } break; }
    case 'truck-export': exportarCamiones(); break;
    case 'truck-import': importarCamiones(); break;
    case 'truck-toggle': { ev.stopPropagation(); const t = get('trucks', el.dataset.id); if (t) { const c = clone(t); c.activo = el.checked; put('trucks', c); toast(c.nombre + (c.activo ? ' visible en la agenda' : ' oculto en la agenda')); render(); } break; }
    case 'truck-new': truckModal(null); break;
    case 'truck-edit': if (ev.target.closest('.chk')) break; truckModal(el.dataset.id); break;
    case 'person-new': simpleModal('person'); break;
    case 'person-edit': simpleModal('person', el.dataset.id); break;
    case 'client-new': simpleModal('client'); break;
    case 'client-edit': simpleModal('client', el.dataset.id); break;
    case 'prod-new': simpleModal('prod'); break;
    case 'prod-edit': simpleModal('prod', el.dataset.id); break;
    case 'hol-new': simpleModal('hol'); break;
    case 'hol-edit': simpleModal('hol', el.dataset.id); break;
    case 'sync-save': { const k = $('#sync-key').value.trim(); if (k.length < 8) return toast('La clave debe tener al menos 8 caracteres'); localStorage.setItem(LS_KEY, k); localStorage.setItem(LS_PENDING, '1'); await syncNow(); render(); break; }
    case 'sync-off': localStorage.removeItem(LS_KEY); localStorage.removeItem(LS_LASTSYNC); render(); toast('Sincronización desactivada'); break;
    case 'sync-now': if (!localStorage.getItem(LS_KEY)) { go('ajustes'); toast('Activa la sincronización con tu clave'); } else { await syncNow(true); if (ui.view === 'ajustes') render(); } break;
    case 'backup': downloadBackup(); break;
    case 'reset': if (await confirmBox('Se borrarán los datos guardados en este equipo. ¿Continuar?', 'Borrar', true)) { localStorage.removeItem(LS_STATE); localStorage.removeItem(LS_PENDING); S = emptyState(); if (localStorage.getItem(LS_KEY)) await syncNow(); else seed(); } render(); break;
    case 'pdf': printAgenda($('#pdf-year').value, $('#pdf-month').value); break;
  }
});

document.addEventListener('change', (ev) => {
  const el = ev.target;
  if (el.matches('[data-absdia]')) { if (el.value) { ui.absDia = el.value; render(); } return; }
  if (el.dataset.rchange) return rutaChange(el.dataset.rchange, el);
  if (el.dataset.achange) { modalCtx.a[el.dataset.achange] = el.value; if (el.dataset.achange === 'desde' && modalCtx.a.hasta < el.value) modalCtx.a.hasta = addDays(el.value, TIPOS[modalCtx.a.tipo].dias - 1); if (el.dataset.achange !== 'motivo') drawAbs(); return; }
  if (el.dataset.tchange) { modalCtx.t[el.dataset.tchange] = el.value; return; }
  if (el.dataset.ychange) {
    const k = el.dataset.ychange; modalCtx.t[k] = el.value;
    /* El nombre sólo actualiza la vista previa: redibujar al perder el foco se comía el clic en «Guardar». */
    if (k === 'nombre') { document.querySelectorAll('.modal .pill.t-x, .modal .bar-prev').forEach((x) => (x.textContent = el.value || 'Vista previa')); return; }
    if (k !== 'dias') drawTipo(); return;
  }
  if (el.dataset.mchange) { modalCtx.m[el.dataset.mchange] = el.value; if (el.dataset.mchange === 'url' && el.value) { const pl = detectPlatform(el.value); if (pl && pl !== modalCtx.m.plataforma) { modalCtx.m.plataforma = pl; drawMtg(); } } return; }
  if (el.dataset.schange) { modalCtx.r[el.dataset.schange] = el.value; return; }
  const c = el.dataset.change; if (!c) return;
  const i = +el.dataset.i;
  const d = getDay(ui.date);
  switch (c) {
    case 'day-pick': if (el.value) { ui.date = el.value; render(); } break;
    case 'emp-prod': d.empaques[i].prod = el.value; saveDay(d); break;
    case 'emp-cant': d.empaques[i].cant = el.value.trim(); saveDay(d); break;
    case 'z18-v': d.z18.viajes[el.dataset.t] = el.value === '' ? '' : +el.value; saveDay(d); { const z = $('#z18tot'); if (z) z.innerHTML = z18TotalHtml(d); } break;
    case 'apo-truck': d.z18.apoyo[i].truck = el.value; { const t = get('trucks', el.value); if (t && t.choferModo !== 'varios' && t.chofer && !d.z18.apoyo[i].chofer) d.z18.apoyo[i].chofer = t.chofer; } saveDay(d); render(); break;
    case 'apo-chofer': d.z18.apoyo[i].chofer = el.value; saveDay(d); render(); break;
    case 'apo-v': d.z18.apoyo[i].viajes = el.value === '' ? '' : +el.value; saveDay(d); { const z = $('#z18tot'); if (z) z.innerHTML = z18TotalHtml(d); } break;
    case 'q-person': ui.q.person = el.value; render(); break;
    case 'q-client': ui.q.client = el.value; render(); break;
    case 'q-year': ui.q.year = el.value; render(); break;
    case 'q-desde': ui.q.desde = el.value; render(); break;
    case 'q-hasta': ui.q.hasta = el.value; render(); break;
    case 'q-text': ui.q.text = el.value; render(); break;
    case 'rep': { const r = repCfg(), k = el.dataset.k; r[k] = el.type === 'checkbox' ? el.checked : el.value; if (k === 'filas' && r.cols === r.filas) r.cols = r.filas === 'tipo' ? 'mes' : 'tipo'; render(); break; }
    case 'restore': restoreBackup(el.files[0]); break;
  }
});
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && openPick) { const k = openPick; openPick = null; redraw(k); return; }
  if (ev.key === 'Escape' && $('#modal-root').innerHTML) { if (modalCtx && modalCtx.confirm) modalCtx.confirm(false); closeModal(); }
  if (ev.key === 'Enter' && ev.target.dataset && ev.target.dataset.change === 'q-text') { ui.q.text = ev.target.value; render(); }
});

/* ---------------- Respaldo ---------------- */
function downloadBackup() {
  const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'agenda-respaldo-' + todayISO() + '.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function restoreBackup(file) {
  if (!file) return;
  const fr = new FileReader();
  fr.onload = () => {
    try { const s = JSON.parse(fr.result); if (!s.col) throw new Error('formato'); S.col = mergeCols(S.col, s.col); persist(); render(); toast('Respaldo restaurado'); }
    catch (e) { toast('El archivo no es un respaldo válido'); }
  };
  fr.readAsText(file);
}

/* ---------------- Sincronización ---------------- */
let pushTimer = null, syncing = false, syncErr = false;
function schedulePush() { if (!localStorage.getItem(LS_KEY)) return; clearTimeout(pushTimer); pushTimer = setTimeout(() => syncNow(), 1500); }
async function syncNow(manual) {
  const key = localStorage.getItem(LS_KEY);
  if (!key || syncing) return;
  if (!navigator.onLine) { syncErr = true; updateSyncUI(); return; }
  syncing = true; updateSyncUI();
  try {
    const pending = localStorage.getItem(LS_PENDING) === '1';
    const res = await fetch('api/sync', pending
      ? { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-agenda-key': key }, body: JSON.stringify({ col: S.col }) }
      : { method: 'GET', headers: { 'x-agenda-key': key }, cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const j = await res.json();
    if (j.data && j.data.col) {
      const before = JSON.stringify(S.col);
      S.col = mergeCols(S.col, j.data.col);
      COLS.forEach((k) => (S.col[k] = S.col[k] || {}));
      localStorage.setItem(LS_STATE, JSON.stringify(S));
      if (JSON.stringify(S.col) !== before && !$('#modal-root').innerHTML && !isTyping()) render();
    }
    if (pending) localStorage.removeItem(LS_PENDING);
    else if (!j.data) { localStorage.setItem(LS_PENDING, '1'); syncing = false; return syncNow(manual); }
    localStorage.setItem(LS_LASTSYNC, String(Date.now()));
    syncErr = false;
    if (manual) toast('Sincronizado');
  } catch (e) {
    console.warn('sync', e); syncErr = true;
    if (manual) toast('No se pudo sincronizar. Se reintentará.');
  } finally { syncing = false; updateSyncUI(); }
}
function isTyping() { const a = document.activeElement; return a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA'); }
function updateSyncUI() {
  const key = localStorage.getItem(LS_KEY), pend = localStorage.getItem(LS_PENDING) === '1', last = localStorage.getItem(LS_LASTSYNC);
  let cls = '', txt = 'Solo en este equipo';
  if (key) {
    if (syncing) { cls = 'pend'; txt = 'Sincronizando…'; }
    else if (syncErr) { cls = 'err'; txt = 'Sin conexión · pendiente'; }
    else if (pend) { cls = 'pend'; txt = 'Cambios pendientes'; }
    else { cls = 'ok'; txt = 'Sincronizado' + (last ? ' · ' + new Date(+last).toLocaleTimeString('es-GT', { hour: '2-digit', minute: '2-digit' }) : ''); }
  }
  document.querySelectorAll('[data-syncdot]').forEach((d) => (d.className = 'dot ' + cls));
  document.querySelectorAll('[data-synctext]').forEach((d) => (d.textContent = txt));
  avisoCentro();
}

/* ---------------- Centro de Control ----------------
   Dentro del Centro de Control la Agenda corre en un marco, y el navegador le
   da un almacenamiento aparte: no ve la clave ni los datos de la Agenda
   abierta sola. Sin clave, lo que se escriba ahí se quedaría solo en ese
   marco. Por eso, dentro del centro y sin clave, se muestra un aviso fijo. */
const EMBEBIDA = (() => { try { return window.self !== window.top; } catch (_) { return true; } })();
function avisoCentro() {
  let b = document.getElementById('aviso-centro');
  const falta = EMBEBIDA && !localStorage.getItem(LS_KEY);
  if (!falta) { if (b) b.remove(); return; }
  if (b) return;
  b = document.createElement('div');
  b.id = 'aviso-centro';
  b.setAttribute('role', 'alert');
  b.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:12px;max-width:calc(100% - 24px);padding:10px 12px 10px 16px;border-radius:12px;background:#3a2a06;border:1px solid #f5b301;color:#ffe9a8;font-size:13px;line-height:1.4;box-shadow:0 6px 24px rgba(0,0,0,.35)';
  b.innerHTML = '<span>Sincronización apagada dentro del Centro de Control. Lo que guardes aquí no llegará a tus otros equipos.</span>';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'Activar';
  btn.style.cssText = 'flex:none;padding:7px 14px;border-radius:8px;border:0;background:#f5b301;color:#2a1d00;font-weight:600;cursor:pointer';
  btn.onclick = () => { go('ajustes'); setTimeout(() => { const i = document.getElementById('sync-key'); if (i) i.focus(); }, 50); };
  b.appendChild(btn);
  document.body.appendChild(b);
}
/* El centro avisa cada vez que vuelve a mostrar la Agenda (cc:mostrar): es el
   momento de traer lo que otro equipo dejó; dentro del centro no hay
   visibilitychange al cambiar de app porque el marco sigue abierto. También
   puede pedir el resumen de su tarjeta (cc:resumen). */
window.addEventListener('message', (ev) => {
  if (!ev.data) return;
  if (ev.data.tipo === 'cc:resumen') { resumenCentro(true); return; }
  if (ev.data.tipo === 'cc:lotes') {
    const nuevo = JSON.stringify({ desfases: ev.data.desfases || [], meses: ev.data.meses || {} });
    if (localStorage.getItem(LOTES_K) !== nuevo) { localStorage.setItem(LOTES_K, nuevo); try { render(); } catch (_) {} }
    return;
  }
  if (ev.data.tipo !== 'cc:mostrar') return;
  if (localStorage.getItem(LS_KEY)) syncNow(); else avisoCentro();
});
/* Mudanza al Centro: la Agenda pasó a servirse en centrocontrolpana.vercel.app/apps/agenda (para leer
   Temporadas y Pedidos). Esa dirección empieza sin clave ni datos; la primera vez le pide al Centro los de
   la Agenda anterior (agenda-chi-wheat, que dentro del Centro guarda su clave y su estado) y los toma. */
const CC_ORIGIN = 'https://centrocontrolpana.vercel.app', AG_VIEJA = 'https://agenda-chi-wheat.vercel.app';
window.addEventListener('message', (ev) => {
  const d = ev.data; if (!d || !d.tipo) return;
  // La Agenda vieja entrega su clave y su estado sólo al Centro
  if (d.tipo === 'cc:pedir-migracion' && ev.origin === CC_ORIGIN && location.origin === AG_VIEJA && ev.source) {
    ev.source.postMessage({ tipo: 'cc:datos-migracion', key: localStorage.getItem(LS_KEY) || '', state: localStorage.getItem(LS_STATE) || '', pending: localStorage.getItem(LS_PENDING) === '1' }, ev.origin);
    return;
  }
  // La Agenda en el Centro recibe los datos (sólo si sigue sin clave y sin días propios)
  if (d.tipo === 'cc:datos-migracion' && location.origin === CC_ORIGIN && ev.origin === CC_ORIGIN) {
    if (localStorage.getItem(LS_KEY) || all('days').length) return;
    if (d.key) localStorage.setItem(LS_KEY, d.key);
    if (d.state) { localStorage.setItem(LS_STATE, d.state); if (d.pending) localStorage.setItem(LS_PENDING, '1'); }
    localStorage.setItem('agenda.migrada', String(Date.now()));
    if (d.key || d.state) location.reload();
  }
});
function pedirMigracion() {
  if (location.origin !== CC_ORIGIN || !EMBEBIDA || localStorage.getItem(LS_KEY) || localStorage.getItem('agenda.migrada') || all('days').length) return;
  try { window.parent.postMessage({ tipo: 'cc:quiero-migracion' }, CC_ORIGIN); } catch (_) {}
}
window.addEventListener('online', () => { syncErr = false; syncNow(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') syncNow(); });

/* ---------------- PDF (vista de impresión) ---------------- */
function printAgenda(year, month) {
  const m = month === '' ? null : +month;
  const from = m == null ? year + '-01-01' : year + '-' + pad(m + 1) + '-01';
  const to = m == null ? year + '-12-31' : toISO(new Date(+year, m + 1, 0, 12));
  const mtgDates = all('meetings').filter((x) => x.fecha >= from && x.fecha <= to).map((x) => x.fecha);
  const withData = all('days').filter((d) => d.id >= from && d.id <= to && dayHasContent(d));
  const days = [...withData, ...[...new Set(mtgDates)].filter((f) => !withData.some((d) => d.id === f)).map(emptyDay)].sort((a, b) => a.id.localeCompare(b.id));
  const absIn = all('absences').filter((a) => a.desde <= to && (a.hasta || a.desde) >= from).sort((a, b) => a.desde.localeCompare(b.desde));
  let h = `<div class="p-cover"><h1>Agenda ${m == null ? year : MESES[m] + ' ' + year}</h1><p>${days.length} días registrados · ${absIn.length} ausencias</p><p style="margin-top:20mm;color:#666">Generado el ${fmtLong(todayISO())} · Agenda ${VERSION} · Rinze Studio</p></div>`;
  let curM = -1;
  days.forEach((d) => {
    const mm = parse(d.id).getMonth();
    if (mm !== curM) { h += `<div class="p-month ${curM !== -1 ? 'p-break' : ''}">${MESES[mm][0].toUpperCase() + MESES[mm].slice(1)} ${year}</div>`; curM = mm; }
    const hol = holidayOf(d.id), abs = absencesOn(d.id);
    const z = Object.entries(d.z18.viajes || {}).filter(([, v]) => +v).sort(([a], [b]) => z18Rank(get('trucks', a) || {}) - z18Rank(get('trucks', b) || {})).map(([t, v]) => esc(tname(t)) + ' ' + v);
    h += `<div class="p-day"><h3><span>${DIAS[dow(d.id)]} ${fmtLong(d.id)}${hol ? ' · ' + esc(hol.nombre) : ''}</span><span>Semana ${wmWeek(d.id)}</span></h3><div class="p-grid"><div>
      <h4>Rutas</h4>${d.rutas.length ? '<ul>' + d.rutas.map((r) => `<li><b>${esc(r.clientes.map(cname).join(' + '))}</b>${r.parrillas ? ' (' + esc(r.parrillas) + ' parr.)' : ''} — ${r.camiones.map((c) => esc((c.truck ? tname(c.truck) + ': ' : '') + pname(c.chofer) + ((c.ayudantes || []).length ? ', ' + c.ayudantes.map(pname).join(', ') : ''))).join(' / ')}</li>`).join('') + '</ul>' : '<p>—</p>'}
      ${meetingsOn(d.id).length ? '<h4>Reuniones</h4>' + meetingsOn(d.id).map((x) => `<p>${esc(mtgHoras(x))} <b>${esc(x.titulo)}</b> — ${x.modalidad === 'virtual' ? 'Virtual ' + esc(x.plataforma || '') + (x.idReunion ? ' · ID ' + esc(x.idReunion) : '') : 'Presencial' + (x.lugar ? ' · ' + esc(x.lugar) : '')}</p>`).join('') : ''}
      ${d.notas.length ? '<h4>Notas</h4>' + d.notas.map((n) => `<p>${esc(n.texto)}</p>`).join('') : ''}</div><div>
      <h4>Empaques</h4><p>${d.empaques.map((e) => esc(prodName(e.prod) + ' ' + e.cant)).join(' · ') || '—'}</p>
      <h4>Z18</h4><p>${z.join(' · ') || '—'}${(d.z18.apoyo || []).length ? '<br>Apoyo: ' + d.z18.apoyo.map((a) => esc(pname(a.chofer) + ' (' + tname(a.truck) + ') ' + (a.viajes || 0))).join(', ') : ''}</p>
      <h4>Faltas / Permisos / Vacaciones</h4><p>${abs.map((a) => esc(pname(a.personId) + ' – ' + TIPOS[a.tipo].label + (a.motivo ? ' (' + a.motivo + ')' : ''))).join('<br>') || '—'}</p></div></div></div>`;
  });
  h += `<div class="p-break p-sum"><div class="p-month">Resumen de ausencias</div><table><tr><th>Colaborador</th><th>Tipo</th><th>Fechas</th><th>Días</th><th>Motivo</th></tr>${absIn.map((a) => `<tr><td>${esc(pname(a.personId))}</td><td>${TIPOS[a.tipo].label}${a.tipo === 'vacaciones' && a.estado === 'solicitada' ? ' (aprox.)' : ''}</td><td>${fmtRange(a.desde, a.hasta)}</td><td>${diffDays(a.desde, a.hasta || a.desde) + 1}</td><td>${esc(a.motivo || '')}</td></tr>`).join('')}</table></div>`;
  $('#print-root').innerHTML = h;
  setTimeout(() => window.print(), 50);
}

/* ---------------- Inicio ---------------- */
function start() {
  seed();
  migrateV5();
  migrateV6();
  render();
  if (localStorage.getItem(LS_KEY)) syncNow();
  pedirMigracion();
  setTimeout(publicarFeed, 2500);
  setInterval(publicarFeed, 10 * 60000);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js').catch(() => {});
  setInterval(() => { if (document.visibilityState === 'visible') syncNow(); }, 60000);
}
window.__agenda = { wmWeek, mergeCols, people, get, put, pname, simpleModal, rutaModal, onPick, get S() { return S; }, get ctx() { return modalCtx; } };
start();
/* La versión que ve el Centro de Control sale de VERSION (no de un número escrito aparte en index.html). */
(function () {
  const m = () => { try { if (parent !== window) parent.postMessage({ tipo: 'cc:version', version: VERSION }, '*'); } catch (_) {} };
  addEventListener('message', (e) => { if (e.data && (e.data.tipo === 'cc:pedirVersion' || e.data.tipo === 'cc:mostrar')) setTimeout(m, 0); });
  m();
})();
})();
