import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  MessageSquare,
  Pencil,
  Save,
  Send,
  Trash2,
  UserRound,
  X
} from "lucide-react";
import API from "../services/api";
import AppLayout from "../components/AppLayout";
import EmptyState from "../components/EmptyState";
import { PriorityBadge, StatusBadge } from "../components/BugBadges";
import { useAuth } from "../context/useAuth";

const formatDate = (date) => (
  date ? new Date(date).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : "—"
);

const getInitials = (name) => name
  ?.split(/\s+/)
  .map((part) => part[0])
  .slice(0, 2)
  .join("")
  .toUpperCase() || "U";

function BugDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [bug, setBug] = useState(null);
  const [developers, setDevelopers] = useState([]);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({});
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const fetchBug = useCallback(async () => {
    try {
      const { data } = await API.get(`/bugs/${id}`);
      setBug(data);
      setForm({
        title: data.title,
        description: data.description,
        priority: data.priority,
        status: data.status
      });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load issue details");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    let active = true;
    API.get(`/bugs/${id}`)
      .then(({ data }) => {
        if (!active) return;
        setBug(data);
        setForm({
          title: data.title,
          description: data.description,
          priority: data.priority,
          status: data.status
        });
      })
      .catch((err) => {
        if (active) {
          setNotFound(err.response?.status === 404);
          setError(err.response?.data?.message || "Unable to load issue details");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (user?.role !== "Admin") return;
    API.get("/auth/developers")
      .then(({ data }) => setDevelopers(data))
      .catch((err) => setError(err.response?.data?.message || "Unable to load developers"));
  }, [user?.role]);

  const canManage = Boolean(
    bug &&
    (user?.role === "Admin" ||
      String(bug.reportedBy?._id || bug.reportedBy) === String(user?.id || user?._id))
  );

  const handleUpdate = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      await API.put(`/bugs/${id}`, {
        ...form,
        title: form.title.trim(),
        description: form.description.trim()
      });
      setEdit(false);
      setSuccess("Issue changes saved.");
      await fetchBug();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update issue");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setError("");
    setSaving(true);
    try {
      await API.delete(`/bugs/${id}`);
      navigate("/bugs");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete issue");
      setConfirmDelete(false);
    } finally {
      setSaving(false);
    }
  };

  const handleComment = async (event) => {
    event.preventDefault();
    if (!comment.trim()) {
      setError("Comment cannot be empty.");
      return;
    }
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      await API.post(`/bugs/${id}/comments`, { message: comment.trim() });
      setComment("");
      setSuccess("Comment added.");
      await fetchBug();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add comment");
    } finally {
      setSaving(false);
    }
  };

  const handleAssignment = async (event) => {
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      await API.patch(`/bugs/${id}/assignment`, {
        assignedTo: event.target.value || null
      });
      setSuccess("Issue assignment updated.");
      await fetchBug();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to assign issue");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <div className="page-heading">
        <div>
          <div className="eyebrow">Issue details</div>
          <h1>{bug?.title || "Issue"}</h1>
          <p>Reference #{id.slice(-8).toUpperCase()}</p>
        </div>
        <Link to="/bugs" className="btn btn-light"><ArrowLeft /> Back to issues</Link>
      </div>

      {error && <div className="alert alert-danger d-flex gap-2 mb-3" role="alert">
        <AlertTriangle size={18} className="flex-shrink-0 mt-1" />{error}
      </div>}
      {success && <div className="alert alert-success d-flex gap-2 mb-3" role="status">
        <CheckCircle2 size={18} className="flex-shrink-0 mt-1" />{success}
      </div>}

      {loading ? (
        <div className="loader-row" role="status">
          <span className="spinner-border" aria-hidden="true" />
          Loading issue...
        </div>
      ) : !bug ? (
        <EmptyState
          title={notFound ? "Issue not found" : "Unable to load issue"}
          description={notFound
            ? "This issue may have been removed or the link may be incorrect."
            : "Please try again, or return to the issue list."}
          action={<Link to="/bugs" className="btn btn-primary btn-sm">Return to all issues</Link>}
        />
      ) : (
        <>
          <section className="detail-panel p-3 p-md-4 mb-4">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">
              <div className="d-flex flex-wrap align-items-center gap-2">
                <StatusBadge status={bug.status} />
                <PriorityBadge priority={bug.priority} />
                <span className="small text-secondary">Updated {formatDate(bug.updatedAt)}</span>
              </div>
              {canManage && (
                <div className="d-flex flex-wrap gap-2">
                  {edit ? (
                    <button className="btn btn-light btn-sm" type="button" onClick={() => setEdit(false)}>
                      <X /> Cancel edit
                    </button>
                  ) : (
                    <button className="btn btn-light btn-sm" type="button" onClick={() => setEdit(true)}>
                      <Pencil /> Edit issue
                    </button>
                  )}
                  <button className="btn btn-danger btn-sm" type="button" onClick={() => setConfirmDelete(true)}>
                    <Trash2 /> Delete
                  </button>
                </div>
              )}
            </div>

            <hr className="my-4" />
            {edit && canManage ? (
              <form onSubmit={handleUpdate}>
                <div className="mb-3">
                  <label className="form-label" htmlFor="edit-title">Title</label>
                  <input id="edit-title" className="form-control" value={form.title}
                    onChange={(event) => setForm({ ...form, title: event.target.value })} required />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="edit-description">Description</label>
                  <textarea id="edit-description" className="form-control" rows="6" value={form.description}
                    onChange={(event) => setForm({ ...form, description: event.target.value })} required />
                </div>
                <div className="row g-3 mb-3">
                  <div className="col-sm-6">
                    <label className="form-label" htmlFor="edit-priority">Priority</label>
                    <select id="edit-priority" className="form-select" value={form.priority}
                      onChange={(event) => setForm({ ...form, priority: event.target.value })}>
                      <option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
                    </select>
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label" htmlFor="edit-status">Status</label>
                    <select id="edit-status" className="form-select" value={form.status}
                      onChange={(event) => setForm({ ...form, status: event.target.value })}>
                      <option>Open</option><option>In Progress</option><option>Testing</option><option>Resolved</option>
                    </select>
                  </div>
                </div>
                <button className="btn btn-primary" type="submit" disabled={saving}>
                  {saving ? <><span className="spinner-border spinner-border-sm" /> Saving...</> : <><Save /> Save changes</>}
                </button>
              </form>
            ) : (
              <>
                <h2 className="h5 mb-2">{bug.title}</h2>
                <p className="detail-description mb-4">{bug.description}</p>
                <div className="detail-meta">
                  <span><CalendarDays size={15} className="me-1" />Created {formatDate(bug.createdAt)}</span>
                  <span><UserRound size={15} className="me-1" />Reported by {bug.reportedBy?.name || "Unknown"}</span>
                </div>
              </>
            )}
          </section>

          <div className="row g-4 align-items-start">
            <div className="col-12 col-xl-8">
              <section className="section-card">
                <header className="section-card-header">
                  <h2><MessageSquare size={17} className="me-2 text-secondary" />Discussion</h2>
                  <span className="small text-secondary">{bug.comments?.length || 0}</span>
                </header>
                <div className="section-card-body">
                  {bug.comments?.length ? (
                    <div className="d-flex flex-column gap-2">
                      {bug.comments.map((item) => (
                        <article className="comment-card" key={item._id || `${item.user?._id}-${item.createdAt}`}>
                          <div className="d-flex align-items-center gap-2 mb-2">
                            <span className="comment-avatar">{getInitials(item.user?.name)}</span>
                            <div className="flex-grow-1">
                              <div className="fw-bold small">{item.user?.name || "User"}</div>
                              <time className="text-secondary" style={{ fontSize: "0.72rem" }}>
                                {formatDate(item.createdAt)}
                              </time>
                            </div>
                          </div>
                          <p className="mb-0 text-break">{item.message}</p>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <EmptyState icon={MessageSquare} title="Start the conversation"
                      description="Add a comment to share findings or coordinate next steps." />
                  )}
                  <form onSubmit={handleComment} className="mt-4">
                    <label className="form-label" htmlFor="bug-comment">Add a comment</label>
                    <textarea id="bug-comment" className="form-control mb-2" rows="3"
                      placeholder="Share an update with your team..." value={comment}
                      onChange={(event) => setComment(event.target.value)} required />
                    <button className="btn btn-primary btn-sm" type="submit" disabled={saving}>
                      {saving ? <><span className="spinner-border spinner-border-sm" /> Sending...</> : <><Send /> Post comment</>}
                    </button>
                  </form>
                </div>
              </section>
            </div>

            <div className="col-12 col-xl-4">
              <section className="section-card">
                <header className="section-card-header"><h2>Issue details</h2></header>
                <div className="section-card-body">
                  <div className="mb-3">
                    <label className="form-label d-block">Status</label>
                    <StatusBadge status={bug.status} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label d-block">Priority</label>
                    <PriorityBadge priority={bug.priority} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label d-block">Reported by</label>
                    <div className="d-flex align-items-center gap-2">
                      <span className="comment-avatar">{getInitials(bug.reportedBy?.name)}</span>
                      <span className="small fw-semibold">{bug.reportedBy?.name || "Unknown"}</span>
                    </div>
                  </div>
                  <div className="mb-2">
                    <label className="form-label d-block" htmlFor="bug-assignee">Assignee</label>
                    {user?.role === "Admin" ? (
                      <select id="bug-assignee" className="form-select" disabled={saving}
                        value={bug.assignedTo?._id || ""} onChange={handleAssignment}>
                        <option value="">Unassigned</option>
                        {developers.map((developer) => (
                          <option value={developer._id} key={developer._id}>
                            {developer.name} ({developer.email})
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="small">{bug.assignedTo?.name || "Unassigned"}</span>
                    )}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </>
      )}

      {confirmDelete && (
        <div className="delete-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !saving) setConfirmDelete(false);
        }}>
          <section className="delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-title">
            <div className="delete-modal-icon"><AlertTriangle /></div>
            <h2 id="delete-title" className="h5">Delete this issue?</h2>
            <p className="small text-secondary mb-4">
              This will permanently remove “{bug?.title}” and its comments. This action cannot be undone.
            </p>
            <div className="d-flex justify-content-end gap-2">
              <button type="button" className="btn btn-light" disabled={saving}
                onClick={() => setConfirmDelete(false)}>Cancel</button>
              <button type="button" className="btn btn-danger" disabled={saving} onClick={handleDelete}>
                {saving ? <><span className="spinner-border spinner-border-sm" /> Deleting...</> : <><Trash2 /> Delete issue</>}
              </button>
            </div>
          </section>
        </div>
      )}
    </AppLayout>
  );
}

export default BugDetails;
