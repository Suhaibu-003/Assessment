import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bug, Plus, Search, SlidersHorizontal } from "lucide-react";
import API from "../services/api";
import AppLayout from "../components/AppLayout";
import EmptyState from "../components/EmptyState";
import { PriorityBadge, StatusBadge } from "../components/BugBadges";

function BugList() {
  const [bugs, setBugs] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    API.get("/bugs")
      .then((response) => {
        if (active) setBugs(response.data);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || "Unable to load bugs");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredBugs = bugs.filter((bug) =>
    bug.title.toLowerCase().includes(search.toLowerCase()) &&
    (!status || bug.status === status) &&
    (!priority || bug.priority === priority)
  );

  return (
    <AppLayout>
      <div className="page-heading">
        <div>
          <div className="eyebrow">Issue tracker</div>
          <h1>All issues</h1>
          <p>Search, filter and review reported software issues.</p>
        </div>
        <Link to="/create-bug" className="btn btn-primary">
          <Plus /> Create issue
        </Link>
      </div>

      {error && <div className="alert alert-danger mb-3" role="alert">{error}</div>}

      <section className="section-card">
        <div className="section-card-body">
          <div className="row g-2 align-items-end">
            <div className="col-12 col-lg-6">
              <label className="form-label" htmlFor="bug-search">Search issues</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0" aria-hidden="true">
                  <Search size={17} className="text-secondary" />
                </span>
                <input
                  id="bug-search"
                  className="form-control border-start-0 ps-0"
                  placeholder="Search by issue title..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <label className="form-label" htmlFor="status-filter">Status</label>
              <select id="status-filter" className="form-select" value={status}
                onChange={(e) => setStatus(e.target.value)}>
                <option value="">All statuses</option>
                <option>Open</option>
                <option>In Progress</option>
                <option>Testing</option>
                <option>Resolved</option>
              </select>
            </div>
            <div className="col-6 col-lg-3">
              <label className="form-label" htmlFor="priority-filter">Priority</label>
              <select id="priority-filter" className="form-select" value={priority}
                onChange={(e) => setPriority(e.target.value)}>
                <option value="">All priorities</option>
                <option>Critical</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="loader-row" role="status">
            <span className="spinner-border" aria-hidden="true" />
            Loading issues...
          </div>
        ) : error ? null : filteredBugs.length === 0 ? (
          <EmptyState
            icon={search || status || priority ? SlidersHorizontal : Bug}
            title={search || status || priority ? "No matching issues" : "No issues yet"}
            description={search || status || priority
              ? "Try changing the search text or clearing one of the filters."
              : "When your team reports issues, they will appear here."}
            action={bugs.length === 0
              ? <Link to="/create-bug" className="btn btn-primary btn-sm"><Plus /> Create issue</Link>
              : null}
          />
        ) : (
          <>
            <div className="section-card-header">
              <h2>{filteredBugs.length} {filteredBugs.length === 1 ? "issue" : "issues"}</h2>
            </div>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Issue</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Reported by</th>
                    <th>Assigned to</th>
                    <th><span className="visually-hidden">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBugs.map((bug) => (
                    <tr key={bug._id}>
                      <td><Link className="bug-title-link" to={`/bugs/${bug._id}`}>{bug.title}</Link></td>
                      <td><PriorityBadge priority={bug.priority} /></td>
                      <td><StatusBadge status={bug.status} /></td>
                      <td>{bug.reportedBy?.name || "Unknown"}</td>
                      <td>{bug.assignedTo?.name || <span className="text-secondary">Unassigned</span>}</td>
                      <td>
                        <Link to={`/bugs/${bug._id}`} className="btn btn-light btn-sm">
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </AppLayout>
  );
}

export default BugList;
