import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

import PageLayout from "../components/PageLayout";

import { FaSearch, FaHeart, FaSyncAlt } from "react-icons/fa";

export default function AllParking() {
  const navigate = useNavigate();

  const [parkings, setParkings] = useState(null);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  // keep compatibility with existing favorites endpoints
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    console.log("AllParking mounted");
    fetchParkings();
    fetchFavorites();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const fetchParkings = async () => {
    try {
      // If your backend supports different endpoints, adjust here.
      // We keep it conservative to avoid touching existing API calls elsewhere.
      const res = await API.get("/parking");
      setParkings(res?.data?.data ?? []);
    } catch (e) {
      console.log(e);
      setParkings([]);
    }
  };

  const fetchFavorites = async () => {
    try {
      const res = await API.get("/favorites/my");
      setFavorites((res?.data ?? []).map((f) => f.id));
    } catch (e) {
      console.log(e);
    }
  };

  const toggleFavorite = async (locationId) => {
    try {
      if (favorites.includes(locationId)) {
        await API.delete(`/favorites/remove/${locationId}`);
        setFavorites(favorites.filter((id) => id !== locationId));
        setToast("Removed from favorites");
      } else {
        await API.post("/favorites/add", { location_id: locationId });
        setFavorites([...favorites, locationId]);
        setToast("Added to favorites");
      }
    } catch {
      setToast("Favorite failed");
    }
  };

  const filteredParkings = useMemo(() => {
    if (!parkings) return [];
    const q = search.trim().toLowerCase();
    if (!q) return parkings;
    return parkings.filter((p) => {
      const text = `${p.name} ${p.address || ""}`.toLowerCase();
      return text.includes(q);
    });
  }, [parkings, search]);

  if (!parkings) {
    return (
      <PageLayout>
        <div className="text-center py-5">Loading...</div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          padding: "22px",
          marginBottom: "16px",
          border: "1px solid #e2e8f0",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: "#0f172a" }}>
              All Parking
            </h1>
            <p style={{ fontSize: 13, color: "#64748b", marginBottom: 0 }}>
              Search and browse available parking locations.
            </p>
          </div>

          <button
            className="btn btn-light"
            onClick={() => navigate("/map")}
            style={{
              height: 42,
              padding: "0 16px",
              borderRadius: 10,
              fontWeight: 800,
              border: "1px solid #e2e8f0",
            }}
          >
            ← Back to Map
          </button>
        </div>
      </div>

      <div
        style={{
          background: "#ffffff",
          borderRadius: 18,
          padding: 16,
          marginBottom: 16,
          border: "1px solid #e2e8f0",
        }}
      >
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 220 }}>
            <FaSearch
              style={{
                position: "absolute",
                top: 15,
                left: 14,
                color: "#94a3b8",
                fontSize: 13,
              }}
            />
            <input
              type="search"
              placeholder="Search parking..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                height: 42,
                borderRadius: 12,
                border: "1px solid #e2e8f0",
                paddingLeft: 38,
                outline: "none",
                fontSize: 13,
              }}
            />
          </div>

          <button
            className="btn btn-light"
            onClick={fetchParkings}
            style={{
              height: 42,
              padding: "0 16px",
              borderRadius: 10,
              fontWeight: 800,
              border: "1px solid #e2e8f0",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <FaSyncAlt /> Refresh
          </button>
        </div>
      </div>

      <div
        style={{
          background: "#ffffff",
          borderRadius: "18px",
          padding: "16px",
          border: "1px solid #e2e8f0",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "12px",
          }}
        >
          <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>Parking Locations</div>
            <div style={{ color: "#64748b", fontWeight: 700, fontSize: 12 }}>
              {filteredParkings.length} locations found
            </div>
          </div>
        </div>

        {filteredParkings.length === 0 ? (
          <div className="alert alert-warning" style={{ marginBottom: 0 }}>
            No parking locations found.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "14px",
            }}
          >
            {filteredParkings.map((p) => {
              const available = Number(p.available_slots) > 0;
              const isFav = favorites.includes(p.id);
              return (
                <div
                  key={p.id}
                  style={{
                    border: "1px solid #e2e8f0",
                    borderRadius: "18px",
                    padding: "14px",
                    background: "#fff",
                    overflow: "hidden",
                    boxShadow: "0 10px 26px rgba(15,23,42,.04)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      alignItems: "flex-start",
                      marginBottom: 8,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 900, fontSize: 16 }}>{p.name}</div>
                      <div style={{ color: "#64748b", fontWeight: 700, fontSize: 12 }}>
                        {p.address}
                      </div>
                    </div>

                    <button
                      onClick={() => toggleFavorite(p.id)}
                      style={{
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        color: isFav ? "#f59e0b" : "#94a3b8",
                        padding: 0,
                      }}
                      aria-label="favorite"
                    >
                      <FaHeart />
                    </button>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap",
                      alignItems: "center",
                      marginBottom: 12,
                    }}
                  >
                    <span
                      style={{
                        background: available ? "#dcfce7" : "#fee2e2",
                        color: available ? "#15803d" : "#dc2626",
                        padding: "6px 10px",
                        borderRadius: "999px",
                        fontSize: 12,
                        fontWeight: 900,
                      }}
                    >
                      {available ? `Available: ${p.available_slots}` : "Parking Full"}
                    </span>
                    <span
                      style={{
                        background: "#eef2ff",
                        color: "#2563eb",
                        padding: "6px 10px",
                        borderRadius: "999px",
                        fontSize: 12,
                        fontWeight: 900,
                      }}
                    >
                      ₹{p.price_per_hour}/hr
                    </span>
                  </div>

                  <button
                    className={`btn w-100 ${available ? "btn-primary" : "btn-danger"}`}
                    style={{ borderRadius: 14, fontWeight: 900 }}
                    disabled={!available}
                    onClick={() => navigate(`/slots/${p.id}`)}
                  >
                    Select Parking
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {toast && (
        <div
          className="position-fixed bottom-0 end-0 p-3"
          style={{ zIndex: 9999 }}
        >
          <div className="toast show">
            <div className="toast-body">{toast}</div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}

