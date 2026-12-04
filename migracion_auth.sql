USE vigia_db;

-- =========================================================
-- USUARIOS: campos adicionales
-- =========================================================
ALTER TABLE usuarios
  ADD COLUMN IF NOT EXISTS creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ADD COLUMN IF NOT EXISTS activo TINYINT(1) NOT NULL DEFAULT 1;

-- =========================================================
-- REPORTES: vincular a usuario + nivel de riesgo + contacto
-- =========================================================
ALTER TABLE reportes
  ADD COLUMN IF NOT EXISTS usuario_id INT(11) NULL,
  ADD COLUMN IF NOT EXISTS nivel_riesgo VARCHAR(20) NOT NULL DEFAULT 'Medio',
  ADD COLUMN IF NOT EXISTS contacto_seguro VARCHAR(150) NULL;

ALTER TABLE reportes
  ADD INDEX IF NOT EXISTS idx_reportes_usuario (usuario_id);

-- FK opcional (solo si no existe)
SET @fk_exists := (
  SELECT COUNT(*) FROM information_schema.TABLE_CONSTRAINTS
  WHERE CONSTRAINT_SCHEMA = DATABASE()
    AND TABLE_NAME = 'reportes'
    AND CONSTRAINT_NAME = 'fk_reporte_usuario'
);
SET @sql := IF(@fk_exists = 0,
  'ALTER TABLE reportes ADD CONSTRAINT fk_reporte_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL',
  'SELECT "FK ya existe" AS nota'
);
PREPARE stmt FROM @sql; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- =========================================================
-- EVIDENCIAS: asegurar columna 'ruta'
-- =========================================================
ALTER TABLE evidencias
  ADD COLUMN IF NOT EXISTS ruta VARCHAR(255) NULL;

-- =========================================================
-- TABLA SOS / EMERGENCIAS
-- =========================================================
CREATE TABLE IF NOT EXISTS alertas_sos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT(11) NULL,
  folio_sos VARCHAR(30) NOT NULL,
  ubicacion VARCHAR(255) NULL,
  mensaje TEXT NULL,
  estatus VARCHAR(40) NOT NULL DEFAULT 'Activa',
  fecha TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_sos_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
  UNIQUE KEY uq_sos_folio (folio_sos)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;