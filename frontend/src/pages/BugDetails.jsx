
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function BugDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [bug, setBug] = useState(null);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({});
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const fetchBug = async () => {
    try {
      const response = await API.get(`/bugs/${id}`);
      setBug(response.data);
      setForm({
        title: response.data.title,
        description: response.data.description,
        priority: response.data.priority,
        status: response.data.status
      });
    } catch {
      setError("Unable to load bug details");
    }
  };

  useEffect(() => {
    fetchBug();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/bugs/${id}`, form);
      setEdit(false);
      fetchBug();
    } catch {
      setError("Unable to update bug");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this bug?")) return;

    try {
      await API.delete(`/bugs/${id}`);
      navigate("/bugs");
    } catch {
      setError("Unable to delete bug");
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    try {
      await API.post(`/bugs/${id}/comments`, { message: comment });
      setComment("");
      fetchBug();
    } catch {
      setError("Unable to add comment");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-2 p-0"><Sidebar /></div>

          <div className="col-md-10 p-4">
            <button className="btn btn-secondary mb-3"
              onClick={() => navigate("/bugs")}>
              Back to Bugs
            </button>

            {error && <div className="alert alert-danger">{error}</div>}

            {!bug ? (
              <p>Loading...</p>
            ) : (
              <div className="card border-0 shadow-sm p-4">
                <div className="d-flex justify-content-between mb-3">
                  <h3>Bug Details</h3>
                  <div>
                    <button className="btn btn-primary me-2"
                      onClick={() => setEdit(!edit)}>
                      {edit ? "Cancel Edit" : "Edit"}
                    </button>
                    <button className="btn btn-danger"
                      onClick={handleDelete}>
                      Delete
                    </button>
                  </div>
                </div>

                {edit ? (
                  <form onSubmit={handleUpdate}>
                    <label className="form-label">Title</label>
                    <input className="form-control mb-3"
                      value={form.title}
                      onChange={e => setForm({...form, title: e.target.value})}
                      required />

                    <label className="form-label">Description</label>
                    <textarea className="form-control mb-3" rows="4"
                      value={form.description}
                      onChange={e => setForm({...form, description: e.target.value})}
                      required />

                    <label className="form-label">Priority</label>
                    <select className="form-select mb-3"
                      value={form.priority}
                      onChange={e => setForm({...form, priority: e.target.value})}>
                      <option>Critical</option>
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>

                    <label className="form-label">Status</label>
                    <select className="form-select mb-3"
                      value={form.status}
                      onChange={e => setForm({...form, status: e.target.value})}>
                      <option>Open</option>
                      <option>In Progress</option>
                      <option>Testing</option>
                      <option>Resolved</option>
                    </select>

                    <button className="btn btn-success">Save Changes</button>
                  </form>
                ) : (
                  <>
                    <h4>{bug.title}</h4>
                    <p>{bug.description}</p>
                    <p><strong>Priority:</strong> {bug.priority}</p>
                    <p><strong>Status:</strong> {bug.status}</p>
                    <p><strong>Reported By:</strong> {bug.reportedBy?.name || "Unknown"}</p>
                    <p><strong>Assigned To:</strong> {bug.assignedTo?.name || "Unassigned"}</p>
                  </>
                )}

                <hr />
                <h5>Comments</h5>

                {bug.comments?.map((item, index) => (
                  <div className="border rounded p-2 mb-2" key={index}>
                    <strong>{item.user?.name || "User"}</strong>
                    <p className="mb-0">{item.message}</p>
                  </div>
                ))}

                <form onSubmit={handleComment} className="mt-3">
                  <textarea className="form-control mb-2"
                    placeholder="Write a comment..."
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    required />
                  <button className="btn btn-primary">Add Comment</button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default BugDetails;
