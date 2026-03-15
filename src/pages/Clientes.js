import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { maskClienteData } from '../services/maskingService';
import './Pages.css';

const emptyForm = {
  nombre: '',
  numero_identificacion: '',
  pais_nacimiento: '',
  telefono: '',
  direccion_fisica: '',
  correo_electronico: '',
};

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const { user } = useAuth();

  const fetchClientes = async () => {
    const { data, error: err } = await supabase
      .from('cliente')
      .select('*')
      .order('id_cliente');

    if (err) {
      setError('Error al cargar clientes: ' + err.message);
    } else {
      setClientes(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchClientes();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSaving(true);

    const { error: err } = await supabase
      .from('cliente')
      .insert([form]);

    if (err) {
      setError('Error al crear cliente: ' + err.message);
    } else {
      setSuccessMsg(`Cliente "${form.nombre}" creado exitosamente.`);
      setForm(emptyForm);
      setShowForm(false);
      await fetchClientes();
    }
    setSaving(false);
  };

  const isEnmascarado = user?.rol === 'operativo';

  if (loading) return <div className="page-loading">Cargando clientes...</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Clientes</h1>
        {isEnmascarado && (
          <span className="badge-masked">[ENMASCARADO]</span>
        )}
        <button
          className="btn-primary"
          style={{ marginLeft: 'auto' }}
          onClick={() => { setShowForm(!showForm); setError(''); setSuccessMsg(''); }}
        >
          {showForm ? 'Cancelar' : '+ Nuevo Cliente'}
        </button>
      </div>

      {error && <div className="alert-error">{error}</div>}
      {successMsg && <div className="alert-success">{successMsg}</div>}

      {showForm && (
        <div className="form-card" style={{ marginBottom: 24 }}>
          <h3 style={{ margin: '0 0 16px 0', color: '#b91c1c' }}>Registrar Nuevo Cliente</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Nombre completo</label>
                <input
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Ej: Juan Pérez López"
                  required
                />
              </div>
              <div className="form-group">
                <label>Número de identificación</label>
                <input
                  name="numero_identificacion"
                  value={form.numero_identificacion}
                  onChange={handleChange}
                  placeholder="Ej: 1-0456-0789"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>País de nacimiento</label>
                <input
                  name="pais_nacimiento"
                  value={form.pais_nacimiento}
                  onChange={handleChange}
                  placeholder="Ej: Costa Rica"
                  required
                />
              </div>
              <div className="form-group">
                <label>Teléfono</label>
                <input
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  placeholder="Ej: 8845-6734"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Dirección física</label>
              <input
                name="direccion_fisica"
                value={form.direccion_fisica}
                onChange={handleChange}
                placeholder="Ej: San José, Barrio Escalante, Calle 33"
              />
            </div>
            <div className="form-group">
              <label>Correo electrónico</label>
              <input
                name="correo_electronico"
                type="email"
                value={form.correo_electronico}
                onChange={handleChange}
                placeholder="Ej: juan.perez@gmail.com"
              />
            </div>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Guardando...' : 'Guardar Cliente'}
            </button>
          </form>
        </div>
      )}

      <div className="client-list">
        {clientes.map((c) => {
          const display = maskClienteData(c, user?.rol);
          return (
            <div className="client-card" key={c.id_cliente}>
              <div className="client-card-header">
                <div className="client-avatar">
                  {c.nombre.charAt(0)}
                </div>
                <div className="client-card-title">
                  <h3>{c.nombre}</h3>
                  <span className="client-id">ID: {c.numero_identificacion}</span>
                </div>
                <span className="client-country-badge">{c.pais_nacimiento}</span>
              </div>
              <div className="client-card-body">
                <div className="client-detail">
                  <span className="client-detail-label">Teléfono</span>
                  <span className="client-detail-value">{display.telefono}</span>
                </div>
                <div className="client-detail">
                  <span className="client-detail-label">Correo</span>
                  <span className="client-detail-value">{display.correo_electronico}</span>
                </div>
                <div className="client-detail client-detail-full">
                  <span className="client-detail-label">Dirección</span>
                  <span className="client-detail-value">{display.direccion_fisica}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
