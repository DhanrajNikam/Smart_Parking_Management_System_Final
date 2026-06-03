import { useEffect, useState } from "react";
import API from "../services/api";
import PageLayout from "../components/PageLayout";
import { useNavigate } from "react-router-dom";

import {
  FaWallet,
  FaArrowLeft,
  FaArrowRight,
  FaUniversity,
  FaMoneyBillWave,
  FaQrcode,
  FaShieldAlt,
} from "react-icons/fa";

function RefundRequest() {

  const navigate = useNavigate();

  const [wallet, setWallet] =
    useState(0);

  const [amount, setAmount] =
    useState(0);

  const [payment_method, setPaymentMethod] =
    useState("upi");

  const [upi_id, setUpiId] =
    useState("");

  const [account_number, setAccountNumber] =
    useState("");

  const [ifsc_code, setIfscCode] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // ================= FETCH WALLET =================

  const fetchWallet = async () => {

    try {

      const res = await API.get(
        "/wallet/balance"
      );

      setWallet(
        Number(
          res.data.wallet || 0
        )
      );

    } catch (e) {

      console.log(e);

    }

  };

  useEffect(() => {

    fetchWallet();

  }, []);

  // ================= SUBMIT =================

  const submit = async (e) => {

    e.preventDefault();

    if (
      !amount ||
      Number(amount) <= 0
    ) {

      alert("Enter valid amount");

      return;

    }

    if (
      Number(amount) > wallet
    ) {

      alert(
        "Amount cannot exceed wallet balance"
      );

      return;

    }

    if (
      payment_method === "upi" &&
      !upi_id.trim()
    ) {

      alert("Enter UPI ID");

      return;

    }

    if (
      payment_method === "bank" &&
      (
        !account_number.trim() ||
        !ifsc_code.trim()
      )
    ) {

      alert(
        "Enter account number and IFSC"
      );

      return;

    }

    setLoading(true);

    try {

      const payload = {

        amount:
          Number(amount),

        payment_method,

        upi_id:
          payment_method === "upi"
            ? upi_id.trim()
            : null,

        account_number:
          payment_method === "bank"
            ? account_number.trim()
            : null,

        ifsc_code:
          payment_method === "bank"
            ? ifsc_code.trim()
            : null,

      };

      const res = await API.post(
        "/wallet/refund/request",
        payload
      );

      alert(
        res.data?.message ||
        "Refund request submitted"
      );

      navigate(
        "/wallet/transactions"
      );

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Refund request failed"
      );

    } finally {

      setLoading(false);

    }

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
              REFUND REQUEST
            </div>

            <h1
              style={{
                color: "#fff",

                fontWeight: "900",

                fontSize: "3rem",

                marginBottom: "14px",
              }}
            >
              Withdraw Refund 💸
            </h1>

            <p
              style={{
                color:
                  "rgba(255,255,255,.82)",

                fontSize: "1.05rem",

                marginBottom: 0,
              }}
            >
              Transfer your refund balance
              directly to your UPI or bank
              account securely.
            </p>

          </div>

        </div>

        <div className="row g-4">

          {/* LEFT */}

          <div className="col-lg-7">

            <div
              style={{
                background:
                  "rgba(255,255,255,.82)",

                backdropFilter:
                  "blur(16px)",

                borderRadius:
                  "30px",

                padding:
                  "34px",

                border:
                  "1px solid rgba(226,232,240,.8)",

                boxShadow:
                  "0 10px 30px rgba(15,23,42,.05)",
              }}
            >

              {/* TOP */}

              <div
                className="
                  d-flex
                  justify-content-between
                  align-items-center
                  flex-wrap
                  gap-3
                  mb-4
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
                        "5px",
                    }}
                  >
                    Available Wallet Balance
                  </div>

                  <h1
                    style={{
                      fontWeight:
                        "900",

                      fontSize:
                        "3.4rem",

                      color:
                        "#0f172a",

                      marginBottom: 0,
                    }}
                  >
                    ₹
                    {wallet.toFixed(
                      2
                    )}
                  </h1>

                </div>

                <div
                  style={{
                    width: "82px",
                    height: "82px",

                    borderRadius:
                      "26px",

                    background:
                      "linear-gradient(135deg,#2563eb,#06b6d4)",

                    display: "flex",

                    alignItems:
                      "center",

                    justifyContent:
                      "center",

                    color: "#fff",

                    fontSize:
                      "34px",

                    boxShadow:
                      "0 20px 40px rgba(37,99,235,.22)",
                  }}
                >
                  <FaWallet />
                </div>

              </div>

              {/* FORM */}

              <form onSubmit={submit}>

                {/* AMOUNT */}

                <div className="mb-4">

                  <label
                    className="mb-2"

                    style={{
                      fontWeight:
                        "800",

                      color:
                        "#334155",
                    }}
                  >
                    Refund Amount
                  </label>

                  <div
                    style={{
                      position:
                        "relative",
                    }}
                  >

                    <FaMoneyBillWave
                      style={{
                        position:
                          "absolute",

                        left: "18px",
                        top: "50%",

                        transform:
                          "translateY(-50%)",

                        color:
                          "#64748b",
                      }}
                    />

                    <input
                      type="number"

                      className="form-control"

                      value={amount}

                      onChange={(e) =>
                        setAmount(
                          e.target.value
                        )
                      }

                      step="0.01"

                      min="0"

                      placeholder="Enter amount"

                      style={{
                        height: "60px",

                        borderRadius:
                          "18px",

                        border:
                          "1px solid #dbe2ea",

                        paddingLeft:
                          "50px",

                        fontWeight:
                          "700",

                        fontSize:
                          "1rem",

                        boxShadow:
                          "none",
                      }}
                    />

                  </div>

                </div>

                {/* METHOD */}

                <div className="mb-4">

                  <label
                    className="mb-2"

                    style={{
                      fontWeight:
                        "800",

                      color:
                        "#334155",
                    }}
                  >
                    Payment Method
                  </label>

                  <select
                    className="form-select"

                    value={
                      payment_method
                    }

                    onChange={(e) =>
                      setPaymentMethod(
                        e.target.value
                      )
                    }

                    style={{
                      height: "60px",

                      borderRadius:
                        "18px",

                      border:
                        "1px solid #dbe2ea",

                      fontWeight:
                        "700",

                      boxShadow:
                        "none",
                    }}
                  >

                    <option value="upi">
                      UPI
                    </option>

                    <option value="bank">
                      Bank Transfer
                    </option>

                  </select>

                </div>

                {/* UPI */}

                {payment_method ===
                "upi" ? (

                  <div className="mb-4">

                    <label
                      className="mb-2"

                      style={{
                        fontWeight:
                          "800",

                        color:
                          "#334155",
                      }}
                    >
                      UPI ID
                    </label>

                    <div
                      style={{
                        position:
                          "relative",
                      }}
                    >

                      <FaQrcode
                        style={{
                          position:
                            "absolute",

                          left: "18px",
                          top: "50%",

                          transform:
                            "translateY(-50%)",

                          color:
                            "#64748b",
                        }}
                      />

                      <input
                        className="form-control"

                        value={upi_id}

                        onChange={(e) =>
                          setUpiId(
                            e.target.value
                          )
                        }

                        placeholder="name@bank"

                        style={{
                          height: "60px",

                          borderRadius:
                            "18px",

                          border:
                            "1px solid #dbe2ea",

                          paddingLeft:
                            "50px",

                          fontWeight:
                            "700",

                          boxShadow:
                            "none",
                        }}
                      />

                    </div>

                  </div>

                ) : (

                  <>

                    {/* ACCOUNT */}

                    <div className="mb-4">

                      <label
                        className="mb-2"

                        style={{
                          fontWeight:
                            "800",

                          color:
                            "#334155",
                        }}
                      >
                        Account Number
                      </label>

                      <div
                        style={{
                          position:
                            "relative",
                        }}
                      >

                        <FaUniversity
                          style={{
                            position:
                              "absolute",

                            left: "18px",
                            top: "50%",

                            transform:
                              "translateY(-50%)",

                            color:
                              "#64748b",
                          }}
                        />

                        <input
                          className="form-control"

                          value={
                            account_number
                          }

                          onChange={(e) =>
                            setAccountNumber(
                              e.target.value
                            )
                          }

                          style={{
                            height: "60px",

                            borderRadius:
                              "18px",

                            border:
                              "1px solid #dbe2ea",

                            paddingLeft:
                              "50px",

                            fontWeight:
                              "700",

                            boxShadow:
                              "none",
                          }}
                        />

                      </div>

                    </div>

                    {/* IFSC */}

                    <div className="mb-4">

                      <label
                        className="mb-2"

                        style={{
                          fontWeight:
                            "800",

                          color:
                            "#334155",
                        }}
                      >
                        IFSC Code
                      </label>

                      <input
                        className="form-control"

                        value={ifsc_code}

                        onChange={(e) =>
                          setIfscCode(
                            e.target.value
                          )
                        }

                        placeholder="SBIN000000"

                        style={{
                          height: "60px",

                          borderRadius:
                            "18px",

                          border:
                            "1px solid #dbe2ea",

                          fontWeight:
                            "700",

                          boxShadow:
                            "none",
                        }}
                      />

                    </div>

                  </>

                )}

                {/* BUTTONS */}

                <div
                  className="
                    d-flex
                    gap-3
                    flex-wrap
                    mt-4
                  "
                >

                  {/* BACK */}

                  <button
                    type="button"

                    className="btn"

                    onClick={() =>
                      navigate("/wallet")
                    }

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
                        "15px 24px",

                      fontWeight:
                        "800",
                    }}
                  >
                    <FaArrowLeft className="me-2" />
                    Back
                  </button>

                  {/* SUBMIT */}

                  <button
                    className="btn"

                    disabled={loading}

                    type="submit"

                    style={{
                      flex: 1,

                      background:
                        "linear-gradient(135deg,#2563eb,#06b6d4)",

                      border: "none",

                      color: "#fff",

                      borderRadius:
                        "18px",

                      padding:
                        "15px 24px",

                      fontWeight:
                        "800",

                      fontSize:
                        "1rem",

                      boxShadow:
                        "0 16px 32px rgba(37,99,235,.18)",
                    }}
                  >

                    {loading
                      ? "Submitting..."
                      : "Submit Refund Request"}

                    {!loading && (
                      <FaArrowRight className="ms-2" />
                    )}

                  </button>

                </div>

              </form>

            </div>

          </div>

          {/* RIGHT */}

          <div className="col-lg-5">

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
                  width: "70px",
                  height: "70px",

                  borderRadius:
                    "24px",

                  background:
                    "linear-gradient(135deg,#22c55e,#16a34a)",

                  display: "flex",

                  alignItems:
                    "center",

                  justifyContent:
                    "center",

                  color: "#fff",

                  fontSize:
                    "28px",

                  marginBottom:
                    "24px",

                  boxShadow:
                    "0 18px 34px rgba(34,197,94,.2)",
                }}
              >
                <FaShieldAlt />
              </div>

              <h3
                style={{
                  fontWeight:
                    "900",

                  color:
                    "#0f172a",

                  marginBottom:
                    "12px",
                }}
              >
                Secure Withdrawals
              </h3>

              <p
                style={{
                  color:
                    "#64748b",

                  lineHeight:
                    "1.8",

                  marginBottom:
                    "24px",
                }}
              >
                Your refund amount is processed
                securely using encrypted payment
                gateways and verified transfer
                systems.
              </p>

              {/* FEATURES */}

              <div
                className="
                  d-flex
                  flex-column
                  gap-3
                "
              >

                {[
                  "Instant refund processing",
                  "Secure UPI & bank transfer",
                  "No hidden charges",
                  "Track transaction history",
                ].map((item, i) => (

                  <div
                    key={i}

                    style={{
                      background:
                        "#f8fafc",

                      borderRadius:
                        "18px",

                      padding:
                        "16px 18px",

                      fontWeight:
                        "700",

                      color:
                        "#334155",
                    }}
                  >
                    ✅ {item}
                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>
      </div>
    </PageLayout>
  );

}

export default RefundRequest;