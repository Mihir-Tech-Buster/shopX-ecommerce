async function loadProducts() {
    try {
        const response = await fetch('/api/v1/products');
        const result = await response.json();
        const products = result.data.products;
        
        const grid = document.getElementById('productGrid');
        
        if (products.length === 0) {
            grid.innerHTML = '<p style="text-align:center; color:#94a3b8; font-size:1.2rem; grid-column: 1 / -1;">No products found in MongoDB. Try running the POST request!</p>';
            return;
        }

        grid.innerHTML = products.map(product => `
            <div class="product-card">
                <div class="stock-badge">${product.stock} in stock · ${product.category}</div>
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-meta">
                    <span class="price">$${product.price}</span>
                    <span style="color:#fbbf24; font-weight:800; font-size: 1.1rem;">★ ${product.ratingsAverage}</span>
                </div>
            </div>
        `).join('');
    } catch (e) {
        console.error("Error loading products from MongoDB:", e);
        document.getElementById('productGrid').innerHTML = '<p style="color:#ef4444;text-align:center;">Failed to connect to the backend. Is node running?</p>';
    }
}

// Automatically load products when page opens
loadProducts();
