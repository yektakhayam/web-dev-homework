const students = [
  { name: "Amir Hossein", score: 94 },
  { name: "Nazanin", score: 86 },
  { name: "Kian", score: 72 },
  { name: "Fatemeh", score: 98 },
  { name: "Parsa", score: 58 },
];

// توابع خالص محاسباتی
function getLetterGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function calculateGPA(score) {
  return ((score / 100) * 4).toFixed(2);
}

// رندر جدول در DOM
function renderGradebook(list) {
  const tbody = document.querySelector("#gradebook-body");
  if (!tbody) return;

  tbody.textContent = "";

  list.forEach((student) => {
    const tr = document.createElement("tr");

    const nameTd = document.createElement("td");
    nameTd.textContent = student.name;

    const scoreTd = document.createElement("td");
    scoreTd.textContent = student.score;

    const gpaTd = document.createElement("td");
    gpaTd.textContent = calculateGPA(student.score);

    const letterTd = document.createElement("td");
    letterTd.textContent = getLetterGrade(student.score);

    const statusTd = document.createElement("td");
    const badge = document.createElement("span");
    if (student.score >= 90) {
      badge.textContent = "Honors";
      badge.classList.add("honors");
    } else {
      badge.textContent = student.score >= 60 ? "Pass" : "Fail";
      badge.classList.add("regular");
    }
    statusTd.appendChild(badge);

    tr.append(nameTd, scoreTd, gpaTd, letterTd, statusTd);
    tbody.appendChild(tr);
  });
}

renderGradebook(students);
console.log("✅ Gradebook rendered successfully.");
