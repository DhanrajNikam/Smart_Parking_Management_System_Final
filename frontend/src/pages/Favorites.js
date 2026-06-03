
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import PageLayout from "../components/PageLayout";

import {
  FaStar,
  FaMapMarkerAlt,
  FaSearch,
  FaTrash,
  FaArrowRight,
} from "react-icons/fa";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [filteredFavorites, setFilteredFavorites] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    loadFavorites();
  }, []);

  useEffect(() => {
    const filtered =
      favorites.filter((item) =>
        (
          item.name + " " + (item.address || "")
        )
          .toLowerCase()
          .includes(search.toLowerCase())
      );

    setFilteredFavorites(filtered);
  }, [search, favorites]);

  const loadFavorites = async () => {
    try {
      const res = await API.get("/favorites/my");

      setFavorites(res.data || []);
      setFilteredFavorites(res.data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (locationId) => {
    try {
      await API.delete(`/favorites/remove/${locationId}`);

      const updated = favorites.filter(
        (item) => item.id !== locationId
      );

      setFavorites(updated);
      setFilteredFavorites(updated);
    } catch (error) {
      console.log(error);
      alert("Failed to remove favorite");
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div
          style={{
            padding: "48px",
            textAlign: "center",
            fontSize: "20px",
            fontWeight: "700",
          }}
        >
          Loading Favorites...
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div
        style={{
          padding: "20px",
          background: "#f8fafc",
          minHeight: "100vh",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: "28px",
            padding: "24px",
            marginBottom: "22px",
            border: "1px solid #e2e8f0",
            display: "grid",
            gridTemplateColumns: "1.3fr .7fr",
            gap: "18px",
            alignItems: "center",
            boxShadow: "0 15px 40px rgba(15,23,42,.06)",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#eef4ff",
                color: "#2563eb",
                padding: "8px 14px",
                borderRadius: "999px",
                fontWeight: "800",
                marginBottom: "14px",
                fontSize: "14px",
              }}
            >
              <FaStar />
              Favorite Collection
            </div>

            <h1
              style={{
                fontSize: "38px",
                fontWeight: "900",
                color: "#0f172a",
                marginBottom: "10px",
                lineHeight: "1.1",
              }}
            >
              My Favorites ❤️
            </h1>

            <p
              style={{
                color: "#64748b",
                fontSize: "15px",
                lineHeight: "1.7",
                marginBottom: "0",
              }}
            >
              Access your favourite parking locations, book instantly and
              save time.
            </p>

            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "18px",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  background: "#f8fafc",
                  padding: "12px 16px",
                  borderRadius: "14px",
                  fontWeight: "900",
                  color: "#0f172a",
                  fontSize: "13px",
                }}
              >
                ❤️ {favorites.length} Saved
              </div>

              <div
                style={{
                  background: "#f8fafc",
                  padding: "12px 16px",
                  borderRadius: "14px",
                  fontWeight: "900",
                  color: "#0f172a",
                  fontSize: "13px",
                }}
              >
                🚗 Quick Access
              </div>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=80"
            alt="parking"
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
              borderRadius: "20px",
            }}
          />
        </div>

        <div
          style={{
            background: "#fff",
            borderRadius: "18px",
            padding: "14px",
            marginBottom: "22px",
            border: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <FaSearch style={{ color: "#64748b" }} />

          <input
            type="text"
            placeholder="Search favorite parking..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              border: "none",
              outline: "none",
              width: "100%",
              fontSize: "14px",
            }}
          />
        </div>

        {filteredFavorites.length === 0 ? (
          <div
            style={{
              background: "#fff",
              borderRadius: "22px",
              padding: "50px 25px",
              textAlign: "center",
              border: "1px solid #e2e8f0",
            }}
          >
            <div
              style={{
                fontSize: "60px",
                marginBottom: "14px",
              }}
            >
              ❤️
            </div>

            <h2
              style={{
                fontSize: "28px",
                fontWeight: "900",
                color: "#0f172a",
                marginBottom: "8px",
              }}
            >
              No Favorites Found
            </h2>

            <p
              style={{
                color: "#64748b",
                fontSize: "14px",
                marginBottom: "16px",
              }}
            >
              Save parking locations and access them instantly from here.
            </p>

            <button
              onClick={() => navigate("/map")}
              style={{
                background: "linear-gradient(135deg,#2563eb,#3b82f6)",
                color: "#fff",
                border: "none",
                padding: "12px 22px",
                borderRadius: "12px",
                fontWeight: "900",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Find Parking
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {filteredFavorites.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "#fff",
                  borderRadius: "22px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 10px 30px rgba(15,23,42,.06)",
                  display: "grid",
                  gridTemplateColumns: "280px 1fr",
                }}
              >
                <div>
                  <img
                    src="https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?w=1200&q=80"
                    alt="parking"
                    style={{
                      width: "100%",
                      height: "240px",
                      objectFit: "cover",
                    }}
                  />
                </div>

                <div
                  style={{
                    padding: "20px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "14px",
                      gap: "12px",
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <h2
                        style={{
                          margin: 0,
                          fontSize: "22px",
                          fontWeight: "900",
                          color: "#0f172a",
                          lineHeight: "1.2",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.name}
                      </h2>

                      <div
                        style={{
                          marginTop: "8px",
                          color: "#64748b",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          fontSize: "14px",
                          lineHeight: "1.4",
                        }}
                      >
                        <FaMapMarkerAlt />
                        <span
                          style={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                          }}
                        >
                          {item.address}
                        </span>
                      </div>
                    </div>

                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "14px",
                        background: "#fee2e2",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "20px",
                        flexShrink: 0,
                      }}
                    >
                      ❤️
                    </div>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3,1fr)",
                      gap: "10px",
                      marginBottom: "16px",
                    }}
                  >
                    <div
                      style={{
                        background: "#f8fafc",
                        borderRadius: "14px",
                        padding: "12px",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontWeight: "900",
                          fontSize: "18px",
                          color: "#0f172a",
                          lineHeight: 1.1,
                        }}
                      >
                        4
                      </div>

                      <div
                        style={{
                          color: "#64748b",
                          fontSize: "12px",
                          fontWeight: 700,
                          marginTop: "6px",
                        }}
                      >
                        Available
                      </div>
                    </div>

                    <div
                      style={{
                        background: "#f8fafc",
                        borderRadius: "14px",
                        padding: "12px",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontWeight: "900",
                          fontSize: "18px",
                          color: "#0f172a",
                          lineHeight: 1.1,
                        }}
                      >
                        24/7
                      </div>

                      <div
                        style={{
                          color: "#64748b",
                          fontSize: "12px",
                          fontWeight: 700,
                          marginTop: "6px",
                        }}
                      >
                        Open
                      </div>
                    </div>

                    <div
                      style={{
                        background: "#f8fafc",
                        borderRadius: "14px",
                        padding: "12px",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontWeight: "900",
                          fontSize: "18px",
                          color: "#0f172a",
                          lineHeight: 1.1,
                        }}
                      >
                        ⭐ 4.8
                      </div>

                      <div
                        style={{
                          color: "#64748b",
                          fontSize: "12px",
                          fontWeight: 700,
                          marginTop: "6px",
                        }}
                      >
                        Rating
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      flexWrap: "wrap",
                      marginBottom: "16px",
                    }}
                  >
                    <span
                      style={{
                        background: "#dcfce7",
                        color: "#15803d",
                        padding: "7px 12px",
                        borderRadius: "999px",
                        fontWeight: "800",
                        fontSize: "12px",
                      }}
                    >
                      Available
                    </span>

                    <span
                      style={{
                        background: "#dbeafe",
                        color: "#1d4ed8",
                        padding: "7px 12px",
                        borderRadius: "999px",
                        fontWeight: "800",
                        fontSize: "12px",
                      }}
                    >
                      ₹
                      {item.price_per_hour || item.price || 0}/hr
                    </span>

                    <span
                      style={{
                        background: "#fef3c7",
                        color: "#d97706",
                        padding: "7px 12px",
                        borderRadius: "999px",
                        fontWeight: "800",
                        fontSize: "12px",
                      }}
                    >
                      Secure Parking
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: "12px",
                      alignItems: "stretch",
                    }}
                  >
                    <button
                      onClick={() => navigate(`/slots/${item.id}`)}
                      style={{
                        flex: 1,
                        height: "46px",
                        border: "none",
                        borderRadius: "12px",
                        background:
                          "linear-gradient(135deg,#2563eb,#3b82f6)",
                        color: "#fff",
                        fontWeight: "900",
                        fontSize: "14px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                      }}
                    >
                      Book Now <FaArrowRight />
                    </button>

                    <button
                      onClick={() => removeFavorite(item.id)}
                      style={{
                        height: "46px",
                        padding: "0 18px",
                        borderRadius: "12px",
                        border: "2px solid #fecaca",
                        background: "#fff",
                        color: "#ef4444",
                        fontWeight: "900",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        fontSize: "14px",
                        flexShrink: 0,
                      }}
                    >
                      <FaTrash />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
}

export default Favorites;

