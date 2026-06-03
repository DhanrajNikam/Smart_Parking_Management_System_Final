import { useEffect, useState } from "react";
import API from "../services/api";
import PageLayout from "../components/PageLayout";

import {
  FaBell,
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
  FaEnvelopeOpenText,
  FaArrowRight,
} from "react-icons/fa";

function Notifications() {

  const [notifications, setNotifications] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // ================= FETCH =================

  useEffect(() => {

    fetchNotifications();

  }, []);

  const fetchNotifications =
    async () => {

      try {

        setLoading(true);

        const res = await API.get(
          "/notifications/my"
        );

        setNotifications(
          res.data || []
        );

      } catch (error) {

        console.log(
          "Fetch notifications error:",
          error
        );

      } finally {

        setLoading(false);

      }

    };

  // ================= MARK SINGLE =================

  const markAsRead =
    async (id) => {

      try {

        await API.put(
          `/notifications/read/${id}`
        );

        fetchNotifications();

      } catch (error) {

        console.log(
          "Mark read error:",
          error
        );

      }

    };

  // ================= MARK ALL =================

  const markAllAsRead =
    async () => {

      try {

        const unread =
          notifications.filter(
            (n) => !n.is_read
          );

        for (let n of unread) {

          await API.put(
            `/notifications/read/${n.id}`
          );

        }

        fetchNotifications();

      } catch (error) {

        console.log(
          "Mark all read error:",
          error
        );

      }

    };

  // ================= ICON =================

  const getIcon = (type) => {

    if (type === "reminder") {

      return {
        icon: <FaClock />,
        bg: "linear-gradient(135deg,#f59e0b,#facc15)",
      };

    }

    if (type === "alert") {

      return {
        icon:
          <FaExclamationCircle />,

        bg:
          "linear-gradient(135deg,#ef4444,#dc2626)",
      };

    }

    return {

      icon: <FaBell />,

      bg:
        "linear-gradient(135deg,#2563eb,#06b6d4)",
    };

  };

  // ================= DATE =================

  const formatDate = (
    date
  ) => {

    return new Date(date)
      .toLocaleString(
        "en-IN",

        {
          dateStyle:
            "medium",

          timeStyle:
            "short",
        }
      );

  };

  return (
    <PageLayout>

        {/* HERO */}

        <div
          style={{
            borderRadius: "34px",

            padding: "36px 42px",

            marginBottom: "30px",

            position: "relative",

            overflow: "hidden",

            background:
              "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",

            boxShadow:
              "0 25px 60px rgba(37,99,235,.16)",
          }}
        >

          {/* GLOW */}

          <div
            style={{
              position: "absolute",

              top: "-120px",
              right: "-120px",

              width: "280px",
              height: "280px",

              borderRadius: "50%",

              background:
                "rgba(255,255,255,.08)",

              filter: "blur(20px)",
            }}
          />

          <div
            className="
              d-flex
              justify-content-between
              align-items-center
              flex-wrap
              gap-4
            "

            style={{
              position: "relative",
              zIndex: 2,
            }}
          >

            {/* LEFT */}

            <div>

              <div
                style={{
                  color:
                    "rgba(255,255,255,.7)",

                  fontWeight:
                    "700",

                  marginBottom:
                    "10px",

                  letterSpacing:
                    "1px",
                }}
              >
                SMART NOTIFICATIONS
              </div>

              <h1
                style={{
                  color: "#fff",

                  fontWeight:
                    "900",

                  fontSize:
                    "3rem",

                  marginBottom:
                    "14px",
                }}
              >
                Notifications 🔔
              </h1>

              <p
                style={{
                  color:
                    "rgba(255,255,255,.82)",

                  fontSize:
                    "1.05rem",

                  marginBottom: 0,
                }}
              >
                Stay updated with parking
                alerts, reminders and booking
                notifications.
              </p>

            </div>

            {/* BUTTON */}

            <button
              className="btn"

              onClick={
                markAllAsRead
              }

              style={{
                background:
                  "#fff",

                color:
                  "#2563eb",

                border: "none",

                borderRadius:
                  "18px",

                padding:
                  "14px 24px",

                fontWeight:
                  "900",

                boxShadow:
                  "0 18px 34px rgba(255,255,255,.14)",
              }}
            >
              Mark All Read
              <FaCheckCircle className="ms-2" />
            </button>

          </div>

        </div>

        {/* EMPTY */}

        {!loading &&
          notifications.length ===
            0 && (

            <div
              style={{
                background:
                  "rgba(255,255,255,.82)",

                backdropFilter:
                  "blur(16px)",

                borderRadius:
                  "30px",

                padding:
                  "70px 30px",

                textAlign:
                  "center",

                border:
                  "1px solid rgba(226,232,240,.8)",

                boxShadow:
                  "0 10px 30px rgba(15,23,42,.05)",
              }}
            >

              <div
                style={{
                  width: "90px",
                  height: "90px",

                  borderRadius:
                    "28px",

                  background:
                    "linear-gradient(135deg,#2563eb,#06b6d4)",

                  display: "flex",

                  alignItems:
                    "center",

                  justifyContent:
                    "center",

                  color: "#fff",

                  fontSize:
                    "36px",

                  margin:
                    "0 auto 24px",

                  boxShadow:
                    "0 20px 40px rgba(37,99,235,.18)",
                }}
              >
                <FaEnvelopeOpenText />
              </div>

              <h3
                style={{
                  fontWeight:
                    "900",

                  color:
                    "#0f172a",

                  marginBottom:
                    "10px",
                }}
              >
                No Notifications Yet
              </h3>

              <p
                style={{
                  color:
                    "#64748b",

                  marginBottom: 0,
                }}
              >
                Your latest updates and alerts
                will appear here.
              </p>

            </div>

          )}

        {/* LOADING */}

        {loading && (

          <div
            className="
              d-flex
              justify-content-center
              align-items-center
            "

            style={{
              minHeight:
                "250px",
            }}
          >

            <div
              className="spinner-border text-primary"
              role="status"

              style={{
                width: "4rem",
                height: "4rem",
              }}
            />

          </div>

        )}

        {/* NOTIFICATIONS */}

        {!loading &&
          notifications.length >
            0 && (

            <div
              className="
                d-flex
                flex-column
                gap-4
              "
            >

              {notifications.map(
                (n) => {

                  const data =
                    getIcon(
                      n.type
                    );

                  return (

                    <div
                      key={n.id}

                      style={{
                        background:
                          n.is_read
                            ? "rgba(255,255,255,.82)"
                            : "linear-gradient(135deg,rgba(37,99,235,.08),rgba(6,182,212,.08))",

                        backdropFilter:
                          "blur(16px)",

                        borderRadius:
                          "28px",

                        padding:
                          "26px 30px",

                        border:
                          n.is_read
                            ? "1px solid rgba(226,232,240,.8)"
                            : "1px solid rgba(37,99,235,.16)",

                        boxShadow:
                          n.is_read
                            ? "0 10px 30px rgba(15,23,42,.05)"
                            : "0 18px 36px rgba(37,99,235,.08)",

                        transition:
                          "all .3s ease",
                      }}

                      onMouseEnter={(
                        e
                      ) => {

                        e.currentTarget.style.transform =
                          "translateY(-4px)";

                      }}

                      onMouseLeave={(
                        e
                      ) => {

                        e.currentTarget.style.transform =
                          "translateY(0px)";

                      }}
                    >

                      <div
                        className="
                          d-flex
                          justify-content-between
                          align-items-start
                          flex-wrap
                          gap-4
                        "
                      >

                        {/* LEFT */}

                        <div
                          className="
                            d-flex
                            gap-4
                            flex-grow-1
                          "
                        >

                          {/* ICON */}

                          <div
                            style={{
                              width: "66px",
                              height: "66px",

                              borderRadius:
                                "22px",

                              background:
                                data.bg,

                              display:
                                "flex",

                              alignItems:
                                "center",

                              justifyContent:
                                "center",

                              color:
                                "#fff",

                              fontSize:
                                "26px",

                              flexShrink: 0,

                              boxShadow:
                                "0 18px 34px rgba(15,23,42,.08)",
                            }}
                          >
                            {data.icon}
                          </div>

                          {/* CONTENT */}

                          <div
                            style={{
                              flex: 1,
                            }}
                          >

                            {/* TOP */}

                            <div
                              className="
                                d-flex
                                align-items-center
                                gap-2
                                flex-wrap
                                mb-2
                              "
                            >

                              <h4
                                style={{
                                  fontWeight:
                                    "900",

                                  color:
                                    "#0f172a",

                                  marginBottom:
                                    0,
                                }}
                              >
                                {n.type ===
                                "reminder"
                                  ? "Parking Reminder"
                                  : n.type ===
                                    "alert"
                                  ? "Important Alert"
                                  : "Notification"}
                              </h4>

                              {!n.is_read && (

                                <span
                                  style={{
                                    background:
                                      "#dbeafe",

                                    color:
                                      "#2563eb",

                                    padding:
                                      "5px 12px",

                                    borderRadius:
                                      "999px",

                                    fontSize:
                                      "11px",

                                    fontWeight:
                                      "800",
                                  }}
                                >
                                  NEW
                                </span>

                              )}

                            </div>

                            {/* MESSAGE */}

                            <div
                              style={{
                                color:
                                  "#334155",

                                fontWeight:
                                  "600",

                                lineHeight:
                                  "1.8",

                                whiteSpace:
                                  "pre-line",

                                marginBottom:
                                  "14px",
                              }}
                            >
                              {n.message}
                            </div>

                            {/* DATE */}

                            <div
                              style={{
                                color:
                                  "#64748b",

                                fontWeight:
                                  "700",

                                fontSize:
                                  "14px",
                              }}
                            >
                              🕒
                              {" "}
                              {formatDate(
                                n.created_at
                              )}
                            </div>

                          </div>

                        </div>

                        {/* BUTTON */}

                        {!n.is_read && (

                          <button
                            className="btn"

                            onClick={() =>
                              markAsRead(
                                n.id
                              )
                            }

                            style={{
                              background:
                                "linear-gradient(135deg,#2563eb,#06b6d4)",

                              color:
                                "#fff",

                              border:
                                "none",

                              borderRadius:
                                "16px",

                              padding:
                                "12px 18px",

                              fontWeight:
                                "800",

                              whiteSpace:
                                "nowrap",

                              boxShadow:
                                "0 14px 28px rgba(37,99,235,.18)",
                            }}
                          >
                            Mark Read
                            <FaArrowRight className="ms-2" />
                          </button>

                        )}

                      </div>

                    </div>

                  );

                }
              )}

            </div>

          )}

    </PageLayout>
  );

}

export default Notifications;