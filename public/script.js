// API base URL
const API_BASE_URL = '/api/products';

// DOM elements
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const minPriceInput = document.getElementById('min-price');
const maxPriceInput = document.getElementById('max-price');
const stockFilter = document.getElementById('stock-filter');
const sortBy = document.getElementById('sort-by');
const sortOrder = document.getElementById('sort-order');
const resetFiltersButton = document.getElementById('reset-filters');
const productsContainer = document.getElementById('products-container');
const categoriesList = document.getElementById('categories-list');
const paginationContainer = document.getElementById('pagination');
const productModal = document.getElementById('product-modal');
const modalProductDetails = document.getElementById('modal-product-details');
const closeModal = document.querySelector('.close');

// State
let currentPage = 1;
let currentSearchTerm = '';
let currentCategory = '';

// Initialize the app
document.addEventListener('DOMContentLoaded', async () => {
    // Load categories
    await loadCategories();
    
    // Load products
    await loadProducts();
    
    // Set up event listeners
    setupEventListeners();
});

// Set up event listeners
function setupEventListeners() {
    // Search form submission
    searchForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        currentSearchTerm = searchInput.value.trim();
        currentPage = 1;
        await loadProducts();
    });
    
    // Reset filters button
    resetFiltersButton.addEventListener('click', async () => {
        searchInput.value = '';
        minPriceInput.value = '';
        maxPriceInput.value = '';
        stockFilter.value = '';
        sortBy.value = 'createdAt';
        sortOrder.value = 'desc';
        currentSearchTerm = '';
        currentCategory = '';
        currentPage = 1;
        await loadCategories();
        await loadProducts();
    });
    
    // Close modal when clicking on the close button
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            productModal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.style.display = 'none';
        }
    });
}

// Load categories
async function loadCategories() {
    try {
        const response = await fetch(`${API_BASE_URL}/categories/list`);
        const data = await response.json();
        
        categoriesList.innerHTML = '';
        
        data.categories.forEach(category => {
            const button = document.createElement('button');
            button.className = 'category-btn';
            button.textContent = category;
            button.addEventListener('click', async () => {
                currentCategory = category;
                currentSearchTerm = '';
                searchInput.value = '';
                currentPage = 1;
                await loadProducts();
            });
            categoriesList.appendChild(button);
        });
    } catch (error) {
        console.error('Error loading categories:', error);
    }
}

// Load products
async function loadProducts() {
    try {
        // Show loading state
        productsContainer.innerHTML = '<p>Loading products...</p>';
        
        // Build query parameters
        const params = new URLSearchParams();
        params.set('page', currentPage);
        params.set('limit', 8);
        
        if (currentSearchTerm) {
            params.set('q', currentSearchTerm);
        }
        
        if (currentCategory) {
            params.set('category', currentCategory);
        }
        
        // Add price range filters
        if (minPriceInput.value) {
            params.set('minPrice', minPriceInput.value);
        }
        
        if (maxPriceInput.value) {
            params.set('maxPrice', maxPriceInput.value);
        }
        
        // Add stock filter
        if (stockFilter.value) {
            params.set('inStock', stockFilter.value);
        }
        
        // Add sorting options
        params.set('sortBy', sortBy.value);
        params.set('sortOrder', sortOrder.value);
        
        const response = await fetch(`${API_BASE_URL}?${params.toString()}`);
        const data = await response.json();
        
        // Render products
        renderProducts(data.products);
        
        // Render pagination
        renderPagination(data.pagination);
        
        // Display products info
        displayProductsInfo(data.pagination);
    } catch (error) {
        console.error('Error loading products:', error);
        productsContainer.innerHTML = '<p>Error loading products. Please try again.</p>';
    }
}

