import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { obtenerHistorial } from '../services/historialService';
import './Pages.css';

export default function Historial() {
  const [tarjetas, setTarjetas] = useState([]);
  const [idTarjeta, setIdTarjeta] = useState('');
  const [historial, setHistorial] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchTarjetas() {
      const { data } = await supabase
        .from('tarjeta_credito')
        .select('id_tarjeta, numero_tarjeta, marca, cliente(nombre)')
        .order('id_tarjeta');
      setTarjetas(data || []);
    }
    fetchTarjetas();
  }, []);

  const handleConsultar = async () => {
    if (!idTarjeta) return;
    setError('');
    setHistorial(null);
    setLoading(true);

    try {
      const data = await obtenerHistorial(Number(idTarjeta));
      setHistorial(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatFecha = (fecha) => {
    return new Date(fecha).toLocaleString('es-CR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatMonto = (monto) => {
    return Number(monto).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Historial de Transacciones</h1>
      </div>

      <div className="form-card">
        <div className="form-group">
          <label>Seleccione una tarjeta</label>
          <select
            value={idTarjeta}
            onChange={(e) => setIdTarjeta(e.target.value)}
          >
            <option value="">Seleccione una tarjeta</option>
            {tarjetas.map((t) => (
              <option key={t.id_tarjeta} value={t.id_tarjeta}>
                {t.numero_tarjeta} ({t.marca}) - {t.cliente?.nombre}
              </option>
            ))}
          </select>
        </div>
        <button
          className="btn-primary"
          onClick={handleConsultar}
          disabled={!idTarjeta || loading}
        >
          {loading ? 'Consultando...' : 'Consultar'}
        </button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {historial && (
        <>
          {historial.transacciones.length === 0 ? (
            <div className="empty-state">
              <span className="empty-state-icon">📋</span>
              <p>No hay transacciones para esta tarjeta.</p>
            </div>
          ) : (
            <>
              <div className="transaction-list">
                {historial.transacciones.map((tx) => (
                  <div className="transaction-item" key={tx.id_transaccion}>
                    <div className="transaction-left">
                      <div className={`transaction-icon ${tx.moneda === 'USD' ? 'icon-usd' : 'icon-local'}`}>
                        {tx.moneda === 'USD' ? '$' : '¢'}
                      </div>
                      <div className="transaction-info">
                        <span className="transaction-id">Transacción #{tx.id_transaccion}</span>
                        <span className="transaction-date">{formatFecha(tx.fecha_transaccion)}</span>
                      </div>
                    </div>
                    <div className="transaction-right">
                      <span className="transaction-amount">
                        {tx.moneda === 'USD' ? '$' : '¢'}{formatMonto(tx.monto)}
                      </span>
                      <span className={`badge ${tx.moneda === 'USD' ? 'badge-usd' : 'badge-local'}`}>
                        {tx.moneda}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="total-card">
                <span>Total de Compras:</span>
                <strong>${formatMonto(historial.totalCompras)}</strong>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
