import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBugs = async () => {
      try {
        const response = await API.get("/bugs");
        setBugs(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load bugs");
      } finally {
        setLoading(false);
      }
    };

    fetchBugs();
  }, []);

  const counts = [
    { title: "Total Bugs", value: bugs.length },
    { title: "Open", value: bugs.filter(b => b.status === "Open").length },
    { title: "In Progress", value: bugs.filter(b => b.status === "In Progress").length },
    { title: "Resolved", value: bugs.filter(b => b.status === "Resolved").length }
  ];

  return (
    <>
      <Navbar />

      <div className="container-fluid">
        <div className="row">
          <div className="col-md-2 p-0">
            <Sidebar />
          </div>

          <div className="col-md-10 p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h2>Dashboard</h2>
                <p className="text-secondary">Track and manage software issues.</p>
              </div>

              <Link to="/create-bug" className="btn btn-primary">
                + Create Bug
              </Link>
            </div>

            {loading ? (
              <p>Loading dashboard...</p>
            ) : error ? (
              <div className="alert alert-danger">{error}</div>
            ) : (
              <>
                <div className="row g-3 mb-4">
                  {counts.map(item => (
                    <div className="col-md-3" key={item.title}>
                      <div className="card shadow-sm border-0 p-3">
                        <p className="text-secondary mb-2">{item.title}</p>
                        <h2 className="fw-bold">{item.value}</h2>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="card shadow-sm border-0 p-3">
                  <h5 className="mb-3">Recent Bugs</h5>

                  {bugs.length === 0 ? (
                    <p>No bugs reported yet.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-hover">
                        <thead>
                          <tr>
                            <th>Title</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Reported By</th>
                          </tr>
                        </thead>

                        <tbody>
                          {bugs.slice(0, 5).map(bug => (
                            <tr key={bug._id}>
                              <td>
                                <Link to={`/bugs/${bug._id}`}>
                                  {bug.title}
                                </Link>
                              </td>
                              <td>{bug.priority}</td>
                              <td>{bug.status}</td>
                              <td>{bug.reportedBy?.name || "Unknown"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;