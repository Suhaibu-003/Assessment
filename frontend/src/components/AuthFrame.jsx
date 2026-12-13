import { Bug, CheckCircle2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

function AuthFrame({ children, footer }) {
  return (
    <div className="auth-container">
      <aside className="auth-showcase">
        <Link to="/login" className="auth-brand">
          <span className="brand-mark"><Bug /></span>
          <span>DevTrack</span>
        </Link>
        <div className="auth-showcase-copy">
          <div className="eyebrow text-info">Software issue tracking</div>
          <h1>Give your team clarity to ship better software.</h1>
          <p>Bring issue reporting, ownership and team discussion into one focused workspace.</p>
          <div className="auth-feature-list">
            <div className="auth-feature"><CheckCircle2 /> Keep every issue organized from report to resolution</div>
            <div className="auth-feature"><ShieldCheck /> Give teams clear ownership and secure access</div>
          </div>
        </div>
        <div className="auth-showcase-footer">DevTrack · Issue tracking for software teams</div>
      </aside>
      <main className="auth-form-side">
        <div className="auth-card">
          <Link to="/login" className="auth-mobile-brand">
            <span className="brand-mark"><Bug /></span>
            <span>DevTrack</span>
          </Link>
          {children}
          {footer}
        </div>
      </main>
    </div>
  );
}

export default AuthFrame;
