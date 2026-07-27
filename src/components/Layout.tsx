import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          SIGT
          <small>Sistema Integrado de Gestão de Turmas</small>
        </div>
        <NavLink to="/" end>
          Dashboard
        </NavLink>
        <NavLink to="/turmas">Turmas</NavLink>
        <NavLink to="/calendario">Calendário</NavLink>
        <NavLink to="/salas">Mapa de salas</NavLink>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
