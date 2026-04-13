fetch('http://localhost:5000/api/v1/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        name: "Test Product",
        description: "A solid testing product.",
        price: 199,
        category: "Electronics",
        brand: "TestBrand",
        stock: 5,
        coverImage: "test.jpg"
    })
}).then(res => res.text()).then(console.log).catch(console.error);
