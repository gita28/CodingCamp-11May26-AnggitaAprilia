let transactions = [];
let chart;

// LOAD DATA
function loadData() {
    const data = localStorage.getItem("transactions");
    if (data) {
        transactions = JSON.parse(data);
    }
}

// SIMPAN DATA
function saveData() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// ADD
function addTransaction() {
    const name = document.getElementById("name").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;

    if (!name || !amount || !category) {
        alert("All fields must be filled!");
        return;
    }

    transactions.push({
        id: Date.now(),
        name,
        amount: parseFloat(amount),
        category
    });

    saveData();
    render();

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
}

// DELETE
function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveData();
    render();
}

// RENDER
function render() {
    const list = document.getElementById("list");
    list.innerHTML = "";

    let total = 0;

    transactions.forEach(t => {
        total += t.amount;

        const div = document.createElement("div");
        div.className = "item";
        div.innerHTML = `
            <span>${t.name} - Rp ${t.amount} (${t.category})</span>
            <button class="delete" onclick="deleteTransaction(${t.id})">Delete</button>
        `;
        list.appendChild(div);
    });

    document.getElementById("total").innerText = total;

    updateChart();
}

// CHART
function updateChart() {
    const categories = { Food: 0, Transport: 0, Fun: 0 };

    transactions.forEach(t => {
        categories[t.category] += t.amount;
    });

    const data = {
        labels: Object.keys(categories),
        datasets: [{
            data: Object.values(categories),
            backgroundColor: ["#ff6384", "#36a2eb", "#ffce56"]
        }]
    };

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(document.getElementById("chart"), {
        type: "pie",
        data: data
    });
}

// INIT
loadData();
render();