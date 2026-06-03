const db = require("../config/db");

const bcrypt = require("bcrypt");

// Helper: ensure preference columns exist (email_notifications, parking_alerts)
const ensurePreferencesColumns = async () => {
  // If columns do not exist: generate ALTER TABLE query.
  // NOTE: Uses IF NOT EXISTS pattern where supported; falls back to checking existence per column.
  // MySQL will throw if column already exists, so we do existence checks first.
  const [columns] = await db
    .promise()
    .query(
      "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'users' AND COLUMN_NAME IN ('email_notifications','parking_alerts')"
    );

  const existing = new Set((Array.isArray(columns) ? columns : []).map((c) => c.COLUMN_NAME));

  const alters = [];
  if (!existing.has("email_notifications")) {
    alters.push("ADD COLUMN email_notifications TINYINT(1) DEFAULT 1");
  }
  if (!existing.has("parking_alerts")) {
    alters.push("ADD COLUMN parking_alerts TINYINT(1) DEFAULT 1");
  }

  if (alters.length === 0) return;

  const alterSql = `ALTER TABLE users ${alters.join(", ")}`;
  await db.promise().query(alterSql);
};

const ensureUserPreferencesColumnsForAnyRequest = async () => {
  await ensurePreferencesColumns();
};

// 1. getProfile
exports.getProfile = async (req, res) => {
  const user_id = req.user.id;

  try {
    const [[user]] = await db.promise().query(
      "SELECT id, name, email, phone_number, role, wallet, email_notifications, parking_alerts FROM users WHERE id = ? AND is_active = 1",
      [user_id]
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      phone_number: user.phone_number,
      role: user.role,
      wallet: user.wallet,
      email_notifications: user.email_notifications ?? 1,
      parking_alerts: user.parking_alerts ?? 1
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// 2. updateProfile
exports.updateProfile = async (req, res) => {
  const user_id = req.user.id;
  const { name, email, phone_number } = req.body || {};

  if (!name || !email || !phone_number) {
    return res.status(400).json({ message: "name, email and phone_number are required" });
  }

  try {
    // Ensure email uniqueness
    const [[duplicate]] = await db.promise().query(
      "SELECT id FROM users WHERE email = ? AND id != ? AND is_active = 1",
      [email, user_id]
    );

    if (duplicate) {
      return res.status(409).json({ message: "Email already in use" });
    }

    await db.promise().query(
      "UPDATE users SET name = ?, email = ?, phone_number = ? WHERE id = ? AND is_active = 1",
      [name, email, phone_number, user_id]
    );

    res.json({ message: "Profile updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// 3. changePassword
exports.changePassword = async (req, res) => {
  const user_id = req.user.id;
  const { currentPassword, newPassword } = req.body || {};

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: "currentPassword and newPassword are required" });
  }

  try {
    const [[user]] = await db.promise().query(
      "SELECT password FROM users WHERE id = ? AND is_active = 1",
      [user_id]
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const match = await bcrypt.compare(currentPassword, user.password);
    if (!match) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    await db.promise().query(
      "UPDATE users SET password = ? WHERE id = ? AND is_active = 1",
      [hashed, user_id]
    );

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// 4. updatePreferences
exports.updatePreferences = async (req, res) => {
  const user_id = req.user.id;
  const { email_notifications, parking_alerts } = req.body || {};

  if (email_notifications === undefined || parking_alerts === undefined) {
    return res.status(400).json({ message: "email_notifications and parking_alerts are required" });
  }

  try {
    await ensureUserPreferencesColumnsForAnyRequest();

    await db.promise().query(
      "UPDATE users SET email_notifications = ?, parking_alerts = ? WHERE id = ? AND is_active = 1",
      [email_notifications ? 1 : 0, parking_alerts ? 1 : 0, user_id]
    );

    res.json({ message: "Preferences saved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// 5. deleteAccount (soft delete)
exports.deleteAccount = async (req, res) => {
  const user_id = req.user.id;

  try {
    await db.promise().query(
      "UPDATE users SET is_active = 0 WHERE id = ?",
      [user_id]
    );

    res.json({ message: "Account deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Keep getDashboard exported
exports.getDashboard = async (req, res) => {
  const user_id = req.user.id;

  try {
    const [[available]] = await db.promise().query(
      "SELECT COUNT(*) as count FROM slots WHERE status = 'available'"
    );


    const [[occupied]] = await db.promise().query(
      "SELECT COUNT(*) as count FROM slots WHERE status = 'occupied'"
    );

    const [[activeBookings]] = await db.promise().query(
      "SELECT COUNT(*) as count FROM bookings WHERE user_id = ? AND status = 'active'",
      [user_id]
    );

    const [[favorites]] = await db.promise().query(
      "SELECT COUNT(*) as count FROM favorites WHERE user_id = ?",
      [user_id]
    );

    const [[user]] = await db.promise().query(
      "SELECT name FROM users WHERE id = ?",
      [user_id]
    );

    res.json({
      user_name: user.name,
      available_slots: available.count,
      occupied_slots: occupied.count,
      active_bookings: activeBookings.count,
      favorite_locations: favorites.count
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};