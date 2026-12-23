const expenseForm = document.querySelector("#expense-form");

const descriptionInput = document.querySelector("#des");
const transactionType = document.querySelector("#type");
const categoryInput = document.querySelector("#categories-select");
const amountInput = document.querySelector("#amount");
const dateInput = document.querySelector("#date");

const expenseBtn = document.querySelector("#expenseBtn");

const totalIncome = document.querySelector(".total-income .amount");
const totalExpenses = document.querySelector(".total-expenses .amount");
const remainingBalance = document.querySelector(".remaining-balance .amount");

const transactionList = document.querySelector(".transaction-list");

let transactions = [];

expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const descriptionMsg = descriptionInput.value;
  const transactionTypeValue = transactionType.value;
  const categoryValue = categoryInput.value;
  const amountValue = Number(amountInput.value);
  const date = dateInput.value;

  const transaction = {
    amount: amountValue,
    transaction: transactionTypeValue,
    category: categoryValue,
    description: descriptionMsg,
    date: date,
  };

  transactions.push(transaction);

  displayTransactions();
});

const displayTransactions = () => {
  transactionList.innerHTML = "";

  transactions.forEach((transaction) => {
    // Parent div
    const transactionItem = document.createElement("div");
    transactionItem.classList.add("transaction-item");

    // Description
    const description = document.createElement("p");
    description.innerText = transaction.description;

    // Category
    const category = document.createElement("p");
    category.innerText = transaction.category;

    // Amount
    const amount = document.createElement("p");
    amount.innerText = `₹${transaction.amount}`;

    // Date
    const date = document.createElement("p");
    date.innerText = transaction.date;

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    // Append all elements inside parent div
    transactionItem.append(description, category, amount, date, deleteBtn);

    // Append parent div inside transaction list
    transactionList.append(transactionItem);
  });
};
