import { useState } from "react";
import Sidebar from "./Sidebar";

function PageLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <div className="ps-layout">
        {/* Mobile Menu Button */}
        <button
          className="ps-mobile-menu"
          onClick={() => setSidebarOpen(true)}
        >
          ☰
        </button>

        {/* Overlay */}
        {sidebarOpen && (
          <div
            className="ps-overlay"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`ps-sidebar-wrapper ${
            sidebarOpen ? "open" : ""
          }`}
        >
          <Sidebar />
        </aside>

        {/* Main Content */}
        <main className="ps-main-content">
          {children}
        </main>
      </div>

      <style>{`
        .ps-layout {
          display: flex;
          align-items: stretch;
          min-height: 100vh;
          background: #f1f5f9;
          width: 100%;
        }

        .ps-sidebar-wrapper {
          width: 260px;
          min-width: 260px;
          background: linear-gradient(180deg,#1E293B 0%, #0F172A 100%);
          display: flex;
          align-self: stretch;
          transition: all 0.3s ease;
        }

        .ps-main-content {
          flex: 1;
          min-width: 0;
          padding: 24px;
          overflow-x: hidden;
        }

        .ps-mobile-menu {
          display: none;
        }

        .ps-overlay {
          display: none;
        }

        @media (max-width: 1200px) {
          .ps-main-content {
            padding: 18px;
          }
        }

        @media (max-width: 992px) {

          .ps-mobile-menu {
            display: flex;
            align-items: center;
            justify-content: center;
            position: fixed;
            top: 15px;
            left: 15px;
            width: 48px;
            height: 48px;
            border: none;
            border-radius: 12px;
            background: #2563eb;
            color: white;
            font-size: 24px;
            cursor: pointer;
            z-index: 2000;
            box-shadow: 0 8px 20px rgba(0,0,0,.15);
          }

          .ps-overlay {
            display: block;
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,.45);
            z-index: 1400;
          }

          .ps-sidebar-wrapper {
            position: fixed;
            left: -280px;
            top: 0;
            bottom: 0;
            width: 260px;
            min-width: 260px;
            z-index: 1500;
          }

          .ps-sidebar-wrapper.open {
            left: 0;
          }

          .ps-main-content {
            width: 100%;
            padding: 75px 12px 12px;
          }
        }

        @media (max-width: 576px) {
          .ps-main-content {
            padding: 70px 10px 10px;
          }
        }
      `}</style>
    </>
  );
}

export default PageLayout;