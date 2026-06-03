import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import PageLayout from "../components/PageLayout";
import {
  FaUser,
  FaLock,
  FaBell,
  FaCog,
  FaSignOutAlt,
  FaTrash,
} from "react-icons/fa";

function Settings() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    id: "",
    name: "",
    email: "",
    phone_number: "",
    role: "",
    wallet: ""
  });

  const [loadingProfile, setLoadingProfile] = useState(false);

  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
    phone_number: ""
  });

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState("");
  const [profileError, setProfileError] = useState("");

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [preferences, setPreferences] = useState({
    email_notifications: true,
    parking_alerts: true
  });

  const [savingPreferences, setSavingPreferences] = useState(false);
  const [prefsSuccess, setPrefsSuccess] = useState("");
  const [prefsError, setPrefsError] = useState("");

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("parksmart_theme");
    return saved === "dark" ? "dark" : "light";
  });

  // Force theme selection to persist.
  useEffect(() => {
    localStorage.setItem("parksmart_theme", theme);

    document.body.classList.remove(
      "light-theme",
      "dark-theme"
    );

    document.body.classList.add(
      theme === "dark"
        ? "dark-theme"
        : "light-theme"
    );
  }, [theme]);

  useEffect(() => {
    const load = async () => {
      setLoadingProfile(true);
      try {
        const res = await API.get("/user/profile");
        setProfile(res.data);
        setProfileForm({
          name: res.data.name ?? "",
          email: res.data.email ?? "",
          phone_number: res.data.phone_number ?? ""
        });
      } catch (error) {
        setProfileError(error.response?.data?.message || "Failed to load profile");
      } finally {
        setLoadingProfile(false);
      }
    };
    load();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleUpdateProfile = async () => {
    setProfileSuccess("");
    setProfileError("");

    if (!profileForm.name || !profileForm.email || !profileForm.phone_number) {
      setProfileError("Please fill all profile fields.");
      return;
    }

    setSavingProfile(true);
    try {
      const res = await API.put("/user/profile", profileForm);
      setProfileSuccess(res.data?.message || "Profile updated successfully");
      setProfile((p) => ({ ...p, ...profileForm }));
    } catch (error) {
      setProfileError(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async () => {
    setPasswordSuccess("");
    setPasswordError("");

    const { currentPassword, newPassword, confirmPassword } = passwordForm;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill all password fields.");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords must match.");
      return;
    }

    setSavingPassword(true);
    try {
      const res = await API.put("/user/change-password", {
        currentPassword,
        newPassword
      });
      setPasswordSuccess(res.data?.message || "Password changed successfully");
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      setPasswordError(error.response?.data?.message || "Failed to change password");
    } finally {
      setSavingPassword(false);
    }
  };

  const handleSavePreferences = async () => {
    setPrefsSuccess("");
    setPrefsError("");

    setSavingPreferences(true);
    try {
      const res = await API.put("/user/preferences", {
        email_notifications: preferences.email_notifications ? 1 : 0,
        parking_alerts: preferences.parking_alerts ? 1 : 0
      });
      setPrefsSuccess(res.data?.message || "Preferences saved successfully");
    } catch (error) {
      setPrefsError(error.response?.data?.message || "Failed to save preferences");
    } finally {
      setSavingPreferences(false);
    }
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm("Are you sure you want to delete your account?");
    if (!confirmed) return;

    try {
      await API.delete("/user/delete-account");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
    } catch (error) {
      setPrefsError(error.response?.data?.message || "Failed to delete account");
    }
  };

  return (
    <PageLayout>
      <div className="container-fluid">


        {/* HERO */}

        <div
          style={{
            background: "#fff",
            borderRadius: "30px",
            padding: "30px",
            marginBottom: "25px",
            border: "1px solid #e5e7eb",
          }}
        >
          <h1
            style={{
              fontWeight: "900",
              color: "#0f172a",
            }}
          >
            ⚙ Settings
          </h1>

          <p
            style={{
              color: "#64748b",
              marginBottom: 0,
            }}
          >
            Manage your account and preferences
          </p>
        </div>

        <div className="row g-4">

          {/* LEFT */}

          <div className="col-lg-8">

            {/* PROFILE */}

            <div
              style={{
                background: "#fff",
                borderRadius: "24px",
                padding: "25px",
                marginBottom: "20px",
                border: "1px solid #e5e7eb",
              }}
            >
              <h4 className="mb-4">
                <FaUser className="me-2 text-primary" />
                Profile Information
              </h4>

              <div className="row g-3">

                <div className="col-md-4">
                  <input
                    className="form-control"
                    placeholder="Full Name"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm((f) => ({ ...f, name: e.target.value }))}
                    disabled={savingProfile || loadingProfile}
                  />

                </div>

                <div className="col-md-4">
                  <input
                    className="form-control"
                    placeholder="Email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm((f) => ({ ...f, email: e.target.value }))}
                    disabled={savingProfile || loadingProfile}
                  />

                </div>

                <div className="col-md-4">
                  <input
                    className="form-control"
                    placeholder="Phone Number"
                    value={profileForm.phone_number}
                    onChange={(e) => setProfileForm((f) => ({ ...f, phone_number: e.target.value }))}
                    disabled={savingProfile || loadingProfile}
                  />

                </div>

              </div>

              {profileError && (
                <div className="alert alert-danger mt-3 mb-0" role="alert">
                  {profileError}
                </div>
              )}
              {profileSuccess && (
                <div className="alert alert-success mt-3 mb-0" role="alert">
                  {profileSuccess}
                </div>
              )}

              <button
                className="btn btn-primary mt-4"
                onClick={handleUpdateProfile}
                disabled={savingProfile || loadingProfile}
              >
                {savingProfile ? "Saving..." : "Update Profile"}
              </button>


            </div>

            {/* PASSWORD */}

            <div
              style={{
                background: "#fff",
                borderRadius: "24px",
                padding: "25px",
                marginBottom: "20px",
                border: "1px solid #e5e7eb",
              }}
            >
              <h4 className="mb-4">
                <FaLock className="me-2 text-success" />
                Change Password
              </h4>

              <div className="row g-3">

                <div className="col-md-4">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Current Password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm((f) => ({ ...f, currentPassword: e.target.value }))}
                    disabled={savingPassword}
                  />
                </div>

                <div className="col-md-4">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="New Password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm((f) => ({ ...f, newPassword: e.target.value }))}
                    disabled={savingPassword}
                  />
                </div>

                <div className="col-md-4">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Confirm Password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm((f) => ({ ...f, confirmPassword: e.target.value }))}
                    disabled={savingPassword}
                  />
                </div>

              </div>

                <div style={{ marginTop: 8 }}>
                  {passwordError && (
                    <div className="alert alert-danger mt-3 mb-0" role="alert">
                      {passwordError}
                    </div>
                  )}
                  {passwordSuccess && (
                    <div className="alert alert-success mt-3 mb-0" role="alert">
                      {passwordSuccess}
                    </div>
                  )}

                  <button
                    className="btn btn-success mt-4"
                    onClick={handleChangePassword}
                    disabled={savingPassword || loadingProfile}
                  >
                    {savingPassword ? "Saving..." : "Update Password"}
                  </button>
                </div>


            </div>

            {/* NOTIFICATIONS */}

            <div
              style={{
                background: "#fff",
                borderRadius: "24px",
                padding: "25px",
                border: "1px solid #e5e7eb",
              }}
            >
              <h4 className="mb-4">
                <FaBell className="me-2 text-warning" />
                Notifications
              </h4>

              <div className="form-check form-switch mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={preferences.email_notifications}
                  onChange={(e) => setPreferences((p) => ({ ...p, email_notifications: e.target.checked }))}
                  disabled={savingPreferences}
                />

                <label className="form-check-label">
                  Email Notifications
                </label>
              </div>

              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={preferences.parking_alerts}
                  onChange={(e) => setPreferences((p) => ({ ...p, parking_alerts: e.target.checked }))}
                  disabled={savingPreferences}
                />

                <label className="form-check-label">
                  Parking Availability Alerts
                </label>
              </div>

              {prefsError && (
                <div className="alert alert-danger mt-3 mb-0" role="alert">
                  {prefsError}
                </div>
              )}
              {prefsSuccess && (
                <div className="alert alert-success mt-3 mb-0" role="alert">
                  {prefsSuccess}
                </div>
              )}

              <button
                className="btn btn-primary w-100 mt-3"
                onClick={handleSavePreferences}
                disabled={savingPreferences}
                type="button"
              >
                {savingPreferences ? "Saving..." : "Save Preferences"}
              </button>


            </div>

          </div>

          {/* RIGHT */}

          <div className="col-lg-4">

            {/* APPEARANCE */}

            <div
              style={{
                background: "#fff",
                borderRadius: "24px",
                padding: "25px",
                marginBottom: "20px",
                border: "1px solid #e5e7eb",
              }}
            >
              <h4 className="mb-3">
                <FaCog className="me-2 text-info" />
                Appearance
              </h4>

              <button
                className={`btn w-100 mb-2 ${theme === "light" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setTheme("light")}
                type="button"
              >
                Light Mode
              </button>

              <button
                className={`btn w-100 ${theme === "dark" ? "btn-dark" : "btn-outline-dark"}`}
                onClick={() => setTheme("dark")}
                type="button"
              >
                Dark Mode
              </button>

            </div>

            {/* ACCOUNT */}

            <div
              style={{
                background: "#fff",
                borderRadius: "24px",
                padding: "25px",
                border: "1px solid #e5e7eb",
              }}
            >
              <h4 className="mb-4">
                Account
              </h4>

              <button
                className="btn btn-outline-danger w-100 mb-3"
                onClick={handleLogout}
                type="button"
              >
                <FaSignOutAlt className="me-2" />
                Logout
              </button>

              <button
                className="btn btn-danger w-100"
                onClick={handleDeleteAccount}
                type="button"
              >
                <FaTrash className="me-2" />
                Delete Account
              </button>

            </div>

          </div>

        </div>

      </div>
    </PageLayout>
  );
}

export default Settings;