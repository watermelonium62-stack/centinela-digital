const API_BASE = `${window.location.origin}/api`;
const $ = (s) => document.querySelector(s);

const getToken = () => localStorage.getItem('centinela_token');
const getUser = () => { try { return JSON.parse(localStorage.getItem('centinela_user') || 'null'); } catch { return null; } };
const setSession = (token, user) => { localStorage.setItem('centinela_token', token); localStorage.setItem('centinela_user', JSON.stringify(user)); };
const clearSession = () => { localStorage.removeItem('centinela_token'); localStorage.removeItem('centinela_user'); };

async function api(path, options = {}) {
  const headers = options.headers || {};
  if (getToken()) headers['Authorization'] = `Bearer ${getToken()}`;
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) clearSession();
    throw new Error(data.error || `Error ${response.status}`);
  }
  return data;
}

const setMessage = (el, message, type = '') => { if (el) { el.textContent = message; el.className = `form-message ${type}`; } };
function escapeHtml(v) { return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function formatDate(value) { if (!value) return '—'; const d = new Date(value); return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleString('es-MX'); }

// ── MODO OSCURO ──
const darkModeToggle = document.createElement('button');
darkModeToggle.innerHTML = '🌓';
darkModeToggle.className = 'btn outline';
darkModeToggle.style.padding = '8px 12px';
darkModeToggle.style.marginLeft = '10px';
darkModeToggle.onclick = () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('dark_mode', document.body.classList.contains('dark-mode') ? 'on' : 'off');
};
$('#mainNav')?.appendChild(darkModeToggle);
if (localStorage.getItem('dark_mode') === 'on') document.body.classList.add('dark-mode');

// ── SALIDA DE PÁNICO ──
function triggerQuickExit() { clearSession(); window.location.replace('https://www.google.com/search?q=clima'); }
$('#quickExitBtn')?.addEventListener('click', triggerQuickExit);
let lastEscTime = 0;
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const now = Date.now(); if (now - lastEscTime < 800) triggerQuickExit(); lastEscTime = now; } });

// ── UI DE SESIÓN Y NOTIFICACIONES ──
let notificacionesPendientes = 0;

function renderSessionUI() {
  const user = getUser();
  const authWrapper = $('#authFormsWrapper');
  const sessionPanel = $('#userSessionPanel');
  const navAuthLink = $('#navAuthLink');
  const reportAuthBadge = $('#reportAuthBadge');
  const navContainer = $('#mainNav');

  if (user && user.nombre) {
    authWrapper?.classList.add('hidden');
    sessionPanel?.classList.remove('hidden');
    if ($('#sessionUserName')) $('#sessionUserName').textContent = user.nombre;
    if (navAuthLink) navAuthLink.textContent = `Mi cuenta (${user.nombre.split(' ')[0]})`;
    if (reportAuthBadge) {
      reportAuthBadge.textContent = `Modo: Conectado como ${user.nombre}`;
      reportAuthBadge.classList.add('active-user');
    }

    // CAMPANITA DE NOTIFICACIONES
    if (!$('#notifBell')) {
        const bell = document.createElement('button');
        bell.id = 'notifBell';
        bell.className = 'btn outline';
        bell.style.position = 'relative';
        bell.innerHTML = `🔔 <span id="notifCount" style="display:none; position:absolute; top:-5px; right:-5px; background:red; color:white; border-radius:50%; padding:2px 6px; font-size:10px;">0</span>`;
        bell.onclick = () => { loadUserReports(); $('#notifCount').style.display = 'none'; notificacionesPendientes = 0; };
        navContainer?.insertBefore(bell, navAuthLink);
    }

    if (user.rol === 'admin' && !$('#adminLink')) {
        const a = document.createElement('a');
        a.id = 'adminLink'; a.href = '/admin.html'; a.textContent = '⚙️ Panel Admin';
        a.className = 'nav-btn-highlight'; a.style.marginLeft = '10px';
        navContainer?.appendChild(a);
    }
    loadUserReports();
  } else {
    authWrapper?.classList.remove('hidden');
    sessionPanel?.classList.add('hidden');
    if (navAuthLink) navAuthLink.textContent = 'Iniciar sesión';
    if (reportAuthBadge) reportAuthBadge.textContent = 'Modo: Reporte anónimo';
    $('#notifBell')?.remove();
  }
}

