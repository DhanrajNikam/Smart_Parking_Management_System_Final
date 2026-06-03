// import { useParams, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import API from "../services/api";
// import PageLayout from "../components/PageLayout";

// function Payment() {

//   const { bookingId } = useParams();

//   const navigate = useNavigate();

//   const [loadingMethod, setLoadingMethod] =
//     useState("");

//   const handlePayment = async (method) => {

//     try {

//       setLoadingMethod(method);

//       await API.post("/payments/pay", {
//         booking_id: bookingId,
//         payment_method: method,
//       });

//       alert("Payment Successful");

//       navigate("/confirmation");

//     } catch (error) {

//       console.log(error);

//       alert(
//         error.response?.data?.message ||
//           "Payment Failed"
//       );

//     } finally {

//       setLoadingMethod("");

//     }

//   };

//   const paymentOptions = [
//     {
//       key: "upi",
//       title: "UPI",
//       subtitle: "Pay using any UPI app",
//       icon: "📱",
//       color: "#dcfce7",
//     },
//     {
//       key: "card",
//       title: "Card",
//       subtitle: "Debit / Credit cards",
//       icon: "💳",
//       color: "#dbeafe",
//     },
//     {
//       key: "wallet",
//       title: "Wallet",
//       subtitle: "Use saved wallet balance",
//       icon: "👛",
//       color: "#fef3c7",
//     },
//     {
//       key: "cash",
//       title: "Cash",
//       subtitle: "Pay at entry / exit",
//       icon: "💵",
//       color: "#dcfce7",
//     },
//   ];

//   return (

//     <PageLayout>

//       <div
//         style={{
//           maxWidth: "1100px",
//           margin: "0 auto",
//           padding: "20px",
//         }}
//       >

//         {/* MAIN CARD */}

//         <div
//           style={{
//             background: "#ffffff",
//             borderRadius: "34px",
//             padding: "34px",
//             border: "1px solid #e2e8f0",
//             boxShadow:
//               "0 10px 40px rgba(15,23,42,0.05)",
//           }}
//         >

//           {/* HEADER */}

//           <div
//             style={{
//               display: "flex",
//               justifyContent:
//                 "space-between",
//               alignItems: "flex-start",
//               marginBottom: "28px",
//               gap: "20px",
//               flexWrap: "wrap",
//             }}
//           >

//             <div>

//               <h1
//                 style={{
//                   fontSize: "58px",
//                   fontWeight: "900",
//                   lineHeight: 1,
//                   color: "#0f172a",
//                   marginBottom: "10px",
//                 }}
//               >
//                 Complete payment
//               </h1>

//               <div
//                 style={{
//                   fontSize: "18px",
//                   color: "#64748b",
//                   fontWeight: "600",
//                 }}
//               >
//                 Choose a secure payment method
//               </div>

//             </div>

//             <button
//               onClick={() => navigate(-1)}
//               style={{
//                 height: "54px",
//                 padding: "0 24px",
//                 borderRadius: "16px",
//                 border:
//                   "2px solid #2563eb",
//                 background: "#fff",
//                 color: "#2563eb",
//                 fontWeight: "800",
//                 fontSize: "15px",
//               }}
//             >
//               ← Back
//             </button>

//           </div>

//           {/* PAYMENT OPTIONS */}

//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns:
//                 "1fr 1fr",
//               gap: "22px",
//               marginBottom: "30px",
//             }}
//           >

//             {paymentOptions.map((item) => (

//               <button
//                 key={item.key}
//                 type="button"
//                 disabled={
//                   loadingMethod !== ""
//                 }
//                 onClick={() =>
//                   handlePayment(item.key)
//                 }
//                 style={{
//                   background: "#fff",
//                   border:
//                     "1px solid #e2e8f0",
//                   borderRadius: "24px",
//                   padding: "28px",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent:
//                     "space-between",
//                   gap: "20px",
//                   cursor: "pointer",
//                   transition: "0.2s",
//                   minHeight: "150px",
//                 }}
//               >

