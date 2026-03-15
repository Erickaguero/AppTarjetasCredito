import { supabase } from '../lib/supabase';

/**
 * Autentica un usuario contra la tabla USUARIO.
 * Para la demo se compara contraseña en texto plano.
 * En producción se usaría bcrypt.
 */
export async function login(nombreUsuario, contrasena) {
  const { data: usuario, error } = await supabase
    .from('usuario')
    .select('*')
    .eq('nombre_usuario', nombreUsuario)
    .eq('activo', true)
    .single();

  if (error || !usuario) {
    throw new Error('Usuario no encontrado o inactivo.');
  }

  // Demo: comparación en texto plano
  if (usuario.contrasena_hash !== contrasena) {
    throw new Error('Contraseña incorrecta.');
  }

  return {
    id_usuario: usuario.id_usuario,
    nombre_usuario: usuario.nombre_usuario,
    rol: usuario.rol,
  };
}
