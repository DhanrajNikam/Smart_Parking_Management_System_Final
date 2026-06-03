import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import PageLayout from "../components/PageLayout";

import {
  FaParking,
  FaCar,
  FaMapMarkerAlt,
  FaHeart,
  FaArrowRight,
  FaClock,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    user_name: "",
    available_slots: 0,
    occupied_slots: 0,
    active_bookings: 0,
    favorite_locations: 0,
  });

  const [favorites, setFavorites] = useState([]);
  const [nearestParking, setNearestParking] = useState(null);

  useEffect(() => {
    fetchDashboard();
    fetchFavorites();
    fetchNearestParking();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/user/dashboard");
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchFavorites = async () => {
    try {
      const res = await API.get("/favorites/my");
      const favs = res.data || [];

      const enriched = await Promise.all(
        favs.map(async (f) => {
          try {
            const reviewRes = await API.get(`/parking/${f.id}/reviews`);
            return { ...f, ...(reviewRes.data || {}) };
          } catch {
            return f;
          }
        })
      );

      setFavorites(enriched);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchNearestParking = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        try {
          const res = await API.get(
            `/parking/nearby?latitude=${pos.coords.latitude}&longitude=${pos.coords.longitude}&radius=2&availableOnly=true&limit=1`
          );

          if (res.data.data?.length > 0) {
            setNearestParking(res.data.data[0]);
          }
        } catch (error) {
          console.log(error);
        }
      });
    }
  };

  const statCards = [
    {
      title: "Available Slots",
      value: data.available_slots,
      icon: <FaParking />,
      color: "#22c55e",
      bg: "rgba(34, 197, 94, 0.12)",
    },
    {
      title: "Occupied Slots",
      value: data.occupied_slots,
      icon: <FaCar />,
      color: "#ef4444",
      bg: "rgba(239, 68, 68, 0.12)",
    },
    {
      title: "Active Bookings",
      value: data.active_bookings,
      icon: <FaClock />,
      color: "#a855f7",
      bg: "rgba(168, 85, 247, 0.12)",
    },
    {
      title: "Favorites",
      value: data.favorite_locations,
      icon: <FaHeart />,
      color: "#ec4899",
      bg: "rgba(236, 72, 153, 0.12)",
    },
  ];

  return (
    <PageLayout>
      <div
        style={{
          background: "transparent",
          width: "100%",
        }}
      >
        <div
          style={{
            background: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: "26px",
            padding: "24px",
            marginBottom: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "18px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 14px",
                  background: "#eef2ff",
                  color: "#2563eb",
                  borderRadius: "999px",
                  fontWeight: 800,
                  marginBottom: "10px",
                  fontSize: "14px",
                }}
              >
                🚀 Smart Parking Dashboard
              </div>

              <h1
                style={{
                  fontSize: "40px",
                  fontWeight: 900,
                  color: "#0f172a",
                  marginBottom: "8px",
                  lineHeight: 1.1,
                }}
              >
                Welcome back, {data.user_name || "Vihaan Nikam"} 👋
              </h1>

              <p
                style={{
                  color: "#64748b",
                  fontSize: "16px",
                  lineHeight: "24px",
                  margin: 0,
                }}
              >
                Find nearby parking, manage bookings, and explore your favorite
                spots instantly.
              </p>
            </div>

            <button
              onClick={() => navigate("/map")}
              style={{
                width: "210px",
                height: "68px",
                border: "none",
                borderRadius: "18px",
                background: "linear-gradient(135deg,#2563eb,#3b82f6)",
                color: "white",
                fontSize: "20px",
                fontWeight: 900,
                cursor: "pointer",
              }}
            >
              Find Parking →
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "18px",
            marginBottom: "18px",
          }}
        >
          {statCards.map((item, index) => (
            <div
              key={index}
              style={{
                background: "#fff",
                borderRadius: "22px",
                border: "1px solid #e2e8f0",
                padding: "20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    color: "#64748b",
                    fontSize: "14px",
                    marginBottom: "10px",
                    fontWeight: "700",
                  }}
                >
                  {item.title}
                </div>

                <div
                  style={{
                    fontSize: "48px",
                    fontWeight: "900",
                    lineHeight: "48px",
                    color: "#0f172a",
                  }}
                >
                  {item.value}
                </div>

                <div
                  style={{
                    marginTop: "12px",
                    color: item.color,
                    fontWeight: "800",
                    fontSize: "13px",
                  }}
                >
                  All Clear!
                </div>
              </div>

              <div
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "20px",
                  background: "#f1f5f9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "30px",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "18px",
            marginBottom: "18px",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "26px",
              border: "1px solid #e2e8f0",
              padding: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "24px",
                alignItems: "flex-start",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    background: "#eef2ff",
                    color: "#2563eb",
                    padding: "10px 16px",
                    borderRadius: "999px",
                    fontWeight: "700",
                    fontSize: "14px",
                    marginBottom: "16px",
                  }}
                >
                  📍 Nearest Parking
                </div>

                <h2
                  style={{
                    fontSize: "42px",
                    fontWeight: "900",
                    lineHeight: "48px",
                    marginBottom: "14px",
                    color: "#0f172a",
                  }}
                >
                  {nearestParking?.name || "City Center Parking"}
                </h2>

                <div
                  style={{
                    color: "#64748b",
                    fontSize: "18px",
                    marginBottom: "18px",
                  }}
                >
                  {nearestParking?.address || "City Center Complex, MG Road"}
                </div>

                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                  <div
                    style={{
                      background: "#dcfce7",
                      color: "#16a34a",
                      padding: "12px 18px",
                      borderRadius: "999px",
                      fontWeight: "800",
                      fontSize: "14px",
                    }}
                  >
                    🅿 {nearestParking ? nearestParking.available_slots : "4"} Available
                  </div>

                  <div
                    style={{
                      background: "#dbeafe",
                      color: "#2563eb",
                      padding: "12px 18px",
                      borderRadius: "999px",
                      fontWeight: "800",
                      fontSize: "14px",
                    }}
                  >
                    💰 ₹{nearestParking ? nearestParking.price_per_hour : "40.00"}/hr
                  </div>
                </div>
              </div>

              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"
                alt=""
                style={{
                  width: "360px",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "22px",
                  flexShrink: 0,
                }}
              />
            </div>

            <button
              onClick={() => navigate("/map")}
              style={{
                marginTop: "24px",
                width: "100%",
                height: "68px",
                border: "none",
                borderRadius: "18px",
                background: "linear-gradient(135deg,#2563eb,#3b82f6)",
                color: "white",
                fontSize: "22px",
                fontWeight: "900",
                cursor: "pointer",
              }}
            >
              Book Now →
            </button>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: "26px",
              border: "1px solid #e2e8f0",
              padding: "24px",
              cursor: "pointer",
            }}
            onClick={() => navigate("/favorites")}
          >
            <h2
              style={{
                fontSize: "40px",
                fontWeight: "900",
                marginBottom: "24px",
                color: "#0f172a",
              }}
            >
              Favorites
            </h2>

            <div
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: "22px",
                padding: "22px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "22px",
                    fontWeight: "900",
                    marginBottom: "8px",
                  }}
                >
                  {favorites[0]?.name || "BombayNaka Parking"}
                </div>

                <div style={{ color: "#64748b", fontSize: "16px" }}>
                  ₹{favorites[0]?.price_per_hour || 65.0}/hr
                </div>
              </div>

              <div
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "20px",
                  background: "#ffe4e6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "28px",
                  flexShrink: 0,
                }}
              >
                💗
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "20px",
          }}
        >
          <div
            onClick={() => navigate("/map")}
            style={{
              background: "#ffffff",
              borderRadius: "22px",
              border: "1px solid #e2e8f0",
              padding: "22px",
              display: "flex",
              alignItems: "center",
              gap: "18px",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: "62px",
                height: "62px",
                borderRadius: "18px",
                background: "#eef2ff",
                color: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FaParking size={22} />
            </div>

            <div>
              <div style={{ fontSize: "20px", fontWeight: "800", marginBottom: "6px" }}>
                Secure Parking
              </div>
              <div style={{ color: "#64748b", fontSize: "15px" }}>24/7 monitored</div>
            </div>
          </div>

          <div
            onClick={() => navigate("/mybookings")}
            style={{
              background: "#ffffff",
              borderRadius: "22px",
              border: "1px solid #e2e8f0",
              padding: "22px",
              display: "flex",
              alignItems: "center",
              gap: "18px",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: "62px",
                height: "62px",
                borderRadius: "18px",
                background: "#eef2ff",
                color: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FaClock size={22} />
            </div>

            <div>
              <div style={{ fontSize: "20px", fontWeight: "800", marginBottom: "6px" }}>Easy Booking</div>
              <div style={{ color: "#64748b", fontSize: "15px" }}>Quick & hassle free</div>
            </div>
          </div>

          <div
            onClick={() => navigate("/wallet")}
            style={{
              background: "#ffffff",
              borderRadius: "22px",
              border: "1px solid #e2e8f0",
              padding: "22px",
              display: "flex",
              alignItems: "center",
              gap: "18px",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: "62px",
                height: "62px",
                borderRadius: "18px",
                background: "#eef2ff",
                color: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FaHeart size={22} />
            </div>

            <div>
              <div style={{ fontSize: "20px", fontWeight: "800", marginBottom: "6px" }}>Best Prices</div>
              <div style={{ color: "#64748b", fontSize: "15px" }}>Affordable rates</div>
            </div>
          </div>

          <div
            onClick={() => navigate("/dashboard")}
            style={{
              background: "#ffffff",
              borderRadius: "22px",
              border: "1px solid #e2e8f0",
              padding: "22px",
              display: "flex",
              alignItems: "center",
              gap: "18px",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: "62px",
                height: "62px",
                borderRadius: "18px",
                background: "#eef2ff",
                color: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FaMapMarkerAlt size={22} />
            </div>

            <div>
              <div style={{ fontSize: "20px", fontWeight: "800", marginBottom: "6px" }}>Live Updates</div>
              <div style={{ color: "#64748b", fontSize: "15px" }}>Real-time status</div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export default Dashboard;

