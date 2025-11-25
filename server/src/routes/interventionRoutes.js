const express = require("express");
const {
  assignIntervention,
  listInterventionsForStudent,
  completeIntervention
} = require("../controllers/interventionController");

const router = express.Router();

// POST /assign-intervention  (called by n8n)
router.post("/assign-intervention", assignIntervention);

// GET /students/:studentId/interventions  (frontend pulls remedial task)
router.get("/students/:studentId/interventions", listInterventionsForStudent);

// POST /interventions/complete  (student marks task done)
router.post("/interventions/complete", completeIntervention);

module.exports = router;
