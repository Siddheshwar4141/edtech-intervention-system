const {
  createIntervention,
  getInterventionsForStudent,
  markInterventionCompleted
} = require("../models/interventionModel");
const {
  findStudentById,
  updateStudentStatus
} = require("../models/studentModel");

// Called by n8n after mentor approves a remedial task
async function assignIntervention(req, res) {
  const { student_id, task_description } = req.body;

  if (!student_id || !task_description) {
    return res.status(400).json({ error: "student_id and task_description are required" });
  }

  try {
    const student = await findStudentById(student_id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    await createIntervention({ studentId: student_id, taskDescription: task_description });
    await updateStudentStatus(student_id, "Remedial");

    return res.json({ message: "Intervention assigned and student moved to Remedial" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Could not assign intervention" });
  }
}

// For the Focus Mode app to display remedial tasks
async function listInterventionsForStudent(req, res) {
  const studentId = Number(req.params.studentId);
  if (!studentId) {
    return res.status(400).json({ error: "Invalid student id" });
  }

  try {
    const tasks = await getInterventionsForStudent(studentId);
    return res.json(tasks);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Could not fetch interventions" });
  }
}

// Called when student clicks "Mark Complete"
async function completeIntervention(req, res) {
  const { intervention_id, student_id } = req.body;

  if (!intervention_id || !student_id) {
    return res.status(400).json({ error: "intervention_id and student_id are required" });
  }

  try {
    await markInterventionCompleted(intervention_id);
    await updateStudentStatus(student_id, "On Track");
    return res.json({ message: "Intervention completed, student back to On Track" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Could not complete intervention" });
  }
}

module.exports = {
  assignIntervention,
  listInterventionsForStudent,
  completeIntervention
};
