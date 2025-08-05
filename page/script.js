let income = 0;
let expenses = 0;

function updateDashboard() {
  document.getElementById('income-amount').textContent = `₹${income}`;
  document.getElementById('expenses-amount').textContent = `₹${expenses}`;
  document.getElementById('savings-amount').textContent = `₹${income - expenses}`;
}

function addIncome() {
  const incomeInput = document.getElementById('income-input');
  const amount = parseFloat(incomeInput.value);
  if (!isNaN(amount) && amount > 0) {
    income += amount;
    incomeInput.value = '';
    updateDashboard();
  } else {
    alert('Please enter a valid income amount.');
  }
}

function addExpense() {
  const expenseInput = document.getElementById('expense-input');
  const amount = parseFloat(expenseInput.value);
  if (!isNaN(amount) && amount > 0) {
    expenses += amount;
    expenseInput.value = '';
    updateDashboard();
  } else {
    alert('Please enter a valid expense amount.');
  }
}



