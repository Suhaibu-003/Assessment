import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bug, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const initials = user?.name
    ?.split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "U";

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="app-topbar">
      <div className="topbar-inner">
        <button
          type="button"
          className="btn btn-light btn-sm mobile-nav-toggle d-lg-none"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <Link className="brand-lockup me-auto me-lg-0" to="/dashboard" onClick={closeMenu}>
          <span className="brand-mark"><Bug /></span>
          <span>DevTrack</span>
        </Link>

        <div className="topbar-right">
          <div className="topbar-user">
            <span className="user-avatar" aria-hidden="true">{initials}</span>
            <span>
              <span className="user-name d-block">{user?.name || "Workspace user"}</span>
              <span className="user-role d-block">{user?.role || "Member"}</span>
            </span>
          </div>
          <button type="button" className="btn btn-light btn-sm" onClick={handleLogout}>
            <LogOut />
            <span className="topbar-logout-label">Logout</span>
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="mobile-nav">
          <nav aria-label="Main navigation">
            <Link className="sidebar-link" to="/dashboard" onClick={closeMenu}>
              Dashboard
            </Link>
            <Link className="sidebar-link" to="/bugs" onClick={closeMenu}>
              All Bugs
            </Link>
            <Link className="sidebar-link" to="/create-bug" onClick={closeMenu}>
              Create Bug
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;