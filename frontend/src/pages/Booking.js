import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import API from "../services/api";
import PageLayout from "../components/PageLayout";
import AnprUploadCard from "./AnprUploadCard";

function Booking() {

  const { slotId } = useParams();

  const navigate = useNavigate();

  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);

  const locationId = queryParams.get("location");

  const [pricePerHour, setPricePerHour] = useState(40);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    location_id: locationId || "",
    vehicle_type: "car",
    vehicle_number: "",
    booking_date: "",
    start_time: "",
    duration: 1,
  });

  useEffect(() => {

    if (locationId) {
      fetchLocationPrice(locationId);
    }

  }, [locationId]);

  const fetchLocationPrice = async (id) => {

    try {

      const res = await API.get(`/parking/${id}`);

      if (res.data.price_per_hour) {
        setPricePerHour(res.data.price_per_hour);
      }

    } catch (error) {

      console.log("Price fetch error:", error);

    }

  };

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const totalPrice = form.duration * pricePerHour;

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {

      const bookingData = {
        ...form,
        slot_id: slotId,
        total_price: totalPrice,
      };

      const res = await API.post(
        "/bookings/create",
        bookingData
      );

      alert("Booking created successfully");

      navigate(`/payment/${res.data.booking_id}`);

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Booking failed"
      );

    } finally {

      setIsSubmitting(false);

    }

  };

  return (

    <PageLayout>

      <div
        style={{
          padding: "20px",
          maxWidth: "1150px",
          margin: "0 auto",
        }}
      >

        {/* MAIN CARD */}

        <div
          style={{
            background: "#ffffff",
            borderRadius: "32px",
            padding: "34px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px rgba(15,23,42,0.05)",
          }}
        >

          {/* HEADER */}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: "20px",
              marginBottom: "28px",
            }}
          >

            <div>

              <h1
                style={{
                  fontSize: "56px",
                  fontWeight: "900",
                  color: "#0f172a",
                  lineHeight: 1,
                  marginBottom: "10px",
                }}
              >
                Book parking slot
              </h1>

              <div
                style={{
                  fontSize: "18px",
                  color: "#64748b",
                  fontWeight: "600",
                }}
              >
                Rate: ₹{pricePerHour}/hour • Slot #{slotId}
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
              }}
            >
              ← Back
            </button>

          </div>

          {/* INFO BAR */}

          <div
            style={{
              background: "#eff6ff",
              border: "1px solid #bfdbfe",
              borderRadius: "20px",
              padding: "22px",
              marginBottom: "30px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >

            <div>

              <div
                style={{
                  color: "#2563eb",
                  fontWeight: "900",
                  fontSize: "22px",
                }}
              >
                Estimated total: ₹{totalPrice}
              </div>

              <div
                style={{
                  color: "#64748b",
                  marginTop: "5px",
                }}
              >
                Secure & fast parking booking
              </div>

            </div>

            <div
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "24px",
                background:
                  "linear-gradient(135deg,#dbeafe,#eff6ff)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "48px",
              }}
            >
              🚙
            </div>

          </div>

          {/* FORM */}

          <form onSubmit={handleSubmit}>

            {/* GRID */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "22px",
              }}
            >

              {/* LOCATION */}

              <div>

                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    fontWeight: "800",
                  }}
                >
                  📍 Location ID
                </label>

                <input
                  type="number"
                  name="location_id"
                  value={form.location_id}
                  readOnly
                  className="form-control"
                  style={{
                    height: "60px",
                    borderRadius: "18px",
                    fontSize: "16px",
                  }}
                />

              </div>

              {/* VEHICLE TYPE */}

              <div>

                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    fontWeight: "800",
                  }}
                >
                  🚗 Vehicle type
                </label>

                <select
                  name="vehicle_type"
                  value={form.vehicle_type}
                  onChange={handleChange}
                  className="form-select"
                  style={{
                    height: "60px",
                    borderRadius: "18px",
                    fontSize: "16px",
                  }}
                >
                  <option value="car">Car</option>
                  <option value="bike">Bike</option>
                  <option value="truck">Truck</option>
                </select>

              </div>

            </div>

            {/* VEHICLE NUMBER */}

            <div style={{ marginTop: "22px" }}>

              <label
                style={{
                  display: "block",
                  marginBottom: "10px",
                  fontWeight: "800",
                }}
              >
                🪪 Vehicle number
              </label>

              <input
                type="text"
                name="vehicle_number"
                value={form.vehicle_number}
                onChange={handleChange}
                placeholder="e.g. MH-01-AB-1234"
                required
                className="form-control"
                style={{
                  height: "60px",
                  borderRadius: "18px",
                  fontSize: "16px",
                }}
              />

            </div>

            {/* ANPR */}

            <div style={{ marginTop: "26px" }}>

              <AnprUploadCard
                onExtract={(extracted) => {

                  if (extracted) {

                    setForm((prev) => ({
                      ...prev,
                      vehicle_number: extracted,
                    }));

                  }

                }}
              />

            </div>

            {/* DATE TIME */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "22px",
                marginTop: "26px",
              }}
            >

              <div>

                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    fontWeight: "800",
                  }}
                >
                  📅 Booking date
                </label>

                <input
                  type="date"
                  name="booking_date"
                  value={form.booking_date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                  className="form-control"
                  style={{
                    height: "60px",
                    borderRadius: "18px",
                  }}
                />

              </div>

              <div>

                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    fontWeight: "800",
                  }}
                >
                  🕒 Start time
                </label>

                <input
                  type="time"
                  name="start_time"
                  value={form.start_time}
                  onChange={handleChange}
                  required
                  className="form-control"
                  style={{
                    height: "60px",
                    borderRadius: "18px",
                  }}
                />

              </div>

            </div>

            {/* DURATION */}

            <div style={{ marginTop: "26px" }}>

              <label
                style={{
                  display: "block",
                  marginBottom: "10px",
                  fontWeight: "800",
                }}
              >
                ⏳ Duration
              </label>

              <select
                name="duration"
                value={form.duration}
                onChange={handleChange}
                className="form-select"
                style={{
                  height: "60px",
                  borderRadius: "18px",
                }}
              >
                {[1, 2, 3, 4, 5, 6, 8, 12, 24].map((h) => (
                  <option key={h} value={h}>
                    {h} hour{h > 1 ? "s" : ""}
                  </option>
                ))}
              </select>

            </div>

            {/* SUMMARY */}

            <div
              style={{
                marginTop: "28px",
                background:
                  "linear-gradient(135deg,#f8fafc,#eff6ff)",
                border: "1px solid #dbeafe",
                borderRadius: "22px",
                padding: "24px",
              }}
            >

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "20px",
                }}
              >

                <div>

                  <div
                    style={{
                      color: "#64748b",
                      marginBottom: "5px",
                    }}
                  >
                    Rate per hour
                  </div>

                  <div
                    style={{
                      fontSize: "34px",
                      fontWeight: "900",
                    }}
                  >
                    ₹{pricePerHour}
                  </div>

                </div>

                <div>

                  <div
                    style={{
                      color: "#64748b",
                      marginBottom: "5px",
                    }}
                  >
                    Duration
                  </div>

                  <div
                    style={{
                      fontSize: "34px",
                      fontWeight: "900",
                    }}
                  >
                    {form.duration}h
                  </div>

                </div>

                <div>

                  <div
                    style={{
                      color: "#16a34a",
                      marginBottom: "5px",
                    }}
                  >
                    Total
                  </div>

                  <div
                    style={{
                      fontSize: "42px",
                      fontWeight: "900",
                      color: "#16a34a",
                    }}
                  >
                    ₹{totalPrice}
                  </div>

                </div>

              </div>

            </div>

            {/* BUTTON */}

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                width: "100%",
                height: "74px",
                border: "none",
                borderRadius: "22px",
                marginTop: "28px",
                background:
                  "linear-gradient(135deg,#2563eb,#3b82f6)",
                color: "#fff",
                fontSize: "22px",
                fontWeight: "900",
                boxShadow:
                  "0 20px 40px rgba(37,99,235,0.22)",
              }}
            >

              {isSubmitting
                ? "Processing..."
                : "Continue to payment →"}

            </button>

          </form>

        </div>

      </div>

    </PageLayout>

  );

}

export default Booking;



