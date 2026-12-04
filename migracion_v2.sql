USE vigia_db;

-- 1. Asegurar que la columna 'rol' exista (Sintaxis compatible con MySQL puro)
SET @col_exists := (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'usuarios' AND COLUMN_NAME = 'rol');
SET @sql := IF(@col_exists = 0, 'ALTER TABLE usuarios ADD COLUMN rol VARCHAR(20) NOT NULL DEFAULT "alumno"', 'SELECT "rol ya existe"');
PREPARE stmt FROM @sql; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- 2. Asegurar que la columna 'activo' exista
SET @col_exists := (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'usuarios' AND COLUMN_NAME = 'activo');
SET @sql := IF(@col_exists = 0, 'ALTER TABLE usuarios ADD COLUMN activo TINYINT(1) NOT NULL DEFAULT 1', 'SELECT "activo ya existe"');
PREPARE stmt FROM @sql; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- 3. Tabla para chats de apoyo
CREATE TABLE IF NOT EXISTS mensajes_chat (
  id INT AUTO_INCREMENT PRIMARY KEY,
  reporte_id INT NOT NULL,
  remitente VARCHAR(20) NOT NULL, -- 'usuario' o 'orientador'
  mensaje TEXT NOT NULL,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (reporte_id) REFERENCES reportes(id) ON DELETE CASCADE
);

-- 4. Tabla de notificaciones
CREATE TABLE IF NOT EXISTS notificaciones_correo (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT,
  correo VARCHAR(150),
  asunto VARCHAR(150),
  cuerpo TEXT,
  enviado TINYINT DEFAULT 0,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);