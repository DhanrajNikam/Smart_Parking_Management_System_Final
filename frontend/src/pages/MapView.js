import { useEffect, useState, useMemo, useRef } from "react";


import { useNavigate } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
} from "react-leaflet";
import API from "../services/api";
import L from "leaflet";

import "leaflet/dist/leaflet.css";

import PageLayout from "../components/PageLayout";

import {
  FaSearch,
  FaHeart,
  FaStar,
  FaSyncAlt,
} from "react-icons/fa";

// ================= FIX LEAFLET ICONS =================
// Prevent default marker icon URL resolution issues.
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
});

function MapView() {
  const navigate = useNavigate();

  const [location, setLocation] = useState(null);
  const [parkings, setParkings] = useState([]);

  const [radius, setRadius] = useState(25);

  const [showAllParking, setShowAllParking] = useState(false);
  const expandedSectionRef = useRef(null);

  const [favorites, setFavorites] = useState([]);


  const [search, setSearch] = useState("");


  const [availableOnly, setAvailableOnly] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const [toast, setToast] = useState("");

  useEffect(() => {
    getCurrentLocation();
    fetchFavorites();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        setLocation([lat, lng]);
        fetchNearbyParking(lat, lng, radius);
      },
      () => {
        // fallback
        const lat = 19.9975;
        const lng = 73.7898;

        setLocation([lat, lng]);
        fetchNearbyParking(lat, lng, radius);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 3000,
      }
    );
  };

  const fetchNearbyParking = async (lat, lng, r) => {
    try {
      const res = await API.get(
        `/parking/nearby?latitude=${lat}&longitude=${lng}&radius=${r}`
      );
      setParkings(res.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchFavorites = async () => {
    try {
      const res = await API.get("/favorites/my");
      setFavorites((res.data || []).map((f) => f.id));
    } catch (error) {
      console.log(error);
    }
  };

  const toggleFavorite = async (locationId) => {
    try {
      if (favorites.includes(locationId)) {
        await API.delete(`/favorites/remove/${locationId}`);
        setFavorites(favorites.filter((id) => id !== locationId));
        setToast("Removed from favorites");
      } else {
        await API.post("/favorites/add", {
          location_id: locationId,
        });
        setFavorites([...favorites, locationId]);
        setToast("Added to favorites");
      }
    } catch {
      setToast("Favorite failed");
    }
  };

  const filteredParkings = useMemo(() => {
    let list = [...parkings];

    list = list.filter((p) => {
      const text = `${p.name} ${p.address || ""}`.toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase());

      const matchesAvailable = availableOnly
        ? Number(p.available_slots) > 0
        : true;

      const matchesFavorites = favoritesOnly
        ? favorites.includes(p.id)
        : true;

      return matchesSearch && matchesAvailable && matchesFavorites;
    });

    return list;
  }, [parkings, search, availableOnly, favoritesOnly, favorites]);


  const getZoomLevel = () => {
    if (radius <= 1) return 16;
    if (radius <= 2) return 15;
    if (radius <= 5) return 14;
    if (radius <= 10) return 13;
    if (radius <= 25) return 11;
    return 10;
  };

  const selectParking = (parkingId) => {
    if (!parkingId) return;
    navigate(`/slots/${parkingId}`);
  };

  if (!location) {
    return (
      <PageLayout>
        <div className="text-center py-5">
          <h3>Loading map...</h3>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {/* HERO */}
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
          className="
            d-flex
            justify-content-between
            align-items-center
            flex-wrap
            gap-3
          "
        >
          <div>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "900",
                color: "#0f172a",
                marginBottom: "6px",
              }}
            >
              Find Nearby Parking 📍
            </h1>
            <p
              style={{
                fontSize: "13px",
                color: "#64748b",
                marginBottom: 0,
              }}
            >
              Accurate current location + smooth auto-center.
            </p>
          </div>

          <button
            className="btn btn-light"
            onClick={getCurrentLocation}
            style={{
              height: "42px",
              padding: "0 16px",
              borderRadius: "10px",
              fontWeight: "700",
              fontSize: "13px",
              border: "1px solid #e2e8f0",
            }}
          >
            <FaSyncAlt className="me-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* FILTER BAR */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: "18px",
          padding: "16px",
          marginBottom: "16px",
          border: "1px solid #e2e8f0",
        }}
      >
        <div
          className="
            d-flex
            flex-wrap
            gap-2
            align-items-center
          "
        >
          {/* SEARCH */}
          <div
            style={{
              position: "relative",
              flex: 1,
              minWidth: "220px",
            }}
          >
            <FaSearch
              style={{
                position: "absolute",
                top: "15px",
                left: "14px",
                color: "#94a3b8",
                fontSize: "13px",
              }}
            />
            <input
              type="search"
              placeholder="Search parking..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                height: "42px",
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
                paddingLeft: "38px",
                outline: "none",
                fontSize: "13px",
              }}
            />
          </div>

          {/* Availability */}
          <button
            className={`btn ${availableOnly ? "btn-primary" : "btn-light"}`}
            onClick={() => setAvailableOnly(!availableOnly)}
            style={{
              height: "42px",
              borderRadius: "10px",
              fontWeight: "700",
              fontSize: "12px",
            }}
          >
            🅿 Available
          </button>

          {/* Favorites */}
          <button
            className={`btn ${favoritesOnly ? "btn-warning" : "btn-light"}`}
            onClick={() => setFavoritesOnly(!favoritesOnly)}
            style={{
              height: "42px",
              borderRadius: "10px",
              fontWeight: "700",
              fontSize: "12px",
            }}
          >
            ⭐ Favorites
          </button>

          <select
            className="form-select"
            style={{
              width: "145px",
              height: "42px",
              borderRadius: "10px",
              fontSize: "12px",
            }}
            value={radius}
            onChange={(e) => {
              const newRadius = Number(e.target.value);
              setRadius(newRadius);
              if (location) {
                fetchNearbyParking(location[0], location[1], newRadius);
              }
            }}
          >
            <option value={1}>1 km</option>
            <option value={2}>2 km</option>
            <option value={5}>5 km</option>
            <option value={10}>10 km</option>
            <option value={25}>25 km</option>
            <option value={50}>50 km</option>
            <option value={100}>100 km</option>
          </select>

        </div>


      </div>

      {/* MAP */}
      <div
        style={{
          width: "100%",
          height: "420px",
          borderRadius: "20px",
          overflow: "hidden",
          marginBottom: "16px",
          border: "1px solid #e2e8f0",
          background: "#fff",
        }}
      >
        <MapContainer
          key={`${location?.[0]}-${location?.[1]}`}
          center={location}
          zoom={getZoomLevel()}
          scrollWheelZoom={true}
          style={{
            width: "100%",
            height: "100%",
          }}
        >
          <TileLayer
            attribution="© OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={location}>
            <Popup>Your Current Location 📍</Popup>
          </Marker>

          <Circle
            center={location}
            radius={radius * 1000}
            pathOptions={{
              color: "#2563eb",
              fillColor: "#3b82f6",
              fillOpacity: 0.12,
            }}
          />

          {filteredParkings.map((p) => {
            const available = Number(p.available_slots) > 0;
            return (
              <Marker
                key={p.id}
                position={[parseFloat(p.latitude), parseFloat(p.longitude)]}
              ><Popup>
  <div style={{ width: "280px" }}>
    <div
      style={{
        fontWeight: "900",
        fontSize: "16px",
        marginBottom: "10px",
      }}
    >
      {p.name}
    </div>

    <div
      style={{
        color: "#64748b",
        fontSize: "12px",
        marginBottom: "10px",
      }}
    >
      {p.address}
    </div>

    {available ? (
      <div
        style={{
          color: "#16a34a",
          fontWeight: "800",
          marginBottom: "8px",
        }}
      >
        🅿 Slots Available: {p.available_slots}
      </div>
    ) : (
      <div
        style={{
          color: "#dc2626",
          fontWeight: "800",
          marginBottom: "8px",
        }}
      >
        ⚠ Parking Full
      </div>
    )}

    <div style={{ marginBottom: "6px" }}>
      ⭐ {p.average_rating
        ? Number(p.average_rating).toFixed(1)
        : "No Rating"}
    </div>

    <div style={{ marginBottom: "6px" }}>
      📝 {p.total_reviews || 0} Reviews
    </div>

    <div style={{ marginBottom: "6px" }}>
      💰 ₹{p.price_per_hour}/hr
    </div>

    <div style={{ marginBottom: "14px" }}>
      📍 {p.distance
        ? Number(p.distance).toFixed(1)
        : "0"} km away
    </div>

    <div className="d-flex gap-2 flex-wrap">
      <button
        className={`btn btn-sm ${
          available
            ? "btn-primary"
            : "btn-danger"
        }`}
        disabled={!available}
        onClick={() =>
          selectParking(p.id)
        }
      >
        {available
          ? "View Slots"
          : "Parking Full"}
      </button>

      {!available && (
        <button
          className="btn btn-warning btn-sm"
          onClick={() =>
            setToast(
              "Notification request saved"
            )
          }
        >
          🔔 Notify Me
        </button>
      )}

      <button
        className={`btn btn-sm ${
          favorites.includes(p.id)
            ? "btn-warning"
            : "btn-outline-warning"
        }`}
        onClick={() =>
          toggleFavorite(p.id)
        }
      >
        {favorites.includes(p.id)
          ? "⭐ Favorited"
          : "☆ Favorite"}
      </button>
    </div>
  </div>
</Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      {/* Nearby Parking Cards */}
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
            <div style={{ fontWeight: "900", fontSize: "18px" }}>Nearby Parking</div>
            <div style={{ color: "#64748b", fontWeight: "700", fontSize: "12px" }}>
              {filteredParkings.length} locations found
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowAllParking((v) => {
                const next = !v;
                if (next) {
                  setTimeout(() => {
                    expandedSectionRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }, 0);
                }
                return next;
              });
            }}
            style={{
              height: "40px",
              borderRadius: "12px",
              border: "1px solid #2563eb",
              background: "#ffffff",
              color: "#2563eb",
              padding: "0 16px",
              fontWeight: "800",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#2563eb";
              e.currentTarget.style.color = "#ffffff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#ffffff";
              e.currentTarget.style.color = "#2563eb";
            }}
          >
            {showAllParking ? "Show Less" : "View All →"}
          </button>

        </div>


        {filteredParkings.length === 0 ? (
          <div
            className="alert alert-warning"
            style={{ marginBottom: 0 }}
          >
            No parking locations found within {radius} km.
          </div>
        ) : (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "14px",
              }}
            >
              {filteredParkings.map((p, idx) => {
                if (!showAllParking && idx >= 4) return null;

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
                        gap: "12px",
                        alignItems: "flex-start",
                        marginBottom: "8px",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: "900", fontSize: "16px" }}>{p.name}</div>
                        <div style={{ color: "#64748b", fontWeight: "700", fontSize: "12px" }}>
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
                        gap: "8px",
                        flexWrap: "wrap",
                        alignItems: "center",
                        marginBottom: "12px",
                      }}
                    >
                      <span
                        style={{
                          background: available ? "#dcfce7" : "#fee2e2",
                          color: available ? "#15803d" : "#dc2626",
                          padding: "6px 10px",
                          borderRadius: "999px",
                          fontSize: "12px",
                          fontWeight: "900",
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
                          fontSize: "12px",
                          fontWeight: "900",
                        }}
                      >
                        ₹{p.price_per_hour}/hr
                      </span>
                    </div>

                    <button
                      className={`btn w-100 ${available ? "btn-primary" : "btn-danger"}`}
                      style={{ borderRadius: "14px", fontWeight: "900" }}
                      onClick={() => selectParking(p.id)}
                      disabled={!available}
                    >
                      Select Parking
                    </button>
                  </div>
                );
              })}
                        </div>
          </>
        )}
      </div>

      {/* Toast */}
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

export default MapView;

