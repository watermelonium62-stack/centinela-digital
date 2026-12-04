-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 26-11-2026 a las 06:14:58
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `vigia_db`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `alertas_sos`
--

CREATE TABLE `alertas_sos` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) DEFAULT NULL,
  `folio_sos` varchar(30) NOT NULL,
  `ubicacion` varchar(255) DEFAULT NULL,
  `mensaje` text DEFAULT NULL,
  `estatus` varchar(40) NOT NULL DEFAULT 'Activa',
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `alertas_sos`
--

INSERT INTO `alertas_sos` (`id`, `usuario_id`, `folio_sos`, `ubicacion`, `mensaje`, `estatus`, `fecha`) VALUES
(1, 1, 'SOS-MWEE2EUN-Z7I9', 'Permiso de ubicación no otorgado', 'Ayuda por favor', 'Activa', '2026-11-13 02:59:58'),
(2, 2, 'SOS-MWEFOVQD-9O1Q', 'Permiso denegado', 'Hola tengo problemas', 'Activa', '2026-11-13 03:45:26');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `aliados`
--

CREATE TABLE `aliados` (
  `id` int(11) NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `especialidad` varchar(100) NOT NULL,
  `contacto` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `aliados`
--

INSERT INTO `aliados` (`id`, `nombre`, `especialidad`, `contacto`, `descripcion`) VALUES
(1, 'Centro de Justicia para las Mujeres', 'Legal y Psicológico', '55 1234 5678', 'Asesoría jurídica gratuita y acompañamiento psicológico en Chimalhuacán.'),
(2, 'Línea de Apoyo \"No Estás Sola\"', 'Psicológico', '800 911 2000', 'Atención telefónica 24/7 en crisis emocionales.'),
(3, 'Centro de Justicia para las Mujeres', 'Legal y Psicológico', '555-123-4567', 'Atención integral a mujeres víctimas de violencia.'),
(4, 'Línea de la Vida', 'Apoyo Emocional', '800-911-2000', 'Atención en crisis y orientación psicológica 24/7.'),
(5, 'Policía Cibernética', 'Violencia Digital', '555-987-6543', 'Atención a delitos cometidos en medios digitales.'),
(6, 'Línea de la Vida', 'Apoyo Emocional', '800-911-2000', 'Atención 24/7'),
(7, 'Centro de Justicia', 'Legal', '555-123-4567', 'Atención a mujeres'),
(8, 'Línea de la Vida', 'Apoyo Emocional', '800-911-2000', 'Atención 24/7'),
(9, 'Centro de Justicia', 'Legal', '555-123-4567', 'Atención a mujeres'),
(10, 'Policía Cibernética', 'Ciberacoso', '555-987-6543', 'Reporte de delitos digitales');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `areas`
--

CREATE TABLE `areas` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `areas`
--

INSERT INTO `areas` (`id`, `nombre`) VALUES
(1, 'Escolar'),
(2, 'Familiar'),
(3, 'Comunidad'),
(4, 'Redes sociales'),
(5, 'Escolar'),
(6, 'Familiar'),
(7, 'Comunidad'),
(8, 'Redes sociales');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `avances`
--

CREATE TABLE `avances` (
  `id` int(11) NOT NULL,
  `caso_id` int(11) NOT NULL,
  `comentario` text NOT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `casos`
--

CREATE TABLE `casos` (
  `id` int(11) NOT NULL,
  `reporte_id` int(11) NOT NULL,
  `responsable` varchar(100) NOT NULL,
  `estatus` varchar(50) DEFAULT 'Abierto'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cierres`
--

CREATE TABLE `cierres` (
  `id` int(11) NOT NULL,
  `caso_id` int(11) NOT NULL,
  `satisfaccion` int(11) NOT NULL,
  `lecciones` text DEFAULT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `comentarios_reportes`
--

CREATE TABLE `comentarios_reportes` (
  `id` int(11) NOT NULL,
  `reporte_id` int(11) NOT NULL,
  `comentario` text NOT NULL,
  `autor` varchar(100) NOT NULL DEFAULT 'Equipo de atención',
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `derivaciones`
--

CREATE TABLE `derivaciones` (
  `id` int(11) NOT NULL,
  `reporte_id` int(11) NOT NULL,
  `aliado_id` int(11) NOT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `evidencias`
--

CREATE TABLE `evidencias` (
  `id` int(11) NOT NULL,
  `caso_id` int(11) DEFAULT NULL,
  `reporte_id` int(11) DEFAULT NULL,
  `ruta` varchar(255) NOT NULL,
  `tipo` varchar(50) DEFAULT NULL,
  `nombre_original` varchar(255) DEFAULT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp(),
  `mimetype` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `evidencias`
--

INSERT INTO `evidencias` (`id`, `caso_id`, `reporte_id`, `ruta`, `tipo`, `nombre_original`, `fecha`, `mimetype`) VALUES
(1, NULL, 3, '1794538725414-234466173-wp16122960-re9-wallpapers.jpg', 'image/jpeg', 'wp16122960-re9-wallpapers.jpg', '2026-11-13 02:58:45', NULL),
(2, NULL, 6, '1794541707966-339667200.jpg', NULL, 'Wallpaper.jpg', '2026-11-13 03:48:27', 'image/jpeg'),
(3, NULL, 7, '1794541980173-772704862.jpg', NULL, 'doctor-doom-3840x2160-26922.jpg', '2026-11-13 03:53:00', 'image/jpeg'),
(4, NULL, 8, '1794594097075-210955153.pdf', NULL, 'MANUAL DE TRABAJO  INGLES III 2025-2026.pdf', '2026-11-13 18:21:37', 'application/pdf'),
(5, NULL, 9, '1794612000702-161099975.pdf', NULL, 'Comprobante_CD-000008.pdf', '2026-11-13 23:20:00', 'application/pdf'),
(6, NULL, 10, '1795137930078-300262417.jpg', NULL, 'HTe33iHW8AA0yxt.jpg', '2026-11-20 01:25:30', 'image/jpeg');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `faqs`
--

CREATE TABLE `faqs` (
  `id` int(11) NOT NULL,
  `pregunta` varchar(255) NOT NULL,
  `respuesta` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `faqs`
--

INSERT INTO `faqs` (`id`, `pregunta`, `respuesta`) VALUES
(1, '¿Qué sucede después de enviar un reporte?', 'El equipo responsable revisará la información y actualizará el estado del folio.'),
(2, '¿Cómo consulto mi reporte?', 'Usa el folio que aparece al enviar el reporte en la sección Consultar folio.');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `mensajes`
--

CREATE TABLE `mensajes` (
  `id` int(11) NOT NULL,
  `caso_id` int(11) NOT NULL,
  `remitente` varchar(100) NOT NULL,
  `mensaje` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `mensajes_chat`
--

CREATE TABLE `mensajes_chat` (
  `id` int(11) NOT NULL,
  `reporte_id` int(11) NOT NULL,
  `remitente` varchar(20) NOT NULL,
  `mensaje` text NOT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `notificaciones`
--

CREATE TABLE `notificaciones` (
  `id` int(11) NOT NULL,
  `reporte_id` int(11) NOT NULL,
  `mensaje` varchar(255) NOT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `recursos_orientacion`
--

CREATE TABLE `recursos_orientacion` (
  `id` int(11) NOT NULL,
  `titulo` varchar(160) NOT NULL,
  `descripcion` text NOT NULL,
  `contacto` varchar(160) DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reportes`
--

CREATE TABLE `reportes` (
  `id` int(11) NOT NULL,
  `folio` varchar(30) NOT NULL,
  `incidente` text NOT NULL,
  `tipo` varchar(80) DEFAULT NULL,
  `area` varchar(120) DEFAULT NULL,
  `estatus` varchar(40) NOT NULL DEFAULT 'Recibido',
  `fecha` timestamp NOT NULL DEFAULT current_timestamp(),
  `usuario_id` int(11) DEFAULT NULL,
  `nivel_riesgo` varchar(20) NOT NULL DEFAULT 'Medio',
  `contacto_seguro` varchar(150) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `reportes`
--

INSERT INTO `reportes` (`id`, `folio`, `incidente`, `tipo`, `area`, `estatus`, `fecha`, `usuario_id`, `nivel_riesgo`, `contacto_seguro`) VALUES
(1, 'CD-84169986-0319', 'Hola fue violentada en mi trabajo', 'psicologica', 'Orientación', 'Recibido', '2026-11-03 05:36:09', NULL, 'Medio', NULL),
(2, 'CD-84891041-C5D1', 'Hola, He recibido acoso laboral', NULL, NULL, 'Recibido', '2026-11-03 05:48:11', NULL, 'Medio', NULL),
(3, 'CD-000003', 'casccxzczxc', 'Violencia física', 'Tutoría', 'Recibido', '2026-11-13 02:58:45', 1, 'Alto', '57 12838213'),
(6, 'CD-000006', 'Hola prueba1', 'Acoso', 'Tutoría', 'Recibido', '2026-11-13 03:48:27', 2, 'Alto', '57 12838213'),
(7, 'CD-000007', 'Ayudame Adrian por favor', 'Acoso', 'Tutoría', 'Recibido', '2026-11-13 03:53:00', 3, 'Alto', '567912883'),
(8, 'CD-000008', 'Hola problemas familiares', 'Acoso', 'Tutoría', 'Recibido', '2026-11-13 18:21:37', 4, 'Alto', '5781923821'),
(9, 'CD-000009', 'Hola, Mi compañero Adrian Garcia Herrera me acoso en el trabajo', 'Violencia física', 'Tutoría', 'Recibido', '2026-11-13 23:20:00', 5, 'Alto', '56 1812391239'),
(10, 'CD-000010', 'Hola Pruea1', 'Violencia física', 'Tutoría', 'Recibido', '2026-11-20 01:25:30', 6, 'Medio', '57 1247 12389'),
(11, 'CD-000011', 'Pruebas de conectividad BD', 'Violencia física', 'Orientación', 'Recibido', '2026-11-20 04:34:30', 7, 'Alto', '129381234');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `riesgos`
--

CREATE TABLE `riesgos` (
  `id` int(11) NOT NULL,
  `reporte_id` int(11) NOT NULL,
  `nivel` varchar(50) NOT NULL,
  `prioridad` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `riesgos`
--

INSERT INTO `riesgos` (`id`, `reporte_id`, `nivel`, `prioridad`) VALUES
(1, 3, 'Alto', 1),
(4, 6, 'Alto', 1),
(5, 7, 'Alto', 1),
(6, 8, 'Alto', 1),
(7, 9, 'Alto', 1),
(8, 10, 'Medio', 2),
(9, 11, 'Alto', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `solicitudes_ayuda`
--

CREATE TABLE `solicitudes_ayuda` (
  `id` int(11) NOT NULL,
  `nombre` varchar(120) DEFAULT NULL,
  `correo` varchar(150) DEFAULT NULL,
  `mensaje` text NOT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `solicitudes_ayuda`
--

INSERT INTO `solicitudes_ayuda` (`id`, `nombre`, `correo`, `mensaje`, `fecha`) VALUES
(1, 'Diego', 'Dg@gmail.com', 'Hola buenas tardes', '2026-11-03 05:37:25'),
(2, 'Dg gomez', 'Adrian@gmail.com', 'Tengo problemas en mi ejecucion de la aplicacion en mi dispositivo Alcatel', '2026-11-03 05:49:28'),
(3, 'czxczxc', 'Dg@gmail.com', 'HOla adrian salvame', '2026-11-13 03:59:13'),
(4, 'ALEJANDRA LOPEZ ORTIZ', 'alortiz253@gmail.com', 'HOla MUY BUENAS TARDES', '2026-11-13 23:13:50'),
(5, 'Hola', 'naho@gmail.com', 'Hola he sentido una prueba1', '2026-11-20 01:25:53'),
(6, 'Adrian', 'dg@gmail.com', 'Hola busco ayuda personal', '2026-11-20 04:35:54');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tipos_violencia`
--

CREATE TABLE `tipos_violencia` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `tipos_violencia`
--

INSERT INTO `tipos_violencia` (`id`, `nombre`) VALUES
(1, 'Acoso escolar'),
(2, 'Violencia física'),
(3, 'Violencia psicológica'),
(4, 'Acoso sexual'),
(5, 'Ciberacoso'),
(6, 'Violencia familiar'),
(7, 'Acoso escolar'),
(8, 'Violencia física'),
(9, 'Violencia psicológica'),
(10, 'Acoso sexual'),
(11, 'Ciberacoso'),
(12, 'Violencia familiar');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `clave` varchar(100) NOT NULL,
  `rol` varchar(40) NOT NULL DEFAULT 'alumno',
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `correo`, `clave`, `rol`, `activo`, `password`) VALUES
(1, 'JUAN JOSE RODRIGUEZ ZAMORA', 'watermelonium62@gmail.com', 'e96eef0f0b50612d5f492806916525fa0c83c4e0e603c68fe0895a7b1aa63d37', 'alumno', 1, ''),
(2, 'ALEJANDRA LOPEZ ORTIZ', 'alortiz253@gmail.com', '$2a$10$AgjwbuKjvVWIxpT/6w08weVNx8meGNJ3q48UpNXw30AOrCzt0p886', 'alumno', 1, ''),
(3, 'Diego Geobani', 'diego@gmail.com', '$2a$10$NMHMV085nCJF1T1sFlKScuAbY6fJC32rX5939iJDUZ7BkcS6GFEgy', 'alumno', 1, ''),
(4, 'Adrian', 'adr@gmail.com', '$2a$10$jNjM5dos/23ddOeF1FV9EergpUaoNVvoaXvorz5Syf5LmunJVBaLm', 'alumno', 1, ''),
(5, 'DIego gomez Briones', 'dg1@gmail.com', '$2a$10$bPSGRKuL8yV4Qix90FAuWOlHZyulNL/lhfVlFky4BczkXjpYZjNmy', 'alumno', 1, ''),
(6, 'Nahomi', 'naho@gmail.com', '$2a$10$CLbgVf49Gk8xhYo4ap3lzOnaNdjPDcGpUMyk8YIPBqdu7oCvjM4gO', 'alumno', 1, ''),
(7, 'DiegoG', 'dg@gmail.com', '$2a$10$eWCVPZ0ToirsSCaiZAtvxe1InTMmd36qR4aDj/1JrZ3Ve3XzwXTL2', 'alumno', 1, ''),
(8, 'Diego Geobani', 'dgi@gmail.com', '', 'alumno', 1, '$2a$10$NiQASjcDOZG20lF9ueIlDeyLBJFhuO7LrsMycW/A7YXJ16mlllc3S'),
(9, 'Diego1', 'Prueba32@gmail.com', '', 'alumno', 1, '$2a$10$gZPTdMYV7IOvgBWCJgWGA.sf4v9kyZRfrprBtP3P8uEbuBkUVumdi');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `alertas_sos`
--
ALTER TABLE `alertas_sos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_sos_folio` (`folio_sos`),
  ADD KEY `fk_sos_usuario` (`usuario_id`);

--
-- Indices de la tabla `aliados`
--
ALTER TABLE `aliados`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `areas`
--
ALTER TABLE `areas`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `avances`
--
ALTER TABLE `avances`
  ADD PRIMARY KEY (`id`),
  ADD KEY `caso_id` (`caso_id`);

--
-- Indices de la tabla `casos`
--
ALTER TABLE `casos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `reporte_id` (`reporte_id`);

--
-- Indices de la tabla `cierres`
--
ALTER TABLE `cierres`
  ADD PRIMARY KEY (`id`),
  ADD KEY `caso_id` (`caso_id`);

--
-- Indices de la tabla `comentarios_reportes`
--
ALTER TABLE `comentarios_reportes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_comentarios_reporte_fecha` (`reporte_id`,`fecha`);

--
-- Indices de la tabla `derivaciones`
--
ALTER TABLE `derivaciones`
  ADD PRIMARY KEY (`id`),
  ADD KEY `reporte_id` (`reporte_id`),
  ADD KEY `aliado_id` (`aliado_id`);

--
-- Indices de la tabla `evidencias`
--
ALTER TABLE `evidencias`
  ADD PRIMARY KEY (`id`),
  ADD KEY `caso_id` (`caso_id`),
  ADD KEY `idx_evidencias_reporte` (`reporte_id`);

--
-- Indices de la tabla `faqs`
--
ALTER TABLE `faqs`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `mensajes`
--
ALTER TABLE `mensajes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `caso_id` (`caso_id`);

--
-- Indices de la tabla `mensajes_chat`
--
ALTER TABLE `mensajes_chat`
  ADD PRIMARY KEY (`id`),
  ADD KEY `reporte_id` (`reporte_id`);

--
-- Indices de la tabla `notificaciones`
--
ALTER TABLE `notificaciones`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_notificaciones_reporte` (`reporte_id`);

--
-- Indices de la tabla `recursos_orientacion`
--
ALTER TABLE `recursos_orientacion`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `reportes`
--
ALTER TABLE `reportes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_reportes_folio` (`folio`),
  ADD KEY `idx_reportes_estatus` (`estatus`),
  ADD KEY `idx_reportes_fecha` (`fecha`),
  ADD KEY `idx_reportes_tipo` (`tipo`),
  ADD KEY `idx_reportes_usuario` (`usuario_id`);

--
-- Indices de la tabla `riesgos`
--
ALTER TABLE `riesgos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `reporte_id` (`reporte_id`);

--
-- Indices de la tabla `solicitudes_ayuda`
--
ALTER TABLE `solicitudes_ayuda`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `tipos_violencia`
--
ALTER TABLE `tipos_violencia`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `correo` (`correo`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `alertas_sos`
--
ALTER TABLE `alertas_sos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `aliados`
--
ALTER TABLE `aliados`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `areas`
--
ALTER TABLE `areas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `avances`
--
ALTER TABLE `avances`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `casos`
--
ALTER TABLE `casos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `cierres`
--
ALTER TABLE `cierres`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `comentarios_reportes`
--
ALTER TABLE `comentarios_reportes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `derivaciones`
--
ALTER TABLE `derivaciones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `evidencias`
--
ALTER TABLE `evidencias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `faqs`
--
ALTER TABLE `faqs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `mensajes`
--
ALTER TABLE `mensajes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `mensajes_chat`
--
ALTER TABLE `mensajes_chat`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `notificaciones`
--
ALTER TABLE `notificaciones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `recursos_orientacion`
--
ALTER TABLE `recursos_orientacion`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `reportes`
--
ALTER TABLE `reportes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `riesgos`
--
ALTER TABLE `riesgos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT de la tabla `solicitudes_ayuda`
--
ALTER TABLE `solicitudes_ayuda`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `tipos_violencia`
--
ALTER TABLE `tipos_violencia`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `alertas_sos`
--
ALTER TABLE `alertas_sos`
  ADD CONSTRAINT `fk_sos_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL;

--
-- Filtros para la tabla `avances`
--
ALTER TABLE `avances`
  ADD CONSTRAINT `fk_avance_caso` FOREIGN KEY (`caso_id`) REFERENCES `casos` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `casos`
--
ALTER TABLE `casos`
  ADD CONSTRAINT `fk_caso_reporte` FOREIGN KEY (`reporte_id`) REFERENCES `reportes` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `cierres`
--
ALTER TABLE `cierres`
  ADD CONSTRAINT `fk_cierre_caso` FOREIGN KEY (`caso_id`) REFERENCES `casos` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `comentarios_reportes`
--
ALTER TABLE `comentarios_reportes`
  ADD CONSTRAINT `fk_comentario_reporte` FOREIGN KEY (`reporte_id`) REFERENCES `reportes` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `derivaciones`
--
ALTER TABLE `derivaciones`
  ADD CONSTRAINT `fk_derivacion_aliado` FOREIGN KEY (`aliado_id`) REFERENCES `aliados` (`id`),
  ADD CONSTRAINT `fk_derivacion_reporte` FOREIGN KEY (`reporte_id`) REFERENCES `reportes` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `evidencias`
--
ALTER TABLE `evidencias`
  ADD CONSTRAINT `fk_evidencia_caso` FOREIGN KEY (`caso_id`) REFERENCES `casos` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_evidencia_reporte` FOREIGN KEY (`reporte_id`) REFERENCES `reportes` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `mensajes`
--
ALTER TABLE `mensajes`
  ADD CONSTRAINT `fk_mensaje_caso` FOREIGN KEY (`caso_id`) REFERENCES `casos` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `mensajes_chat`
--
ALTER TABLE `mensajes_chat`
  ADD CONSTRAINT `mensajes_chat_ibfk_1` FOREIGN KEY (`reporte_id`) REFERENCES `reportes` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `notificaciones`
--
ALTER TABLE `notificaciones`
  ADD CONSTRAINT `fk_notificacion_reporte` FOREIGN KEY (`reporte_id`) REFERENCES `reportes` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `reportes`
--
ALTER TABLE `reportes`
  ADD CONSTRAINT `fk_reporte_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL;

--
-- Filtros para la tabla `riesgos`
--
ALTER TABLE `riesgos`
  ADD CONSTRAINT `fk_riesgo_reporte` FOREIGN KEY (`reporte_id`) REFERENCES `reportes` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
