import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import API from "../services/api";
import PageLayout from "../components/PageLayout";

import {
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
} from "react-icons/fa";

function StatusIcon({ status }) {
  if (status === "resolved") return <FaCheckCircle color="#16a34a" />;
  if (status === "pending") return <FaClock color="#2563eb" />;
  if (status === "open") return <FaExclamationCircle color="#d97706" />;
  return null;
}

function TicketDetails() {
  const { ticketId } = useParams();

  const [loading, setLoading] = useState(true);
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/support/ticket/${ticketId}`);
        setTicket(res.data);
      } catch (e) {
        console.error(e);
        setTicket(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [ticketId]);

  const timeline = Array.isArray(ticket?.timeline) ? ticket.timeline : [];

  return (
    <PageLayout>
      <div
        style={{
          borderRadius: 30,
          background: "rgba(255,255,255,.86)",
          border: "1px solid rgba(226,232,240,.8)",
          boxShadow: "0 10px 30px rgba(15,23,42,.05)",
          overflow: "hidden",
          padding: 24,
        }}
      >
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div>
            <h2 style={{ fontWeight: 900, color: "#0f172a", marginBottom: 6 }}>
              Ticket Details
            </h2>
            <div style={{ color: "#64748b", fontWeight: 700 }}>View support conversation and timeline.</div>
          </div>

          <Link to="/my-support-tickets" style={{ textDecoration: "none" }}>
            <button className="btn btn-light" style={{ height: 44, borderRadius: 14, fontWeight: 900 }}>
              ← Back
            </button>
          </Link>
        </div>

        {loading ? (
          <div style={{ minHeight: 240, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div className="spinner-border text-primary" role="status" />
          </div>
        ) : !ticket ? (
          <div style={{ background: "#f8fafc", borderRadius: 24, padding: 50, textAlign: "center" }}>
            Ticket not found.
          </div>
        ) : (
          <div style={{ marginTop: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
              <div>
                <div style={{ fontWeight: 900, color: "#0f172a" }}>Ticket ID</div>
                <div style={{ color: "#2563eb", fontWeight: 900, fontSize: 18 }}>{ticket.ticket_code || ticket.id}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <StatusIcon status={ticket.status} />
                <div>
                  <div style={{ fontWeight: 900, color: "#0f172a" }}>Status</div>
                  <div style={{ color: "#475569", fontWeight: 800, marginTop: 2 }}>{ticket.status || "—"}</div>
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 16,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 12,
              }}
            >
              <div style={{ background: "#f8fafc", borderRadius: 18, padding: 16, border: "1px solid #edf2f7" }}>
                <div style={{ fontWeight: 900, color: "#0f172a" }}>Booking ID</div>
                <div style={{ marginTop: 6, fontWeight: 800, color: "#334155" }}>{ticket.booking_code || ticket.booking_id || "—"}</div>
              </div>
              <div style={{ background: "#f8fafc", borderRadius: 18, padding: 16, border: "1px solid #edf2f7" }}>
                <div style={{ fontWeight: 900, color: "#0f172a" }}>Issue Type</div>
                <div style={{ marginTop: 6, fontWeight: 800, color: "#334155" }}>{ticket.issue_type || "—"}</div>
              </div>
              <div style={{ background: "#f8fafc", borderRadius: 18, padding: 16, border: "1px solid #edf2f7" }}>
                <div style={{ fontWeight: 900, color: "#0f172a" }}>Created Date</div>
                <div style={{ marginTop: 6, fontWeight: 800, color: "#334155" }}>
                  {ticket.created_at ? new Date(ticket.created_at).toLocaleString("en-IN") : "—"}
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12, marginTop: 16 }}>
              <div style={{ background: "#fff", borderRadius: 18, padding: 16, border: "1px solid #edf2f7" }}>
                <div style={{ fontWeight: 900, color: "#0f172a", marginBottom: 6 }}>User Message</div>
                <div style={{ color: "#334155", fontWeight: 700, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
                  {ticket.message || "—"}
                </div>
              </div>

              <div style={{ background: "#eff6ff", borderRadius: 18, padding: 16, border: "1px solid #bfdbfe" }}>
                <div style={{ fontWeight: 900, color: "#2563eb", marginBottom: 6 }}>Admin Reply</div>
                <div style={{ color: "#1e3a8a", fontWeight: 700, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
                  {ticket.admin_reply || "No reply yet."}
                </div>
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <div style={{ fontWeight: 900, color: "#0f172a", marginBottom: 10 }}>Timeline</div>
              {timeline.length === 0 ? (
                <div style={{ background: "#f8fafc", borderRadius: 18, padding: 16, border: "1px solid #edf2f7", color: "#64748b", fontWeight: 800 }}>
                  No timeline events.
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {timeline.map((ev, i) => (
                    <div
                      key={i}
                      style={{
                        background: "#fff",
                        borderRadius: 18,
                        padding: 14,
                        border: "1px solid #edf2f7",
                      }}
                    >
                      <div style={{ fontWeight: 900, color: "#0f172a" }}>{ev.type || "Update"}</div>
                      <div style={{ marginTop: 6, color: "#334155", fontWeight: 700, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
                        {ev.text}
                      </div>
                      <div style={{ marginTop: 6, color: "#64748b", fontWeight: 800, fontSize: 12 }}>
                        {ev.created_at ? new Date(ev.created_at).toLocaleString("en-IN") : "—"}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}

export default TicketDetails;

