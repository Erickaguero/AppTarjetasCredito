import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { realizarCompra } from '../services/compraService';
import './Pages.css';

export default function Compra() {
  const [tarjetas, setTarjetas] = useState([]);
  const [idTarjeta, setIdTarjeta] = useState('');
  const [monto, setMonto] = useState('');
  const [moneda, setMoneda] = useState('USD');
  const [tipoCambio, setTipoCambio] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchTarjetas() {
      const { data } = await supabase
        .from('tarjeta_credito')
        .select('id_tarjeta, numero_tarjeta, marca, disponible_usd, cliente(nombre)')
        .order('id_tarjeta');
      setTarjetas(data || []);
    }
    fetchTarjetas();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResultado(null);
    setLoading(true);

    try {
      const result = await realizarCompra({
        idTarjeta: Number(idTarjeta),
        monto: Number(monto),
        moneda,
        tipoCambio: tipoCambio ? Number(tipoCambio) : null,
      });
      setResultado(result);
      setMonto('');
      setTipoCambio('');
      // Refresh tarjetas
      const { data } = await supabase
        .from('tarjeta_credito')
        .select('id_tarjeta, numero_tarjeta, marca, disponible_usd, cliente(nombre)')
        .order('id_tarjeta');
      setTarjetas(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Realizar Compra</h1>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          {error && <div className="alert-error">{error}</div>}
          {resultado && (
            <div className="alert-success">
              <strong>Compra realizada con éxito</strong>
              <p>Monto: {resultado.monto} {resultado.moneda}</p>
              <p>Equivalente USD: ${resultado.montoUSD}</p>
              <p>Nuevo disponible: ${resultado.nuevoDisponible}</p>
            </div>
          )}

          <div className="form-group">
            <label>Tarjeta</label>
            <select
              value={idTarjeta}
              onChange={(e) => setIdTarjeta(e.target.value)}
              required
            >
              <option value="">Seleccione una tarjeta</option>
              {tarjetas.map((t) => (
                <option key={t.id_tarjeta} value={t.id_tarjeta}>
                  {t.numero_tarjeta} ({t.marca}) - {t.cliente?.nombre} - Disp: ${t.disponible_usd}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Monto</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                placeholder="0.00"
                required
              />
            </div>
            <div className="form-group">
              <label>Moneda</label>
              <select value={moneda} onChange={(e) => setMoneda(e.target.value)}>
                <option value="USD">USD</option>
                <option value="LOCAL">LOCAL</option>
              </select>
            </div>
          </div>

          {moneda === 'LOCAL' && (
            <div className="form-group">
              <label>Tipo de Cambio (1 USD = ? LOCAL)</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={tipoCambio}
                onChange={(e) => setTipoCambio(e.target.value)}
                placeholder="Ej: 36.50"
                required
              />
            </div>
          )}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Procesando...' : 'Realizar Compra'}
          </button>
        </form>
      </div>
    </div>
  );
}
