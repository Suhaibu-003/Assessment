import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowRight } from "lucide-react";
import API from "../services/api";
import AuthFrame from "../components/AuthFrame";
import { useAuth } from "../context/useAuth";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await API.post("/auth/login", formData);
      login(data.user, data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFrame footer={
      <p className="auth-link">
        Don’t have an account? <Link to="/register">Create an account</Link>
      </p>
    }>
      <div className="eyebrow">Welcome back</div>
      <h2>Sign in to DevTrack</h2>
      <p>Enter your account details to continue to your workspace.</p>

      {error && <div className="alert alert-danger d-flex gap-2" role="alert">
        <AlertCircle size={18} className="flex-shrink-0 mt-1" />{error}
      </div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label" htmlFor="login-email">Email address</label>
          <input
            id="login-email"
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
        <div className="mb-4">
          <label className="form-label" htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            name="password"
            className="form-control"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading
            ? <><span className="spinner-border spinner-border-sm" aria-hidden="true" /> Signing in...</>
            : <>Sign in <ArrowRight /></>}
        </button>
      </form>
    </AuthFrame>
  );
}

export default Login;
