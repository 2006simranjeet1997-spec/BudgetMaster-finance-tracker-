let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let currentType = "income";

function loadTransactions() {
    transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    renderTransactions();
    updateTotals();
}

function openModal(type) {
    currentType = type;
    document.getElementById("modal").style.display = "flex";
    document.getElementById("modal-title").innerText =
        type === "income" ? "Add Income" : "Add Expense";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function saveTransaction() {
    let desc = document.getElementById("desc").value.trim();
    let amount = Number(document.getElementById("amount").value);
    let category = document.getElementById("category").value;
    let friendsInput = document.getElementById("friends").value;

    if (desc === "" || amount <= 0) {
        alert("Enter valid details");
        return;
    }

    let friends = friendsInput.split(",")
        .map(f => f.trim())
        .filter(f => f !== "");

    let share = "-";

    if (friends.length > 0) {
        let each = amount / (friends.length + 1);
        share = "₹" + Math.round(each) + " each";
    }

    let today = new Date().toLocaleDateString("en-IN");

    let transaction = {
        id: Date.now(),
        date: today,
        desc,
        amount,
        type: currentType,
        category,
        share
    };

    transactions.push(transaction);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    renderTransactions();
    updateTotals();
    clearForm();
    closeModal();
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    renderTransactions();
    updateTotals();
}

function updateTotals() {
    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        if (t.type === "income") {
            income += t.amount;
        } else {
            expense += t.amount;
        }
    });

    document.getElementById("total-income").innerText = "₹" + income;
    document.getElementById("total-expense").innerText = "₹" + expense;
    document.getElementById("net-balance").innerText = "₹" + (income - expense);
}

function renderTransactions() {
    let rows = "";

    [...transactions].reverse().forEach(t => {
        rows += `
        <tr>
            <td>${t.date}</td>
            <td>${t.desc}</td>
            <td>${t.category}</td>
            <td>${t.share}</td>
            <td class="text-right ${t.type === 'income' ? 'row-income' : 'row-expense'}">
                ${t.type === 'income' ? '+' : '-'} ₹${t.amount}
                <button onclick="deleteTransaction(${t.id})"
                    style="margin-left:10px;color:red;border:none;background:none;cursor:pointer;">
                    ❌
                </button>
            </td>
        </tr>`;
    });

    document.getElementById("transaction-rows").innerHTML = rows;
}

function clearForm() {
    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("friends").value = "";
}

document.addEventListener("DOMContentLoaded", loadTransactions);

document.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        saveTransaction();
    }
});