//                 <div
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: "22px",
//                   }}
//                 >

//                   <div
//                     style={{
//                       width: "74px",
//                       height: "74px",
//                       borderRadius: "22px",
//                       background:
//                         item.color,
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent:
//                         "center",
//                       fontSize: "38px",
//                     }}
//                   >
//                     {item.icon}
//                   </div>

//                   <div
//                     style={{
//                       textAlign: "left",
//                     }}
//                   >

//                     <div
//                       style={{
//                         fontSize: "30px",
//                         fontWeight: "900",
//                         color: "#0f172a",
//                         marginBottom:
//                           "6px",
//                       }}
//                     >
//                       {item.title}
//                     </div>

//                     <div
//                       style={{
//                         color: "#64748b",
//                         fontSize: "16px",
//                         fontWeight: "600",
//                       }}
//                     >
//                       {item.subtitle}
//                     </div>

//                     {loadingMethod ===
//                       item.key && (

//                       <div
//                         style={{
//                           marginTop:
//                             "12px",
//                         }}
//                       >
//                         <span className="spinner-border spinner-border-sm" />
//                       </div>

//                     )}

//                   </div>

//                 </div>

//                 <div
//                   style={{
//                     fontSize: "34px",
//                     fontWeight: "900",
//                     color: "#0f172a",
//                   }}
//                 >
//                   →
//                 </div>

//               </button>

//             ))}

//           </div>

//           {/* SECURITY CARD */}

//           <div
//             style={{
//               background:
//                 "linear-gradient(135deg,#f8fafc,#eff6ff)",
//               border:
//                 "1px solid #dbeafe",
//               borderRadius: "28px",
//               padding: "26px",
//               display: "flex",
//               alignItems: "center",
//               justifyContent:
//                 "space-between",
//               gap: "20px",
//               flexWrap: "wrap",
//             }}
//           >

//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "20px",
//               }}
//             >

//               <div
//                 style={{
//                   width: "72px",
//                   height: "72px",
//                   borderRadius: "22px",
//                   background: "#dbeafe",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent:
//                     "center",
//                   fontSize: "38px",
//                 }}
//               >
//                 🔐
//               </div>

//               <div>

//                 <div
//                   style={{
//                     fontSize: "32px",
//                     fontWeight: "900",
//                     color: "#0f172a",
//                     marginBottom: "6px",
//                   }}
//                 >
//                   100% Secure Payments
//                 </div>

//                 <div
//                   style={{
//                     color: "#64748b",
//                     fontSize: "16px",
//                     fontWeight: "600",
//                   }}
//                 >
//                   Your payment information is encrypted and safe with us.
//                 </div>

//               </div>

//             </div>

//             <div
//               style={{
//                 fontSize: "90px",
//               }}
//             >
//               🛡️
//             </div>

//           </div>

//         </div>

//       </div>

//     </PageLayout>

//   );

// }

// export default Payment;


