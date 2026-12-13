import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import API from "../services/api";
import AuthFrame from "../components/AuthFrame";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await API.post("/auth/register", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password
      });
      setSuccess("Account created. Taking you to sign in...");
      window.setTimeout(() => navigate("/login"), 1100);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFrame footer={
      <p className="auth-link">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    }>
      <div className="eyebrow">Get started</div>
      <h2>Create your account</h2>
      <p>Set up your DevTrack account to collaborate on software issues.</p>

      {error && <div className="alert alert-danger d-flex gap-2" role="alert">
        <AlertCircle size={18} className="flex-shrink-0 mt-1" />{error}
      </div>}
      {success && <div className="alert alert-success d-flex gap-2" role="status">
        <CheckCircle2 size={18} className="flex-shrink-0 mt-1" />{success}
      </div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label" htmlFor="register-name">Full name</label>
          <input
            id="register-name"
            type="text"
            name="name"
            className="form-control"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="register-email">Work email</label>
          <input
            id="register-email"
            type="email"
            name="email"
            className="form-control"
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="register-password">Password</label>
          <input
            id="register-password"
            type="password"
            name="password"
            className="form-control"
            placeholder="At least 6 characters"
            value={formData.password}
            onChange={handleChange}
            autoComplete="new-password"
            minLength={6}
            required
          />
        </div>
        <div className="mb-4">
          <label className="form-label" htmlFor="register-confirm-password">Confirm password</label>
          <input
            id="register-confirm-password"
            type="password"
            name="confirmPassword"
            className="form-control"
            placeholder="Repeat your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading
            ? <><span className="spinner-border spinner-border-sm" aria-hidden="true" /> Creating account...</>
            : <>Create account <ArrowRight /></>}
        </button>
      </form>
    </AuthFrame>
  );
}

export default Register;
