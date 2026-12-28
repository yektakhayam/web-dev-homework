const team = [
  { id: 1, name: "Ali Rezaei", role: "Frontend Developer", department: "Engineering", experience: 4 },
  { id: 2, name: "Sara Mohammadi", role: "UX Designer", department: "Design", experience: 6 },
  { id: 3, name: "Reza Karimi", role: "Backend Engineer", department: "Engineering", experience: 8 },
  { id: 4, name: "Mina Ahmadi", role: "Marketing Manager", department: "Marketing", experience: 5 },
  { id: 5, name: "Kian Hosseini", role: "Product Designer", department: "Design", experience: 2 },
];

const teamGrid = document.querySelector("#team-grid");
const searchInput = document.querySelector("#search-input");
const deptSelect = document.querySelector("#dept-select");
const sortSelect = document.querySelector("#sort-select");
const modal = document.querySelector("#profile-modal");
const closeModalBtn = document.querySelector("#close-modal");

function renderTeam(list) {
  teamGrid.textContent = "";

  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "No team members found.";
    teamGrid.appendChild(empty);
    return;
  }

  list.forEach((member) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.id = member.id;

    const name = document.createElement("h3");
    name.textContent = member.name;

    const role = document.createElement("p");
    role.textContent = member.role;

    const meta = document.createElement("small");
    meta.textContent = `${member.department} • ${member.experience} yrs exp`;

    card.append(name, role, meta);
    teamGrid.appendChild(card);
  });
}

function updateDirectory() {
  const query = searchInput.value.trim().toLowerCase();
  const dept = deptSelect.value;
  const sortMode = sortSelect.value;

  // فیلتر کردن بدون تغییر آرایه اصلی
  const filtered = team.filter((member) => {
    const matchesQuery =
      member.name.toLowerCase().includes(query) || member.role.toLowerCase().includes(query);
    const matchesDept = dept === "all" || member.department === dept;
    return matchesQuery && matchesDept;
  });

  // کپی گرفتن قبل از مرتب‌سازی (Immutable Sorting)
  const sorted = [...filtered].sort((a, b) => {
    if (sortMode === "name-asc") return a.name.localeCompare(b.name);
    if (sortMode === "exp-desc") return b.experience - a.experience;
    return 0;
  });

  renderTeam(sorted);
}

searchInput.addEventListener("input", updateDirectory);
deptSelect.addEventListener("change", updateDirectory);
sortSelect.addEventListener("change", updateDirectory);

// باز کردن مودال پروفایل با Event Delegation
teamGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;

  const member = team.find((m) => m.id === Number(card.dataset.id));
  if (!member) return;

  document.querySelector("#modal-name").textContent = member.name;
  document.querySelector("#modal-role").textContent = `Role: ${member.role}`;
  document.querySelector("#modal-dept").textContent = `Department: ${member.department}`;
  document.querySelector("#modal-exp").textContent = `Experience: ${member.experience} years`;
  modal.classList.add("open");
});

closeModalBtn.addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

updateDirectory();
