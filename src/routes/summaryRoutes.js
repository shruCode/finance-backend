const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const {
  getSummary,
  getCategorySummary,
  getRecent,
  getMonthlyTrends
} = require("../controllers/summaryController");

router.get("/", auth, authorize("admin", "analyst"), getSummary);

router.get("/category", auth, authorize("admin", "analyst"), getCategorySummary);

router.get("/recent", auth, authorize("admin", "analyst"), getRecent);

router.get("/trends", auth, authorize("admin", "analyst"), getMonthlyTrends);

module.exports = router;