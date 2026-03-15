/**
 * Servicio centralizado de enmascaramiento de datos sensibles.
 * Rol "operativo": datos enmascarados.
 * Rol "servicio_cliente": datos en claro.
 */

export function maskTelefono(telefono) {
  if (!telefono) return '';
  const clean = telefono.replace(/\D/g, '');
  const lastTwo = clean.slice(-2);
  return `****-**${lastTwo}`;
}

export function maskCorreo(correo) {
  if (!correo) return '';
  const [local, domain] = correo.split('@');
  if (!domain) return correo;
  const domainParts = domain.split('.');
  const ext = domainParts[domainParts.length - 1];
  return `${local[0]}***@***.${ext}`;
}

export function maskDireccion(direccion) {
  if (!direccion) return '';
  const last5 = direccion.slice(-5);
  const masked = '*'.repeat(Math.max(direccion.length - 5, 0));
  return `${masked}${last5}`;
}

export function maskClienteData(cliente, rol) {
  if (rol === 'servicio_cliente') {
    return cliente;
  }
  return {
    ...cliente,
    telefono: maskTelefono(cliente.telefono),
    direccion_fisica: maskDireccion(cliente.direccion_fisica),
    correo_electronico: maskCorreo(cliente.correo_electronico),
  };
}
