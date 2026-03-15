import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { consultarSaldo } from '../services/saldoService';
import './Pages.css';

export default function Saldo() {
  const [tarjetas, setTarjetas] = useState([]);
  const [idTarjeta, setIdTarjeta] = useState('');
  const [saldo, setSaldo] = useState(null);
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
    setSaldo(null);
    setLoading(true);

    try {
      const data = await consultarSaldo(Number(idTarjeta));
      setSaldo(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Consultar Saldo</h1>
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

      {saldo && (
        <div className="saldo-card">
          <div className="saldo-header">
            <span className="saldo-marca">{saldo.marca}</span>
            <span className="saldo-numero">{saldo.numero_tarjeta}</span>
          </div>
          <div className="saldo-grid">
            <div className="saldo-item">
              <span className="saldo-label">Límite de Crédito</span>
              <span className="saldo-value">${saldo.limite_credito_usd}</span>
            </div>
            <div className="saldo-item">
              <span className="saldo-label">Disponible</span>
              <span className="saldo-value highlight-green">${saldo.disponible_usd}</span>
            </div>
            <div className="saldo-item">
              <span className="saldo-label">Saldo Adeudado</span>
              <span className="saldo-value highlight-red">${saldo.saldo_adeudado}</span>
            </div>
            <div className="saldo-item">
              <span className="saldo-label">Compras en USD</span>
              <span className="saldo-value">${saldo.monto_compras_dolar}</span>
            </div>
            <div className="saldo-item">
              <span className="saldo-label">Compras en LOCAL</span>
              <span className="saldo-value">${saldo.monto_compras_local}</span>
            </div>
            <div className="saldo-item">
              <span className="saldo-label">Cantidad de Compras</span>
              <span className="saldo-value">{saldo.cantidad_compras}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
