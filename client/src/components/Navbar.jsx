import { Link, NavLink, useNavigate } from "react-router-dom";
import { ArrowUpRight, LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">

            <Link to={isAuthenticated ? "/dashboard" : "/login"} className="brand">
              <span className="brand-mark"><ShieldCheck size={21} /></span>
              <span>secure<span className="brand-accent">desk</span></span>
            </Link>
            
            {isAuthenticated ? (
              <nav className="nav-actions">
                <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>Dashboard</NavLink>
                <NavLink to="/profile" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>Profile</NavLink>
                <div className="nav-user"><span className="avatar avatar-small">{user?.name?.charAt(0).toUpperCase()}</span><span className="nav-user-name">{user?.name?.split(" ")[0]}</span></div>
                <button className="logout-button" onClick={handleLogout}><LogOut size={16} /> <span>Log out</span></button>
              </nav>
            ) : (
              <Link className="nav-cta" to="/login">Sign in <ArrowUpRight size={16} /></Link>
            )}
      </div>
    </header>
  );
}
