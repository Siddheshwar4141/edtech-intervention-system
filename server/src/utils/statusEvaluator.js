function evaluateDailyPerformance(quizScore, focusMinutes) {
  const isSuccess = quizScore > 7 && focusMinutes > 60;

  if (isSuccess) {
    return {
      dbStatus: "On Track",
      responseStatus: "On Track"
    };
  }

  return {
    dbStatus: "Needs Intervention",
    responseStatus: "Pending Mentor Review"
  };
}

module.exports = { evaluateDailyPerformance };