// ── CARGAR REPORTES, CHAT Y EVALUACIÓN ──
async function loadUserReports() {
  const container = $('#userReportsList');
  if (!container) return;
  try {
    const reports = await api('/reportes/usuario');
    
    let nuevasNotifs = 0;
    reports.forEach(r => { if(r.total_comentarios > 0 || r.msgs_admin > 0) nuevasNotifs++; });
    if (nuevasNotifs > notificacionesPendientes) {
        $('#notifCount').textContent = nuevasNotifs;
        $('#notifCount').style.display = 'inline-block';
    }
    notificacionesPendientes = nuevasNotifs;

    if (!reports || reports.length === 0) {
      container.innerHTML = '<p class="muted">Aún no tienes reportes vinculados.</p>';
      return;
    }
    
    container.innerHTML = reports.map(r => `
      <div class="mini-report-item" style="flex-direction: column; align-items: stretch; gap: 10px; padding: 15px; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 10px; background: var(--white);">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong style="color: var(--primary);">${escapeHtml(r.folio)}</strong> · <span>${escapeHtml(r.tipo || 'General')}</span>
            <small class="block-muted" style="display: block; margin-top: 4px;">Riesgo: ${escapeHtml(r.nivel_riesgo || 'N/A')}</small>
          </div>
          <div><span class="status-pill ${r.estatus === 'Cerrado' ? 'cerrado' : ''}">${escapeHtml(r.estatus || 'En revisión')}</span></div>
        </div>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button class="btn outline" style="flex:1; font-size: 0.85rem;" onclick="abrirChatAlumno(${r.id}, '${escapeHtml(r.folio)}')">💬 Chat</button>
            ${r.estatus === 'Cerrado' ? `<button class="btn primary" style="flex:1; font-size: 0.85rem;" onclick="abrirEvaluacion(${r.id})">⭐ Evaluar</button>` : ''}
        </div>
      </div>
    `).join('');
  } catch (err) { container.innerHTML = `<p class="muted">Error: ${escapeHtml(err.message)}</p>`; }
}

// ── MODAL DE EVALUACIÓN ──
window.abrirEvaluacion = (id) => {
    let modal = $('#evalModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'evalModal';
        modal.className = 'modal-backdrop hidden';
        modal.innerHTML = `
          <div class="modal-box">
            <h3>Evaluar Atención</h3>
            <p>¿Qué tan satisfecho estás con la resolución de tu caso?</p>
            <select id="evalStars" style="width:100%; margin-bottom:15px;">
                <option value="5">⭐⭐⭐⭐⭐ Excelente</option>
                <option value="4">⭐⭐⭐⭐ Muy bueno</option>
                <option value="3">⭐⭐⭐ Regular</option>
                <option value="2">⭐⭐ Malo</option>
                <option value="1">⭐ Muy malo</option>
            </select>
            <label>Comentarios (Opcional)</label>
            <textarea id="evalComment" rows="3" placeholder="¿Qué podríamos mejorar?"></textarea>
            <button class="btn primary full-btn" onclick="guardarEvaluacion(${id})" style="margin-top: 15px;">Enviar Evaluación</button>
            <button class="btn outline full-btn" onclick="document.getElementById('evalModal').classList.add('hidden')" style="margin-top: 10px;">Cancelar</button>
            <p class="form-message" id="evalMsg" style="text-align:center; margin-top:10px;"></p>
          </div>
        `;
        document.body.appendChild(modal);
    }
    modal.classList.remove('hidden');
};

