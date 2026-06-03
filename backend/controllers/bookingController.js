const db = require("../config/db");

const {
  createNotification,
  sendBookingSMS
} = require("../utils/notificationHelper");

const {
  sendEmail
} = require("../utils/emailService");

// ======================================
// CREATE BOOKING
// ======================================

exports.createBooking = async (
  req,
  res
) => {

  const {
    location_id,
    slot_id,
    vehicle_type,
    vehicle_number,
    booking_date,
    start_time,
    duration,
    total_price
  } = req.body;

  const user_id =
    req.user.id;

  try {

    if (
      !location_id ||
      !slot_id ||
      !booking_date ||
      !start_time ||
      !duration
    ) {

      return res.status(400).json({
        message:
          "Missing required fields"
      });

    }

    // CHECK OVERLAP

    const [conflicts] =
      await db.promise().query(
        `
        SELECT id
        FROM bookings
        WHERE slot_id = ?
        AND booking_date = ?
        AND status IN ('active', 'pending')
        AND start_time < ADDTIME(?, SEC_TO_TIME(? * 3600))
        AND ADDTIME(start_time, SEC_TO_TIME(duration * 3600)) > ?
        `,
        [
          slot_id,
          booking_date,
          start_time,
          duration,
          start_time
        ]
      );

    if (
      conflicts.length > 0
    ) {

      return res.status(409).json({
        message:
          "Slot already booked"
      });

    }

    // LOCATION

    const [locationData] =
      await db.promise().query(
        `
        SELECT
          price_per_hour,
          name,
          address,
          latitude,
          longitude
        FROM parking_locations
        WHERE id = ?
        `,
        [location_id]
      );

    const location =
      locationData[0];

    const pricePerHour =
      Number(
        location?.price_per_hour || 40
      );

    const calculatedPrice =
      Number(duration) *
      pricePerHour;

    const bookingCode =
      "BK" + Date.now();

    // CREATE BOOKING

    const [result] =
      await db.promise().query(
        `
        INSERT INTO bookings
        (
          booking_code,
          user_id,
          location_id,
          slot_id,
          vehicle_type,
          vehicle_number,
          booking_date,
          start_time,
          duration,
          total_price,
          status
        )
        VALUES
        (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
        `,
        [
          bookingCode,
          user_id,
          location_id,
          slot_id,
          vehicle_type,
          vehicle_number,
          booking_date,
          start_time,
          duration,
          calculatedPrice
        ]
      );

    const bookingId =
      result.insertId;

    res.status(201).json({

      message:
        "Booking created successfully",

      booking_id:
        bookingId,

      booking_code:
        bookingCode

    });

  } catch (error) {

    console.log(
      "Booking Error:",
      error
    );

    res.status(500).json({
      message:
        "Server error"
    });

  }

};

// ======================================
// CANCEL BOOKING
// ======================================

exports.cancelBooking = async (
  req,
  res
) => {

  const bookingId =
    req.params.id;

  try {

    const [rows] =
      await db.promise().query(
        `
        SELECT *
        FROM bookings
        WHERE id = ?
        `,
        [bookingId]
      );

    if (!rows.length) {

      return res.status(404).json({
        message:
          "Booking not found"
      });

    }

    const booking =
      rows[0];

    // CANCEL

    await db.promise().query(
      `
      UPDATE bookings
      SET status = 'cancelled'
      WHERE id = ?
      `,
      [bookingId]
    );

    // SLOT AVAILABLE

    await db.promise().query(
      `
      UPDATE slots
      SET status = 'available'
      WHERE id = ?
      `,
      [booking.slot_id]
    );

    // REFUND

    const refundAmount =
      Number(
        booking.total_price || 0
      );

    await db.promise().query(
      `
      UPDATE users
      SET wallet = wallet + ?
      WHERE id = ?
      `,
      [
        refundAmount,
        booking.user_id
      ]
    );

    // TRANSACTION

    await db.promise().query(
      `
      INSERT INTO wallet_transactions
      (
        user_id,
        booking_id,
        amount,
        type,
        description
      )
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        booking.user_id,
        booking.id,
        refundAmount,
        "credit",
        `Refund for cancelled booking ${booking.booking_code}`
      ]
    );

    res.json({
      message:
        "Booking cancelled successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:
        "Server error"
    });

  }

};

// ======================================
// EXTEND BOOKING
// ======================================

exports.extendBooking = async (
  req,
  res
) => {

  const bookingId =
    req.params.id;

  const {
    extra_hours
  } = req.body;

  try {

    const [booking] =
      await db.promise().query(
        `
        SELECT
          b.*,
          pl.price_per_hour
        FROM bookings b
        JOIN parking_locations pl
          ON b.location_id = pl.id
        WHERE b.id = ?
        AND b.status = 'active'
        `,
        [bookingId]
      );

    if (!booking.length) {

      return res.status(404).json({
        message:
          "Active booking not found"
      });

    }

    const b = booking[0];

    // ORIGINAL VALUES

    const oldDuration =
      Number(b.duration);

    const oldTotal =
      Number(b.total_price);

    const extraHours =
      Number(extra_hours);

    const pricePerHour =
      Number(
        b.price_per_hour
      );

    // NEW CALCULATIONS

    const extraPayment =
      pricePerHour *
      extraHours;

    const newDuration =
      oldDuration +
      extraHours;

    const newTotal =
      oldTotal +
      extraPayment;

    // UPDATE BOOKING

    await db.promise().query(
      `
      UPDATE bookings
      SET
        duration = ?,
        total_price = ?
      WHERE id = ?
      `,
      [
        newDuration,
        newTotal,
        bookingId
      ]
    );

    // WALLET TRANSACTION

    await db.promise().query(
      `
      INSERT INTO wallet_transactions
      (
        user_id,
        booking_id,
        amount,
        type,
        description
      )
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        b.user_id,
        bookingId,
        extraPayment,
        "debit",
        `Booking extended by ${extraHours} hour(s)`
      ]
    );

    res.json({

      message:
        "Booking extended successfully",

      old_duration:
        oldDuration,

      new_duration:
        newDuration,

      old_total:
        oldTotal,

      new_total:
        newTotal,

      extra_payment:
        extraPayment

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:
        "Server error"
    });

  }

};

// ======================================
// GET USER BOOKINGS
// ======================================

exports.getUserBookings = async (
  req,
  res
) => {

  const user_id =
    req.user.id;

  const status =
    req.query.status;

  try {

    let query = `
      SELECT
        b.*,
        pl.name AS parking_location,
        s.slot_number
      FROM bookings b
      JOIN parking_locations pl
        ON b.location_id = pl.id
      JOIN slots s
        ON b.slot_id = s.id
      WHERE b.user_id = ?
    `;

    let values = [user_id];

    if (
      status &&
      status !== "all"
    ) {

      query +=
        ` AND b.status = ?`;

      values.push(status);

    }

    query += `
      ORDER BY b.created_at DESC
    `;

    const [bookings] =
      await db.promise().query(
        query,
        values
      );

    res.json(bookings);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:
        "Server error"
    });

  }

};