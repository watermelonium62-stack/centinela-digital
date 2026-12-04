# Centinela Digital

Aplicación web responsive con frontend HTML/CSS/JS y API REST en Node.js conectada a MariaDB de XAMPP.

## 1. Requisitos
- XAMPP con Apache y MySQL (MariaDB) iniciados.
- Node.js LTS instalado.

## 2. Preparar la base de datos
1. Abre `http://localhost/phpmyadmin`.
2. Importa `vigia_db (1) (2).sql` (base original).
3. Selecciona `vigia_db` e importa `migracion.sql`.
4. Selecciona `vigia_db` e importa `migracion_auth.sql` (NUEVO).

Los tres scripts son idempotentes: se pueden ejecutar varias veces sin romper nada.

## 3. Configurar el servidor
Crea un archivo `.env` en la raíz con:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=vigia_db
PASS_SALT=centinela_digital_2026_salt