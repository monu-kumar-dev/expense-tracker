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
});
