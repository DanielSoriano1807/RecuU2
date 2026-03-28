import { NavLink } from "react-router-dom";

function AppNav() {
  return (
    <header className="app-nav">
      <p className="app-nav__brand">Mis tareas</p>
      <nav className="app-nav__links" aria-label="Principal">
        <NavLink className="app-nav__link" end to="/">
          Lista
        </NavLink>
        <NavLink className="app-nav__link" to="/agregar">
          Agregar
        </NavLink>
        <NavLink className="app-nav__link" to="/eliminar">
          Eliminar
        </NavLink>
        <NavLink className="app-nav__link" to="/eliminadas">
          Eliminadas
        </NavLink>
      </nav>
    </header>
  );
}

export default AppNav;
