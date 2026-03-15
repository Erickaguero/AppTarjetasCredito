# Sistema de Gestión de Tarjetas de Crédito

Bienvenido al demo interactivo del Sistema de Gestión de Clientes y Tarjetas de Crédito. Esta aplicación ha sido desarrollada como una prueba técnica y funcional para demostrar la cobertura total de los requerimientos solicitados.

## 🎯 ¿Qué hace este sistema?

Este sistema es una plataforma web que simula el entorno de servicio al cliente y operaciones de una entidad financiera. Permite gestionar clientes, revisar sus tarjetas de crédito y procesar compras, garantizando al mismo tiempo la privacidad de la información sensible.

El sistema está diseñado para cumplir al 100% con los requerimientos esperados:

### 1. Seguridad y Privacidad (Control de Roles)
El sistema incluye autenticación basada en roles para proteger la información de los clientes:
- **Rol Servicio al Cliente**: Tiene acceso completo a la información del cliente para poder brindarle asistencia adecuada.
- **Rol Operativo**: Puede procesar operaciones, pero los datos sensibles del cliente (Teléfono, Correo, Dirección) se **enmascaran** automáticamente (p.ej. `****-**34`) para proteger su privacidad.

### 2. Gestión Operativa (Fase 1)
- **Realizar Compras**: Permite registrar nuevas compras. Soporta transacciones en Dólares (USD) y Moneda Local. Si se usa moneda local, el sistema solicita automáticamente el tipo de cambio y hace la conversión para afectar correctamente el disponible en USD. Valida de forma inteligente que la tarjeta no esté vencida y tenga fondos suficientes.
- **Consultar Saldos**: Ofrece un resumen inmediato de la tarjeta, mostrando el límite de crédito, el monto disponible, el acumulado de compras por moneda, la cantidad de compras y el saldo total adeudado.
- **Historial de Transacciones**: Muestra el registro completo y detallado de todas las transacciones previas asociadas a la tarjeta consultada.

---

## 🚀 Guía Rápida: Cómo probar el sistema

Para facilitar la prueba, el sistema ya viene con **datos precargados** (clientes, tarjetas y un historial de transacciones). 

### Paso 1: Iniciar Sesión
En la pantalla de inicio, puedes probar los dos niveles de acceso:
- Para ver el sistema con **acceso total** (sin enmascaramiento):
  - **Usuario:** `atencion1`
  - **Contraseña:** `password123`
- Para probar el **enmascaramiento de datos** (rol operativo):
  - **Usuario:** `operador1`
  - **Contraseña:** `password123`

### Paso 2: Explorar los Clientes
Una vez dentro, ve a la sección de **Clientes**. Verás los perfiles de *María López*, *Carlos Rodríguez* y *Ana Sofía Vargas*. Si entraste como "operador1", notarás que sus correos, teléfonos y direcciones están ocultos por seguridad.

### Paso 3: Realizar una Compra
- Ve a la sección **Comprar**.
- Selecciona, por ejemplo, la tarjeta **Visa de Carlos (terminada en 2222)**, que tiene $3,000 disponibles.
- Intenta hacer una compra de $500 en USD (debería ser exitosa).
- Intenta hacer otra compra superando el límite (el sistema lo impedirá).
- Intenta hacer una compra en "LOCAL", el sistema te pedirá el tipo de cambio para la conversión.

### Paso 4: Revisar Saldos e Historial
- Ve a **Consultar Saldo** y selecciona la tarjeta de algún cliente para ver cómo las compras afectaron su monto disponible.
- Ve a **Historial** y selecciona la tarjeta Amex de *Ana Sofía (terminada en 8431)* para ver una lista de transacciones pasadas y cómo se registran.

---
*Este demo ha sido construido pensando en una navegación intuitiva, validaciones robustas y un cumplimiento estricto de las reglas de negocio definidas.*
