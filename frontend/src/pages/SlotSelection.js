import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import PageLayout from "../components/PageLayout";
import ReviewRatingCard from "../components/ReviewRatingCard";

function SlotSelection() {

  const { locationId } = useParams();
  const navigate = useNavigate();

  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] =
    useState(null);

  const [reviewsPayload, setReviewsPayload] =
    useState({
      average_rating: 0,
      total_reviews: 0,
      reviews: [],
    });

  useEffect(() => {

    fetchSlots();
    fetchLocationReviews();

  }, [locationId]);

  // ================= FETCH SLOTS =================

  const fetchSlots = async () => {

    try {

      const res = await API.get(
        `/parking/${locationId}/slots`
      );

      setSlots(res.data);

    } catch (error) {

      console.log(
        "Slot Fetch Error:",
        error
      );

    }

  };

  // ================= FETCH REVIEWS =================

  const fetchLocationReviews =
    async () => {

      try {

        const res = await API.get(
          `/parking/${locationId}/reviews`
        );

        setReviewsPayload(
          res.data || {
            reviews: [],
          }
        );

      } catch (error) {

        console.log(
          "Reviews Fetch Error:",
          error
        );

      }

    };

  // ================= SLOT CLICK =================

  const handleSlotClick = (slot) => {

    const status =
      slot.display_status ||
      slot.status;

    if (status === "available") {

      navigate(
        `/booking/${slot.id}?location=${locationId}`
      );

    } else if (
      status === "reserved"
    ) {

      alert(
        "Slot reserved for future booking"
      );

    } else {

      setSelectedSlot(slot);

    }

  };

  // ================= SLOT STYLE =================

  const getSlotStyle = (status) => {

    if (status === "available") {

      return {
        background:
          "#f0fdf4",
        border:
          "2px solid #86efac",
        color: "#15803d",
      };

    }

    if (status === "occupied") {

      return {
        background:
          "#fef2f2",
        border:
          "2px solid #fca5a5",
        color: "#dc2626",
      };

    }

    return {
      background:
        "#f8fafc",
      border:
        "2px dashed #cbd5e1",
      color: "#64748b",
    };

  };

  return (

    <PageLayout>

      {/* HEADER */}

      <div
        style={{
          background: "#ffffff",
          borderRadius: "16px",
          padding: "16px",
          marginBottom: "16px",
          border:
            "1px solid #e2e8f0",
        }}
      >

        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems:
              "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >

          <div>

            <h1
              style={{
                fontSize: "36px",
                fontWeight:
                  "900",
                color: "#0f172a",
                marginBottom:
                  "4px",
                lineHeight: 1,
              }}
            >
              Select Parking Slot
            </h1>

            <p
              style={{
                color: "#64748b",
                fontSize: "14px",
                marginBottom: 0,
                marginTop: "6px",
              }}
            >
              Choose your preferred slot and continue booking
            </p>

          </div>

          <button
            onClick={() =>
              navigate("/map")
            }
            className="btn btn-outline-primary"
            style={{
              height: "42px",
              borderRadius: "12px",
              padding: "0 18px",
              fontWeight: "800",
              fontSize: "14px",
            }}
          >
            ← Back
          </button>

        </div>

      </div>

      {/* SLOT GRID */}

      <div
        style={{
          background: "#ffffff",
          borderRadius: "16px",
          padding: "16px",
          border:
            "1px solid #e2e8f0",
          marginBottom:
            "16px",
        }}
      >

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(160px,1fr))",
            gap: "14px",
          }}
        >

          {slots.map((slot) => {

            const status =
              slot.display_status ||
              slot.status;

            const style =
              getSlotStyle(
                status
              );

            const selected =
              selectedSlot?.id ===
              slot.id;

            return (

              <div
                key={slot.id}
                onClick={() =>
                  handleSlotClick(slot)
                }
                style={{
                  ...style,
                  borderRadius:
                    "16px",
                  padding: "16px",
                  cursor: "pointer",
                  transition:
                    "0.2s",
                  minHeight: "180px",
                  display: "flex",
                  flexDirection:
                    "column",
                  justifyContent:
                    "space-between",
                  boxShadow:
                    selected
                      ? "0 0 0 4px rgba(37,99,235,.12)"
                      : "none",
                }}
              >

                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems:
                      "center",
                  }}
                >

                  <div
                    style={{
                      fontSize:
                        "36px",
                      fontWeight:
                        "900",
                      lineHeight: 1,
                    }}
                  >
                    {slot.slot_number}
                  </div>

                  <div
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius:
                        "50%",
                      background:
                        status ===
                        "available"
                          ? "#22c55e"
                          : status ===
                            "occupied"
                          ? "#ef4444"
                          : "#cbd5e1",
                      flexShrink: 0,
                    }}
                  />

                </div>

                <div
                  style={{
                    textAlign:
                      "center",
                    fontSize: "50px",
                    lineHeight: 1,
                    transform: "translateY(-2px)",
                  }}
                >
                  🚗
                </div>

                <button
                  disabled={
                    status !==
                    "available"
                  }
                  style={{
                    width: "100%",
                    height: "42px",
                    borderRadius:
                      "12px",
                    border: "none",
                    fontWeight:
                      "800",
                    fontSize:
                      "14px",
                    background:
                      status ===
                      "available"
                        ? "#2563eb"
                        : status ===
                          "occupied"
                        ? "#ef4444"
                        : "#e2e8f0",
                    color:
                      "#ffffff",
                  }}
                >
                  {status ===
                  "available"
                    ? "Book Now"
                    : status ===
                      "occupied"
                    ? "Occupied"
                    : "Unavailable"}
                </button>

              </div>

            );

          })}

        </div>

      </div>

      {/* INFO */}

      <div
        style={{
          background: "#ffffff",
          borderRadius:
            "16px",
          padding: "18px",
          marginBottom: "16px",
          border:
            "1px solid #e2e8f0",
        }}
      >

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "1.5fr 1fr 1fr 1fr",
            gap: "12px",
            alignItems:
              "stretch",
          }}
        >

          {/* PARKING DETAILS */}

          <div
            style={{
              display: "flex",
              flexDirection:
                "column",
              justifyContent:
                "space-between",
              padding: "4px",
            }}
          >

            <div>

              <div
                style={{
                  display: "flex",
                  alignItems:
                    "center",
                  gap: "10px",
                  marginBottom:
                    "8px",
                }}
              >

                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius:
                      "14px",
                    background:
                      "linear-gradient(135deg,#2563eb,#60a5fa)",
                    display: "flex",
                    alignItems:
                      "center",
                    justifyContent:
                      "center",
                    fontSize: "18px",
                    color: "#fff",
                    flexShrink: 0,
                  }}
                >
                  🅿
                </div>

                <div>

                  <h2
                    style={{
                      fontWeight:
                        "900",
                      marginBottom:
                        "2px",
                      fontSize: "22px",
                      color: "#0f172a",
                      lineHeight: 1.15,
                    }}
                  >
                    {slots?.[0]
                      ?.parking_name ||
                      "CBS Parking"}
                  </h2>

                  <div
                    style={{
                      color:
                        "#64748b",
                      fontWeight:
                        "700",
                      fontSize: "13px",
                      lineHeight: 1.2,
                    }}
                  >
                    Premium Parking Area
                  </div>

                </div>

              </div>

              <div
                style={{
                  color: "#475569",
                  fontWeight:
                    "700",
                  marginBottom:
                    "6px",
                  fontSize: "13px",
                  lineHeight: 1.2,
                }}
              >
                📍 Mahatma Nagar, Nashik
              </div>

              <div
                style={{
                  color: "#64748b",
                  fontWeight:
                    "700",
                  fontSize: "13px",
                  lineHeight: 1.2,
                }}
              >
                📍 8.9 km away
              </div>

            </div>

          </div>

          {/* RATING */}

          <div
            style={{
              border:
                "1px solid #e2e8f0",
              borderRadius:
                "16px",
              padding: "12px",
              height: "90px",
              display: "flex",
              flexDirection:
                "column",
              justifyContent:
                "space-between",
            }}
          >

            <div
              style={{
                color: "#64748b",
                fontSize: "12px",
                marginBottom: 0,
              }}
            >
              Rating
            </div>

            <div
              style={{
                fontWeight:
                  "900",
                fontSize: "18px",
                display: "flex",
                alignItems:
                  "center",
                gap: "6px",
              }}
            >
              ⭐
              {Number(
                reviewsPayload.average_rating || 0
              ).toFixed(1)}
            </div>

          </div>

          {/* REVIEWS */}

          <div
            style={{
              border:
                "1px solid #e2e8f0",
              borderRadius:
                "16px",
              padding: "12px",
              height: "90px",
              display: "flex",
              flexDirection:
                "column",
              justifyContent:
                "space-between",
            }}
          >

            <div
              style={{
                color: "#64748b",
                fontSize: "12px",
                marginBottom: 0,
              }}
            >
              Reviews
            </div>

            <div
              style={{
                fontWeight:
                  "900",
                fontSize: "18px",
                display: "flex",
                alignItems:
                  "center",
                gap: "6px",
              }}
            >
              📝
              {reviewsPayload.total_reviews}
            </div>

          </div>

          {/* PRICE */}

          <div
            style={{
              border:
                "1px solid #e2e8f0",
              borderRadius:
                "16px",
              padding: "12px",
              height: "90px",
              display: "flex",
              flexDirection:
                "column",
              justifyContent:
                "space-between",
            }}
          >

            <div
              style={{
                color: "#64748b",
                fontSize: "12px",
                marginBottom: 0,
              }}
            >
              Price / Hour
            </div>

            <div
              style={{
                fontWeight:
                  "900",
                fontSize: "18px",
                color: "#2563eb",
              }}
            >
              ₹
              {slots?.[0]
                ?.price_per_hour ||
                50}
            </div>

          </div>

        </div>

      </div>

      {/* LEGEND */}

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom:
            "12px",
        }}
      >

        <div
          style={{
            background:
              "#dcfce7",
            color: "#166534",
            padding:
              "8px 14px",
            borderRadius:
              "999px",
            fontWeight:
              "800",
            fontSize: "12px",
          }}
        >
          🟢 Available
        </div>

        <div
          style={{
            background:
              "#fee2e2",
            color: "#991b1b",
            padding:
              "8px 14px",
            borderRadius:
              "999px",
            fontWeight:
              "800",
            fontSize: "12px",
          }}
        >
          🔴 Occupied
        </div>

        <div
          style={{
            background:
              "#f8fafc",
            color: "#64748b",
            padding:
              "8px 14px",
            borderRadius:
              "999px",
            border:
              "1px dashed #cbd5e1",
            fontWeight:
              "800",
            fontSize: "12px",
          }}
        >
          ⚪ Not Available
        </div>

      </div>

      {/* REVIEWS */}

      <div
        style={{
          background: "#ffffff",
          borderRadius:
            "16px",
          padding: "18px",
          border:
            "1px solid #e2e8f0",
        }}
      >

        <h3
          style={{
            fontWeight:
              "900",
            marginBottom:
              "14px",
            fontSize: "16px",
          }}
        >
          Recent Reviews
        </h3>

        {reviewsPayload?.reviews
          ?.length ? (

          <div
            style={{
              display: "grid",
              gap: "12px",
            }}
          >

            {reviewsPayload.reviews.map(
              (r) => (

                <ReviewRatingCard
                  key={r.id}
                  review={r}
                />

              )
            )}

          </div>

        ) : (

          <div
            style={{
              textAlign:
                "center",
              padding:
                "28px 16px",
              color: "#64748b",
              fontWeight:
                "700",
            }}
          >
            No reviews yet
          </div>

        )}

      </div>

    </PageLayout>

  );

}

export default SlotSelection;

