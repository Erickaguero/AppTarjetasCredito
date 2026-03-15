import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './Layout.css';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Sistema de Crédito</h2>
        </div>
        <nav className="sidebar-nav">
          <NavLink to="/clientes" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Clientes
          </NavLink>
          <NavLink to="/compra" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Realizar Compra
          </NavLink>
          <NavLink to="/saldo" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Consultar Saldo
          </NavLink>
          <NavLink to="/historial" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Historial
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <span className="user-name">{user?.nombre_usuario}</span>
            <span className="user-role">{user?.rol === 'servicio_cliente' ? 'Servicio al Cliente' : 'Operativo'}</span>
          </div>
          <button className="btn-logout" onClick={handleLogout}>
            Cerrar Sesión
          </button>
        </div>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
