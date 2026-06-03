import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import { FaLock, FaArrowLeft } from "react-icons/fa";

function ResetPassword() {
  const navigate = useNavigate();
  const { token } = useParams();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const canSubmit = useMemo(() => {
    return token && newPassword.length >= 6 && newPassword === confirmPassword;
  }, [token, newPassword, confirmPassword]);

  useEffect(() => {
    setAlert({ type: "", message: "" });
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert({ type: "", message: "" });
    if (!token) {
      setAlert({ type: "danger", message: "Missing reset token" });
      return;
    }
    if (!newPassword || newPassword.length < 6) {
      setAlert({ type: "danger", message: "Password must be at least 6 characters" });
      return;
    }
    if (newPassword !== confirmPassword) {
      setAlert({ type: "danger", message: "Passwords do not match" });
      return;
    }
    setLoading(true);
    try {
      const res = await API.post("/auth/reset-password", { token, newPassword });
      setAlert({ type: "success", message: res.data.message });
      setTimeout(() => navigate("/login"), 1400);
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
          <h1 className="ps-auth-title">Choose new password</h1>
          <p className="ps-auth-subtitle">Token expires in 10 minutes.</p>

          <form onSubmit={handleSubmit} className="mt-4">
            {alert.message && (
              <div className={`alert alert-${alert.type} mb-3`} role="alert">
                {alert.message}
              </div>
            )}

            <div className="ps-form-group">
              <label className="ps-form-label">New Password</label>
              <div className="ps-input-wrap">
                <FaLock className="ps-input-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  className="ps-input"
                  style={{ paddingRight: "5rem" }}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn btn-sm position-absolute end-0 top-50 translate-middle-y me-2"
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <div className="text-muted small mt-1">Minimum 6 characters</div>
            </div>

            <div className="ps-form-group">
              <label className="ps-form-label">Confirm Password</label>
              <div className="ps-input-wrap">
                <FaLock className="ps-input-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  className="ps-input"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="ps-btn ps-btn--primary ps-btn--block ps-btn--lg"
              disabled={loading || !canSubmit}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
                  Updating...
                </>
              ) : (
                "Reset Password"
              )}
            </button>

            <p className="text-center text-muted mt-3 mb-0 small">
              After success, you&apos;ll be redirected to login.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
