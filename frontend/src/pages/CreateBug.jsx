import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft, Bug, CheckCircle2, CircleHelp, Plus } from "lucide-react";
import API from "../services/api";
import AppLayout from "../components/AppLayout";

function CreateBug() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium"
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [createdBugId, setCreatedBugId] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    setCreatedBugId("");

    try {
      const { data } = await API.post("/bugs", {
        ...form,
        title: form.title.trim(),
        description: form.description.trim()
      });
      setSuccess("Your issue has been created successfully.");
      setCreatedBugId(data.bug?._id || "");
      setForm({ title: "", description: "", priority: "Medium" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create issue. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="page-heading">
        <div>
          <div className="eyebrow">Issue tracker</div>
          <h1>Create an issue</h1>
          <p>Provide a clear summary so your team can investigate and resolve it.</p>
        </div>
        <Link to="/bugs" className="btn btn-light"><ArrowLeft /> Back to issues</Link>
      </div>

      <div className="row g-4 align-items-start">
        <div className="col-12 col-xl-8">
          <section className="section-card">
            <header className="section-card-header">
              <div>
                <h2>Issue details</h2>
                <span className="small text-secondary">Fields marked with * are required.</span>
              </div>
              <span className="stat-icon blue"><Bug /></span>
            </header>
            <div className="section-card-body p-3 p-md-4">
              {error && <div className="alert alert-danger d-flex gap-2" role="alert">
                <AlertCircle size={18} className="flex-shrink-0 mt-1" />{error}
              </div>}
              {success && (
                <div className="alert alert-success d-flex flex-wrap align-items-center gap-2" role="status">
                  <CheckCircle2 size={18} />
                  <span>{success}</span>
                  {createdBugId && <Link className="alert-link ms-auto" to={`/bugs/${createdBugId}`}>View issue</Link>}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label" htmlFor="bug-title">Issue title <span className="text-danger">*</span></label>
                  <input
                    id="bug-title"
                    className="form-control"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    maxLength={120}
                    placeholder="e.g. Dashboard fails to load on Safari"
                    required
                  />
                  <div className="form-hint">Keep it concise and describe the observed problem.</div>
                </div>

                <div className="mb-4">
                  <label className="form-label" htmlFor="bug-description">Description <span className="text-danger">*</span></label>
                  <textarea
                    id="bug-description"
                    className="form-control"
                    name="description"
                    rows="7"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Include steps to reproduce, expected behavior, and what happened instead."
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label" htmlFor="bug-priority">Priority</label>
                  <select
                    id="bug-priority"
                    className="form-select"
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                  >
                    <option>Critical</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                  <div className="form-hint">Choose how urgently the team should investigate.</div>
                </div>

                <div className="d-flex flex-wrap gap-2 pt-2">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? (
                      <><span className="spinner-border spinner-border-sm" aria-hidden="true" /> Creating issue...</>
                    ) : <><Plus /> Create issue</>}
                  </button>
                  <Link to="/bugs" className="btn btn-light">Cancel</Link>
                </div>
              </form>
            </div>
          </section>
        </div>

        <div className="col-12 col-xl-4">
          <aside className="surface-card">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="stat-icon amber"><CircleHelp /></span>
              <h2 className="h6 mb-0">A helpful issue includes</h2>
            </div>
            <ul className="small text-secondary ps-3 mb-0">
              <li className="mb-2">A descriptive title that identifies the affected feature.</li>
              <li className="mb-2">Steps that another team member can follow to reproduce it.</li>
              <li className="mb-2">The result you expected and the result you observed.</li>
              <li>Context such as browser, environment, or relevant error details.</li>
            </ul>
          </aside>
        </div>
      </div>
    </AppLayout>
  );
}

export default CreateBug;
