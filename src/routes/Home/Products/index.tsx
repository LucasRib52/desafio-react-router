import { NavLink, Outlet } from "react-router-dom";
import "./styles.css";

export default function Products() {
  return (
    <div className="container mb30 mt30">
      <nav className="products-subnav" aria-label="Categorias de produtos">
        <NavLink
          to="/products/computers"
          className={({ isActive }) =>
            `products-subnav-link${isActive ? " active" : ""}`
          }
        >
          Computadores
        </NavLink>
        <NavLink
          to="/products/electronics"
          className={({ isActive }) =>
            `products-subnav-link${isActive ? " active" : ""}`
          }
        >
          Eletrônicos
        </NavLink>
        <NavLink
          to="/products/books"
          className={({ isActive }) =>
            `products-subnav-link${isActive ? " active" : ""}`
          }
        >
          Livros
        </NavLink>
      </nav>
      <div className="products-content">
        <Outlet />
      </div>
    </div>
  );
}