// Render products
function renderProducts(products) {
    if (products.length === 0) {
        productsContainer.innerHTML = '<p>No products found.</p>';
        return;
    }
    
    productsContainer.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image" style="background-color: #e9ecef;"></div>
            <div class="product-info">
                <h3 class="product-title">${escapeHtml(product.name)}</h3>
                <p class="product-description">${escapeHtml(truncateText(product.description, 100))}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <p>Category: ${escapeHtml(product.category)}</p>
                <div class="product-meta">
                    <span class="stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                        ${product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                    <a href="#" class="view-details" data-id="${product._id}">View Details</a>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to view details links
    document.querySelectorAll('.view-details').forEach(link => {
        link.addEventListener('click', async (e) => {
            e.preventDefault();
            const productId = e.target.getAttribute('data-id');
            await showProductDetails(productId);
        });
    });
}

// Display products info
function displayProductsInfo(pagination) {
    const productsInfo = document.getElementById('products-info');
    if (productsInfo) {
        const startProduct = (pagination.currentPage - 1) * 8 + 1;
        const endProduct = Math.min(pagination.currentPage * 8, pagination.totalProducts);
        productsInfo.textContent = `Showing ${startProduct}-${endProduct} of ${pagination.totalProducts} products`;
    }
}

// Render pagination
function renderPagination(pagination) {
    paginationContainer.innerHTML = '';
    
    if (pagination.totalPages <= 1) {
        return;
    }
    
    // Previous button
    const prevButton = document.createElement('button');
    prevButton.className = 'pagination-btn';
    prevButton.textContent = 'Previous';
    prevButton.disabled = !pagination.hasPrevPage;
    prevButton.addEventListener('click', async () => {
        if (pagination.hasPrevPage) {
            currentPage = pagination.currentPage - 1;
            await loadProducts();
        }
    });
    paginationContainer.appendChild(prevButton);
    
    // Page buttons
    for (let i = 1; i <= pagination.totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.className = `pagination-btn ${i === pagination.currentPage ? 'active' : ''}`;
        pageButton.textContent = i;
        pageButton.addEventListener('click', async () => {
            currentPage = i;
            await loadProducts();
        });
        paginationContainer.appendChild(pageButton);
    }
    
    // Next button
    const nextButton = document.createElement('button');
    nextButton.className = 'pagination-btn';
    nextButton.textContent = 'Next';
    nextButton.disabled = !pagination.hasNextPage;
    nextButton.addEventListener('click', async () => {
        if (pagination.hasNextPage) {
            currentPage = pagination.currentPage + 1;
            await loadProducts();
        }
    });
    paginationContainer.appendChild(nextButton);
}

// Utility function to escape HTML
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

// Show product details in modal
async function showProductDetails(productId) {
    try {
        const response = await fetch(`${API_BASE_URL}/${productId}`);
        const product = await response.json();
        
        modalProductDetails.innerHTML = `
            <div class="modal-product-image" style="background-color: #e9ecef;"></div>
            <h2 class="modal-product-title">${escapeHtml(product.name)}</h2>
            <p class="modal-product-price">$${product.price.toFixed(2)}</p>
            <p class="modal-product-description">${escapeHtml(product.description)}</p>
            <p class="modal-product-category"><strong>Category:</strong> ${escapeHtml(product.category)}</p>
            <p class="modal-product-brand"><strong>Brand:</strong> ${escapeHtml(product.brand || 'N/A')}</p>
            <p class="modal-product-stock"><strong>Availability:</strong> 
                <span class="stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                    ${product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
            </p>
            <p><strong>Quantity:</strong> ${product.quantity}</p>
            <div class="modal-product-tags">
                <strong>Tags:</strong>
                ${product.tags && product.tags.length > 0 ? 
                    product.tags.map(tag => `<span class="modal-product-tag">${escapeHtml(tag)}</span>`).join('') : 
                    'No tags'}
            </div>
        `;
        
        productModal.style.display = 'block';
    } catch (error) {
        console.error('Error fetching product details:', error);
        modalProductDetails.innerHTML = '<p>Error loading product details. Please try again.</p>';
        productModal.style.display = 'block';
    }
}

// Utility function to truncate text
function truncateText(text, maxLength) {
    if (text.length <= maxLength) {
        return text;
    }
    
    return text.substr(0, maxLength) + '...';
}