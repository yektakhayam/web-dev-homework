// State در حافظه
let transactions = [
  { id: 1, description: "Freelance Project", amount: 500, type: "income" },
  { id: 2, description: "Groceries", amount: 120, type: "expense" },
];

const balanceDisplay = document.querySelector("#balance-display");
const budgetForm = document.querySelector("#budget-form");
const descInput = document.querySelector("#desc-input");
const amountInput = document.querySelector("#amount-input");
const typeSelect = document.querySelector("#type-select");
const transactionList = document.querySelector("#transaction-list");

function renderBudget() {
  // محاسبه موجودی از روی State
  const currentBalance = transactions.reduce((acc, tx) => {
    return tx.type === "income" ? acc + tx.amount : acc - tx.amount;
  }, 0);

  balanceDisplay.textContent = `$${currentBalance.toFixed(2)}`;
  balanceDisplay.style.color = currentBalance >= 0 ? "#27ae60" : "#e74c3c";

  transactionList.textContent = "";
  transactions.forEach((tx) => {
    const li = document.createElement("li");

    const descSpan = document.createElement("span");
    descSpan.textContent = tx.description;

    const rightDiv = document.createElement("div");
    const amountSpan = document.createElement("span");
    amountSpan.classList.add(tx.type);
    amountSpan.textContent = `${tx.type === "income" ? "+" : "-"}$${tx.amount.toFixed(2)} `;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.dataset.id = tx.id;
    removeBtn.classList.add("remove-btn");

    rightDiv.append(amountSpan, removeBtn);
    li.append(descSpan, rightDiv);
    transactionList.appendChild(li);
  });
}

budgetForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const description = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const type = typeSelect.value;

  if (!description || isNaN(amount) || amount <= 0) return;

  transactions.push({ id: Date.now(), description, amount, type });
  budgetForm.reset();
  renderBudget();
});

// Event Delegation برای حذف تراکنش
transactionList.addEventListener("click", (e) => {
  if (!e.target.classList.contains("remove-btn")) return;
  const id = Number(e.target.dataset.id);
  transactions = transactions.filter((tx) => tx.id !== id);
  renderBudget();
});

renderBudget();
