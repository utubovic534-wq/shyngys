// БАЗАЛЫҚ ДӘРІЛЕР ТІЗІМІ (По умолчанию)
let inventory = [
    { id: 101, name: "Цефтриаксон", category: "Антибиотик", qty: 45, price: 1200 },
    { id: 102, name: "Парацетамол", category: "Ауырсынуды басатын", qty: 150, price: 350 },
    { id: 103, name: "Витамин C", category: "Витамин", qty: 80, price: 600 },
    { id: 104, name: "Аспирин", category: "Ауырсынуды басатын", qty: 200, price: 250 },
    { id: 105, name: "Амоксициллин", category: "Антибиотик", qty: 60, price: 1500 }
];

let sortDirection = true;

// БЕТТЕРДІ БАСҚАРУ
function showLogin() { 
    document.getElementById('landing-page').classList.add('hidden');
    document.getElementById('login-page').classList.remove('hidden');
}

function login() {
    document.getElementById('login-page').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    renderInventory(inventory); // Жүйеге кіргенде бірден базалық тізімді шығару
}

function showSection(id) {
    document.querySelectorAll('.app-section').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    if(id === 'analytics') initCharts();
}

// КЕСТЕНІ ШЫҒАРУ
function renderInventory(data) {
    const tbody = document.getElementById('inventoryTable');
    tbody.innerHTML = data.map(item => `
        <tr>
            <td>#${item.id}</td>
            <td><b>${item.name}</b></td>
            <td>${item.category}</td>
            <td>${item.qty}</td>
            <td>${item.price} ₸</td>
            <td>${item.qty * item.price} ₸</td>
            <td><button class="logout-btn" style="padding:4px 8px; font-size:11px" onclick="deleteItem(${item.id})">Өшіру</button></td>
        </tr>
    `).join('');
}

// ІЗДЕУ ФУНКЦИЯСЫ
function searchMedicine() {
    const query = document.getElementById('searchBar').value.toLowerCase();
    const filtered = inventory.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.category.toLowerCase().includes(query)
    );
    renderInventory(filtered);
}

// СҰРЫПТАУ
function sortInventory(key) {
    inventory.sort((a, b) => {
        let v1 = key === 'total' ? a.qty * a.price : a[key];
        let v2 = key === 'total' ? b.qty * b.price : b[key];
        return sortDirection ? (v1 > v2 ? 1 : -1) : (v1 < v2 ? 1 : -1);
    });
    sortDirection = !sortDirection;
    renderInventory(inventory);
}

// ОПЕРАЦИЯЛАР
function processOperation() {
    const name = document.getElementById('opName').value;
    const qty = parseInt(document.getElementById('opQty').value);
    const price = parseInt(document.getElementById('opPrice').value);
    const type = document.getElementById('opType').value;

    if(!name || qty <= 0) return alert("Дұрыс мәлімет енгізіңіз!");

    let item = inventory.find(i => i.name.toLowerCase() === name.toLowerCase());

    if(type === 'in') {
        if(item) { item.qty += qty; if(price > 0) item.price = price; }
        else { inventory.push({id: Date.now()%1000, name, category: "Басқа", qty, price}); }
    } else {
        if(item && item.qty >= qty) item.qty -= qty;
        else return alert("Қор жеткіліксіз!");
    }
    renderInventory(inventory);
    alert("Орындалды!");
}

function deleteItem(id) {
    inventory = inventory.filter(i => i.id !== id);
    renderInventory(inventory);
}

function logout() { location.reload(); }

// ГРАФИКТЕР
function initCharts() {
    const ctxBar = document.getElementById('barChart').getContext('2d');
    const ctxPie = document.getElementById('pieChart').getContext('2d');
    
    new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: inventory.map(i => i.name),
            datasets: [{ label: 'Саны', data: inventory.map(i => i.qty), backgroundColor: '#2563eb' }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    new Chart(ctxPie, {
        type: 'pie',
        data: {
            labels: inventory.map(i => i.name),
            datasets: [{ data: inventory.map(i => i.qty * i.price), backgroundColor: ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'] }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });
}