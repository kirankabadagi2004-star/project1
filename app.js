/* ============================================
   app.js - Home Page (Product Listing)
   ============================================ */

// State Management
const state = {
    products: [],
    filteredProducts: [],
    categories: [],
    currentCategory: '',
    currentSort: 'featured',
    searchQuery: ''
};

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const loadingSpinner = document.getElementById('loadingSpinner');
const noResults = document.getElementById('noResults');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const sortFilter = document.getElementById('sortFilter');
const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');
const themeToggle = document.getElementById('themeToggle');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    fetchProducts();
    setupEventListeners();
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
// Fetch Products from API
// ============================================
async function fetchProducts() {
    try {
        loadingSpinner.style.display = 'flex';
        noResults.style.display = 'none';
        productsGrid.innerHTML = '';

        const response = await fetch('https://dummyjson.com/products?limit=100');
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        state.products = data.products || [];

        // Extract unique categories
        state.categories = [...new Set(state.products.map(p => p.category))].sort();
        populateCategoryFilter();

        // Initial render
        state.filteredProducts = state.products;
        renderProducts();

        loadingSpinner.style.display = 'none';
    } catch (error) {
        console.error('Error fetching products:', error);
        loadingSpinner.innerHTML = `
            <div style="text-align: center;">
                <p style="color: var(--text-secondary);">Failed to load products. Please try again.</p>
                <button onclick="location.reload()" style="
                    margin-top: var(--spacing-lg);
                    padding: var(--spacing-sm) var(--spacing-lg);
                    background-color: var(--accent-primary);
                    color: white;
                    border: none;
                    border-radius: var(--radius-lg);
                    cursor: pointer;
                    font-family: var(--font-family);
                    font-weight: 600;
                ">Retry</button>
            </div>
        `;
    }
}

// ============================================
// Populate Category Filter
// ============================================
function populateCategoryFilter() {
    state.categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        categoryFilter.appendChild(option);
    });
}

// ============================================
// Event Listeners Setup
// ============================================
function setupEventListeners() {
    searchInput.addEventListener('input', handleSearch);
    categoryFilter.addEventListener('change', handleCategoryChange);
    sortFilter.addEventListener('change', handleSort);
}

// ============================================
// Search Handler
// ============================================
function handleSearch(e) {
    state.searchQuery = e.target.value.toLowerCase().trim();
    filterAndRenderProducts();
}

// ============================================
// Category Filter Handler
// ============================================
function handleCategoryChange(e) {
    state.currentCategory = e.target.value;
    filterAndRenderProducts();
}

// ============================================
// Sort Handler
// ============================================
function handleSort(e) {
    state.currentSort = e.target.value;
    applySort();
    renderProducts();
}

// ============================================
// Filter and Render Products
// ============================================
function filterAndRenderProducts() {
    state.filteredProducts = state.products.filter(product => {
        // Category filter
        if (state.currentCategory && product.category !== state.currentCategory) {
            return false;
        }

        // Search filter
        if (state.searchQuery) {
            const matchesTitle = product.title.toLowerCase().includes(state.searchQuery);
            const matchesDescription = product.description.toLowerCase().includes(state.searchQuery);
            const matchesCategory = product.category.toLowerCase().includes(state.searchQuery);
            
            if (!matchesTitle && !matchesDescription && !matchesCategory) {
                return false;
            }
        }

        return true;
    });

    applySort();
    renderProducts();
}

// ============================================
// Apply Sorting
// ============================================
function applySort() {
    const products = [...state.filteredProducts];

    switch (state.currentSort) {
        case 'price-low':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            products.sort((a, b) => (b.rating || 0) - (a.rating || 0));
            break;
        case 'featured':
        default:
            // Keep original order
            break;
    }

    state.filteredProducts = products;
}

// ============================================
// Render Products
// ============================================
function renderProducts() {
    productsGrid.innerHTML = '';

    if (state.filteredProducts.length === 0) {
        noResults.style.display = 'flex';
        return;
    }

    noResults.style.display = 'none';

    state.filteredProducts.forEach(product => {
        const discountPercent = Math.round(product.discountPercentage || 0);
        const finalPrice = (product.price * (1 - (product.discountPercentage / 100))).toFixed(2);
        const rating = (product.rating || 0).toFixed(1);

        const card = document.createElement('a');
        card.href = `product.html?id=${product.id}`;
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container">
                <img 
                    src="${product.thumbnail}" 
                    alt="${product.title}"
                    class="product-image"
                    onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22200%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-family=%22sans-serif%22 font-size=%2216%22 fill=%22%23999%22%3ENo Image%3C/text%3E%3C/svg%3E'"
                >
                ${discountPercent > 0 ? `<span class="product-discount">-${discountPercent}%</span>` : ''}
            </div>
            <div class="product-content">
                <h3 class="product-title">${escapeHtml(product.title)}</h3>
                <div class="product-rating">
                    <svg fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                    <span>${rating}</span>
                </div>
                <div class="product-price-section">
                    <span class="product-price">$${finalPrice}</span>
                    ${product.discountPercentage ? `<span class="product-price-original">$${product.price.toFixed(2)}</span>` : ''}
                </div>
                <div class="product-stock ${product.stock > 0 ? '' : 'out-of-stock'}">
                    ${product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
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
