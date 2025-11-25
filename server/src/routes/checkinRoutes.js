const express = require("express");
const { handleDailyCheckin } = require("../controllers/checkinController");

const router = express.Router();

// POST /daily-checkin  (as per assignment)
router.post("/daily-checkin", handleDailyCheckin);

module.exports = router;
