import { supabase } from '../lib/supabase';

/**
 * Obtiene el historial de transacciones de una tarjeta.
 */
export async function obtenerHistorial(idTarjeta) {
  const { data, error } = await supabase
    .from('transaccion')
    .select('*')
    .eq('id_tarjeta', idTarjeta)
    .order('fecha_transaccion', { ascending: false });

  if (error) {
    throw new Error('Error al obtener historial: ' + error.message);
  }

  const total = data.reduce((sum, tx) => sum + Number(tx.monto), 0);

  return {
    transacciones: data,
    totalCompras: Math.round(total * 100) / 100,
  };
}
