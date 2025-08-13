let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
    const balanceEl = document.getElementById("balance");
    const incomeEl = document.getElementById("income");
    const expenseEl = document.getElementById("expense");
    const listEl = document.getElementById("transaction-list");

    let income = 0, expense = 0;

    listEl.innerHTML = "";
    transactions.forEach(trx => {
        if (trx.type === "income") income += trx.amount;
        else expense += trx.amount;

        const li = document.createElement("li");
        li.classList.add(trx.type);
        li.innerHTML = `${trx.desc} <span>₹${trx.amount}</span>`;
        listEl.appendChild(li);
    });

    balanceEl.textContent = income - expense;
    incomeEl.textContent = income;
    expenseEl.textContent = expense;
}

document.getElementById("add").addEventListener("click", () => {
    const desc = document.getElementById("desc").value;
    const amount = parseFloat(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (!desc || !amount) return alert("Please fill all fields!");

    transactions.push({ desc, amount, type });
    localStorage.setItem("transactions", JSON.stringify(transactions));
    updateUI();
});

updateUI();