import {
  useParams,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import { useState } from "react";
import API from "../services/api";
import PageLayout from "../components/PageLayout";

function Payment() {

  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const isExtend =
    searchParams.get("extend") === "true";

  const extraHours =
    Number(searchParams.get("hours") || 0);

  const extraAmount =
    Number(searchParams.get("amount") || 0);

  const [loadingMethod, setLoadingMethod] =
    useState("");

  const handlePayment = async (method) => {

    try {

      setLoadingMethod(method);

      // EXTENSION PAYMENT
      if (isExtend) {

        await API.put(
          `/bookings/extend/${bookingId}`,
          {
            extra_hours: extraHours,
          }
        );

        alert(
          `Booking extended successfully!\n\nExtra Hours: ${extraHours}\nAmount Paid: ₹${extraAmount}`
        );

        navigate("/mybookings");

        return;
      }

      // NORMAL PAYMENT
      await API.post("/payments/pay", {
        booking_id: bookingId,
        payment_method: method,
      });

      alert("Payment Successful");

      navigate("/confirmation");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Payment Failed"
      );

    } finally {

      setLoadingMethod("");

    }

  };

  const paymentOptions = [
    {
      key: "upi",
      title: "UPI",
      subtitle: "Pay using any UPI app",
      icon: "📱",
      color: "#dcfce7",
    },
    {
      key: "card",
      title: "Card",
      subtitle: "Debit / Credit cards",
      icon: "💳",
      color: "#dbeafe",
    },
    {
      key: "wallet",
      title: "Wallet",
      subtitle: "Use saved wallet balance",
      icon: "👛",
      color: "#fef3c7",
    },
    {
      key: "cash",
      title: "Cash",
      subtitle: "Pay at entry / exit",
      icon: "💵",
      color: "#dcfce7",
    },
  ];

  return (
    <PageLayout>

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            borderRadius: "34px",
            padding: "34px",
            border: "1px solid #e2e8f0",
            boxShadow:
              "0 10px 40px rgba(15,23,42,0.05)",
          }}
        >

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "28px",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <div>

              <h1
                style={{
                  fontSize: "58px",
                  fontWeight: "900",
                  lineHeight: 1,
                  color: "#0f172a",
                  marginBottom: "10px",
                }}
              >
                {isExtend
                  ? "Extension Payment"
                  : "Complete Payment"}
              </h1>

              <div
                style={{
                  fontSize: "18px",
                  color: "#64748b",
                  fontWeight: "600",
                }}
              >
                Choose a secure payment method
              </div>

            </div>

            <button
              onClick={() => navigate(-1)}
              style={{
                height: "54px",
                padding: "0 24px",
                borderRadius: "16px",
                border: "2px solid #2563eb",
                background: "#fff",
                color: "#2563eb",
                fontWeight: "800",
                fontSize: "15px",
                cursor: "pointer",
              }}
            >
              ← Back
            </button>

          </div>

          {isExtend && (
            <div
              style={{
                background:
                  "linear-gradient(135deg,#eff6ff,#dbeafe)",
                border: "1px solid #93c5fd",
                borderRadius: "22px",
                padding: "24px",
                marginBottom: "24px",
              }}
            >
              <h3
                style={{
                  fontWeight: "900",
                  marginBottom: "12px",
                }}
              >
                Booking Extension
              </h3>

              <p
                style={{
                  marginBottom: "8px",
                  fontWeight: "600",
                }}
              >
                Extra Hours: {extraHours}
              </p>

              <p
                style={{
                  marginBottom: 0,
                  fontSize: "22px",
                  fontWeight: "900",
                  color: "#2563eb",
                }}
              >
                Amount To Pay: ₹{extraAmount}
              </p>

            </div>
          )}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "22px",
              marginBottom: "30px",
            }}
          >
            {paymentOptions.map((item) => (

              <button
                key={item.key}
                type="button"
                disabled={loadingMethod !== ""}
                onClick={() =>
                  handlePayment(item.key)
                }
                style={{
                  background: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "24px",
                  padding: "28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                  cursor: "pointer",
                  minHeight: "150px",
                }}
              >

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                  }}
                >
                  <div
                    style={{
                      width: "74px",
                      height: "74px",
                      borderRadius: "22px",
                      background: item.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "38px",
                    }}
                  >
                    {item.icon}
                  </div>

                  <div style={{ textAlign: "left" }}>

                    <div
                      style={{
                        fontSize: "30px",
                        fontWeight: "900",
                        color: "#0f172a",
                        marginBottom: "6px",
                      }}
                    >
                      {item.title}
                    </div>

                    <div
                      style={{
                        color: "#64748b",
                        fontSize: "16px",
                        fontWeight: "600",
                      }}
                    >
                      {item.subtitle}
                    </div>

                  </div>
                </div>

                <div
                  style={{
                    fontSize: "34px",
                    fontWeight: "900",
                    color: "#0f172a",
                  }}
                >
                  {loadingMethod === item.key
                    ? "..."
                    : "→"}
                </div>

              </button>

            ))}
          </div>

        </div>
      </div>

    </PageLayout>
  );

}

export default Payment;