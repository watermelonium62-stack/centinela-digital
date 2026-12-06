import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import cors from 'cors';
import multer from 'multer';
import fs from 'fs';
import bcrypt from 'bcryptjs'; // Lo dejamos importado por si luego quieres volver a usarlo
import jwt from 'jsonwebtoken';

// 1. Configuración inicial
dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(cors());
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname)); 

// Configuración de subida de archivos (Evidencias)
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
app.use('/uploads', express.static(uploadDir));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// =================================================================
// 🗄️ CONEXIÓN A BASE DE DATOS (AIVEN + SSL)
// =================================================================
const caPath = path.join(__dirname, 'ca.pem');
if (!fs.existsSync(caPath)) {
  console.error('❌ ERROR CRÍTICO: No se encontró el archivo ca.pem.');
  process.exit(1);
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'defaultdb',
  ssl: {
    ca: fs.readFileSync(caPath),
    rejectUnauthorized: true
  },
  waitForConnections: true,
  connectionLimit: 10
});

pool.getConnection()
  .then(conn => { 
    console.log('✅ Conectado exitosamente a la base de datos MySQL en Aiven'); 
    conn.release(); 
  })
  .catch(err => console.error('❌ Error conectando a la BD:', err.message));

// Middleware de Autenticación (JWT)
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);
  
  jwt.verify(token, process.env.JWT_SECRET || 'secreto_centinela', (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// =================================================================
// 🛣️ RUTAS DE LA API
// =================================================================

// --- AUTENTICACIÓN (MODO PRUEBAS: TEXTO PLANO) ---
app.post('/api/auth/registro', async (req, res) => {
  try {
    const { nombre, correo, password } = req.body;
    const [existing] = await pool.query('SELECT * FROM usuarios WHERE correo = ?', [correo]);
    if (existing.length > 0) return res.status(400).json({ error: 'El correo ya está registrado' });

    // ⚠️ MODO PRUEBAS: Guardamos la contraseña tal cual (sin bcrypt)
    // const hashedPassword = await bcrypt.hash(password, 10);
    
    await pool.query(
      'INSERT INTO usuarios (nombre, correo, password, rol) VALUES (?, ?, ?, "alumno")',
      [nombre, correo, password] // Guardamos texto plano
    );
    res.status(201).json({ success: true, message: 'Usuario registrado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { correo, password } = req.body;
    const [users] = await pool.query('SELECT * FROM usuarios WHERE correo = ?', [correo]);
    if (users.length === 0) return res.status(401).json({ error: 'Credenciales inválidas' });

    const user = users[0];
    
    // ⚠️ MODO PRUEBAS: Comparamos en texto plano
    // const validPassword = await bcrypt.compare(password, user.password);
    if (password !== user.password) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign({ id: user.id, rol: user.rol }, process.env.JWT_SECRET || 'secreto_centinela', { expiresIn: '24h' });
    res.json({ token, usuario: { id: user.id, nombre: user.nombre, correo: user.correo, rol: user.rol } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- USUARIOS (Admin) ---
app.get('/api/admin/usuarios', authenticateToken, async (req, res) => {
  if (req.user.rol !== 'admin') return res.sendStatus(403);
  try {
    // NOTA: Ahora la consulta trae la contraseña para que la veas en el panel
    const [users] = await pool.query('SELECT id, nombre, correo, rol, activo, password FROM usuarios');
    res.json(users);
  } catch (error) { res.status(500).json({ error: error.message }); }
});

app.put('/api/admin/usuarios/:id/toggle', authenticateToken, async (req, res) => {
  if (req.user.rol !== 'admin') return res.sendStatus(403);
  try {
    await pool.query('UPDATE usuarios SET activo = NOT activo WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

// --- REPORTES ---
app.post('/api/reportes', upload.single('evidencia'), async (req, res) => {
  try {
    const { tipo, area, nivel_riesgo, incidente, contacto_seguro, usuario_id } = req.body;
    const folio = 'CD-' + Math.floor(100000 + Math.random() * 900000);
    
    const [result] = await pool.query(
      `INSERT INTO reportes (folio, tipo, area, nivel_riesgo, incidente, contacto_seguro, estatus, usuario_id) 
       VALUES (?, ?, ?, ?, ?, ?, 'Pendiente', ?)`,
      [folio, tipo, area, nivel_riesgo, incidente, contacto_seguro, usuario_id || null]
    );

    if (req.file) {
      await pool.query(
        'INSERT INTO evidencias (reporte_id, ruta, mimetype, nombre_original) VALUES (?, ?, ?, ?)',
        [result.insertId, req.file.filename, req.file.mimetype, req.file.originalname]
      );
    }
    res.status(201).json({ success: true, folio });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/reportes/folio/:folio', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM reportes WHERE folio = ?', [req.params.folio]);
    if (rows.length === 0) return res.status(404).json({ error: 'Reporte no encontrado' });
    res.json(rows[0]);
  } catch (error) { res.status(500).json({ error: error.message }); }
});

app.get('/api/reportes/usuario', authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM reportes WHERE usuario_id = ?', [req.user.id]);
    res.json(rows);
  } catch (error) { res.status(500).json({ error: error.message }); }
});

// --- ADMIN REPORTES ---
app.get('/api/admin/reportes', authenticateToken, async (req, res) => {
  if (req.user.rol !== 'admin') return res.sendStatus(403);
  try {
    const [rows] = await pool.query(`
      SELECT r.*, u.nombre as alumno_nombre 
      FROM reportes r LEFT JOIN usuarios u ON r.usuario_id = u.id 
      ORDER BY r.fecha DESC
    `);
    res.json(rows);
  } catch (error) { res.status(500).json({ error: error.message }); }
});

app.put('/api/admin/reportes/:id', authenticateToken, async (req, res) => {
  if (req.user.rol !== 'admin') return res.sendStatus(403);
  try {
    const { estatus, seguimiento } = req.body;
    await pool.query('UPDATE reportes SET estatus = ? WHERE id = ?', [estatus, req.params.id]);
    if (seguimiento) {
      await pool.query('INSERT INTO comentarios_reportes (reporte_id, comentario, autor) VALUES (?, ?, ?)', [req.params.id, seguimiento, 'Admin']);
    }
    res.json({ success: true });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

// --- CHAT ---
app.get('/api/chat/:reporte_id', authenticateToken, async (req, res) => {
  try {
    const [msgs] = await pool.query('SELECT * FROM mensajes_chat WHERE reporte_id = ? ORDER BY fecha ASC', [req.params.reporte_id]);
    res.json(msgs);
  } catch (error) { res.status(500).json({ error: error.message }); }
});

app.post('/api/chat/:reporte_id', authenticateToken, async (req, res) => {
  try {
    const { mensaje } = req.body;
    const remitente = req.user.rol === 'admin' ? 'orientador' : 'usuario';
    await pool.query('INSERT INTO mensajes_chat (reporte_id, remitente, mensaje) VALUES (?, ?, ?)', [req.params.reporte_id, remitente, mensaje]);
    res.json({ success: true });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

// --- SOS Y CONTACTO ---
app.post('/api/sos', async (req, res) => {
  try {
    const { latitud, longitud, mensaje } = req.body;
    const folio_sos = 'SOS-' + Date.now();
    const ubicacion = latitud && longitud ? `Lat: ${latitud}, Lng: ${longitud}` : 'No proporcionada';
    await pool.query('INSERT INTO alertas_sos (folio_sos, ubicacion, mensaje) VALUES (?, ?, ?)', [folio_sos, ubicacion, mensaje || 'SOS']);
    res.status(201).json({ success: true, folio: folio_sos });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

app.post('/api/contacto', async (req, res) => {
  try {
    const { nombre, correo, mensaje } = req.body;
    await pool.query('INSERT INTO solicitudes_ayuda (nombre, correo, mensaje) VALUES (?, ?, ?)', [nombre || 'Anónimo', correo, mensaje]);
    res.status(201).json({ success: true });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

// --- ALIADOS, TIPOS Y ÁREAS ---
app.get('/api/aliados', async (req, res) => {
  try { const [rows] = await pool.query('SELECT * FROM aliados'); res.json(rows); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/tipos-violencia', async (req, res) => {
  try { const [rows] = await pool.query('SELECT * FROM tipos_violencia'); res.json(rows); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/areas', async (req, res) => {
  try { const [rows] = await pool.query('SELECT * FROM areas'); res.json(rows); } catch (e) { res.status(500).json({ error: e.message }); }
});

// --- FRONTEND ---
app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, 'admin.html')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

// Inicio del Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`=========================================`);
  console.log(`🚀 Servidor Centinela Digital en puerto ${PORT} (Modo Pruebas)`);
  console.log(`=========================================`);
});
