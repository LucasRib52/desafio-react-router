import { NavLink } from "react-router-dom";
import "./styles.css";
import homeIcon from "../../assets/home.png";

export default function Header() {
  return (
    <header>
      <div className="header-content-container container">
        <nav className="navbar">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive ? "menu-item menu-active" : "menu-item"
            }
          >
            Inicio
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive ? "menu-item menu-active" : "menu-item"
            }
          >
            Produtos
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "menu-item menu-active" : "menu-item"
            }
          >
            Sobre Nós
          </NavLink>

          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive ? "nav-icon nav-icon-active" : "nav-icon"
            }
          >
            <img src={homeIcon} alt="Home Icon" />
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
