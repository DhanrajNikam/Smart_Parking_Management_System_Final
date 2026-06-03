import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert({ type: "", message: "" });
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setAlert({ type: "danger", message: "Email is required" });
      return;
    }
    setLoading(true);
    try {
      const res = await API.post("/auth/forgot-password", { email: trimmedEmail });
      setAlert({ type: "success", message: res.data.message });
      setTimeout(() => navigate("/login"), 1200);
    } catch (error) {
      setAlert({
        type: "danger",
        message: error.response?.data?.message || "Operation failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ps-auth-page ps-fade-in">
      <div className="ps-auth-form-panel w-100">
        <div className="ps-auth-card">
          <Link to="/login" className="d-inline-flex align-items-center gap-2 text-decoration-none mb-4 fw-semibold" style={{ color: "#6366f1" }}>
            <FaArrowLeft /> Back to Login
          </Link>
          <h1 className="ps-auth-title">Reset password</h1>
          <p className="ps-auth-subtitle">Enter your registered email to receive a reset link.</p>

          <form onSubmit={handleSubmit} className="mt-4">
            <div className="ps-form-group">
              <label className="ps-form-label">Email</label>
              <div className="ps-input-wrap">
                <FaEnvelope className="ps-input-icon" />
                <input
                  type="email"
                  className="ps-input"
                  placeholder="you@parksmart.app"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {alert.message && (
              <div className={`alert alert-${alert.type}`} role="alert">
                {alert.message}
              </div>
            )}

            <button type="submit" className="ps-btn ps-btn--primary ps-btn--block ps-btn--lg" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                "Send Reset Link"
              )}
            </button>

            <p className="text-center text-muted mt-3 mb-0 small">
              For security, if the email exists you&apos;ll receive a reset token.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
