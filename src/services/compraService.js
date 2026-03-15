import { supabase } from '../lib/supabase';

/**
 * Realiza una compra con tarjeta de crédito.
 * - Valida existencia, vigencia y disponible.
 * - Si moneda es LOCAL, convierte a USD con tipoCambio.
 * - Actualiza tarjeta e inserta transacción.
 */
export async function realizarCompra({ idTarjeta, monto, moneda, tipoCambio }) {
  // 1. Obtener tarjeta
  const { data: tarjeta, error: errTarjeta } = await supabase
    .from('tarjeta_credito')
    .select('*')
    .eq('id_tarjeta', idTarjeta)
    .single();

  if (errTarjeta || !tarjeta) {
    throw new Error('Tarjeta no encontrada.');
  }

  // 2. Validar vigencia
  const hoy = new Date();
  const vencimiento = new Date(tarjeta.fecha_vencimiento);
  if (vencimiento <= hoy) {
    throw new Error('La tarjeta está vencida.');
  }

  // 3. Calcular monto en USD
  let montoUSD = monto;
  if (moneda === 'LOCAL') {
    if (!tipoCambio || tipoCambio <= 0) {
      throw new Error('Debe ingresar un tipo de cambio válido.');
    }
    montoUSD = monto / tipoCambio;
  }
  montoUSD = Math.round(montoUSD * 100) / 100;

  // 4. Validar disponible
  if (montoUSD > tarjeta.disponible_usd) {
    throw new Error(
      `Fondos insuficientes. Disponible: $${tarjeta.disponible_usd}. Monto en USD: $${montoUSD}`
    );
  }

  // 5. Actualizar tarjeta
  const updates = {
    disponible_usd: Math.round((tarjeta.disponible_usd - montoUSD) * 100) / 100,
    cantidad_compras: tarjeta.cantidad_compras + 1,
  };

  if (moneda === 'LOCAL') {
    updates.monto_compras_local = Math.round((tarjeta.monto_compras_local + monto) * 100) / 100;
  } else {
    updates.monto_compras_dolar = Math.round((tarjeta.monto_compras_dolar + monto) * 100) / 100;
  }

  const { error: errUpdate } = await supabase
    .from('tarjeta_credito')
    .update(updates)
    .eq('id_tarjeta', idTarjeta);

  if (errUpdate) {
    throw new Error('Error al actualizar la tarjeta: ' + errUpdate.message);
  }

  // 6. Insertar transacción
  const { error: errTx } = await supabase
    .from('transaccion')
    .insert({
      id_tarjeta: idTarjeta,
      monto,
      moneda,
    });

  if (errTx) {
    throw new Error('Error al registrar la transacción: ' + errTx.message);
  }

  return {
    monto,
    moneda,
    montoUSD,
    nuevoDisponible: updates.disponible_usd,
  };
}
