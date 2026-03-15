import { supabase } from '../lib/supabase';

/**
 * Consulta el saldo y resumen de una tarjeta.
 */
export async function consultarSaldo(idTarjeta) {
  const { data: tarjeta, error } = await supabase
    .from('tarjeta_credito')
    .select('*, cliente(nombre)')
    .eq('id_tarjeta', idTarjeta)
    .single();

  if (error || !tarjeta) {
    throw new Error('Tarjeta no encontrada.');
  }

  const saldoAdeudado = Math.round((tarjeta.limite_credito_usd - tarjeta.disponible_usd) * 100) / 100;

  return {
    ...tarjeta,
    saldo_adeudado: saldoAdeudado,
  };
}
