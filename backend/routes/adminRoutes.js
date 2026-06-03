

const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Controllers
const {
  getDashboardStats,
  getMonthlyRevenue,
  getTopLocations,
  getDailyBookingTrend,
  getVehicleTypeAnalytics,
  getRevenueByLocation,
  getYearlyRevenue,
  getProfitLossSummary,
  getPeakHourAnalytics,
  getAllBookings,
  forceCancelBooking,
  getAllUsers,
  getFilteredBookings,
  changeUserRole,
  getParkingUtilization,
  getMostUsedParkingArea,
  getLeastUsedParkingArea,
  updateBookingStatus,
  getAdvancedFilteredBookings,
  exportBookingsExcel,
  toggleUserStatus,
  getRatingsSummary,
  getRecentReviews,
  replyToReview,
  getRecentBookings,
  getRecentActivities

} = require("../controllers/adminController");

const {
  getAllRefundRequests,
  approveRefund,
  rejectRefund
} = require("../controllers/refundAdminController");


// Middleware
const {
  verifyToken,
  verifyAdmin
} = require("../middleware/authMiddleware");


// =====================================
// 📊 Dashboard Stats
// =====================================

router.get(
  "/dashboard",
  verifyToken,
  verifyAdmin,
  getDashboardStats
);


// =====================================
// 📈 Monthly Revenue
// =====================================

router.get(
  "/monthly-revenue",
  verifyToken,
  verifyAdmin,
  getMonthlyRevenue
);


// =====================================
// 🏆 Top Locations
// =====================================

router.get(
  "/top-locations",
  verifyToken,
  verifyAdmin,
  getTopLocations
);


// =====================================
// 📅 Daily Booking Trend
// =====================================

router.get(
  "/daily-trend",
  verifyToken,
  verifyAdmin,
  getDailyBookingTrend
);


// =====================================
// 🚗 Vehicle Analytics
// =====================================

router.get(
  "/vehicle-analytics",
  verifyToken,
  verifyAdmin,
  getVehicleTypeAnalytics
);


// =====================================
// 💰 Revenue By Location
// =====================================

router.get(
  "/revenue-by-location",
  verifyToken,
  verifyAdmin,
  getRevenueByLocation
);


// =====================================
// 📊 Yearly Revenue
// =====================================

router.get(
  "/yearly-revenue",
  verifyToken,
  verifyAdmin,
  getYearlyRevenue
);


// =====================================
// 📈 Profit Loss Summary
// =====================================

router.get(
  "/profit-loss",
  verifyToken,
  verifyAdmin,
  getProfitLossSummary
);


// =====================================
// ⏰ Peak Hour Analytics
// =====================================

router.get(
  "/peak-hours",
  verifyToken,
  verifyAdmin,
  getPeakHourAnalytics
);


// =====================================
// 📂 All Bookings
// =====================================

router.get(
  "/bookings",
  verifyToken,
  verifyAdmin,
  getAllBookings
);


// =====================================
// ❌ Cancel Booking
// =====================================

router.put(
  "/bookings/:id/cancel",
  verifyToken,
  verifyAdmin,
  forceCancelBooking
);


// =====================================
// 👤 All Users
// =====================================

router.get(
  "/users",
  verifyToken,
  verifyAdmin,
  getAllUsers
);


// =====================================
// 🔄 Change User Role
// =====================================

router.put(
  "/users/:id/role",
  verifyToken,
  verifyAdmin,
  changeUserRole
);


// =====================================
// 🔍 Filtered Bookings
// =====================================

router.get(
  "/bookings/filter",
  verifyToken,
  verifyAdmin,
  getFilteredBookings
);


// =====================================
// 📊 Parking Utilization
// =====================================

router.get(
  "/utilization",
  verifyToken,
  verifyAdmin,
  getParkingUtilization
);


// =====================================
// 🏆 Most Used Area
// =====================================

router.get(
  "/analytics/most-used-area",
  verifyToken,
  verifyAdmin,
  getMostUsedParkingArea
);


// =====================================
// 📉 Least Used Area
// =====================================

router.get(
  "/analytics/least-used-area",
  verifyToken,
  verifyAdmin,
  getLeastUsedParkingArea
);


// =====================================
// 🔄 Update Booking Status
// =====================================

router.put(
  "/bookings/:id/status",
  verifyToken,
  verifyAdmin,
  updateBookingStatus
);


// =====================================
// 🔍 Advanced Filter
// =====================================

router.get(
  "/bookings/advanced",
  verifyToken,
  verifyAdmin,
  getAdvancedFilteredBookings
);


// =====================================
// 📥 Export Excel
// =====================================

router.get(
  "/export/bookings",
  verifyToken,
  verifyAdmin,
  exportBookingsExcel
);


// =====================================
// 🚫 Toggle User Status
// =====================================

router.put(
  "/users/:id/status",
  verifyToken,
  verifyAdmin,
  toggleUserStatus
);

// =====================================
// ⭐ Ratings Summary
// =====================================
router.get(
  "/ratings-summary",
  verifyToken,
  verifyAdmin,
  getRatingsSummary
);

// =====================================
// 📌 Recent Bookings (Admin Dashboard)
// =====================================
router.get(
  "/bookings/recent",
  verifyToken,
  verifyAdmin,
  getRecentBookings
);

// =====================================
// 🕒 Recent Activities (Admin Dashboard)
// =====================================
router.get(
  "/activities/recent",
  verifyToken,
  verifyAdmin,
  getRecentActivities
);

// =====================================
// ⭐ Recent Reviews
// =====================================
router.get(
  "/recent-reviews",
  verifyToken,
  verifyAdmin,
  getRecentReviews
);

// =====================================
// 💬 Admin Reply to Review
// =====================================
router.put(
  "/reply-review/:id",
  verifyToken,
  verifyAdmin,
  replyToReview
);




// =====================================
// 💸 GET ALL REFUND REQUESTS
// =====================================

router.get(
  "/refund-requests",
  verifyToken,
  verifyAdmin,
  getAllRefundRequests
);


// =====================================
// ✅ APPROVE REFUND
// =====================================

router.put(
  "/refunds/:id/approve",
  verifyToken,
  verifyAdmin,
  approveRefund
);


// =====================================
// ❌ REJECT REFUND
// =====================================

router.put(
  "/refunds/:id/reject",
  verifyToken,
  verifyAdmin,
  rejectRefund
);


// =====================================
// 🗑 DELETE USER
// =====================================

router.delete(
  "/users/:id",
  verifyToken,
  verifyAdmin,
  async (req, res) => {

    try {

      const { id } = req.params;

      // DELETE USER BOOKINGS FIRST

      await db.promise().query(
        "DELETE FROM bookings WHERE user_id = ?",
        [id]
      );

      // DELETE USER

      await db.promise().query(
        "DELETE FROM users WHERE id = ?",
        [id]
      );

      res.json({
        success: true,
        message: "User deleted successfully",
      });

    } catch (error) {

      console.log("Delete user error:", error);

      res.status(500).json({
        success: false,
        message: "Delete failed",
        error: error.message,
      });

    }
  }
);


module.exports = router;