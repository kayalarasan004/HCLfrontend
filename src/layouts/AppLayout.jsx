import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";

const AppLayout = () => {
  const navigate = useNavigate();
  const { auth, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          Food Ordering App
        </Link>
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          {isAuthenticated && auth.role === "USER" ? <NavLink to="/cart">Cart ({totalItems})</NavLink> : null}
          {isAuthenticated && auth.role === "USER" ? <NavLink to="/orders">My Orders</NavLink> : null}
          {isAuthenticated && auth.role === "OWNER" ? <NavLink to="/owner">Owner Dashboard</NavLink> : null}
          {isAuthenticated && auth.role === "ADMIN" ? <NavLink to="/admin">Admin Dashboard</NavLink> : null}
          {!isAuthenticated ? <NavLink to="/login">Login</NavLink> : null}
          {!isAuthenticated ? <NavLink to="/register">Register</NavLink> : null}
        </nav>
        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <span className="welcome-text">
                {auth.name} ({auth.role})
              </span>
              <button className="button subtle-button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : null}
        </div>
      </header>
      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
