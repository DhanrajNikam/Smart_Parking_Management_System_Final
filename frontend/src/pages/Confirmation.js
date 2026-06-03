import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import PageLayout from "../components/PageLayout";
import { generateReceiptPDF } from "../utils/receiptGenerator";
import "./Confirmation.css";

function Confirmation() {

  const navigate = useNavigate();

  const [latestBooking, setLatestBooking] =
    useState(null);

  const [qrImage, setQrImage] =
    useState("");

  const [isGenerating, setIsGenerating] =
    useState(false);

  // ================= FETCH =================

  useEffect(() => {
    fetchLatestBooking();
  }, []);

  useEffect(() => {

    if (latestBooking?.id) {
      generateQr(latestBooking.id);
    }

  }, [latestBooking]);

  const fetchLatestBooking = async () => {

    try {

      const res =
        await API.get(
          "/bookings/my?status=active"
        );

      if (res.data.length > 0) {

        setLatestBooking(res.data[0]);

      }

    } catch (error) {

      console.log(error);

    }

  };

  // ================= QR =================

  const generateQr = async (bookingId) => {

    try {

      const res = await API.post(
        `/qr/generate/${bookingId}`
      );

      setQrImage(res.data.qr_code);

    } catch (error) {

      console.log(error);

    }

  };

  // ================= DOWNLOAD =================

  const handleDownloadReceipt =
    async () => {

      setIsGenerating(true);

      try {

        await generateReceiptPDF({
          elementId:
            "parkSmartReceipt",
          booking: latestBooking,
          outputFileName:
            "ParkSmart-Receipt.pdf",
        });

      } catch (error) {

        console.log(error);

      } finally {

        setIsGenerating(false);

      }

    };

  // ================= ROW =================

  const renderRow = (
    icon,
    label,
    value
  ) => (

    <div className="sp-modern-row">

      <div className="sp-modern-row-left">

        <div className="sp-modern-icon">
          {icon}
        </div>

        <div>

          <div className="sp-modern-label">
            {label}
          </div>

          <div className="sp-modern-value">
            {value || "-" }
          </div>

        </div>

      </div>

    </div>

  );

  return (

    <PageLayout>

      <div className="sp-modern-page">

        <div className="sp-modern-card">

          {/* HEADER */}

          <div className="sp-modern-header">

            <div>

              <div className="sp-success-circle">
                ✓
              </div>

              <h1 className="sp-modern-title">
                🎉 Booking Confirmed
              </h1>

              <p className="sp-modern-subtitle">
                Your parking slot has been
                booked successfully.
              </p>

            </div>

            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"
              alt=""
              className="sp-modern-car"
            />

          </div>

          {/* ALERT */}

          <div className="sp-alert-box">

            <div className="sp-alert-icon">
              ⏰
            </div>

            <div>

              <div className="sp-alert-title">
                Parking starts in 12 mins
              </div>

              <div className="sp-alert-text">
                Please arrive on time to
                avoid cancellation.
              </div>

            </div>

          </div>

          {/* DETAILS */}

          {latestBooking && (

            <div
              id="parkSmartReceipt"
              className="sp-summary-wrap"
            >

              <div className="sp-summary-grid">

                {/* TOP */}

                <div className="sp-grid-full">

                  <div className="sp-booking-top">

                    <div className="sp-modern-row-left">

                      <div className="sp-modern-icon">
                        🧾
                      </div>

                      <div>

                        <div className="sp-modern-label">
                          Booking ID
                        </div>

                        <div className="sp-modern-value">
                          {
                            latestBooking.booking_code
                          }
                        </div>

                      </div>

                    </div>

                    <span className="sp-status-badge">
                      Active
                    </span>

                  </div>

                </div>

                {/* ROWS */}

                <div>
                  {renderRow(
                    "📍",
                    "Parking Location",
                    latestBooking.parking_location
                  )}
                </div>

                <div>
                  {renderRow(
                    "🅿️",
                    "Slot Number",
                    latestBooking.slot_number
                  )}
                </div>

                <div>
                  {renderRow(
                    "🚗",
                    "Vehicle Number",
                    latestBooking.vehicle_number
                  )}
                </div>

                <div>
                  {renderRow(
                    "🧰",
                    "Vehicle Type",
                    latestBooking.vehicle_type
                  )}
                </div>

                <div>
                  {renderRow(
                    "📅",
                    "Booking Date",
                    latestBooking.booking_date
                  )}
                </div>

                <div>
                  {renderRow(
                    "⏰",
                    "Start Time",
                    latestBooking.start_time
                  )}
                </div>

                <div>
                  {renderRow(
                    "⏳",
                    "Duration",
                    `${latestBooking.duration} hour(s)`
                  )}
                </div>

                <div>
                  {renderRow(
                    "💳",
                    "Payment Method",
                    latestBooking.payment_method
                  )}
                </div>

                <div>
                  {renderRow(
                    "₹",
                    "Total Paid",
                    `₹${latestBooking.total_price}`
                  )}
                </div>

              </div>

              {/* QR */}

              <div className="sp-qr-section">

                <div className="sp-qr-box">

                  <div className="sp-qr-title">
                    📷 Entry / Exit QR
                  </div>

                  {qrImage ? (

                    <img
                      src={qrImage}
                      alt=""
                      className="sp-qr-img"
                    />

                  ) : (

                    <div className="sp-no-qr">
                      QR not generated
                    </div>

                  )}

                  <div className="sp-qr-note">
                    Scan to Enter / Exit
                  </div>

                </div>

                <div className="sp-secure-box">

                  <div className="sp-secure-icon">
                    🛡️
                  </div>

                  <div>

                    <div className="sp-secure-title">
                      Secure & Verified
                    </div>

                    <div className="sp-secure-text">
                      Show this QR code at
                      the entry and exit gate.
                    </div>

                  </div>

                </div>

              </div>

            </div>

          )}

          {/* BUTTONS */}

          <div className="sp-btn-group">

            <button
              className="sp-btn success"
              onClick={
                handleDownloadReceipt
              }
            >
              📄 {isGenerating
                ? "Generating..."
                : "Download Receipt"}
            </button>

            <button
              className="sp-btn outline"
              onClick={() =>
                window.print()
              }
            >
              🖨 Print Ticket
            </button>

            <button
              className="sp-btn primary"
              onClick={() =>
                navigate("/mybookings")
              }
            >
              📂 My Bookings
            </button>

            <button
              className="sp-btn light"
              onClick={() =>
                navigate("/dashboard")
              }
            >
              🏠 Dashboard
            </button>

          </div>

          {/* FOOTER */}

          <div className="sp-footer">

            <div className="sp-footer-card">
              🔒 100% Secure Payments
            </div>

            <div className="sp-footer-card">
              ⚡ Instant Confirmation
            </div>

            <div className="sp-footer-card">
              🎧 24/7 Support
            </div>

          </div>

        </div>

      </div>

    </PageLayout>

  );

}

export default Confirmation;