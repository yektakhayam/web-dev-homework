const students = [
  { name: "Ali", scores: [18, 19, 17, 20] },
  { name: "Sara", scores: [14, 15, 13, 16] },
  { name: "Reza", scores: [9, 10, 8, 11] },
  { name: "Mina", scores: [19, 20, 19, 18] },
];

function calculateAverage(scores) {
  if (!scores || scores.length === 0) return 0;
  let sum = 0;
  for (const score of scores) {
    sum += score;
  }
  return Number((sum / scores.length).toFixed(2));
}

function analyzeStudents(studentList) {
  if (!studentList || studentList.length === 0) {
    return { records: [], classAverage: 0, passedCount: 0, failedCount: 0 };
  }

  const records = [];
  let totalClassScore = 0;
  let passedCount = 0;
  let failedCount = 0;

  for (const student of studentList) {
    const avg = calculateAverage(student.scores);
    const passed = avg >= 12;

    if (passed) {
      passedCount++;
    } else {
      failedCount++;
    }

    totalClassScore += avg;
    records.push({
      ...student, // کپی سطحی برای عدم تغییر آرایه اصلی
      average: avg,
      status: passed ? "Pass" : "Fail",
    });
  }

  return {
    records,
    classAverage: Number((totalClassScore / studentList.length).toFixed(2)),
    passedCount,
    failedCount,
  };
}

const report = analyzeStudents(students);
console.log("Analytics Report:", report);
console.log("✅ Passed Count Check:", report.passedCount === 3);
console.log("✅ Failed Count Check:", report.failedCount === 1);
