import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import cors from 'cors';
import multer from 'multer';
import fs from 'fs';

// 1. Cargar variables de entorno
dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// =================================================================
// ⚙️ MIDDLEWARES
// =================================================================
app.use(cors());
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname)); 

// Crear carpeta 'uploads' si no existe
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}
app.use('/uploads', express.static(uploadDir));

// Configurar Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// =================================================================
// 🗄️ CONEXIÓN A BASE DE DATOS (AIVEN + RENDER)
// =================================================================
const dbConfig = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'defaultdb',
  ssl: { rejectUnauthorized: false }, // Obligatorio para Aiven
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

pool.getConnection()
  .then(connection => {
    console.log('✅ Conectado exitosamente a la base de datos MySQL en Aiven');
    connection.release();
  })
  .catch(err => console.error('❌ Error conectando a la BD:', err.message));

// =================================================================
// 🛣️ RUTAS DE LA API
// =================================================================

// 1. Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend Centinela Digital funcionando' });
});

// 2. Rutas para llenar los selectores del formulario
app.get('/api/tipos-violencia', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM tipos_violencia');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/areas', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM areas');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Obtener Aliados
app.get('/api/aliados', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM aliados');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Crear un Reporte (Formulario principal)
app.post('/api/reportes', upload.single('evidencia'), async (req, res) => {
  try {
    const { tipo, area, nivel_riesgo, incidente, contacto_seguro } = req.body;
    
    const folio = 'CD-' + Math.floor(100000 + Math.random() * 900000);
    
    const query = `
      INSERT INTO reportes (folio, tipo, area, nivel_riesgo, incidente, contacto_seguro, estatus) 
      VALUES (?, ?, ?, ?, ?, ?, 'Pendiente')
    `;
    const [result] = await pool.query(query, [folio, tipo, area, nivel_riesgo, incidente, contacto_seguro]);

    if (req.file) {
      const evidenciaQuery = `
        INSERT INTO evidencias (reporte_id, ruta, mimetype, nombre_original) 
        VALUES (?, ?, ?, ?)
      `;
      await pool.query(evidenciaQuery, [result.insertId, req.file.filename, req.file.mimetype, req.file.originalname]);
    }

    res.status(201).json({ success: true, message: 'Reporte creado', folio: folio });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear el reporte', details: error.message });
  }
});

// 5. Consultar Reporte por Folio
app.get('/api/reportes/:folio', async (req, res) => {
  try {
    const { folio } = req.params;
    const [rows] = await pool.query('SELECT * FROM reportes WHERE folio = ?', [folio]);
    
    if (rows.length === 0) return res.status(404).json({ error: 'Reporte no encontrado' });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 6. Crear Alerta SOS
app.post('/api/sos', async (req, res) => {
  try {
    const { latitud, longitud, mensaje } = req.body;
    const folio_sos = 'SOS-' + Date.now();
    const ubicacion = latitud && longitud ? `Lat: ${latitud}, Lng: ${longitud}` : 'No proporcionada';
    const msj = mensaje || 'Alerta de emergencia activada';

    await pool.query(
      'INSERT INTO alertas_sos (folio_sos, ubicacion, mensaje) VALUES (?, ?, ?)',
      [folio_sos, ubicacion, msj]
    );

    res.status(201).json({ success: true, message: 'Alerta SOS enviada', folio: folio_sos });
  } catch (error) {
    res.status(500).json({ error: 'Error al enviar SOS', details: error.message });
  }
});

// 7. Enviar Mensaje de Contacto
app.post('/api/contacto', async (req, res) => {
  try {
    const { nombre, correo, mensaje } = req.body;
    await pool.query(
      'INSERT INTO solicitudes_ayuda (nombre, correo, mensaje) VALUES (?, ?, ?)',
      [nombre || 'Anónimo', correo, mensaje]
    );
    res.status(201).json({ success: true, message: 'Mensaje enviado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al enviar mensaje', details: error.message });
  }
});

// =================================================================
// 🖥️ RUTA COMODÍN PARA EL FRONTEND
// =================================================================
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// =================================================================
// 🚀 INICIO DEL SERVIDOR
// =================================================================
const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`=========================================`);
  console.log(`🚀 Servidor Centinela Digital iniciado en puerto ${PORT}`);
  console.log(`=========================================`);
});