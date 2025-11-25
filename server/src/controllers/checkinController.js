const axios = require("axios");
const { evaluateDailyPerformance } = require("../utils/statusEvaluator");
const { createDailyLog } = require("../models/dailyLogModel");
const {
  findStudentById,
  updateStudentStatus
} = require("../models/studentModel");

async function handleDailyCheckin(req, res) {
  const { student_id, quiz_score, focus_minutes } = req.body;

  if (!student_id || quiz_score == null || focus_minutes == null) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const student = await findStudentById(student_id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    await createDailyLog({
      studentId: student_id,
      quizScore: quiz_score,
      focusMinutes: focus_minutes
    });

    const { dbStatus, responseStatus } = evaluateDailyPerformance(
      quiz_score,
      focus_minutes
    );

    await updateStudentStatus(student_id, dbStatus);

    if (dbStatus === "Needs Intervention") {
      const webhookUrl = process.env.N8N_FAILURE_WEBHOOK_URL;
      if (webhookUrl) {
        try {
          await axios.post(webhookUrl, {
            student_id,
            quiz_score,
            focus_minutes
          });
        } catch (err) {
          console.error("Failed to notify n8n:", err.message);
        }
      }
    }

    return res.json({ status: responseStatus });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

module.exports = { handleDailyCheckin };
