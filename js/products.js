document.addEventListener('DOMContentLoaded', initializeProductsPage);

// Global variables
let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 12;

// Initialize products page
function initializeProductsPage() {
    fetchAllProducts();
    setupProductsEventListeners();
}

// Fetch all products
async function fetchAllProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        allProducts = data;
        filteredProducts = [...allProducts];
        displayProductsPage();
        setupPagination();
    } catch (error) {
        console.error('Error fetching products:', error);
        // Fallback to local products
        await loadLocalProducts();
    }
}

// Load local products
async function loadLocalProducts() {
    try {
        const response = await fetch('products.json');
        const data = await response.json();
        allProducts = data;
        filteredProducts = [...allProducts];
        displayProductsPage();
        setupPagination();
    } catch (error) {
        console.error('Error loading local products:', error);
    }
}

// Set up event listeners for products page
function setupProductsEventListeners() {
    // Category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }
    
    // Sort filter
    const sortFilter = document.getElementById('sort-filter');
    if (sortFilter) {
        sortFilter.addEventListener('change', sortProducts);
    }
    
    // Pagination buttons
    const prevPageBtn = document.getElementById('prev-page');
    const nextPageBtn = document.getElementById('next-page');
    
    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', () => changePage(currentPage - 1));
    }
    
    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => changePage(currentPage + 1));
    }
}

// Filter products by category
function filterProducts() {
    const category = document.getElementById('category-filter').value;
    
    if (category === 'all') {
        filteredProducts = [...allProducts];
    } else {
        filteredProducts = allProducts.filter(product => product.category === category);
    }
    
    currentPage = 1;
    displayProductsPage();
    setupPagination();
}

// Sort products
function sortProducts() {
    const sortBy = document.getElementById('sort-filter').value;
    
    switch (sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
            break;
        default:
            filteredProducts = [...allProducts];
    }
    
    currentPage = 1;
    displayProductsPage();
    setupPagination();
}

// Display products for current page
function displayProductsPage() {
    const productsGrid = document.querySelector('.products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No products found. Try a different filter.</p>';
        return;
    }
    
    productsToShow.forEach(product => {
        const { id, title, price, image, category } = product;
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${image}" alt="${title}">
            <div class="product-info">
                <h3>${title.substring(0, 45)}...</h3>
                <p class="product-category">${category}</p>
                <p class="product-price">$${price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${id})">Add to Cart</button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Set up pagination
function setupPagination() {
    const pageNumbers = document.getElementById('page-numbers');
    const prevPageBtn = document.getElementById('prev-page');
    const nextPageBtn = document.getElementById('next-page');
    
    if (!pageNumbers || !prevPageBtn || !nextPageBtn) return;
    
    pageNumbers.innerHTML = '';
    
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    // Update button states
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages;
    
    // Display page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = 'pagination-btn';
        if (i === currentPage) pageBtn.classList.add('active');
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', () => changePage(i));
        pageNumbers.appendChild(pageBtn);
    }
}

// Change page
function changePage(page) {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    displayProductsPage();
    setupPagination();
    
    // Scroll to top of products
    document.querySelector('.products-page').scrollIntoView({ behavior: 'smooth' });
}

// Add to cart function (shared with main script)
function addToCart(productId) {
    // This function would be shared between pages
    console.log('Add to cart:', productId);
    // Implementation would be similar to the main script
}