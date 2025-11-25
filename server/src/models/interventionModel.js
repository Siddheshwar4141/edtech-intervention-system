const pool = require("../db/pool");

async function createIntervention({ studentId, taskDescription }) {
  const [result] = await pool.execute(
    "INSERT INTO interventions (student_id, task_description) VALUES (?, ?)",
    [studentId, taskDescription]
  );
  return result.insertId;
}

async function getInterventionsForStudent(studentId) {
  const [rows] = await pool.execute(
    "SELECT * FROM interventions WHERE student_id = ? ORDER BY created_at DESC",
    [studentId]
  );
  return rows;
}

async function markInterventionCompleted(id) {
  await pool.execute(
    "UPDATE interventions SET status = 'Completed', completed_at = NOW() WHERE id = ?",
    [id]
  );
}

module.exports = {
  createIntervention,
  getInterventionsForStudent,
  markInterventionCompleted
};
