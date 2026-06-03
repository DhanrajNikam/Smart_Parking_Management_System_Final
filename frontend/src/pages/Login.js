import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import loginIllustration from "../assets/login-illustration.png";
import {
  FaCarSide,
  FaShieldAlt,
  FaUser,
  FaLock,
  FaEnvelope,
  FaPhoneAlt,
  FaArrowRight,
} from "react-icons/fa";

function Login() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    phone_number: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        await API.post("/auth/register", {
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
          phone_number: `+91${form.phone_number}`,
        });
        alert("Registration successful!");
        setIsRegister(false);
      } else {
        const res = await API.post("/auth/login", {
          email: form.email,
          password: form.password,
        });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        alert("Login Successful");
        if (res.data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      }
    } catch (error) {
      alert(error.response?.data?.message || "Operation failed");
    }
  };

  return (
    <div className="ps-auth-page ps-fade-in">
      <aside className="ps-auth-brand">
        <Link to="/" className="d-flex align-items-center gap-3 text-white text-decoration-none">
          <span className="ps-navbar__logo">
            <FaCarSide />
          </span>
          <h2 className="mb-0 fw-bold fs-3">ParkSmart</h2>
        </Link>

        <div>
          <h1 className="fw-bold display-5 lh-sm" style={{ maxWidth: "32rem" }}>
            The smartest way to park, anywhere.
          </h1>
          <p className="mt-3 opacity-75" style={{ maxWidth: "28rem", lineHeight: 1.8 }}>
            Real-time availability, instant booking, secure payments. Built for the way you actually drive.
          </p>
          <div className="d-flex align-items-center gap-2 mt-4 opacity-75">
            <FaShieldAlt />
            <span>Bank-grade encryption · Secure payments</span>
          </div>
        </div>

        

        <div className="opacity-75">© {new Date().getFullYear()} ParkSmart</div>
      </aside>

      <div className="ps-auth-form-panel">
        <div className="ps-auth-card">
          <Link
            to="/"
            className="d-lg-none d-flex align-items-center gap-2 text-decoration-none mb-4"
          >
            <span className="ps-navbar__logo">
              <FaCarSide />
            </span>
            <span className="fw-bold fs-5 text-dark">ParkSmart</span>
          </Link>

          <h1 className="ps-auth-title">
            {isRegister ? "Create your account" : "Welcome back"}
          </h1>
          <p className="ps-auth-subtitle">
            {isRegister
              ? "Park smarter starting today."
              : "Sign in to continue to your dashboard."}
          </p>

          <form onSubmit={handleSubmit} className="mt-4">
            {isRegister && (
              <div className="ps-form-group">
                <label className="ps-form-label">Full Name</label>
                <div className="ps-input-wrap">
                  <FaUser className="ps-input-icon" />
                  <input
                    type="text"
                    name="name"
                    className="ps-input"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                  />
                </div>
              </div>
            )}

            <div className="ps-form-group">
              <label className="ps-form-label">Email</label>
              <div className="ps-input-wrap">
                <FaEnvelope className="ps-input-icon" />
                <input
                  type="email"
                  name="email"
                  className="ps-input"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@parksmart.app"
                  required
                />
              </div>
            </div>

            {isRegister && (
              <div className="ps-form-group">
                <label className="ps-form-label">Mobile Number</label>
                <div className="ps-input-wrap">
                  <FaPhoneAlt className="ps-input-icon" />
                  <input
                    type="text"
                    name="phone_number"
                    className="ps-input"
                    value={form.phone_number}
                    onChange={handleChange}
                    placeholder="10-digit mobile"
                    required
                  />
                </div>
              </div>
            )}

            <div className="ps-form-group">
              <label className="ps-form-label">Password</label>
              <div className="ps-input-wrap">
                <FaLock className="ps-input-icon" />
                <input
                  type="password"
                  name="password"
                  className="ps-input"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {!isRegister && (
              <div className="d-flex justify-content-end mb-3">
                <Link to="/forgot-password" className="fw-semibold text-decoration-none" style={{ color: "#6366f1" }}>
                  Forgot Password?
                </Link>
              </div>
            )}

            <button type="submit" className="ps-btn ps-btn--primary ps-btn--block ps-btn--lg">
              {isRegister ? "Create Account" : "Sign In"}
              <FaArrowRight />
            </button>
          </form>

          <p className="text-center mt-4 text-muted mb-0">
            {isRegister ? "Already have an account?" : "New here?"}
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="btn btn-link fw-bold p-0 ms-1"
              style={{ color: "#6366f1" }}
            >
              {isRegister ? "Sign in" : "Create Account"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
