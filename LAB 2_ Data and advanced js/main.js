// main.js
import { Product } from './product.js';

// State
let cart = [];
let products = [];

// DOM Elements
const usersGrid = document.getElementById('usersGrid');
const productsGrid = document.getElementById('productsGrid');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');
const cartCountEl = document.getElementById('cartCount');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');

// Load cart from localStorage
function loadCart() {
    const saved = localStorage.getItem('shopCart');
    if (saved) {
        cart = JSON.parse(saved);
        renderCart();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('shopCart', JSON.stringify(cart));
    renderCart();
}

// Render Cart
function renderCart() {
    cartItemsEl.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.style.margin = '8px 0';
        li.innerHTML = `
            ${item.name} - $${item.price}
            <button style="margin-left:10px; padding:2px 8px;">×</button>
        `;
        li.querySelector('button').addEventListener('click', () => {
            cart.splice(index, 1);
            saveCart();
        });
        cartItemsEl.appendChild(li);
        total += item.price;
    });

    cartCountEl.textContent = cart.length;
    cartTotalEl.textContent = total.toFixed(2);
}

// Add to Cart
function addToCart(product) {
    cart.push({ name: product.name, price: product.price });
    saveCart();
    alert(`${product.name} added to cart!`);
}

// Task 01 + 02: Fetch Users
async function fetchUsers() {
    loadingEl.style.display = 'block';
    errorEl.style.display = 'none';
    usersGrid.innerHTML = '';

    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error('Failed to fetch');
        const users = await res.json();

        users.forEach(user => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            `;
            usersGrid.appendChild(card);
        });
    } catch (err) {
        errorEl.textContent = `Error: ${err.message}. Try again later.`;
        errorEl.style.display = 'block';
    } finally {
        loadingEl.style.display = 'none';
    }
}

// Create Sample Products using Class
function createProducts() {
    products = [
        new Product("Wireless Headphones", 89.99),
        new Product("Smart Watch", 199.99),
        new Product("Women's heels", 129.50)
    ];

    productsGrid.innerHTML = '';
    products.forEach(product => {
        const el = product.toHTML(addToCart);
        productsGrid.appendChild(el);
    });
}

// Event Listeners
document.getElementById('fetchUsersBtn').addEventListener('click', fetchUsers);
document.getElementById('clearCart').addEventListener('click', () => {
    cart = [];
    saveCart();
});
document.getElementById('toggleDark').addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    createProducts();
    console.log('%c Week 10 Lab Initialized - Modules, Fetch, Classes & Storage working!', 'color:#28a745;font-weight:bold');
});