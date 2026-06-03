import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaParking,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaWallet,
  FaHeart,
  FaHeadset,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const menus = [
    { to: "/dashboard", label: "Dashboard", icon: <FaParking /> },
    { to: "/map", label: "Find Parking", icon: <FaMapMarkerAlt /> },
    { to: "/mybookings", label: "My Bookings", icon: <FaCalendarAlt /> },
    { to: "/wallet", label: "Wallet", icon: <FaWallet /> },
    { to: "/favorites", label: "Favorites", icon: <FaHeart /> },
    { to: "/support-center", label: "Support", icon: <FaHeadset /> },
    { to: "/settings", label: "Settings", icon: <FaCog /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <aside
      style={{
        width: "100%",
        height: "100%",
        borderRight: "1px solid rgba(255,255,255,.08)",
        padding: "14px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "16px",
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
          P
        </div>

        <h2
          style={{
            margin: 0,
            color: "#fff",
            fontWeight: "800",
            fontSize: "22px",
          }}
        >
          ParkSmart
        </h2>
      </div>

      {/* Menu */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {menus.map((item) => {
          const active = location.pathname === item.to;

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

      {/* Bottom */}
      <div
        style={{
          marginTop: "auto",
        }}
      >
        <button
          onClick={handleLogout}
          style={{
            width: "100%",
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

export default Sidebar;