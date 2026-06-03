const express = require("express");
const router = express.Router();

const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");
const supportController = require("../controllers/supportController");

// ================= USER =================

// Create ticket
router.post(
  "/tickets",
  verifyToken,
  supportController.createTicket
);

// Get my tickets
router.get(
  "/my-tickets",
  verifyToken,
  supportController.getMyTickets
);

// Get my bookings (NEW)
router.get(
  "/my-bookings",
  verifyToken,
  supportController.getUserBookings
);

// ================= USER =================

// Get single ticket details (for TicketDetails page)
router.get(
  "/ticket/:id",
  verifyToken,
  supportController.getTicketById
);

// ================= ADMIN =================


// Get all tickets
router.get(
  "/tickets",
  verifyToken,
  verifyAdmin,
  supportController.getAllTickets
);

// Reply to ticket
router.post(
  "/tickets/:id/reply",
  verifyToken,
  verifyAdmin,
  supportController.replyToTicket
);

// Update ticket status
router.put(
  "/tickets/:id/status",
  verifyToken,
  verifyAdmin,
  supportController.updateTicketStatus
);

module.exports = router;