
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function BugList() {
  const [bugs, setBugs] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [error, setError] = useState("");

  const fetchBugs = async () => {
    try {
      const response = await API.get("/bugs");
      setBugs(response.data);
    } catch (err) {
      setError("Unable to load bugs");
    }
  };

  useEffect(() => {
    fetchBugs();
  }, []);

  const filteredBugs = bugs.filter((bug) =>
    bug.title.toLowerCase().includes(search.toLowerCase()) &&
    (!status || bug.status === status) &&
    (!priority || bug.priority === priority)
  );

  return (
    <>
      <Navbar />
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-2 p-0"><Sidebar /></div>
          <div className="col-md-10 p-4">
            <div className="d-flex justify-content-between mb-4">
              <h2>All Bugs</h2>
              <Link to="/create-bug" className="btn btn-primary">
                + Create Bug
              </Link>
            </div>

            <div className="row g-2 mb-3">
              <div className="col-md-4">
                <input
                  className="form-control"
                  placeholder="Search bugs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <select className="form-select" value={status}
                  onChange={(e) => setStatus(e.target.value)}>
                  <option value="">All Statuses</option>
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Testing</option>
                  <option>Resolved</option>
                </select>
              </div>
              <div className="col-md-3">
                <select className="form-select" value={priority}
                  onChange={(e) => setPriority(e.target.value)}>
                  <option value="">All Priorities</option>
                  <option>Critical</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="card border-0 shadow-sm p-3">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Priority</th>
                      <th>Status</th>
                      <th>Reported By</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBugs.map((bug) => (
                      <tr key={bug._id}>
                        <td>{bug.title}</td>
                        <td>{bug.priority}</td>
                        <td>{bug.status}</td>
                        <td>{bug.reportedBy?.name || "Unknown"}</td>
                        <td>
                          <Link to={`/bugs/${bug._id}`} className="btn btn-sm btn-outline-primary">
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredBugs.length === 0 && <p>No bugs found.</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BugList;
