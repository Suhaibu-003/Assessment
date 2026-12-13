import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Bug,
  CheckCircle2,
  CircleDot,
  Clock3,
  FlaskConical,
  Plus
} from "lucide-react";
import API from "../services/api";
import AppLayout from "../components/AppLayout";
import EmptyState from "../components/EmptyState";
import { PriorityBadge, StatusBadge } from "../components/BugBadges";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBugs = async () => {
      try {
        const response = await API.get("/bugs/dashboard");
        setDashboard(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load bugs");
      } finally {
        setLoading(false);
      }
    };

    fetchBugs();
  }, []);

  const counts = [
    { title: "Total issues", value: dashboard?.total ?? 0, icon: Bug, color: "blue" },
    { title: "Open", value: dashboard?.open ?? 0, icon: CircleDot, color: "cyan" },
    { title: "In progress", value: dashboard?.inProgress ?? 0, icon: Clock3, color: "amber" },
    { title: "Testing", value: dashboard?.testing ?? 0, icon: FlaskConical, color: "violet" },
    { title: "Resolved", value: dashboard?.resolved ?? 0, icon: CheckCircle2, color: "green" }
  ];

  return (
    <AppLayout>
      <div className="page-heading">
        <div>
          <div className="eyebrow">Overview</div>
          <h1>Dashboard</h1>
          <p>Monitor issue activity and keep your team moving.</p>
        </div>
        <Link to="/create-bug" className="btn btn-primary">
          <Plus /> Create issue
        </Link>
      </div>

      {error && <div className="alert alert-danger mb-4" role="alert">{error}</div>}

      {loading ? (
        <div className="loader-row" role="status">
          <span className="spinner-border" aria-hidden="true" />
          Loading your workspace...
        </div>
      ) : !error && (
        <>
          <div className="row g-3 mb-4">
            {counts.map(({ title, value, icon: Icon, color }) => (
              <div className="col-6 col-md-4 col-xl" key={title}>
                <article className="stat-card">
                  <div className="stat-topline">
                    <span className="stat-label">{title}</span>
                    <span className={`stat-icon ${color}`}><Icon /></span>
                  </div>
                  <p className="stat-value">{value}</p>
                </article>
              </div>
            ))}
          </div>

          <section className="section-card">
            <header className="section-card-header">
              <div>
                <h2>Recent issues</h2>
                <span className="small text-secondary">Latest updates across your workspace</span>
              </div>
              <Link to="/bugs" className="btn btn-light btn-sm">
                View all <ArrowUpRight />
              </Link>
            </header>
            {(dashboard?.recent || []).length === 0 ? (
              <EmptyState
                title="Nothing to track yet"
                description="Create your first issue to start organizing work and tracking progress."
                action={<Link className="btn btn-primary btn-sm" to="/create-bug"><Plus /> Create issue</Link>}
              />
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Issue</th>
                      <th>Status</th>
                      <th>Priority</th>
                      <th>Reported by</th>
                      <th>Assigned to</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboard.recent.map((bug) => (
                      <tr key={bug._id}>
                        <td><Link className="bug-title-link" to={`/bugs/${bug._id}`}>{bug.title}</Link></td>
                        <td><StatusBadge status={bug.status} /></td>
                        <td><PriorityBadge priority={bug.priority} /></td>
                        <td>{bug.reportedBy?.name || "Unknown"}</td>
                        <td>{bug.assignedTo?.name || <span className="text-secondary">Unassigned</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </AppLayout>
  );
}

export default Dashboard;