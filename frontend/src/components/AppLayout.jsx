import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <div className="app-layout">
        <Sidebar />
        <main className="app-main">
          <div className="page-content">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
