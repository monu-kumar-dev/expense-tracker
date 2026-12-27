const expenseForm = document.querySelector("#expense-form");

const descriptionInput = document.querySelector("#des");
const transactionType = document.querySelector("#type");
const categoryInput = document.querySelector("#categories-select");
const amountInput = document.querySelector("#amount");
const dateInput = document.querySelector("#date");

const totalIncome = document.querySelector(".total-income .amount");
const totalExpenses = document.querySelector(".total-expenses .amount");
const remainingBalance = document.querySelector(".remaining-balance .amount");

const transactionList = document.querySelector(".transaction-list");

let transactions = [];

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

    if (transaction.transaction === "income") {
      amount.classList.add("income-amount");
    } else {
      amount.classList.add("expense-amount");
    }

    // Date
    const date = document.createElement("p");
    // date.innerText = transaction.date;
    const [year, month, day] = transaction.date.split("-");
    date.innerText = `${day}-${month}-${year.slice(-2)}`;

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    const handleDelete = () => {
      deleteTransaction(transaction.id);
    };

    deleteBtn.addEventListener("click", handleDelete);

    // Append all elements inside parent div
    transactionItem.append(description, category, amount, date, deleteBtn);

    // Append parent div inside transaction list
    transactionList.append(transactionItem);
  });
};

const updateUI = () => {
  displayTransactions();
  allTransaction();
};

const deleteTransaction = (id) => {
  transactions = transactions.filter((transaction) => {
    return transaction.id !== id;
  });

  updateUI();
};

const allTransaction = () => {
  const income = transactions.filter((transaction) => {
    return transaction.transaction === "income";
  });

  const expense = transactions.filter((transaction) => {
    return transaction.transaction === "expense";
  });

  const totalIncomeAmount = income.reduce((acc, value) => {
    return acc + value.amount;
  }, 0);

  const totalExpenseAmount = expense.reduce((acc, value) => {
    return acc + value.amount;
  }, 0);

  totalIncome.innerText = totalIncomeAmount;
  totalExpenses.innerText = totalExpenseAmount;

  const balance = totalIncomeAmount - totalExpenseAmount;
  remainingBalance.innerText = balance;
};

const formReset = () => {
  expenseForm.reset();
};

const handleExpenseSubmit = (event) => {
  event.preventDefault();

  const descriptionValue = descriptionInput.value.trim();
  const transactionTypeValue = transactionType.value;
  const categoryValue = categoryInput.value;
  const amountValue = Number(amountInput.value);
  const date = dateInput.value;

  const transaction = {
    id: Date.now(),
    amount: amountValue,
    transaction: transactionTypeValue,
    category: categoryValue,
    description: descriptionValue,
    date: date,
  };

  transactions.push(transaction);

  updateUI();
  formReset();
};

expenseForm.addEventListener("submit", handleExpenseSubmit);
