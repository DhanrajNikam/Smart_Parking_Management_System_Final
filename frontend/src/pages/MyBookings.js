
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";
import PageLayout from "../components/PageLayout";

import {
  FaCar,
  FaMapMarkerAlt,
  FaClock,
  FaCalendarAlt,
  FaStar,
  FaEllipsisV,
  FaDownload,
  FaTicketAlt,
  FaTimes,
  FaEdit,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

function MyBookings() {

  const navigate = useNavigate();

  const [bookings, setBookings] =
    useState([]);

  const [activeTab, setActiveTab] =
    useState("all");

  const [extendId, setExtendId] =
    useState(null);

  const [extendHours, setExtendHours] =
    useState(1);

  const [openMenu, setOpenMenu] =
    useState(null);

  const [currentPage, setCurrentPage] =
    useState(1);

  const bookingsPerPage = 10;

  useEffect(() => {

    fetchBookings();

  }, [activeTab]);

  // ================= FETCH =================

  const fetchBookings = async () => {

    try {

      const statusParam =
        activeTab === "all"
          ? ""
          : `?status=${activeTab}`;

      const res = await API.get(
        `/bookings/my${statusParam}`
      );

      setBookings(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  // ================= DATE =================

  const formatDateTime = (date, time) => {

    const d = new Date(date);

    const [h, m, s] =
      time.split(":").map(Number);

    d.setHours(h, m, s || 0);

    return {

      date:
        d.toLocaleDateString("en-IN"),

      time:
        d.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        }),

    };

  };

  // ================= CANCEL =================

  const cancelBooking = async (id) => {

    if (
      !window.confirm(
        "Cancel this booking?"
      )
    )
      return;

    try {

      await API.put(
        `/bookings/cancel/${id}`
      );

      fetchBookings();

      alert("Booking cancelled");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Cancel failed"
      );

    }

  };

  // ================= EXTEND =================

  const handleExtend = async (booking) => {

    const extraPayment =
      (Number(booking.total_price) / Number(booking.duration))
      * extendHours;

    const confirmPayment =
      window.confirm(
        `Extend by ${extendHours} hour(s)?\n\nExtra Payment: ₹${extraPayment}`
      );

    if (!confirmPayment) return;

    navigate(
      `/payment/${booking.id}?extend=true&hours=${extendHours}&amount=${extraPayment}`
    );

  };

  // ================= STATUS =================

  const getStatusStyle = (status) => {

    if (status === "active") {

      return {
        bg: "#dcfce7",
        color: "#15803d",

        icon:
          "linear-gradient(135deg,#4f46e5,#2563eb)",
      };

    }

    if (status === "completed") {

      return {
        bg: "#e0e7ff",
        color: "#4338ca",

        icon:
          "linear-gradient(135deg,#4f46e5,#06b6d4)",
      };

    }

    return {

      bg: "#fee2e2",
      color: "#dc2626",

      icon:
        "linear-gradient(135deg,#ef4444,#dc2626)",
    };

  };

  // ================= TABS =================

  const tabs = [

    {
      key: "all",
      label: "All Bookings",
    },

    {
      key: "active",
      label: "Active",
    },

    {
      key: "completed",
      label: "Completed",
    },

    {
      key: "cancelled",
      label: "Cancelled",
    },

  ];

  // ================= PAGINATION =================

  const indexOfLastBooking =
    currentPage * bookingsPerPage;

  const indexOfFirstBooking =
    indexOfLastBooking - bookingsPerPage;

  const currentBookings =
    bookings.slice(
      indexOfFirstBooking,
      indexOfLastBooking
    );

  const totalPages =
    Math.ceil(
      bookings.length /
      bookingsPerPage
    );

  return (

    <PageLayout>

      <div
        style={{
          padding: "7px 4px",
        }}
      >

        <h1
          style={{
            fontSize: "32px",
            fontWeight: "900",
            color: "#0f172a",
            marginBottom: "2px",
          }}
        >
          My Bookings
        </h1>

        <p
          style={{
            color: "#64748b",
            fontSize: "13px",
            marginBottom: "14px",
          }}
        >
          Track, extend or cancel your reservations.
        </p>

        <div
          style={{
            display: "flex",
            gap: "8px",
            background: "#eef2ff",
            width: "fit-content",
            padding: "6px",
            borderRadius: "14px",
            marginBottom: "16px",
            flexWrap: "wrap",
          }}
        >

          {tabs.map((t) => (

            <button
              key={t.key}

              onClick={() => {

                setActiveTab(t.key);
                setCurrentPage(1);

              }}

              style={{
                border: "none",
                background:
                  activeTab === t.key
                    ? "white"
                    : "transparent",

                padding:
                  "8px 14px",

                borderRadius:
                  "10px",

                fontWeight:
                  "700",

                fontSize:
                  "13px",

                color:
                  activeTab === t.key
                    ? "#0f172a"
                    : "#64748b",

                boxShadow:
                  activeTab === t.key
                    ? "0 2px 8px rgba(0,0,0,.05)"
                    : "none",
              }}
            >
              {t.label}
            </button>

          ))}

        </div>

        {currentBookings.map((b) => {

          const dt =
            formatDateTime(
              b.booking_date,
              b.start_time
            );

          const style =
            getStatusStyle(b.status);

          return (

            <div
              key={b.id}

              style={{
                background: "white",
                borderRadius: "16px",
                padding:
                  "14px 16px",
                marginBottom: "14px",
                border:
                  "1px solid #edf2f7",
              }}
            >

              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                <div className="d-flex align-items-center gap-2">

                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius:
                        "14px",
                      background:
                        style.icon,
                      display: "flex",
                      alignItems:
                        "center",
                      justifyContent:
                        "center",
                      color: "white",
                      fontSize: "16px",
                      flexShrink: 0,
                    }}
                  >
                    <FaCar />
                  </div>

                  <div>

                    <div className="d-flex align-items-center gap-2 flex-wrap">

                      <div
                        style={{
                          fontSize:
                            "16px",
                          fontWeight:
                            "900",
                        }}
                      >
                        {b.parking_location}
                      </div>

                      <div
                        style={{
                          padding:
                            "4px 10px",
                          borderRadius:
                            "999px",
                          fontSize:
                            "10px",
                          fontWeight:
                            "900",
                          background:
                            style.bg,
                          color:
                            style.color,
                        }}
                      >
                        {b.status}
                      </div>

                    </div>

                    <div
                      className="
                        d-flex
                        gap-2
                        flex-wrap
                      "
                      style={{
                        color:
                          "#64748b",
                        fontSize:
                          "12px",
                        fontWeight:
                          "600",
                      }}
                    >

                      <span>
                        <FaMapMarkerAlt />{" "}
                        Slot {b.slot_number}
                      </span>

                      <span>
                        <FaCalendarAlt />{" "}
                        {dt.date}
                      </span>

                      <span>
                        <FaClock />{" "}
                        {dt.time}
                      </span>

                      <span>
                        {b.duration} h
                      </span>

                      <span>
                        {b.vehicle_number}
                      </span>

                    </div>

                  </div>

                </div>

                <div className="d-flex align-items-center gap-2 flex-wrap">

                  <div
                    style={{
                      textAlign: "right",
                    }}
                  >

                    <div
                      style={{
                        fontSize:
                          "10px",
                        color:
                          "#64748b",
                        fontWeight:
                          "800",
                        marginBottom: "2px",
                      }}
                    >
                      Total
                    </div>

                    <div
                      style={{
                        fontSize:
                          "24px",
                        fontWeight:
                          "900",
                        color:
                          "#0f172a",
                        lineHeight: 1,
                      }}
                    >
                      ₹{Number(b.total_price).toFixed(0)}
                    </div>

                  </div>

                  {b.status === "active" && (

                    <>

                      {extendId === b.id ? (

                        <div className="d-flex gap-2">

                          <select
                            className="form-select"

                            value={extendHours}

                            onChange={(e) =>
                              setExtendHours(Number(e.target.value))
                            }
                          >

                            <option value={1}>+1 hr</option>
                            <option value={2}>+2 hr</option>
                            <option value={3}>+3 hr</option>

                          </select>

                          <button
                            className="btn btn-success"
                            onClick={() => handleExtend(b)}
                            style={{
                              height: "38px",
                              padding: "0 14px",
                              borderRadius: "12px",
                              fontSize: "13px",
                              fontWeight: "800",
                            }}
                          >
                            Save
                          </button>

                        </div>

                      ) : (

                        <button
                          className="btn btn-light"

                          onClick={() => setExtendId(b.id)}

                          style={{
                            borderRadius: "10px",
                            fontWeight: "800",
                            height: "38px",
                            padding: "0 14px",
                            fontSize: "13px",
                          }}
                        >
                          <FaEdit className="me-2" />
                          Extend
                        </button>

                      )}

                      <button
                        className="btn btn-danger"

                        onClick={() => cancelBooking(b.id)}

                        style={{
                          borderRadius: "10px",
                          fontWeight: "800",
                          height: "38px",
                          padding: "0 14px",
                          fontSize: "13px",
                        }}
                      >
                        <FaTimes className="me-2" />
                        Cancel
                      </button>

                    </>

                  )}

                  {b.status === "completed" && (

                    <button
                      className="btn"

                      onClick={() => navigate("/rating")}

                      style={{
                        background:
                          "linear-gradient(135deg,#f59e0b,#facc15)",
                        color: "white",
                        border: "none",
                        borderRadius: "10px",
                        fontWeight: "800",
                        height: "38px",
                        padding: "0 16px",
                        fontSize: "13px",
                      }}
                    >
                      <FaStar className="me-2" />
                      Rate
                    </button>

                  )}

                  <div
                    style={{
                      position: "relative",
                    }}
                  >

                    <button
                      className="btn"
                      onClick={() =>
                        setOpenMenu(openMenu === b.id ? null : b.id)
                      }
                      style={{
                        height: "38px",
                        width: "38px",
                        borderRadius: "12px",
                        padding: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FaEllipsisV style={{ fontSize: 14 }} />
                    </button>

                    {openMenu === b.id && (

                      <div
                        style={{
                          position: "absolute",
                          right: 0,
                          top: "38px",
                          width: "200px",
                          background: "white",
                          borderRadius: "16px",
                          border:
                            "1px solid #e2e8f0",
                          boxShadow:
                            "0 10px 30px rgba(0,0,0,.08)",
                          overflow: "hidden",
                          zIndex: 999,
                        }}
                      >

                        <button
                          style={{
                            width: "100%",
                            border: "none",
                            background: "white",
                            padding: "12px 14px",
                            textAlign: "left",
                            fontWeight: "800",
                            fontSize: "13px",
                          }}
                        >
                          <FaTicketAlt className="me-2" />
                          View Ticket
                        </button>

                        <button
                          style={{
                            width: "100%",
                            border: "none",
                            background: "white",
                            padding: "12px 14px",
                            textAlign: "left",
                            fontWeight: "800",
                            fontSize: "13px",
                          }}
                        >
                          <FaDownload className="me-2" />
                          Download Receipt
                        </button>

                      </div>

                    )}

                  </div>

                </div>

              </div>

            </div>

          );

        })}

        <div
          className="
            d-flex
            justify-content-center
            align-items-center
            gap-2
            mt-3
          "
        >

          <button
            className="btn btn-light"

            disabled={currentPage === 1}

            onClick={() => setCurrentPage(currentPage - 1)}
            style={{
              height: "36px",
              borderRadius: "12px",
              padding: "0 12px",
            }}
          >
            <FaChevronLeft />
          </button>

          {[...Array(totalPages)].map((_, i) => (

            <button
              key={i}

              className={`btn ${
                currentPage === i + 1
                  ? "btn-primary"
                  : "btn-light"
              }`}

              onClick={() => setCurrentPage(i + 1)}
              style={{
                height: "36px",
                borderRadius: "12px",
                padding: "0 12px",
                fontWeight: "800",
                fontSize: "13px",
              }}
            >
              {i + 1}
            </button>

          ))}

          <button
            className="btn btn-light"

            disabled={currentPage === totalPages}

            onClick={() => setCurrentPage(currentPage + 1)}
            style={{
              height: "36px",
              borderRadius: "12px",
              padding: "0 12px",
            }}
          >
            <FaChevronRight />
          </button>

        </div>

      </div>

    </PageLayout>

  );

}

export default MyBookings;