window.guardarEvaluacion = async (id) => {
    const stars = $('#evalStars').value;
    const comment = $('#evalComment').value;
    const msg = $('#evalMsg');
    try {
        setMessage(msg, 'Enviando...');
        await api(`/reportes/${id}/evaluar`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ satisfaccion: parseInt(stars), lecciones: comment }) });
        setMessage(msg, '¡Gracias por tu evaluación!', 'success');
        setTimeout(() => $('#evalModal').classList.add('hidden'), 1500);
    } catch (e) { setMessage(msg, e.message, 'error'); }
};

// ── CHAT ALUMNO ──
let currentChatId = null;
window.abrirChatAlumno = async (id, folio) => {
  currentChatId = id;
  let modal = $('#chatAlumnoModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'chatAlumnoModal';
    modal.className = 'modal-backdrop hidden';
    modal.innerHTML = `
      <div class="modal-box">
        <div class="modal-header-sos">
          <h3>💬 Chat de Apoyo <span id="chatFolioTitle"></span></h3>
          <button class="close-modal" onclick="document.getElementById('chatAlumnoModal').classList.add('hidden'); clearInterval(window.chatInterval);">✕</button>
        </div>
        <div id="chatAlumnoBox" class="chat-box"></div>
        <div class="chat-input-area">
          <input type="text" id="chatAlumnoInput" placeholder="Escribe un mensaje..." style="flex:1;">
          <button class="btn primary" id="btnEnviarChatAlumno">Enviar</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    $('#btnEnviarChatAlumno').addEventListener('click', async () => {
      const input = $('#chatAlumnoInput');
      if (!input.value.trim()) return;
      try {
        await api(`/chat/${currentChatId}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mensaje: input.value.trim() }) });
        input.value = ''; cargarChatAlumno();
      } catch (e) { alert(e.message); }
    });
  }
  $('#chatFolioTitle').textContent = folio;
  modal.classList.remove('hidden');
  cargarChatAlumno();
  clearInterval(window.chatInterval);
  window.chatInterval = setInterval(cargarChatAlumno, 3000);
};

async function cargarChatAlumno() {
  if (!currentChatId) return;
  try {
    const msgs = await api(`/chat/${currentChatId}`);
    const box = $('#chatAlumnoBox');
    box.innerHTML = msgs.map(m => `
      <div class="${m.remitente === 'usuario' ? 'msg-user' : 'msg-admin'}">
        <small style="font-size: 0.7rem; color: #666; display:block; margin-bottom: 4px;">${m.remitente === 'usuario' ? 'Tú' : 'Orientador'}</small>
        ${escapeHtml(m.mensaje)}
      </div>
    `).join('');
    box.scrollTop = box.scrollHeight;
  } catch (e) { console.error(e); }
}

// ── LOGIN / REGISTRO ──
$('#loginForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = $('#loginMessage');
  try {
    setMessage(msg, 'Verificando...');
    const data = await api('/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ correo: $('#loginEmail').value.trim(), password: $('#loginPassword').value }) });
    setSession(data.token, data.usuario);
    setMessage(msg, 'Bienvenido', 'success');
    setTimeout(() => window.location.reload(), 800);
  } catch (err) { setMessage(msg, err.message, 'error'); }
});

$('#registerForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = $('#registerMessage');
  const nombre = $('#regName').value.trim(); const correo = $('#regEmail').value.trim(); const password = $('#regPassword').value;
  if (!correo) return setMessage(msg, 'El correo es obligatorio.', 'error');
  if (password.length < 6) return setMessage(msg, 'Contraseña muy corta.', 'error');
  try {
    setMessage(msg, 'Creando cuenta...');
    await api('/auth/registro', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre, correo, password }) });
    const loginData = await api('/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ correo, password }) });
    setSession(loginData.token, loginData.usuario);
    setMessage(msg, 'Cuenta creada. Iniciando...', 'success');
    setTimeout(() => window.location.reload(), 800);
  } catch (err) { setMessage(msg, err.message, 'error'); }
});

$('#logoutBtn')?.addEventListener('click', () => { clearSession(); window.location.reload(); });

