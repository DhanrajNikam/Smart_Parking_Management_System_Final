import { useEffect, useState } from "react";
import API from "../services/api";
import PageLayout from "../components/PageLayout";
import { Link } from "react-router-dom";

import {
  FaWallet,
  FaArrowRight,
  FaHistory,
  FaMoneyBillWave,
  FaShieldAlt,
} from "react-icons/fa";

function Wallet() {

  const [wallet, setWallet] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const fetchWallet = async () => {

    try {

      setLoading(true);

      const res = await API.get(
        "/wallet/balance"
      );

      setWallet(
        Number(
          res.data.wallet || 0
        )
      );

    } catch (err) {

      console.log(
        "fetchWallet error:",
        err
      );

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchWallet();

  }, []);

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
              SMART WALLET
            </div>

            <h1
              style={{
                color: "#fff",

                fontWeight: "900",

                fontSize: "3rem",

                marginBottom: "14px",
              }}
            >
              Wallet & Refunds 💳
            </h1>

            <p
              style={{
                color:
                  "rgba(255,255,255,.82)",

                fontSize: "1.05rem",

                marginBottom: 0,
              }}
            >
              Manage your refund balance and
              track all wallet transactions.
            </p>

          </div>

        </div>

        <div className="row g-4">

          {/* WALLET CARD */}

          <div className="col-lg-8">

            <div
              style={{
                background:
                  "rgba(255,255,255,.82)",

                backdropFilter:
                  "blur(16px)",

                borderRadius:
                  "30px",

                padding:
                  "35px",

                border:
                  "1px solid rgba(226,232,240,.8)",

                boxShadow:
                  "0 10px 30px rgba(15,23,42,.05)",

                transition:
                  "all .3s ease",

                overflow:
                  "hidden",

                position:
                  "relative",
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

              {/* TOP */}

              <div
                className="
                  d-flex
                  justify-content-between
                  align-items-start
                  flex-wrap
                  gap-4
                "
              >

                <div>

                  <div
                    style={{
                      color:
                        "#64748b",

                      fontWeight:
                        "700",

                      marginBottom:
                        "12px",

                      letterSpacing:
                        ".5px",
                    }}
                  >
                    AVAILABLE BALANCE
                  </div>

                  {loading ? (

                    <div
                      className="spinner-border text-primary"
                      role="status"
                    />

                  ) : (

                    <h1
                      style={{
                        fontSize:
                          "4rem",

                        fontWeight:
                          "900",

                        color:
                          "#0f172a",

                        marginBottom:
                          "10px",
                      }}
                    >
                      ₹
                      {wallet.toFixed(
                        2
                      )}
                    </h1>

                  )}

                  <div
                    className="
                      d-flex
                      align-items-center
                      gap-2
                    "

                    style={{
                      color:
                        "#16a34a",

                      fontWeight:
                        "700",
                    }}
                  >
                    <FaShieldAlt />
                    Secure Refund Wallet
                  </div>

                </div>

                {/* ICON */}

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
                      "38px",

                    boxShadow:
                      "0 20px 40px rgba(37,99,235,.25)",
                  }}
                >
                  <FaWallet />
                </div>

              </div>

              {/* BOTTOM STATS */}

              <div
                className="row g-3 mt-4"
              >

                <div className="col-md-6">

                  <div
                    style={{
                      background:
                        "#f8fafc",

                      borderRadius:
                        "20px",

                      padding:
                        "20px",
                    }}
                  >

                    <div
                      className="
                        d-flex
                        align-items-center
                        gap-3
                      "
                    >

                      <div
                        style={{
                          width: "48px",
                          height: "48px",

                          borderRadius:
                            "16px",

                          background:
                            "linear-gradient(135deg,#22c55e,#16a34a)",

                          display:
                            "flex",

                          alignItems:
                            "center",

                          justifyContent:
                            "center",

                          color:
                            "#fff",

                          boxShadow:
                            "0 12px 24px rgba(34,197,94,.22)",
                        }}
                      >
                        <FaMoneyBillWave />
                      </div>

                      <div>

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
                          Refund Status
                        </div>

                        <div
                          style={{
                            color:
                              "#0f172a",

                            fontWeight:
                              "900",

                            fontSize:
                              "1.1rem",
                          }}
                        >
                          Active
                        </div>

                      </div>

                    </div>

                  </div>

                </div>

                <div className="col-md-6">

                  <div
                    style={{
                      background:
                        "#f8fafc",

                      borderRadius:
                        "20px",

                      padding:
                        "20px",
                    }}
                  >

                    <div
                      className="
                        d-flex
                        align-items-center
                        gap-3
                      "
                    >

                      <div
                        style={{
                          width: "48px",
                          height: "48px",

                          borderRadius:
                            "16px",

                          background:
                            "linear-gradient(135deg,#f59e0b,#facc15)",

                          display:
                            "flex",

                          alignItems:
                            "center",

                          justifyContent:
                            "center",

                          color:
                            "#fff",

                          boxShadow:
                            "0 12px 24px rgba(245,158,11,.22)",
                        }}
                      >
                        <FaHistory />
                      </div>

                      <div>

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
                          Transactions
                        </div>

                        <div
                          style={{
                            color:
                              "#0f172a",

                            fontWeight:
                              "900",

                            fontSize:
                              "1.1rem",
                          }}
                        >
                          Wallet History
                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* ACTION CARD */}

          <div className="col-lg-4">

            <div
              style={{
                background:
                  "rgba(255,255,255,.82)",

                backdropFilter:
                  "blur(16px)",

                borderRadius:
                  "30px",

                padding:
                  "32px",

                border:
                  "1px solid rgba(226,232,240,.8)",

                boxShadow:
                  "0 10px 30px rgba(15,23,42,.05)",

                height: "100%",
              }}
            >

              <div
                style={{
                  color:
                    "#0f172a",

                  fontWeight:
                    "900",

                  fontSize:
                    "1.5rem",

                  marginBottom:
                    "10px",
                }}
              >
                Refund Options
              </div>

              <p
                style={{
                  color:
                    "#64748b",

                  marginBottom:
                    "28px",
                }}
              >
                Request refunds or view your
                wallet transaction history.
              </p>

              {/* REFUND */}

              <Link
                to="/refund/request"

                style={{
                  textDecoration:
                    "none",
                }}
              >

                <button
                  className="btn w-100"

                  style={{
                    background:
                      "linear-gradient(135deg,#2563eb,#06b6d4)",

                    border: "none",

                    color: "#fff",

                    borderRadius:
                      "18px",

                    padding:
                      "16px 20px",

                    fontWeight:
                      "800",

                    fontSize:
                      "1rem",

                    marginBottom:
                      "18px",

                    boxShadow:
                      "0 16px 32px rgba(37,99,235,.18)",

                    transition:
                      ".3s ease",
                  }}
                >
                  Request Refund

                  <FaArrowRight className="ms-2" />
                </button>

              </Link>

              {/* HISTORY */}

              <Link
                to="/wallet/transactions"

                style={{
                  textDecoration:
                    "none",
                }}
              >

                <button
                  className="btn w-100"

                  style={{
                    background:
                      "#fff",

                    border:
                      "1px solid #dbe2ea",

                    color:
                      "#0f172a",

                    borderRadius:
                      "18px",

                    padding:
                      "16px 20px",

                    fontWeight:
                      "800",

                    fontSize:
                      "1rem",

                    transition:
                      ".3s ease",
                  }}
                >
                  View Wallet History
                </button>

              </Link>

              {/* INFO */}

              <div
                style={{
                  marginTop:
                    "28px",

                  background:
                    "#f8fafc",

                  borderRadius:
                    "20px",

                  padding:
                    "18px",
                }}
              >

                <div
                  style={{
                    color:
                      "#0f172a",

                    fontWeight:
                      "800",

                    marginBottom:
                      "8px",
                  }}
                >
                  💡 Quick Tip
                </div>

                <div
                  style={{
                    color:
                      "#64748b",

                    fontSize:
                      "14px",

                    lineHeight:
                      "1.7",
                  }}
                >
                  Refunds are usually processed
                  instantly and added directly
                  to your ParkSmart wallet.
                </div>

              </div>

            </div>

          </div>

        </div>

    </PageLayout>
  );

}

export default Wallet;