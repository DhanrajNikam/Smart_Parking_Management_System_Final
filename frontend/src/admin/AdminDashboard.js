import { useEffect, useMemo, useState } from "react";
import AdminLayout from "./AdminLayout";
import StatCard from "../components/ui/StatCard";
import API from "../services/api";

function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [recentBookings, setRecentBookings] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);

  useEffect(() => {
    fetchDashboardStats();
    fetchRecentBookings();
    fetchRecentActivities();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const res = await API.get("/admin/dashboard");
      setStats(res.data || {});
    } catch (error) {
      console.log("Stats error:", error);
    }
  };

  const fetchRecentBookings = async () => {
    try {
      const res = await API.get("/admin/bookings/recent?limit=4");
      setRecentBookings(res.data || []);
    } catch (error) {
      console.log("Recent bookings error:", error);
    }
  };

  const fetchRecentActivities = async () => {
    try {
      const res = await API.get("/admin/activities/recent?limit=4");
      setRecentActivities(res.data || []);
    } catch (error) {
      console.log("Recent activities error:", error);
    }
  };

  const statCards = useMemo(
    () => [
      {
        label: "Total Bookings",
        value: stats.total_bookings || 0,
        icon: "📘",
        bg: "#dbeafe",
      },
      {
        label: "Active Bookings",
        value: stats.active_bookings || 0,
        icon: "🟢",
        bg: "#dcfce7",
      },
      {
        label: "Completed",
        value: stats.completed_bookings || 0,
        icon: "✅",
        bg: "#cffafe",
      },
      {
        label: "Cancelled",
        value: stats.cancelled_bookings || 0,
        icon: "❌",
        bg: "#fee2e2",
      },

      {
        label: "Total Slots",
        value: stats.total_parking_slots || 0,
        icon: "🅿️",
        bg: "#e2e8f0",
      },
      {
        label: "Available Slots",
        value: stats.available_slots || 0,
        icon: "🚗",
        bg: "#dcfce7",
      },
      {
        label: "Occupied Slots",
        value: stats.occupied_slots || 0,
        icon: "🚘",
        bg: "#fef3c7",
      },
      {
        label: "Registered Users",
        value: stats.total_users || 0,
        icon: "👤",
        bg: "#e0e7ff",
      },

      {
        label: "Today's Bookings",
        value: stats.todays_bookings || 0,
        icon: "📅",
        bg: "#dbeafe",
      },
      {
        label: "Total Revenue",
        value: `₹${stats.total_revenue || 0}`,
        icon: "💰",
        bg: "#dcfce7",
      },
      {
        label: "Today's Revenue",
        value: `₹${stats.today_revenue || 0}`,
        icon: "💵",
        bg: "#cffafe",
      },
      {
        label: "Top Location",
        value: stats.top_location || "N/A",
        icon: "📍",
        bg: "#dbeafe",
      },
    ],
    [stats]
  );

  const formatTimeAgo = (value) => {
    try {
      const d = new Date(value);
      const diffMs = Date.now() - d.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 60) return `${diffMins}m ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays}d ago`;
    } catch {
      return "-";
    }
  };

  const getBookingStatusBadge = (status) => {
    const s = String(status || "").toLowerCase();
    if (s === "active") return "bg-success";
    if (s === "pending") return "bg-warning text-dark";
    if (s === "completed") return "bg-secondary";
    if (s === "cancelled") return "bg-danger";
    return "bg-secondary";
  };

  return (
    <AdminLayout>
      <div className="ps-admin-header">
        <h1 className="ps-page-title">Admin Dashboard</h1>
        <p className="ps-page-subtitle">
          Overview of parking operations at a glance
        </p>
      </div>

      <div className="ps-stat-grid ps-stat-grid--4 mb-3">
        {statCards.map((card) => (
          <StatCard
            key={card.label}
            label={card.label}
            value={card.value}
            icon={<span aria-hidden>{card.icon}</span>}
            iconBg={card.bg}
            iconColor="#0f172a"
            interactive={false}
          />
        ))}
      </div>

      <div className="row g-4 mt-2">
        <div className="col-lg-6">
          <div className="ps-card h-100">
            <div className="ps-card__body">
              <h5 className="ps-page-title mb-3" style={{ fontSize: "1.1rem" }}>
                Recent Bookings
              </h5>

              <div className="ps-table-wrap">
                <div className="table-responsive">
                  <table className="ps-table ps-table-cards align-middle">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Parking</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookings.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="text-center py-4">
                            No recent bookings.
                          </td>
                        </tr>
                      ) : (
                        recentBookings.map((b) => (
                          <tr key={b.id}>
                            <td>{b.user_name}</td>
                            <td>{b.parking_name || b.location_name || "-"}</td>
                            <td>₹{Number(b.total_price || b.amount || 0)}</td>
                            <td>
                              <span
                                className={`badge ${getBookingStatusBadge(
                                  b.status
                                )}`}
                              >
                                {b.status}
                              </span>
                            </td>
                            <td>{b.booking_date || b.date || "-"}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="ps-card h-100">
            <div className="ps-card__body">
              <h5 className="ps-page-title mb-3" style={{ fontSize: "1.1rem" }}>
                Recent Activities
              </h5>

              <div className="ps-activity-timeline">
                {recentActivities.length === 0 ? (
                  <div className="ps-empty">No recent activities.</div>
                ) : (
                  recentActivities.map((a, idx) => (
                    <div className="ps-activity-item" key={`${a.id || idx}`}> 
                      <div className="ps-activity-dot" />
                      <div className="ps-activity-content">
                        <div className="ps-activity-title">
                          {a.title || a.activity || "Activity"}
                        </div>
                        <div className="ps-activity-meta">
                          <span className="ps-activity-time">
                            {formatTimeAgo(a.created_at || a.date)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ps-activity-timeline {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 6px 0;
        }

        .ps-activity-item {
          display: grid;
          grid-template-columns: 14px 1fr;
          gap: 12px;
          align-items: start;
        }

        .ps-activity-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #22c55e;
          margin-top: 6px;
          box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.14);
        }

        .ps-activity-content {
          background: rgba(255,255,255,0.65);
          border: 1px solid var(--ps-border);
          border-radius: var(--ps-radius);
          padding: 12px 12px;
        }

        .ps-activity-title {
          font-weight: 800;
          color: var(--ps-ink);
          font-size: 14px;
          margin-bottom: 4px;
        }

        .ps-activity-meta {
          color: rgba(15, 23, 42, 0.6);
          font-weight: 700;
          font-size: 12px;
        }

        @media (max-width: 992px) {
          .ps-activity-content {
            padding: 10px 10px;
          }
        }

        @media (max-width: 768px) {
          .ps-stat-grid {
            margin-bottom: 0 !important;
          }
        }
      `}</style>
    </AdminLayout>
  );
}

export default AdminDashboard;

