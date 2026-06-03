import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

const STORAGE_KEY = "support_selected_booking";

function SelectBooking() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);

        // Uses backend: GET /api/support/my-bookings
        const res = await API.get("/support/my-bookings");

        // Backend currently returns: booking_code, booking_date, status
        // Some deployments may also include parking/location fields.
        setBookings(Array.isArray(res.data) ? res.data : []);
      } catch (e) {
        console.error(e);
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return bookings;

    return bookings.filter((b) =>
      [b.booking_code, b.booking_date, b.status]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [bookings, query]);

  const formatDate = (d) => {
    if (!d) return "—";
    try {
      return new Date(d).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return String(d);
    }
  };

  const handleAttach = (booking) => {
    // Persist selection for SupportCenter
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        booking_id: booking.booking_code || booking.booking_id || null,
        booking_code: booking.booking_code || null,
        booking_date: booking.booking_date || null,
        status: booking.status || null,
      })
    );

    navigate("/support-center");
  };

  return (
    <div>
      <div
        style={{
          borderRadius: 24,
          background: "rgba(255,255,255,.86)",
          border: "1px solid rgba(226,232,240,.8)",
          boxShadow: "0 10px 30px rgba(15,23,42,.05)",
          padding: 24,
        }}
      >
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
          <div>
            <h2 style={{ fontWeight: 900, color: "#0f172a", marginBottom: 6 }}>
              Select Booking
            </h2>
            <div style={{ color: "#64748b", fontWeight: 700 }}>
              Choose a booking to attach to your support ticket.
            </div>
          </div>
        </div>

        <div style={{ marginTop: 18, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 280px" }}>
            <label style={{ fontWeight: 900, color: "#334155" }} className="d-block mb-2">
              Search Booking
            </label>
            <input
              className="form-control"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by Booking ID or Date"
              style={{ height: 52, borderRadius: 16, border: "1px solid #dbe2ea", fontWeight: 800 }}
            />
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          {loading ? (
            <div style={{ minHeight: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ background: "#f8fafc", borderRadius: 20, padding: 40, textAlign: "center" }}>
              No bookings found.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {filtered.map((b, idx) => {
                const cardKey = b.id ?? b.booking_code ?? idx;
                return (
                  <div
                    key={cardKey}
                    style={{
                      background: "#fff",
                      borderRadius: 20,
                      padding: 18,
                      border: "1px solid #edf2f7",
                      boxShadow: "0 6px 18px rgba(15,23,42,.03)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 16,
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ minWidth: 220 }}>
                      <div style={{ fontWeight: 900, color: "#0f172a" }}>
                        {b.parking_name || b.parking_location || "Sumago Parking"}
                      </div>
                      <div style={{ color: "#334155", fontWeight: 800 }}>
                        Booking ID: <span style={{ color: "#2563eb" }}>{b.booking_code}</span>
                      </div>
                      <div style={{ color: "#64748b", fontWeight: 700, marginTop: 4 }}>
                        {formatDate(b.booking_date)}
                      </div>
                    </div>

                    <button
                      className="btn btn-primary"
                      style={{
                        background: "linear-gradient(135deg,#2563eb,#06b6d4)",
                        border: "none",
                        borderRadius: 14,
                        fontWeight: 900,
                        height: 44,
                        padding: "0 18px",
                      }}
                      onClick={() => handleAttach(b)}
                    >
                      Attach
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div style={{ marginTop: 16, color: "#64748b", fontWeight: 700 }}>
          Tip: After attaching, you’ll be redirected back to Support Center.
        </div>
      </div>
    </div>
  );
}

export default SelectBooking;

