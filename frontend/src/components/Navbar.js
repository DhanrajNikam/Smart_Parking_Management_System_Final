import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import API from "../services/api";
import {
  FaCar,
  FaBell,
  FaWallet,
  FaQrcode,
  FaSignOutAlt,
  FaMapMarkedAlt,
  FaCalendarAlt,
  FaHeadset,
  FaTachometerAlt,
  FaUsers,
  FaChartBar,
  FaParking,
  FaUndo,
} from "react-icons/fa";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [walletBalance, setWalletBalance] = useState(null);
  const profileRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user.role === "admin";
  const homePath = isAdmin ? "/admin" : "/dashboard";

  const initials = (user.name || user.email || "U")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeAll = useCallback(() => {
    setMenuOpen(false);
    setProfileOpen(false);
  }, []);

  useEffect(() => {
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isAdmin && user.email) {
      fetchWallet();
    }
  }, [isAdmin, user.email]);

  useEffect(() => {
    closeAll();
  }, [location.pathname, closeAll]);

  useEffect(() => {
    document.body.classList.toggle("pk-nav-open", menuOpen);
    return () => document.body.classList.remove("pk-nav-open");
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) closeAll();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [closeAll]);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const fetchUnreadCount = async () => {
    try {
      const res = await API.get("/notifications/my");
      const unread = res.data.filter((n) => !n.is_read).length;
      setUnreadCount(unread);
    } catch (error) {
      console.log("Notification fetch error:", error);
    }
  };

  const fetchWallet = async () => {
    try {
      const res = await API.get("/wallet/balance");
      setWalletBalance(Number(res.data.wallet || 0));
    } catch (error) {
      console.log("Wallet fetch error:", error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    closeAll();
    navigate("/");
  };

  const isActivePath = (path) => {
    if (path === "/admin") {
      return location.pathname === "/admin";
    }
    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  const linkClass = (path, accent = false) => {
    const active = isActivePath(path);
    const base = accent ? "pk-nav__link pk-nav__link--accent" : "pk-nav__link";
    return `${base}${active ? " is-active" : ""}`;
  };

  const drawerLinkClass = (path, accent = false) => {
    const active = isActivePath(path);
    const base = accent
      ? "pk-nav__drawer-link pk-nav__drawer-link--accent"
      : "pk-nav__drawer-link";
    return `${base}${active ? " is-active" : ""}`;
  };

  const userNavItems = [
    { to: "/dashboard", label: "Dashboard", icon: FaTachometerAlt },
    { to: "/map", label: "Find Parking", icon: FaMapMarkedAlt },
    { to: "/mybookings", label: "My Bookings", icon: FaCalendarAlt },
    { to: "/wallet", label: "Wallet", icon: FaWallet },
    { to: "/support-center", label: "Support", icon: FaHeadset },
  ];

  const adminNavItems = [
    { to: "/admin", label: "Dashboard", icon: FaTachometerAlt },
    { to: "/admin/manage-parking", label: "Manage Parking", icon: FaParking },
    { to: "/admin/bookings", label: "Bookings", icon: FaCalendarAlt },
    { to: "/admin/users", label: "Users", icon: FaUsers },
    { to: "/admin/reports", label: "Reports", icon: FaChartBar },
    { to: "/admin/refund-requests", label: "Refunds", icon: FaUndo },
    { to: "/admin/support-tickets", label: "Support", icon: FaHeadset },
    { to: "/guard-scanner", label: "QR Scanner", icon: FaQrcode, accent: true },
  ];

  const navItems = isAdmin ? adminNavItems : userNavItems;

  const renderDesktopLinks = () =>
    navItems.map(({ to, label, accent }) => (
      <Link
        key={to}
        to={to}
        className={linkClass(to, accent)}
        onClick={closeMenu}
      >
        {label}
      </Link>
    ));

  const renderDrawerLinks = () =>
    navItems.map(({ to, label, icon: Icon, accent }) => (
      <Link
        key={to}
        to={to}
        className={drawerLinkClass(to, accent)}
        onClick={closeMenu}
      >
        <Icon size={14} aria-hidden />
        {label}
      </Link>
    ));

  return (
    <header className="pk-nav" aria-label="Primary navigation">
      <div className="pk-nav__bar">
        <Link className="pk-nav__brand" to={homePath} onClick={closeAll}>
          <span className="pk-nav__logo" aria-hidden>
            <FaCar />
          </span>
          <span>ParkSmart</span>
        </Link>

        <nav className="pk-nav__links" aria-label="Main">
          {renderDesktopLinks()}
        </nav>

        <div className="pk-nav__end">
          {!isAdmin && walletBalance !== null && (
            <Link
              to="/wallet"
              className="pk-nav__chip"
              onClick={closeAll}
              title="Wallet balance"
            >
              <FaWallet size={12} aria-hidden />
              <span>₹{walletBalance.toFixed(0)}</span>
            </Link>
          )}

          <Link
            to="/notifications"
            className="pk-nav__icon-btn"
            aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
            onClick={closeAll}
          >
            <FaBell size={15} />
            {unreadCount > 0 && (
              <span className="pk-nav__badge" aria-hidden>
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </Link>

          <div className="pk-nav__profile-wrap" ref={profileRef}>
            <button
              type="button"
              className={`pk-nav__profile-trigger${profileOpen ? " is-open" : ""}`}
              aria-expanded={profileOpen}
              aria-haspopup="true"
              onClick={() => setProfileOpen((o) => !o)}
            >
              <span className="pk-nav__avatar" aria-hidden>
                {initials}
              </span>
              <span className="pk-nav__profile-name">{user.name || "Account"}</span>
              <span className="pk-nav__chevron" aria-hidden>
                ▼
              </span>
            </button>

            <div
              className={`pk-nav__dropdown${profileOpen ? " is-open" : ""}`}
              role="menu"
            >
              <div className="pk-nav__dropdown-meta">
                <div className="pk-nav__dropdown-name">{user.name || "User"}</div>
                {user.email && (
                  <div className="pk-nav__dropdown-email">{user.email}</div>
                )}
              </div>
              {!isAdmin && (
                <Link
                  to="/wallet"
                  className="pk-nav__dropdown-item"
                  role="menuitem"
                  onClick={closeAll}
                >
                  <FaWallet size={13} aria-hidden /> Wallet
                </Link>
              )}
              <button
                type="button"
                className="pk-nav__dropdown-item pk-nav__dropdown-item--danger pk-nav__dropdown-only"
                role="menuitem"
                onClick={logout}
              >
                <FaSignOutAlt size={13} aria-hidden /> Log out
              </button>
            </div>
          </div>

          <button
            type="button"
            className="pk-nav__logout-desktop"
            onClick={logout}
          >
            Log out
          </button>

          <button
            type="button"
            className={`pk-nav__burger${menuOpen ? " is-active" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="pk-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        className={`pk-nav__overlay${menuOpen ? " is-visible" : ""}`}
        aria-hidden={!menuOpen}
        onClick={closeMenu}
      />

      <aside
        id="pk-nav-drawer"
        className={`pk-nav__drawer${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
        aria-label="Mobile navigation"
      >
        <div className="pk-nav__drawer-head">
          <div className="pk-nav__drawer-user">
            <span className="pk-nav__avatar" aria-hidden>
              {initials}
            </span>
            <div className="pk-nav__drawer-user-info">
              <div className="pk-nav__drawer-user-name">
                {user.name || "User"}
              </div>
              <div className="pk-nav__drawer-user-role">
                {isAdmin ? "Administrator" : "Driver"}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="pk-nav__drawer-close"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            ✕
          </button>
        </div>

        {!isAdmin && walletBalance !== null && (
          <Link
            to="/wallet"
            className="pk-nav__drawer-wallet"
            onClick={closeMenu}
          >
            <span>
              <FaWallet className="me-2" aria-hidden />
              Wallet balance
            </span>
            <strong>₹{walletBalance.toFixed(2)}</strong>
          </Link>
        )}

        <nav className="pk-nav__drawer-nav">{renderDrawerLinks()}</nav>

        {!isAdmin && (
          <div style={{ padding: "0 1rem 0.5rem" }}>
            <Link
              to="/notifications"
              className={drawerLinkClass("/notifications")}
              onClick={closeMenu}
            >
              <FaBell size={14} aria-hidden />
              Notifications
              {unreadCount > 0 && (
                <span
                  className="pk-nav__badge"
                  style={{ position: "static", marginLeft: "auto" }}
                >
                  {unreadCount}
                </span>
              )}
            </Link>
          </div>
        )}

        <div className="pk-nav__drawer-foot">
          <button
            type="button"
            className="pk-nav__drawer-logout"
            onClick={logout}
          >
            <FaSignOutAlt className="me-2" aria-hidden />
            Log out
          </button>
        </div>
      </aside>
    </header>
  );
}

export default Navbar;



















// import React from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import { FaCar, FaSignOutAlt } from "react-icons/fa";

// function Navbar() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Helper to check if a path is active to apply glowing capsule style
//   const isActive = (path) => location.pathname === path;

//   const navItems = [
//     { name: "Dashboard", path: "/dashboard" },
//     { name: "Find Parking", path: "/map" },
//     { name: "My Bookings", path: "/bookings" },
//     { name: "Wallet", path: "/wallet" },
//     { name: "Support", path: "/support" },
//   ];

//   return (
//     <nav className="ps-navbar">
//       {/* Scoped Navbar CSS Customizations */}
//       <style>{`
//         .ps-navbar {
//           background: rgba(20, 20, 22, 0.85) !important;
//           backdrop-filter: blur(12px) !important;
//           -webkit-backdrop-filter: blur(12px) !important;
//           border-bottom: 1px solid rgba(139, 92, 246, 0.2) !important;
//           box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5), 0 1px 10px rgba(139, 92, 246, 0.05) !important;
//           padding: 0.75rem 2rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           position: sticky;
//           top: 0;
//           z-index: 1000;
//         }

//         /* Brand/Logo Alignment with Theme Match Glow */
//         .ps-navbar__brand {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           font-weight: 800;
//           font-size: 1.25rem;
//           color: #ffffff !important;
//           text-decoration: none;
//           cursor: pointer;
//         }

//         .ps-navbar__brand-icon {
//           color: #0ea5e9 !important; /* Fixed: Swapped to electric cyan to match your logo image */
//           filter: drop-shadow(0 0 8px rgba(14, 165, 233, 0.6)) !important;
//         }

//         /* Navigation Links Layout */
//         .ps-navbar__links {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           margin: 0;
//           padding: 0;
//           list-style: none;
//         }

//         .ps-navbar__item {
//           cursor: pointer;
//           padding: 0.4rem 1rem;
//           border-radius: 20px; /* Capsule pill layout matching screen */
//           color: #a1a1aa !important;
//           font-weight: 500;
//           font-size: 0.85rem;
//           transition: all 0.2s ease;
//           border: 1px solid transparent;
//         }

//         /* Hover Link State */
//         .ps-navbar__item:hover {
//           color: #ffffff !important;
//           background: rgba(255, 255, 255, 0.03);
//           border-color: rgba(139, 92, 246, 0.2);
//         }

//         /* Active Link Cyberpunk Glow Capsule */
//         .ps-navbar__item--active {
//           color: #ffffff !important;
//           background: rgba(139, 92, 246, 0.15) !important;
//           border-color: rgba(139, 92, 246, 0.4) !important;
//           box-shadow: 0 0 12px rgba(139, 92, 246, 0.2) !important;
//           font-weight: 600;
//         }

//         /* User Profile Actions Area */
//         .ps-navbar__actions {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//         }

//         .ps-navbar__profile {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: rgba(255, 255, 255, 0.04);
//           padding: 0.35rem 0.8rem;
//           border-radius: 20px;
//           border: 1px solid #27272a;
//         }

//         .ps-navbar__avatar-badge {
//           background: #2563eb;
//           color: #ffffff;
//           font-weight: 700;
//           font-size: 0.75rem;
//           width: 24px;
//           height: 24px;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .ps-navbar__username {
//           color: #e4e4e7;
//           font-size: 0.85rem;
//           font-weight: 500;
//         }

//         /* Logout Pill Button matching screenshot */
//         .ps-navbar__logout-btn {
//           background: rgba(239, 68, 68, 0.05) !important;
//           border: 1px solid rgba(239, 68, 68, 0.2) !important;
//           color: #f87171 !important;
//           padding: 0.35rem 0.9rem;
//           border-radius: 6px;
//           font-size: 0.85rem;
//           font-weight: 600;
//           display: flex;
//           align-items: center;
//           gap: 0.4rem;
//           cursor: pointer;
//           transition: all 0.2s ease;
//         }

//         .ps-navbar__logout-btn:hover {
//           background: #ef4444 !important;
//           color: #ffffff !important;
//           box-shadow: 0 0 12px rgba(239, 68, 68, 0.4) !important;
//           border-color: transparent !important;
//         }
//       `}</style>

//       {/* Brand Logo */}
//       <div className="ps-navbar__brand" onClick={() => navigate("/dashboard")}>
//         <FaCar className="ps-navbar__brand-icon" />
//         <span>ParkSmart</span>
//       </div>

//       {/* Nav Menu Links */}
//       <ul className="ps-navbar__links">
//         {navItems.map((item) => (
//           <li
//             key={item.name}
//             className={`ps-navbar__item ${
//               isActive(item.path) ? "ps-navbar__item--active" : ""
//             }`}
//             onClick={() => navigate(item.path)}
//             role="menuitem"
//           >
//             {item.name}
//           </li>
//         ))}
//       </ul>

//       {/* Profile & Logout Section */}
//       <div className="ps-navbar__actions">
//         <div className="ps-navbar__profile">
//           <div className="ps-navbar__avatar-badge">VN</div>
//           <span className="ps-navbar__username">Vihaan Nikam</span>
//         </div>
        
//         <button 
//           type="button" 
//           className="ps-navbar__logout-btn"
//           onClick={() => {
//             localStorage.removeItem("token");
//             navigate("/login");
//           }}
//         >
//           <FaSignOutAlt /> Log out
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;