// ── REPORTE CON PDF ──
$('#reportForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = $('#reportMessage');
  const incidente = $('#incidente').value.trim();
  if (incidente.length < 10) return setMessage(msg, 'Escribe al menos 10 caracteres.', 'error');
  const formData = new FormData();
  formData.append('tipo', $('#tipo').value); formData.append('area', $('#area').value);
  formData.append('nivel_riesgo', $('#nivelRiesgo').value); formData.append('contacto_seguro', $('#contactoSeguro').value);
  formData.append('incidente', incidente);
  if ($('#evidencia').files[0]) formData.append('evidencia', $('#evidencia').files[0]);

  try {
    setMessage(msg, 'Enviando reporte...');
    const res = await api('/reportes', { method: 'POST', body: formData });
    setMessage(msg, `Reporte guardado. Generando comprobante PDF...`, 'success');
    const { jsPDF } = window.jspdf; const doc = new jsPDF();
    doc.setFontSize(22); doc.text("Centinela Digital - CECyTEM", 20, 30);
    doc.setFontSize(16); doc.text(`Folio: ${res.folio}`, 20, 60); doc.text(`Fecha: ${new Date().toLocaleString()}`, 20, 70);
    doc.save(`Comprobante_${res.folio}.pdf`);
    $('#reportForm').reset(); renderSessionUI();
  } catch (err) { setMessage(msg, err.message, 'error'); }
});

// ── CONSULTA Y MAPA ──
$('#lookupForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const folio = $('#folioInput').value.trim().toUpperCase();
  const res = $('#lookupResult');
  res.innerHTML = '<p class="muted">Consultando...</p>';
  try {
    const data = await api(`/reportes/folio/${encodeURIComponent(folio)}`);
    res.innerHTML = `<div class="lookup-summary"><p><strong>Folio:</strong> ${escapeHtml(data.folio)}</p><p><strong>Estado:</strong> <span class="status-pill">${escapeHtml(data.estatus)}</span></p></div>`;
  } catch (err) { res.innerHTML = `<p class="form-message error" style="color:red;">⚠️ ${escapeHtml(err.message)}</p>`; }
});

async function initMapa() {
  const mapElement = document.getElementById('map');
  if (!mapElement) return;
  const map = L.map('map').setView([19.4167, -98.9333], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
  const iconRiesgo = L.divIcon({ className: 'custom-div-icon', html: "<div style='background-color:#dc2626; width:15px; height:15px; border-radius:50%; border:2px solid white;'></div>" });
  L.marker([19.421, -98.945], { icon: iconRiesgo }).addTo(map).bindPopup("Zona de Riesgo");
}

async function cargarAliados() {
  const container = document.getElementById('aliadosGrid');
  if (!container) return;
  try {
    const aliados = await api('/aliados');
    container.innerHTML = aliados.map(a => `
      <div class="aliado-card">
        <h4>${escapeHtml(a.nombre)}</h4>
        <span class="tag">${escapeHtml(a.especialidad)}</span>
        <div class="contacto">📞 ${escapeHtml(a.contacto)}</div>
        <a href="tel:${escapeHtml(a.contacto.replace(/\s+/g, ''))}" class="btn primary" style="margin-top: 10px; width: 100%;">Llamar Ahora</a>
      </div>
    `).join('');
  } catch (e) { container.innerHTML = `<p class="muted">Error al cargar aliados.</p>`; }
}

async function cargarCatalogos() {
  try {
    const [types, areas] = await Promise.all([api('/tipos-violencia'), api('/areas')]);
    $('#tipo').innerHTML = '<option value="">Selecciona...</option>' + types.map(t => `<option value="${escapeHtml(t.nombre)}">${escapeHtml(t.nombre)}</option>`).join('');
    $('#area').innerHTML = '<option value="">Selecciona...</option>' + areas.map(a => `<option value="${escapeHtml(a.nombre)}">${escapeHtml(a.nombre)}</option>`).join('');
  } catch (e) { console.error(e); }
}

function init() {
  renderSessionUI(); initMapa(); cargarAliados(); cargarCatalogos();
  if(getUser()) setInterval(loadUserReports, 10000); // Polling para notificaciones
}
document.addEventListener('DOMContentLoaded', init);