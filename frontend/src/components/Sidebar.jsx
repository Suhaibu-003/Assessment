import { NavLink } from "react-router-dom";
import { Bug, CirclePlus, LayoutDashboard, ListChecks } from "lucide-react";

function Sidebar() {
  return (
    <aside className="app-sidebar">
      <p className="sidebar-caption">Workspace</p>
      <nav aria-label="Workspace navigation">
        <NavLink to="/dashboard" className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}>
          <LayoutDashboard />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/bugs" className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}>
          <ListChecks />
          <span>All Bugs</span>
        </NavLink>
        <NavLink to="/create-bug" className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}>
          <CirclePlus />
          <span>Create Bug</span>
        </NavLink>
      </nav>
      <div className="sidebar-bottom">
        <Bug size={15} className="me-1" />
        Software issue tracking
      </div>
    </aside>
  );
}

export default Sidebar;