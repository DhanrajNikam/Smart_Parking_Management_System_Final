import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaParking,
  FaClipboardList,
  FaCalendarAlt,
  FaUser,
  FaChartBar,
  FaExchangeAlt,
  FaHeadset,
  FaSignOutAlt,
  FaQrcode,
} from "react-icons/fa";

function AdminSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const menus = [
    {
      to: "/admin",
      label: "Dashboard",
      icon: <FaChartBar />,
    },

    {
      to: "/admin/guard-scanner",
      label: "Guard Scanner",
      icon: <FaQrcode />,
    },

    {
      to: "/admin/manage-parking",
      label: "Manage Parking",
      icon: <FaParking />,
    },

    {
      to: "/admin/bookings",
      label: "Bookings",
      icon: <FaCalendarAlt />,
    },

    {
      to: "/admin/users",
      label: "Users",
      icon: <FaUser />,
    },

    {
      to: "/admin/reports",
      label: "Reports",
      icon: <FaClipboardList />,
    },

    {
      to: "/admin/refund-requests",
      label: "Refund Requests",
      icon: <FaExchangeAlt />,
    },

    {
      to: "/admin/support-tickets",
      label: "Support Tickets",
      icon: <FaHeadset />,
    },

    {
      to: "/admin/reviews",
      label: "Reviews",
      icon: <span aria-hidden>⭐</span>,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <aside
      style={{
        width: "260px",
        minWidth: "260px",
        minHeight: "100vh",
        height: "100%",
        background: "linear-gradient(180deg,#1E293B 0%, #0F172A 100%)",
        borderRight: "1px solid rgba(255,255,255,.08)",
        padding: "14px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* LOGO */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "22px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "12px",
            background: "linear-gradient(135deg,#2563EB,#60A5FA)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: "900",
            fontSize: "22px",
          }}
        >
          A
        </div>

        <h2
          style={{
            margin: 0,
            color: "#fff",
            fontWeight: "800",
            fontSize: "22px",
            lineHeight: 1.1,
          }}
        >
          ParkSmart
        </h2>
      </div>

      {/* MENU */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {menus.map((item) => {
          const active =
            location.pathname === item.to ||
            location.pathname.startsWith(item.to + "/");

          return (
            <Link
              key={item.to}
              to={item.to}
              style={{
                height: "48px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "0 14px",
                borderRadius: "14px",
                textDecoration: "none",
                background: active
                  ? "rgba(34,197,94,.12)"
                  : "transparent",
                border: active
                  ? "2px solid #22C55E"
                  : "1px solid transparent",
                color: active ? "#22C55E" : "#E2E8F0",
                fontWeight: "700",
                fontSize: "13px",
                transition: "all .25s ease",
              }}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* BOTTOM */}
      <div
        style={{
          marginTop: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <button
          onClick={handleLogout}
          style={{
            height: "48px",
            borderRadius: "14px",
            background: "rgba(255,255,255,.03)",
            border: "1px solid rgba(255,255,255,.10)",
            color: "#EF4444",
            fontWeight: "900",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            cursor: "pointer",
          }}
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;