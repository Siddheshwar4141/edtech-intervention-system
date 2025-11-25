const pool = require("../db/pool");

async function findStudentById(id) {
  const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [
    id
  ]);
  return rows[0] || null;
}

async function updateStudentStatus(id, status) {
  await pool.execute("UPDATE students SET status = ? WHERE id = ?", [
    status,
    id
  ]);
}

module.exports = {
  findStudentById,
  updateStudentStatus
};
