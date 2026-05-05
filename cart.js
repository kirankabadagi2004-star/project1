/* ============================================
   cart.js - Shopping Cart Management
   ============================================ */

// State
const cartState = {
    items: [],
    total: 0,
    itemCount: 0
};

// DOM Elements
const cartItems = document.getElementById('cartItems');
const cartSummary = document.getElementById('cartSummary');
const emptyCart = document.getElementById('emptyCart');
const toast = document.getElementById('toast');
const cartCount = document.getElementById('cartCount');
const themeToggle = document.getElementById('themeToggle');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadCart();
    updateCartCount();
});

// ============================================
// Theme Management
// ============================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// ============================================
// Load Cart from LocalStorage
// ============================================
function loadCart() {
    const cart = getCart();
    cartState.items = cart;
    calculateTotal();
    renderCart();
}

// ============================================
// Calculate Total
// ============================================
function calculateTotal() {
    cartState.total = 0;
    cartState.itemCount = 0;

    cartState.items.forEach(item => {
        const itemTotal = item.finalPrice * item.quantity;
        cartState.total += itemTotal;
        cartState.itemCount += item.quantity;
    });

    cartState.total = parseFloat(cartState.total.toFixed(2));
}

// ============================================
// Render Cart
// ============================================
function renderCart() {
    if (cartState.items.length === 0) {
        if (cartItems) cartItems.innerHTML = '';
        if (emptyCart) emptyCart.style.display = 'flex';
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }

    if (emptyCart) emptyCart.style.display = 'none';
    if (cartSummary) cartSummary.style.display = 'block';

    // Render cart items
    if (cartItems) {
        cartItems.innerHTML = cartState.items.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img 
                        src="${item.thumbnail}" 
                        alt="${item.title}"
                        onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22100%22 height=%22100%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-family=%22sans-serif%22 font-size=%2212%22 fill=%22%23999%22%3ENo Image%3C/text%3E%3C/svg%3E'"
                    >
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${escapeHtml(item.title)}</h3>
                    <div class="cart-item-price">$${item.finalPrice.toFixed(2)} each</div>
                </div>
                <div class="cart-item-actions">
                    <div class="cart-item-controls">
                        <button onclick="decreaseQuantity(${index})" class="quantity-btn">−</button>
                        <input 
                            type="number" 
                            value="${item.quantity}" 
                            min="1"
                            onchange="updateQuantity(${index}, this.value)"
                            class="quantity-input"
                        >
                        <button onclick="increaseQuantity(${index})" class="quantity-btn">+</button>
                    </div>
                    <button onclick="removeItem(${index})" class="cart-item-remove">Remove</button>
                </div>
            </div>
        `).join('');
    }

    // Render summary
    if (cartSummary) {
        const subtotal = cartState.total;
        const tax = parseFloat((subtotal * 0.1).toFixed(2));
        const shipping = subtotal > 0 ? (subtotal > 100 ? 0 : 10) : 0;
        const finalTotal = parseFloat((subtotal + tax + shipping).toFixed(2));

        cartSummary.innerHTML = `
            <div class="cart-summary-title">Order Summary</div>
            <div class="cart-summary-row">
                <span>Subtotal</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="cart-summary-row">
                <span>Tax (10%)</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="cart-summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="cart-summary-row total">
                <span>Total</span>
                <span>$${finalTotal.toFixed(2)}</span>
            </div>
            <button onclick="checkout()" class="btn btn-primary">Checkout</button>
            <a href="index.html" class="btn btn-secondary" style="text-align: center;">Continue Shopping</a>
        `;
    }
}

// ============================================
// Cart Item Actions
// ============================================
function increaseQuantity(index) {
    if (cartState.items[index]) {
        cartState.items[index].quantity += 1;
        saveCart(cartState.items);
        loadCart();
    }
}

function decreaseQuantity(index) {
    if (cartState.items[index]) {
        if (cartState.items[index].quantity > 1) {
            cartState.items[index].quantity -= 1;
        } else {
            cartState.items.splice(index, 1);
        }
        saveCart(cartState.items);
        loadCart();
    }
}

function updateQuantity(index, value) {
    const quantity = parseInt(value);
    if (quantity < 1) {
        cartState.items.splice(index, 1);
    } else {
        cartState.items[index].quantity = quantity;
    }
    saveCart(cartState.items);
    loadCart();
}

function removeItem(index) {
    const itemTitle = cartState.items[index].title;
    cartState.items.splice(index, 1);
    saveCart(cartState.items);
    loadCart();
    showToast(`${itemTitle} removed from cart`, 'success');
}

// ============================================
// Checkout (Demo)
// ============================================
function checkout() {
    if (cartState.items.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }

    // In a real app, this would redirect to a payment gateway
    showToast('Thank you for your order! This is a demo.', 'success');
    
    // Clear cart after a delay
    setTimeout(() => {
        localStorage.removeItem('cart');
        loadCart();
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 2000);
}

// ============================================
// Update Cart Count (Global)
// ============================================
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = count;
    }
}

// ============================================
// Cart Management (Shared)
// ============================================
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// ============================================
// Show Toast Notification
// ============================================
function showToast(message, type = 'success') {
    if (toast) {
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// ============================================
// Utility Functions
// ============================================
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
