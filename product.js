/* ============================================
   product.js - Product Details Page
   ============================================ */

// State
const state = {
    product: null,
    quantity: 1
};

// DOM Elements
const productDetails = document.getElementById('productDetails');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const toast = document.getElementById('toast');
const cartCount = document.getElementById('cartCount');
const themeToggle = document.getElementById('themeToggle');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    const productId = getProductIdFromURL();
    if (productId) {
        fetchProductDetails(productId);
    } else {
        showError();
    }
    updateCartCount();
});

// ============================================
// Theme Management
// ============================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ============================================
// Get Product ID from URL
// ============================================
function getProductIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

// ============================================
// Fetch Product Details
// ============================================
async function fetchProductDetails(productId) {
    try {
        loadingSpinner.style.display = 'flex';
        productDetails.innerHTML = '';
        errorMessage.style.display = 'none';

        const response = await fetch(`https://dummyjson.com/products/${productId}`);

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        state.product = await response.json();
        renderProductDetails();
        loadingSpinner.style.display = 'none';
    } catch (error) {
        console.error('Error fetching product:', error);
        showError();
    }
}

// ============================================
// Render Product Details
// ============================================
function renderProductDetails() {
    const product = state.product;
    if (!product) return;

    const discountPercent = Math.round(product.discountPercentage || 0);
    const finalPrice = (product.price * (1 - (product.discountPercentage / 100))).toFixed(2);
    const rating = (product.rating || 0).toFixed(1);

    const imageHtml = product.images && product.images.length > 0 
        ? product.images[0]
        : product.thumbnail;

    productDetails.innerHTML = `
        <div class="product-details-image">
            <img 
                src="${imageHtml}" 
                alt="${product.title}"
                onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 400%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22400%22 height=%22400%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-family=%22sans-serif%22 font-size=%2232%22 fill=%22%23999%22%3ENo Image%3C/text%3E%3C/svg%3E'"
            >
        </div>
        <div class="product-details-content">
            <h1 class="product-details-title">${escapeHtml(product.title)}</h1>
            
            <div class="product-details-rating">
                <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <span>${rating}</span>
                <span style="color: var(--text-secondary);">(${product.reviews?.length || 0} reviews)</span>
            </div>

            <div style="margin-top: var(--spacing-xl);">
                <div class="product-details-price">$${finalPrice}</div>
                ${product.discountPercentage ? `
                    <div style="margin-top: var(--spacing-sm);">
                        <span style="text-decoration: line-through; color: var(--text-tertiary);">$${product.price.toFixed(2)}</span>
                        <span class="product-details-discount">Save ${discountPercent}%</span>
                    </div>
                ` : ''}
            </div>

            <div style="margin-top: var(--spacing-lg);">
                <div class="product-details-stock ${product.stock > 0 ? '' : 'out-of-stock'}">
                    ${product.stock > 0 ? `✓ ${product.stock} in stock` : '✗ Out of stock'}
                </div>
            </div>

            <div class="product-details-description">
                ${escapeHtml(product.description)}
            </div>

            <div style="margin-top: var(--spacing-lg); color: var(--text-secondary); font-size: var(--font-size-sm);">
                <p><strong>Brand:</strong> ${escapeHtml(product.brand || 'N/A')}</p>
                <p><strong>Category:</strong> ${escapeHtml(product.category || 'N/A')}</p>
                <p><strong>SKU:</strong> ${escapeHtml(product.sku || 'N/A')}</p>
                <p><strong>Weight:</strong> ${product.weight || 'N/A'}</p>
            </div>

            <div class="product-details-actions">
                <div style="display: flex; gap: var(--spacing-lg); align-items: center;">
                    <div>
                        <label style="display: block; font-size: var(--font-size-sm); color: var(--text-secondary); margin-bottom: var(--spacing-xs); font-weight: 500;">Quantity</label>
                        <div class="quantity-selector">
                            <button onclick="decreaseQuantity()" class="quantity-btn">−</button>
                            <input type="number" id="quantityInput" class="quantity-input" value="1" min="1" ${product.stock > 0 ? '' : 'disabled'}>
                            <button onclick="increaseQuantity()" class="quantity-btn" ${product.stock > 0 ? '' : 'disabled'}>+</button>
                        </div>
                    </div>
                </div>
                
                <button 
                    onclick="addToCart()" 
                    class="btn btn-primary"
                    ${product.stock > 0 ? '' : 'disabled'}
                >
                    ${product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
                
                <a href="index.html" class="btn btn-secondary" style="text-align: center;">Back to Products</a>
            </div>
        </div>
    `;

    // Setup event listeners for quantity
    const quantityInput = document.getElementById('quantityInput');
    quantityInput.addEventListener('change', (e) => {
        const value = parseInt(e.target.value);
        if (value < 1) e.target.value = 1;
        if (value > product.stock) e.target.value = product.stock;
        state.quantity = parseInt(e.target.value);
    });
}

// ============================================
// Quantity Controls
// ============================================
function increaseQuantity() {
    const input = document.getElementById('quantityInput');
    const maxStock = state.product.stock;
    const newValue = Math.min(parseInt(input.value) + 1, maxStock);
    input.value = newValue;
    state.quantity = newValue;
}

function decreaseQuantity() {
    const input = document.getElementById('quantityInput');
    const newValue = Math.max(parseInt(input.value) - 1, 1);
    input.value = newValue;
    state.quantity = newValue;
}

// ============================================
// Add to Cart
// ============================================
function addToCart() {
    const product = state.product;
    const quantity = state.quantity;

    if (!product || quantity < 1) return;

    let cart = getCart();

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        const finalPrice = product.price * (1 - (product.discountPercentage / 100));
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            discountPercentage: product.discountPercentage,
            finalPrice: finalPrice,
            thumbnail: product.thumbnail,
            quantity: quantity
        });
    }

    saveCart(cart);
    showToast(`${product.title} added to cart!`, 'success');
    
    // Reset quantity
    state.quantity = 1;
    document.getElementById('quantityInput').value = 1;
}

// ============================================
// Error Handler
// ============================================
function showError() {
    loadingSpinner.style.display = 'none';
    productDetails.innerHTML = '';
    errorMessage.style.display = 'block';
}

// ============================================
// Update Cart Count
// ============================================
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = count;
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
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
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
