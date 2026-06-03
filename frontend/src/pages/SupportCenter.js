import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import API from "../services/api";
import PageLayout from "../components/PageLayout";

import { FaHeadset, FaPaperPlane, FaArrowRight } from "react-icons/fa";

const STORAGE_KEY = "support_selected_booking";

function SupportCenter() {
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);

  const [selectedBooking, setSelectedBooking] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [form, setForm] = useState({
    subject: "",
    issue_type: "Booking Issue",
    message: "",
  });

  const [toast, setToast] = useState({
    show: false,
    type: "success",
    message: "",
  });

  const showToast = (type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => {
      setToast((t) => ({ ...t, show: false }));
    }, 3000);
  };

  useEffect(() => {
    const handler = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        setSelectedBooking(raw ? JSON.parse(raw) : null);
      } catch {
        setSelectedBooking(null);
      }
    };

    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const bookingIdForApi = useMemo(() => {
    // Backend createTicket expects booking_id to be booking_code.
    // Our selection stores booking_id as booking_code.
    return selectedBooking?.booking_id || selectedBooking?.booking_code || null;
  }, [selectedBooking]);

  const bookingCard = useMemo(() => {
    if (!selectedBooking) return null;

    return {
      bookingCode: selectedBooking.booking_code || selectedBooking.booking_id || "—",
      bookingDate: selectedBooking.booking_date || "—",
      status: selectedBooking.status || "—",
      parkingName: selectedBooking.parking_name || selectedBooking.parking_location || "—",
    };
  }, [selectedBooking]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      // booking_id is optional in backend, but spec says use attached booking.
      const payload = {
        subject: form.subject,
        issue_type: form.issue_type,
        message: form.message,
        booking_id: bookingIdForApi,
      };

      const res = await API.post("/support/tickets", payload);

      showToast("success", res.data?.message || "Ticket submitted successfully");

      setForm({
        subject: "",
        issue_type: "Booking Issue",
        message: "",
      });

      // Stay on /support-center after successful submit
      // (No redirect)
    } catch (error) {
      console.error(error);
      showToast(
        "danger",
        error?.response?.data?.message || "Server error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageLayout>
      {/* HERO */}
      <div
        style={{
          borderRadius: 34,
          padding: "36px 42px",
          marginBottom: 30,
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
          boxShadow: "0 25px 60px rgba(37,99,235,.16)",
        }}
      >
        {/* GLOW */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 280,
            height: 280,
            borderRadius: "50%",
            background: "rgba(255,255,255,.08)",
            filter: "blur(20px)",
          }}
        />

        <div
          className="d-flex justify-content-between align-items-center flex-wrap gap-4"
          style={{ position: "relative", zIndex: 2 }}
        >
          <div>
            <div
              style={{
                color: "rgba(255,255,255,.7)",
                fontWeight: 700,
                marginBottom: 10,
                letterSpacing: "1px",
              }}
            >
              SUPPORT CENTER
            </div>

            <h1
              style={{
                color: "#fff",
                fontWeight: 900,
                fontSize: "3rem",
                marginBottom: 14,
              }}
            >
              Need Help? 🎧
            </h1>

            <p
              style={{
                color: "rgba(255,255,255,.82)",
                fontSize: "1.05rem",
                marginBottom: 0,
              }}
            >
              Raise tickets, track issue status and get instant support from the ParkSmart team.
            </p>
          </div>

          <div className="d-flex gap-3 flex-wrap">
            <Link to="/my-support-tickets" style={{ textDecoration: "none" }}>
              <button
                className="btn"
                style={{
                  background: "rgba(255,255,255,.14)",
                  border: "1px solid rgba(255,255,255,.18)",
                  color: "#fff",
                  backdropFilter: "blur(10px)",
                  borderRadius: 18,
                  padding: "14px 22px",
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span style={{ fontSize: 18 }}>🎫</span>
                My Support Tickets
                <FaArrowRight />
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* TOAST */}
      {toast.show && (
        <div
          style={{
            background: toast.type === "success" ? "#dcfce7" : "#fee2e2",
            color: toast.type === "success" ? "#166534" : "#dc2626",
            borderRadius: 18,
            padding: "16px 20px",
            marginBottom: 24,
            fontWeight: 800,
            border: "1px solid rgba(0,0,0,.04)",
          }}
        >
          {toast.message}
        </div>
      )}

      <div className="row g-4">
        {/* FORM */}
        <div className="col-lg-6">
          <div
            style={{
              background: "rgba(255,255,255,.82)",
              backdropFilter: "blur(16px)",
              borderRadius: 30,
              overflow: "hidden",
              border: "1px solid rgba(226,232,240,.8)",
              boxShadow: "0 10px 30px rgba(15,23,42,.05)",
            }}
          >
            <div
              style={{
                padding: "28px 30px",
                background: "linear-gradient(135deg,#2563eb,#06b6d4)",
                color: "#fff",
              }}
            >
              <div
                className="d-flex align-items-center gap-3 mb-2"
                style={{}}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 18,
                    background: "rgba(255,255,255,.16)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                  }}
                >
                  <FaHeadset />
                </div>

                <div>
                  <h3 style={{ fontWeight: 900, marginBottom: 4 }}>Submit Ticket</h3>
                  <div style={{ opacity: 0.85 }}>Describe your issue and we’ll help you quickly.</div>
                </div>
              </div>
            </div>

            <div style={{ padding: 30 }}>
              {/* ATTACHED BOOKING */}
              <div
                style={{
                  background: "#f8fafc",
                  borderRadius: 18,
                  border: "1px solid #e5e7eb",
                  padding: 16,
                  marginBottom: 18,
                }}
              >
                <div style={{ fontWeight: 900, color: "#0f172a", marginBottom: 8 }}>
                  Attached Booking
                </div>

                {!bookingCard ? (
                  <div style={{ color: "#64748b", fontWeight: 800 }}>
                    No booking selected
                  </div>
                ) : (
                  <div>
                    <div style={{ color: "#0f172a", fontWeight: 900, marginBottom: 6 }}>
                      ✓ Attached Booking
                    </div>
                    <div style={{ color: "#334155", fontWeight: 800, lineHeight: 1.7 }}>
                      <div>🚗 Parking: {bookingCard.parkingName}</div>
                      <div>🆔 Booking ID: {bookingCard.bookingCode}</div>
                    </div>
                  </div>
                )}

                <div style={{ marginTop: 12 }}>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => navigate("/support/select-booking")}
                    style={{
                      height: 44,
                      borderRadius: 14,
                      fontWeight: 900,
                      padding: "0 16px",
                      background: "#2563eb",
                      color: "#fff",
                      border: "none",
                    }}
                  >
                    📎 Select Booking
                  </button>
                  {bookingCard && (
                    <button
                      type="button"
                      className="btn btn-light ms-2"
                      onClick={() => navigate("/support/select-booking")}
                      style={{ height: 44, borderRadius: 14, fontWeight: 900, border: "1px solid #e5e7eb" }}
                    >
                      Change Booking
                    </button>
                  )}
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="mb-2" style={{ fontWeight: 800, color: "#334155" }}>
                    Subject
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    required
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    placeholder="Enter issue subject"
                    style={{ height: 56, borderRadius: 18, border: "1px solid #dbe2ea", fontWeight: 700, boxShadow: "none" }}
                  />
                </div>

                <div className="mb-4">
                  <label className="mb-2" style={{ fontWeight: 800, color: "#334155" }}>
                    Issue Type
                  </label>
                  <select
                    className="form-select"
                    value={form.issue_type}
                    onChange={(e) => setForm((f) => ({ ...f, issue_type: e.target.value }))}
                    style={{ height: 56, borderRadius: 18, border: "1px solid #dbe2ea", fontWeight: 700, boxShadow: "none" }}
                  >
                    <option>Booking Issue</option>
                    <option>Refund Issue</option>
                    <option>Payment Issue</option>
                    <option>Slot/Parking Issue</option>
                    <option>Emergency Issue</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="mb-2" style={{ fontWeight: 800, color: "#334155" }}>
                    Message
                  </label>
                  <textarea
                    required
                    className="form-control"
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Describe your issue in detail"
                    style={{ minHeight: 140, borderRadius: 18, border: "1px solid #dbe2ea", fontWeight: 700, boxShadow: "none", resize: "none" }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn w-100"
                  style={{
                    height: 58,
                    borderRadius: 18,
                    border: "none",
                    color: "#fff",
                    fontWeight: 900,
                    background: "linear-gradient(135deg,#2563eb,#06b6d4)",
                    boxShadow: "0 16px 32px rgba(37,99,235,.18)",
                  }}
                >
                  {submitting ? "Submitting..." : "Submit Ticket"}
                  {!submitting && <FaPaperPlane className="ms-2" />}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* RIGHT INFO PANEL */}
        <div className="col-lg-6">
          <div
            style={{
              background: "rgba(255,255,255,.82)",
              backdropFilter: "blur(16px)",
              borderRadius: 30,
              overflow: "hidden",
              border: "1px solid rgba(226,232,240,.8)",
              boxShadow: "0 10px 30px rgba(15,23,42,.05)",
              padding: 30,
              minHeight: 420,
            }}
          >
            <div style={{ fontWeight: 900, color: "#0f172a", fontSize: 20, marginBottom: 6 }}>
              What happens next?
            </div>
            <div style={{ color: "#64748b", fontWeight: 800, lineHeight: 1.7 }}>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                <li>We’ll review your attached booking (if selected).</li>
                <li>Track status and admin replies in “My Support Tickets”.</li>
                <li>For booking-related issues, attach booking code for faster resolution.</li>
              </ul>
            </div>

            <div style={{ marginTop: 18 }}>
              <div
                style={{
                  background: "#eff6ff",
                  border: "1px solid #bfdbfe",
                  borderRadius: 18,
                  padding: 16,
                }}
              >
                <div style={{ fontWeight: 900, color: "#2563eb" }}>💡 Tip</div>
                <div style={{ marginTop: 6, color: "#334155", fontWeight: 800, lineHeight: 1.7 }}>
                  Attach a booking to speed up investigation. You can change the attachment anytime before submitting.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export default SupportCenter;

