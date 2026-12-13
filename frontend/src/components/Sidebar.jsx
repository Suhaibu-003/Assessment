import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="bg-white border-end p-3" style={{ minHeight: "90vh" }}>
      <h6 className="text-secondary mb-3">MENU</h6>

      <NavLink to="/dashboard" className="d-block p-2 mb-2">
        Dashboard
      </NavLink>

      <NavLink to="/bugs" className="d-block p-2 mb-2">
        All Bugs
      </NavLink>

      <NavLink to="/create-bug" className="d-block p-2 mb-2">
        Create Bug
      </NavLink>
    </div>
  );
}

export default Sidebar;