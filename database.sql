-- ============================================
-- Script SQL para Supabase
-- Sistema de Gestión de Clientes con Tarjetas
-- ============================================

-- Tabla: CLIENTE
CREATE TABLE cliente (
  id_cliente SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  numero_identificacion VARCHAR(20) UNIQUE NOT NULL,
  pais_nacimiento VARCHAR(60) NOT NULL,
  telefono VARCHAR(20),
  direccion_fisica VARCHAR(200),
  correo_electronico VARCHAR(100)
);

-- Tabla: TARJETA_CREDITO
CREATE TABLE tarjeta_credito (
  id_tarjeta SERIAL PRIMARY KEY,
  id_cliente INT NOT NULL REFERENCES cliente(id_cliente),
  marca VARCHAR(20) NOT NULL CHECK (marca IN ('Visa', 'MasterCard', 'American Express')),
  numero_tarjeta VARCHAR(19) UNIQUE NOT NULL,
  fecha_vencimiento DATE NOT NULL,
  limite_credito_usd DECIMAL(12,2) NOT NULL,
  monto_compras_local DECIMAL(12,2) DEFAULT 0.00,
  monto_compras_dolar DECIMAL(12,2) DEFAULT 0.00,
  cantidad_compras INT DEFAULT 0,
  disponible_usd DECIMAL(12,2) NOT NULL
);

-- Tabla: TRANSACCION
CREATE TABLE transaccion (
  id_transaccion SERIAL PRIMARY KEY,
  id_tarjeta INT NOT NULL REFERENCES tarjeta_credito(id_tarjeta),
  fecha_transaccion TIMESTAMP NOT NULL DEFAULT NOW(),
  monto DECIMAL(12,2) NOT NULL,
  moneda VARCHAR(5) NOT NULL CHECK (moneda IN ('USD', 'LOCAL'))
);

-- Tabla: USUARIO
CREATE TABLE usuario (
  id_usuario SERIAL PRIMARY KEY,
  nombre_usuario VARCHAR(50) UNIQUE NOT NULL,
  contrasena_hash VARCHAR(255) NOT NULL,
  rol VARCHAR(20) NOT NULL CHECK (rol IN ('operativo', 'servicio_cliente')),
  activo BOOLEAN DEFAULT TRUE
);

-- ============================================
-- DATOS DE PRUEBA
-- ============================================

-- Clientes
INSERT INTO cliente (nombre, numero_identificacion, pais_nacimiento, telefono, direccion_fisica, correo_electronico) VALUES
  ('María López Hernández', '1-0456-0789', 'Costa Rica', '8845-6734', 'San José, Barrio Escalante, Calle 33, Casa 100', 'maria.lopez@gmail.com'),
  ('Carlos Rodríguez Mora', '3-0321-0654', 'Panamá', '7712-9988', 'Heredia, San Pablo, Residencial El Bosque, Casa 45', 'carlos.rodriguez@outlook.com'),
  ('Ana Sofía Vargas Chen', '9-0087-1234', 'Costa Rica', '6698-1122', 'Cartago, Tres Ríos, Condominio Valle del Sol 100', 'ana.vargas@yahoo.com');

-- Tarjetas de crédito (2 por cliente)
INSERT INTO tarjeta_credito (id_cliente, marca, numero_tarjeta, fecha_vencimiento, limite_credito_usd, monto_compras_local, monto_compras_dolar, cantidad_compras, disponible_usd) VALUES
  (1, 'Visa',             '4111-1111-1111-1111', '2027-06-30', 5000.00, 182500.00, 250.00, 3, 4250.00),
  (1, 'MasterCard',       '5500-0000-0000-0004', '2026-12-31', 8000.00, 0.00, 1200.00, 2, 6800.00),
  (2, 'American Express', '3782-822463-10005',   '2027-03-31', 10000.00, 365000.00, 500.00, 4, 8500.00),
  (2, 'Visa',             '4222-2222-2222-2222', '2026-09-30', 3000.00, 0.00, 0.00, 0, 3000.00),
  (3, 'MasterCard',       '5105-1051-0510-5100', '2027-11-30', 6000.00, 73000.00, 800.00, 3, 4800.00),
  (3, 'American Express', '3714-496353-98431',   '2026-08-31', 12000.00, 547500.00, 2000.00, 5, 8500.00);

-- Transacciones variadas
INSERT INTO transaccion (id_tarjeta, fecha_transaccion, monto, moneda) VALUES
  (1, '2025-11-15 10:30:00', 250.00, 'USD'),
  (1, '2025-12-01 14:15:00', 91250.00, 'LOCAL'),
  (1, '2026-01-10 09:45:00', 91250.00, 'LOCAL'),
  (2, '2025-10-20 16:00:00', 700.00, 'USD'),
  (2, '2025-11-05 11:30:00', 500.00, 'USD'),
  (3, '2025-09-12 08:20:00', 500.00, 'USD'),
  (3, '2025-10-03 13:45:00', 182500.00, 'LOCAL'),
  (3, '2025-11-22 10:10:00', 182500.00, 'LOCAL'),
  (3, '2025-12-15 15:30:00', 500.00, 'USD'),
  (5, '2026-01-05 09:00:00', 800.00, 'USD'),
  (5, '2026-01-20 12:30:00', 36500.00, 'LOCAL'),
  (5, '2026-02-01 17:45:00', 36500.00, 'LOCAL'),
  (6, '2025-08-10 10:00:00', 2000.00, 'USD'),
  (6, '2025-09-15 14:20:00', 182500.00, 'LOCAL'),
  (6, '2025-10-25 11:15:00', 182500.00, 'LOCAL'),
  (6, '2025-11-30 16:40:00', 182500.00, 'LOCAL'),
  (6, '2025-12-20 09:50:00', 1500.00, 'USD');

-- Usuarios (contraseña en texto plano para demo; en producción usar bcrypt)
INSERT INTO usuario (nombre_usuario, contrasena_hash, rol) VALUES
  ('operador1', 'password123', 'operativo'),
  ('atencion1', 'password123', 'servicio_cliente');

-- ============================================
-- Habilitar RLS (Row Level Security) - opcional para demo
-- Para que las tablas sean accesibles con la anon key:
-- ============================================
ALTER TABLE cliente ENABLE ROW LEVEL SECURITY;
ALTER TABLE tarjeta_credito ENABLE ROW LEVEL SECURITY;
ALTER TABLE transaccion ENABLE ROW LEVEL SECURITY;
ALTER TABLE usuario ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all for anon" ON cliente FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for anon" ON tarjeta_credito FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for anon" ON transaccion FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for anon" ON usuario FOR ALL USING (true) WITH CHECK (true);
