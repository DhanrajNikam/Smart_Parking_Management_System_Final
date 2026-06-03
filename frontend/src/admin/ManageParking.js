import { useEffect, useMemo, useState } from "react";
import API from "../services/api";
import AdminLayout from "./AdminLayout";

function ManageParking() {
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [slots, setSlots] = useState([]);

  // Slot generation UI state
  const [slotCount, setSlotCount] = useState(""); // number input
  const [slotPrefix, setSlotPrefix] = useState("A"); // default prefix
  const [slotGenerationError, setSlotGenerationError] = useState("");
  const [isGeneratingSlots, setIsGeneratingSlots] = useState(false);

  // FEATURE 1: Smart fill
  const [fillMissingSlots, setFillMissingSlots] = useState(false); // default unchecked

  // UX: show only a subset of locations by default
  const [showAllLocations, setShowAllLocations] = useState(false);

  const [newLocation, setNewLocation] = useState({
    name: "",
    address: "",
    latitude: "",
    longitude: "",
    total_slots: "",
    price_per_hour: ""
  });

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const res = await API.get("/parking/");
      setLocations(res.data);
    } catch (error) {
      console.log("Fetch locations error:", error);
    }
  };

  const fetchSlots = async (locationId) => {
    try {
      const res = await API.get(`/parking/${locationId}/slots`);
      setSlots(res.data);
      setSelectedLocation(locationId);
    } catch (error) {
      console.log("Fetch slots error:", error);
    }
  };

  const generateSlots = async () => {
    if (!selectedLocation) return;

    const countNumber = Number(slotCount);
    const prefix = (slotPrefix ?? "").toString().trim() || "A";

    if (!Number.isFinite(countNumber) || countNumber < 1 || countNumber > 500) {
      setSlotGenerationError("Slot count must be between 1 and 500");
      return;
    }

    setSlotGenerationError("");
    setIsGeneratingSlots(true);

    try {
      // Existing slots for duplicate protection & gap detection
      const existingRes = await API.get(`/parking/${selectedLocation}/slots`);
      const existingSlots = Array.isArray(existingRes.data) ? existingRes.data : [];

      const escapedPrefix = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const prefixRegex = new RegExp(`^${escapedPrefix}(\\d+)$`);

      const existingSlotNumbers = new Set();
      let maxExistingNumber = 0;
      for (const slot of existingSlots) {
        const slotNo = slot?.slot_number;
        if (typeof slotNo !== "string") continue;
        existingSlotNumbers.add(slotNo);

        const match = slotNo.match(prefixRegex);
        if (!match) continue;
        const num = Number(match[1]);
        if (Number.isFinite(num) && num > maxExistingNumber) maxExistingNumber = num;
      }

      let successCount = 0;

      if (!fillMissingSlots) {
        // Unchecked: keep current behavior (start after highest existing slot number)
        for (let offset = 1; offset <= countNumber; offset++) {
          const candidateNumber = maxExistingNumber + offset;
          const candidateSlotNumber = `${prefix}${candidateNumber}`;

          // Duplicate protection: never generate duplicates
          if (existingSlotNumbers.has(candidateSlotNumber)) continue;

          try {
            await API.post("/parking/add-slot", {
              location_id: selectedLocation,
              slot_number: candidateSlotNumber
            });
            existingSlotNumbers.add(candidateSlotNumber);
            successCount++;
          } catch {
            continue;
          }
        }
      } else {
        // Checked: fill missing numeric slots first (for this prefix), then continue
        // by increasing numeric slot numbers while skipping existing ones.
        let currentCandidate = 1;
        const safetyLimit = maxExistingNumber + countNumber + 100;

        while (successCount < countNumber && currentCandidate <= safetyLimit) {
          const candidateSlotNumber = `${prefix}${currentCandidate}`;

          if (!existingSlotNumbers.has(candidateSlotNumber)) {
            try {
              await API.post("/parking/add-slot", {
                location_id: selectedLocation,
                slot_number: candidateSlotNumber
              });
              existingSlotNumbers.add(candidateSlotNumber);
              successCount++;
            } catch {
              // skip duplicates/insert issues
            }
          }

          currentCandidate++;
        }
      }

      await fetchSlots(selectedLocation);
      alert(`Successfully generated ${successCount} slots`);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to generate slots");
    } finally {
      setIsGeneratingSlots(false);
    }
  };

  const addLocation = async () => {
    console.log("ADD CLICKED", newLocation);

    if (
      !newLocation.name ||
      !newLocation.address ||
      !newLocation.latitude ||
      !newLocation.longitude ||
      !newLocation.total_slots ||
      !newLocation.price_per_hour
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/parking/add-location", newLocation);
      alert("Location added successfully");

      setNewLocation({
        name: "",
        address: "",
        latitude: "",
        longitude: "",
        total_slots: "",
        price_per_hour: ""
      });

      fetchLocations();
    } catch (error) {
      console.log("ERROR:", error);
      alert(error.response?.data?.message || "Failed to add location");
    }
  };

  const getSlotColor = (status) => {
    if (status === "available") return "#28a745";
    if (status === "occupied") return "#dc3545";
    if (status === "reserved") return "#ffc107";
    return "#6c757d";
  };

  const handleDeleteSlot = async (slot) => {
    if (!slot) return;

    // Safety rules
    if (slot.status === "occupied" || slot.status === "reserved") {
      alert("Only available slots can be deleted.");
      return;
    }

    const confirmed = window.confirm("Are you sure you want to delete this slot?");
    if (!confirmed) return;

    try {
      await API.delete("/parking/remove-slot", {
        data: {
          slot_id: slot.id
        }
      });

      await fetchSlots(selectedLocation);
      alert("Slot deleted successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete slot");
    }
  };

  return (
    <AdminLayout>
      <h1 className="ps-page-title">Manage Parking</h1>

      {/* Add Location */}
      <div className="card shadow p-3 mt-3">
        <h5>Add New Parking Location</h5>

        <input
          className="form-control mb-2"
          placeholder="Name"
          value={newLocation.name}
          onChange={(e) => setNewLocation({ ...newLocation, name: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Address"
          value={newLocation.address}
          onChange={(e) => setNewLocation({ ...newLocation, address: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Latitude"
          value={newLocation.latitude}
          onChange={(e) => setNewLocation({ ...newLocation, latitude: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Longitude"
          value={newLocation.longitude}
          onChange={(e) => setNewLocation({ ...newLocation, longitude: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Slots"
          type="number"
          value={newLocation.total_slots}
          onChange={(e) => setNewLocation({ ...newLocation, total_slots: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Price"
          type="number"
          value={newLocation.price_per_hour}
          onChange={(e) => setNewLocation({ ...newLocation, price_per_hour: e.target.value })}
        />

        <button type="button" className="btn btn-primary" onClick={addLocation}>
          Add
        </button>
      </div>

      {/* Locations */}
      <h5 className="mt-4">Parking Locations</h5>

      <div className="row g-3">
        {(() => {
          const visibleLocations = showAllLocations ? locations : locations.slice(0, 3);
          return visibleLocations.map((loc) => (
            <div className="col-md-4" key={loc.id}>
              <div className={`ps-parking-card ${selectedLocation === loc.id ? "is-active" : ""}`}>
                <div style={{ minWidth: 0 }}>
                  <h5
                    style={{
                      margin: 0,
                      fontWeight: 950,
                      fontSize: 16,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap"
                    }}
                  >
                    {loc.name}
                  </h5>
                  <p style={{ margin: "6px 0", color: "var(--ps-muted)", fontWeight: 650 }}>{loc.address}</p>
                  <p style={{ margin: 0, fontWeight: 800 }}>
                    ₹{loc.price_per_hour}/hr | {loc.total_slots} slots
                  </p>
                </div>

                <div style={{ marginTop: 12 }}>
                  <button className="btn btn-primary btn-sm" onClick={() => fetchSlots(loc.id)}>
                    View Slots
                  </button>
                </div>
              </div>
            </div>
          ));
        })()}
      </div>

      {!showAllLocations && locations.length > 3 && (
        <div style={{ marginTop: 12, color: "var(--ps-muted)", fontWeight: 850 }}>+{locations.length - 3} more locations</div>
      )}

      <div style={{ display: "flex", justifyContent: "center", marginTop: 18 }}>
        <button
          type="button"
          className="ps-btn ps-btn--primary"
          onClick={() => setShowAllLocations((v) => !v)}
        >
          {showAllLocations ? "View Less" : "View All Locations"}
        </button>
      </div>

      {/* Slots */}
      {selectedLocation && (
        <div className="mt-4">
          <h5>Slot Layout</h5>

          {/* Slot generation UI */}
          <div className="mb-2">
            <input
              className="form-control"
              placeholder="Prefix (default A)"
              value={slotPrefix}
              onChange={(e) => setSlotPrefix(e.target.value)}
              disabled={isGeneratingSlots}
            />
          </div>

          <div className="mb-2">
            <input
              className="form-control"
              placeholder="Number of Slots"
              type="number"
              min={1}
              max={500}
              value={slotCount}
              onChange={(e) => setSlotCount(e.target.value)}
              disabled={isGeneratingSlots}
            />
          </div>

          {/* FEATURE 1 UI: Fill Missing Slots checkbox */}
          <div className="mb-2" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input
              id="fill-missing-slots"
              type="checkbox"
              checked={fillMissingSlots}
              onChange={(e) => setFillMissingSlots(e.target.checked)}
              disabled={isGeneratingSlots}
            />
            <label htmlFor="fill-missing-slots" style={{ margin: 0, cursor: isGeneratingSlots ? "not-allowed" : "pointer" }}>
              Fill Missing Slots
            </label>
          </div>

          {slotGenerationError && (
            <div style={{ color: "#dc3545", fontWeight: 800, marginBottom: 10 }}>{slotGenerationError}</div>
          )}

          <button
            className="btn btn-success mb-3"
            onClick={generateSlots}
            disabled={isGeneratingSlots}
            type="button"
          >
            Generate Slots
          </button>

          {/* Slot cards UI (design kept; only add delete control) */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {slots.map((slot) => (
              <div
                key={slot.id}
                style={{
                  backgroundColor: getSlotColor(slot.status),
                  color: "white",
                  padding: "10px",
                  borderRadius: "5px",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8
                }}
              >
                <span>{slot.slot_number}</span>

                {/* FEATURE 2: Delete button/icon */}
                <button
                  type="button"
                  onClick={() => handleDeleteSlot(slot)}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "white",
                    cursor: "pointer",
                    padding: 0,
                    lineHeight: 1,
                    fontSize: 14
                  }}
                  title="Delete slot"
                  aria-label={`Delete slot ${slot.slot_number}`}
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

export default ManageParking;

