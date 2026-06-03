import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";


import API from "../services/api";
import PageLayout from "../components/PageLayout";

import {
  FaSearch,
  FaArrowRight,
  FaArrowLeft,
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
} from "react-icons/fa";

function StatusBadge({ status }) {
  const cfg = {
    open: { bg: "#fef3c7", color: "#d97706", label: "Open" },
    pending: { bg: "#dbeafe", color: "#2563eb", label: "Pending" },
    resolved: { bg: "#dcfce7", color: "#16a34a", label: "Resolved" },
  };

  const c = cfg[status] || { bg: "#e2e8f0", color: "#475569", label: status || "—" };
  return (
    <span
      style={{
        background: c.bg,
        color: c.color,
        padding: "6px 14px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 800,
        textTransform: "capitalize",
      }}
    >
      {c.label}
    </span>
  );
}

function MySupportTickets() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [tickets, setTickets] = useState([]);

  const [filters, setFilters] = useState({
    status: "all",
    search: "",
  });

  const [page, setPage] = useState(1);
  const perPage = 5;

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        // Uses backend: GET /api/support/my-tickets
        const res = await API.get("/support/my-tickets", {
          params: {
            status: filters.status === "all" ? "" : filters.status,
            search: filters.search || "",
          },
        });
        const list = Array.isArray(res.data?.tickets) ? res.data.tickets : [];
        setTickets(list);
      } catch (e) {
        console.error(e);
        setTickets([]);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [filters.status, filters.search]);

  useEffect(() => {
    setPage(1);
  }, [filters.status, filters.search]);

  const filteredLocal = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    let list = tickets;

    if (filters.status && filters.status !== "all") {
      list = list.filter((t) => t.status === filters.status);
    }

    if (q) {
      list = list.filter((t) => {
        const values = [t.ticket_code, t.subject, t.issue_type, t.booking_id, t.status];
        return values.filter(Boolean).some((v) => String(v).toLowerCase().includes(q));
      });
    }

    return list;
  }, [tickets, filters.status, filters.search]);

  const totalPages = Math.max(1, Math.ceil(filteredLocal.length / perPage));
  const pageSafe = Math.min(page, totalPages);

  const start = (pageSafe - 1) * perPage;
  const current = filteredLocal.slice(start, start + perPage);

  const StatusIcon = ({ status }) => {
    if (status === "resolved") return <FaCheckCircle color="#16a34a" />;
    if (status === "pending") return <FaClock color="#2563eb" />;
    if (status === "open") return <FaExclamationCircle color="#d97706" />;
    return null;
  };

  return (
    <PageLayout>
      <div
        style={{
          borderRadius: 30,
          background: "rgba(255,255,255,.86)",
          border: "1px solid rgba(226,232,240,.8)",
          boxShadow: "0 10px 30px rgba(15,23,42,.05)",
          overflow: "hidden",
        }}
      >
        <div style={{ padding: 30 }}>
          <div style={{ marginBottom: 10 }}>
            <button
              type="button"
              onClick={() => navigate("/support-center")}
              style={{
                height: 42,
                padding: "0 16px",
                borderRadius: 12,
                border: "1px solid #e2e8f0",
                background: "#fff",
                color: "#2563eb",
                fontWeight: 900,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#eff6ff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#fff";
              }}
            >
              <span style={{ display: "inline-flex", lineHeight: 0 }}>
                <FaArrowLeft size={18} />
              </span>
              <span>Back to Support Center</span>
            </button>
          </div>

          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <div>
              <h2 style={{ fontWeight: 900, color: "#0f172a", marginBottom: 6 }}>My Support Tickets</h2>
              <div style={{ color: "#64748b", fontWeight: 700 }}>Search, filter and view details.</div>
            </div>


            <div className="d-flex gap-2 flex-wrap">
              <div style={{ position: "relative" }}>
                <FaSearch style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "#64748b" }} />
                <input
                  className="form-control"
                  value={filters.search}
                  onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                  placeholder="Search Ticket"
                  style={{ width: 220, height: 48, paddingLeft: 42, borderRadius: 16, border: "1px solid #dbe2ea", fontWeight: 800 }}
                />
              </div>

              <select
                className="form-select"
                value={filters.status}
                onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
                style={{ width: 170, borderRadius: 16, border: "1px solid #dbe2ea", fontWeight: 800 }}
              >
                <option value="all">All</option>
                <option value="open">Open</option>
                <option value="pending">Pending</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </div>

          <div style={{ marginTop: 24 }}>
            {loading ? (
              <div style={{ minHeight: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div className="spinner-border text-primary" role="status" />
              </div>
            ) : current.length === 0 ? (
              <div style={{ background: "#f8fafc", borderRadius: 24, padding: 50, textAlign: "center" }}>
                No tickets found.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {current.map((t) => (
                  <div
                    key={t.id}
                    style={{
                      background: "#fff",
                      borderRadius: 22,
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
                    <div style={{ minWidth: 260 }}>
                      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                        <div style={{ fontWeight: 900, color: "#0f172a" }}>Ticket ID: {t.ticket_code || "—"}</div>
                        <StatusBadge status={t.status} />
                      </div>
                      <div style={{ color: "#334155", fontWeight: 800, marginTop: 6 }}>
                        {t.subject}
                      </div>
                      <div style={{ color: "#64748b", fontWeight: 700, marginTop: 4, fontSize: 13 }}>
                        {t.issue_type} · Booking: {t.booking_id || "—"}
                      </div>
                      <div style={{ color: "#64748b", fontWeight: 700, marginTop: 4, fontSize: 13 }}>
                        Created: {t.created_at ? new Date(t.created_at).toLocaleString("en-IN") : "—"}
                      </div>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                      <StatusIcon status={t.status} />
                      <Link
                        to={`/ticket/${t.id}`}
                        style={{ textDecoration: "none" }}
                      >
                        <button
                          className="btn"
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
                          View Details <FaArrowRight style={{ marginLeft: 8 }} />
                        </button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="d-flex justify-content-center align-items-center gap-2" style={{ marginTop: 22, flexWrap: "wrap" }}>
            <button
              className="btn btn-light"
              disabled={pageSafe <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              style={{ height: 36, borderRadius: 12, padding: "0 12px", fontWeight: 900 }}
            >
              {"< Prev"}
            </button>
            {Array.from({ length: totalPages }).slice(0, 4).map((_, i) => {
              const n = i + 1;
              return (
                <button
                  key={n}
                  className="btn"
                  onClick={() => setPage(n)}
                  style={{
                    height: 36,
                    borderRadius: 12,
                    padding: "0 12px",
                    fontWeight: 900,
                    background: pageSafe === n ? "#2563eb" : "#f1f5f9",
                    color: pageSafe === n ? "#fff" : "#0f172a",
                  }}
                >
                  {n}
                </button>
              );
            })}
            <button
              className="btn btn-light"
              disabled={pageSafe >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              style={{ height: 36, borderRadius: 12, padding: "0 12px", fontWeight: 900 }}
            >
              {"Next >"}
            </button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export default MySupportTickets;

