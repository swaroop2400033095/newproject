// Navigation
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');

    if (sectionId === 'buyer') displayProducts();
    if (sectionId === 'admin') displayUsers();
}

// Sample Data
let products = [];
let users = [
    {name: 'Farmer John', role: 'Farmer'},
    {name: 'Buyer Alice', role: 'Buyer'}
];

// Farmer: Add Product
document.getElementById('productForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('productName').value.trim();
    const price = document.getElementById('productPrice').value.trim();

    if (name && price) {
        products.push({name, price});
        displayFarmerProducts();
        this.reset();
    }
});

// Display Products for Farmer
function displayFarmerProducts() {
    const list = document.getElementById('productList');
    list.innerHTML = '';
    products.forEach((p, i) => {
        const li = document.createElement('li');
        li.textContent = `${p.name} - $${p.price}`;
        list.appendChild(li);
    });
}

// Display Products for Buyer
function displayProducts() {
    const list = document.getElementById('buyerProductList');
    list.innerHTML = '';
    products.forEach(p => {
        const li = document.createElement('li');
        li.textContent = `${p.name} - $${p.price}`;
        list.appendChild(li);
    });
}

// Admin: Display Users
function displayUsers() {
    const list = document.getElementById('userList');
    list.innerHTML = '';
    users.forEach(u => {
        const li = document.createElement('li');
        li.textContent = `${u.name} (${u.role})`;
        list.appendChild(li);
    });
}
