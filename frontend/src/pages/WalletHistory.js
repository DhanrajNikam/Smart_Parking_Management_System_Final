import { useEffect, useState } from "react";
import API from "../services/api";
import PageLayout from "../components/PageLayout";

import {
  FaWallet,
  FaArrowUp,
  FaArrowDown,
  FaHistory,
  FaMoneyBillWave,
  FaReceipt,
} from "react-icons/fa";

function WalletHistory() {

  const [rows, setRows] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // ================= FETCH =================

  const fetchTx = async () => {

    try {

      setLoading(true);

      const res = await API.get(
        "/wallet/transactions?limit=100"
      );

      setRows(res.data || []);

    } catch (err) {

      console.log(
        "fetchTx error:",
        err
      );

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchTx();

  }, []);

  // ================= STATUS STYLE =================

  const getTypeStyle = (type) => {

    if (type === "credit") {

      return {

        bg: "#dcfce7",

        color: "#15803d",

        icon:
          "linear-gradient(135deg,#22c55e,#16a34a)",

        iconEl: <FaArrowDown />,

      };

    }

    if (type === "debit") {

      return {

        bg: "#fee2e2",

        color: "#dc2626",

        icon:
          "linear-gradient(135deg,#ef4444,#dc2626)",

        iconEl: <FaArrowUp />,

      };

    }

    return {

      bg: "#e2e8f0",

      color: "#475569",

      icon:
        "linear-gradient(135deg,#64748b,#475569)",

      iconEl: <FaMoneyBillWave />,

    };

  };

  return (
    <PageLayout>
        <div
        style={{
          paddingTop: "35px",
          paddingBottom: "50px",
        }}
      >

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
            style={{
              position: "relative",
              zIndex: 2,
            }}
          >

            <div
              style={{
                color:
                  "rgba(255,255,255,.7)",

                fontWeight: "700",

                marginBottom: "10px",

                letterSpacing: "1px",
              }}
            >
              WALLET TRANSACTIONS
            </div>

            <h1
              style={{
                color: "#fff",

                fontWeight: "900",

                fontSize: "3rem",

                marginBottom: "14px",
              }}
            >
              Wallet History 📜
            </h1>

            <p
              style={{
                color:
                  "rgba(255,255,255,.82)",

                fontSize: "1.05rem",

                marginBottom: 0,
              }}
            >
              Track all wallet credits,
              refunds, debits and payment
              activities in one place.
            </p>

          </div>

        </div>

        {/* LOADING */}

        {loading ? (

          <div
            className="
              d-flex
              justify-content-center
              align-items-center
            "

            style={{
              minHeight: "250px",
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

        ) : rows.length === 0 ? (

          /* EMPTY */

          <div
            style={{
              background:
                "rgba(255,255,255,.82)",

              borderRadius: "30px",

              padding: "60px",

              textAlign: "center",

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

                borderRadius: "28px",

                background:
                  "linear-gradient(135deg,#2563eb,#06b6d4)",

                display: "flex",

                alignItems: "center",

                justifyContent:
                  "center",

                color: "#fff",

                fontSize: "36px",

                margin:
                  "0 auto 24px",

                boxShadow:
                  "0 20px 40px rgba(37,99,235,.18)",
              }}
            >
              <FaWallet />
            </div>

            <h3
              style={{
                fontWeight: "900",

                color: "#0f172a",

                marginBottom: "10px",
              }}
            >
              No Transactions Yet
            </h3>

            <p
              style={{
                color: "#64748b",

                marginBottom: 0,
              }}
            >
              Your wallet activities will
              appear here once transactions
              are made.
            </p>

          </div>

        ) : (

          /* TRANSACTIONS */

          <div
            className="
              d-flex
              flex-column
              gap-4
            "
          >

            {rows.map((r) => {

              const style =
                getTypeStyle(
                  r.type
                );

              return (

                <div
                  key={r.id}

                  style={{
                    background:
                      "rgba(255,255,255,.82)",

                    backdropFilter:
                      "blur(16px)",

                    borderRadius:
                      "28px",

                    padding:
                      "26px 30px",

                    border:
                      "1px solid rgba(226,232,240,.8)",

                    boxShadow:
                      "0 10px 30px rgba(15,23,42,.05)",

                    transition:
                      "all .3s ease",
                  }}

                  onMouseEnter={(e) => {

                    e.currentTarget.style.transform =
                      "translateY(-4px)";

                    e.currentTarget.style.boxShadow =
                      "0 18px 40px rgba(37,99,235,.08)";

                  }}

                  onMouseLeave={(e) => {

                    e.currentTarget.style.transform =
                      "translateY(0px)";

                    e.currentTarget.style.boxShadow =
                      "0 10px 30px rgba(15,23,42,.05)";

                  }}
                >

                  <div
                    className="
                      d-flex
                      justify-content-between
                      align-items-center
                      flex-wrap
                      gap-4
                    "
                  >

                    {/* LEFT */}

                    <div
                      className="
                        d-flex
                        align-items-center
                        gap-4
                      "
                    >

                      {/* ICON */}

                      <div
                        style={{
                          width: "64px",
                          height: "64px",

                          borderRadius:
                            "22px",

                          background:
                            style.icon,

                          display: "flex",

                          alignItems:
                            "center",

                          justifyContent:
                            "center",

                          color: "#fff",

                          fontSize:
                            "24px",

                          boxShadow:
                            "0 18px 34px rgba(15,23,42,.08)",
                        }}
                      >
                        {style.iconEl}
                      </div>

                      {/* DETAILS */}

                      <div>

                        <div
                          className="
                            d-flex
                            align-items-center
                            gap-3
                            flex-wrap
                            mb-2
                          "
                        >

                          <h3
                            style={{
                              fontWeight:
                                "900",

                              color:
                                "#0f172a",

                              margin: 0,

                              fontSize:
                                "1.5rem",
                            }}
                          >
                            ₹
                            {Number(
                              r.amount || 0
                            ).toFixed(2)}
                          </h3>

                          <div
                            style={{
                              background:
                                style.bg,

                              color:
                                style.color,

                              padding:
                                "6px 14px",

                              borderRadius:
                                "999px",

                              fontSize:
                                "12px",

                              fontWeight:
                                "800",

                              textTransform:
                                "capitalize",
                            }}
                          >
                            {r.type}
                          </div>

                        </div>

                        {/* DESCRIPTION */}

                        <div
                          className="
                            d-flex
                            align-items-center
                            gap-2
                            mb-2
                          "

                          style={{
                            color:
                              "#334155",

                            fontWeight:
                              "700",
                          }}
                        >
                          <FaReceipt />

                          {r.description ||
                            "Wallet Transaction"}
                        </div>

                        {/* META */}

                        <div
                          className="
                            d-flex
                            flex-wrap
                            gap-3
                          "

                          style={{
                            color:
                              "#64748b",

                            fontSize:
                              "14px",

                            fontWeight:
                              "700",
                          }}
                        >

                          <div>
                            TXN ID:
                            {" "}
                            #{r.id}
                          </div>

                          <div>
                            Booking:
                            {" "}
                            {r.booking_id ||
                              "-"}
                          </div>

                          <div>
                            {r.created_at
                              ? new Date(
                                  r.created_at
                                ).toLocaleString(
                                  "en-IN"
                                )
                              : "-"}
                          </div>

                        </div>

                      </div>

                    </div>

                    {/* RIGHT */}

                    <div
                      style={{
                        textAlign:
                          "right",
                      }}
                    >

                      <div
                        style={{
                          color:
                            "#64748b",

                          fontWeight:
                            "700",

                          marginBottom:
                            "6px",
                        }}
                      >
                        Transaction Amount
                      </div>

                      <div
                        style={{
                          fontWeight:
                            "900",

                          fontSize:
                            "2rem",

                          color:
                            style.color,
                        }}
                      >
                        {r.type ===
                        "credit"
                          ? "+"
                          : "-"}
                        ₹
                        {Number(
                          r.amount || 0
                        ).toFixed(2)}
                      </div>

                    </div>

                  </div>

                </div>

              );

            })}

          </div>

        )}
      </div>
    </PageLayout>
  );

}

export default WalletHistory;