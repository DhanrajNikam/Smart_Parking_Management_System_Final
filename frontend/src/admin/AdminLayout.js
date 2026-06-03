import AdminSidebar from "./AdminSidebar";

function AdminLayout({ children }) {
  return (
    <div
      style={{
        display: "flex",
        background: "#f1f5f9",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      {/* Admin Sidebar */}
     <div
  style={{
    width: "260px",
    minWidth: "260px",
    minHeight: "100vh",
    background: "transparent",
    borderRight: "none",
    zIndex: 100,
  }}
>
        <AdminSidebar />
      </div>


      {/* MAIN CONTENT */}
      <main
        style={{
          flex: 1,
          padding: "clamp(14px, 2.2vw, 20px)",
          overflowX: "hidden",
          minWidth: 0,
        }}
      >
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;

