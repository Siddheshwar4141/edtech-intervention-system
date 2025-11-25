const pool = require("../db/pool");

async function createDailyLog({ studentId, quizScore, focusMinutes }) {
  const [result] = await pool.execute(
    "INSERT INTO daily_logs (student_id, quiz_score, focus_minutes) VALUES (?, ?, ?)",
    [studentId, quizScore, focusMinutes]
  );
  return result.insertId;
}

module.exports = { createDailyLog };
