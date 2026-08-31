// เก็บข้อมูลธุรกรรม
let transactions = [];

// ดึง Element จาก HTML
const typeInput = document.getElementById("type");
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const amountInput = document.getElementById("amount");

const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const searchInput = document.getElementById("searchInput");

const transactionList = document.getElementById("transactionList");
const noData = document.getElementById("noData");

const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");


// เพิ่มรายการ
addBtn.addEventListener("click", function () {

    const type = typeInput.value;
    const name = nameInput.value.trim();
    const category = categoryInput.value;
    const amount = Number(amountInput.value);

    // ตรวจสอบข้อมูล
    if (name === "") {
        alert("กรุณากรอกชื่อรายการ");
        return;
    }

    if (amount <= 0 || isNaN(amount)) {
        alert("กรุณากรอกจำนวนเงินให้ถูกต้อง");
        return;
    }

    // สร้าง Object รายการใหม่
    const transaction = {
        id: transactions.length + 1,
        type: type,
        name: name,
        category: category,
        amount: amount
    };

    // เพิ่มข้อมูลเข้า Array
    transactions.push(transaction);

    // แสดงผลใหม่
    displayTransactions();

    // คำนวณยอดเงิน
    updateSummary();

    // ล้างช่องกรอกข้อมูล
    nameInput.value = "";
    amountInput.value = "";
});


// แสดงรายการธุรกรรม
function displayTransactions() {

    const searchText = searchInput.value.toLowerCase();

    // Filter ตามชื่อรายการ
    const filteredTransactions = transactions.filter(function (transaction) {
        return transaction.name.toLowerCase().includes(searchText);
    });

    transactionList.innerHTML = "";

    if (filteredTransactions.length === 0) {
        noData.style.display = "block";
        return;
    }

    noData.style.display = "none";

    filteredTransactions.forEach(function (transaction) {

        const row = document.createElement("tr");

        const typeText =
            transaction.type === "income"
                ? "รายรับ"
                : "รายจ่าย";

        const amountText =
            transaction.type === "income"
                ? `+฿${transaction.amount.toFixed(2)}`
                : `-฿${transaction.amount.toFixed(2)}`;

        const amountClass =
            transaction.type === "income"
                ? "income"
                : "expense";

        row.innerHTML = `
            <td>${transaction.id}</td>
            <td>${typeText}</td>
            <td>${transaction.name}</td>
            <td>${transaction.category}</td>
            <td class="${amountClass}">${amountText}</td>
        `;

        transactionList.appendChild(row);
    });
}


// คำนวณรายรับ รายจ่าย และยอดคงเหลือ
function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(function (transaction) {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    const totalBalance = income - expense;

    totalIncome.textContent = `฿${income.toFixed(1)}`;
    totalExpense.textContent = `฿${expense.toFixed(1)}`;
    balance.textContent = `฿${totalBalance.toFixed(1)}`;
}


// ค้นหาแบบ Real-time
searchInput.addEventListener("input", function () {
    displayTransactions();
});


// ปุ่มล้างข้อมูลทั้งหมด
clearBtn.addEventListener("click", function () {

    const confirmClear = confirm(
        "คุณต้องการล้างข้อมูลธุรกรรมทั้งหมดหรือไม่?"
    );

    if (confirmClear) {

        transactions = [];

        displayTransactions();
        updateSummary();

        alert("ล้างข้อมูลทั้งหมดเรียบร้อยแล้ว");
    }
});


// แสดงผลครั้งแรก
displayTransactions();
updateSummary();
