const products = [
    // ═══════════════════════════════════════════
    // MOBILES
    // ═══════════════════════════════════════════
    {
        id: 1,
        _id: "local_1",
        name: "Samsung Galaxy S24 Ultra",
        category: "Mobiles",
        price: 129999,
        brand: "Samsung",
        stock: 25,
        ratingsAverage: 4.7,
        ratingsQuantity: 1842,
        description: "Samsung Galaxy S24 Ultra with S Pen, 200MP camera, Snapdragon 8 Gen 3 processor, 6.8-inch Dynamic AMOLED 2X display, 5000mAh battery with 45W fast charging.",
        coverImage: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 2,
        _id: "local_2",
        name: "iPhone 16 Pro Max",
        category: "Mobiles",
        price: 149999,
        brand: "Apple",
        stock: 18,
        ratingsAverage: 4.8,
        ratingsQuantity: 2345,
        description: "Apple iPhone 16 Pro Max with A18 Pro chip, 48MP camera system, titanium design, Action button, USB-C port, and all-day battery life.",
        coverImage: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 3,
        _id: "local_3",
        name: "Google Pixel 9 Pro",
        category: "Mobiles",
        price: 99999,
        brand: "Google",
        stock: 30,
        ratingsAverage: 4.5,
        ratingsQuantity: 986,
        description: "Google Pixel 9 Pro with Tensor G4 chip, advanced AI features, stunning camera with Magic Eraser, and pure Android experience.",
        coverImage: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 4,
        _id: "local_4",
        name: "OnePlus 12 5G",
        category: "Mobiles",
        price: 64999,
        brand: "OnePlus",
        stock: 40,
        ratingsAverage: 4.4,
        ratingsQuantity: 1230,
        description: "OnePlus 12 5G with Snapdragon 8 Gen 3, Hasselblad camera system, 100W SUPERVOOC charging, and 120Hz ProXDR display.",
        coverImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop&q=80"
    },

    // ═══════════════════════════════════════════
    // FASHION
    // ═══════════════════════════════════════════
    {
        id: 5,
        _id: "local_5",
        name: "Men's Casual Sneakers",
        category: "Fashion",
        price: 2999,
        brand: "Nike",
        stock: 100,
        ratingsAverage: 4.3,
        ratingsQuantity: 567,
        description: "Stylish and comfortable men's casual sneakers with cushioned insoles, breathable mesh upper, and durable rubber outsole. Perfect for everyday wear.",
        coverImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 6,
        _id: "local_6",
        name: "Classic White T-Shirt",
        category: "Fashion",
        price: 999,
        brand: "H&M",
        stock: 200,
        ratingsAverage: 4.1,
        ratingsQuantity: 890,
        description: "Premium cotton classic white t-shirt with comfortable fit, round neck, and soft fabric. A wardrobe essential for every occasion.",
        coverImage: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 7,
        _id: "local_7",
        name: "Denim Jeans Premium",
        category: "Fashion",
        price: 1999,
        brand: "Levi's",
        stock: 75,
        ratingsAverage: 4.5,
        ratingsQuantity: 432,
        description: "Premium quality denim jeans with classic fit, five-pocket styling, and durable cotton construction. Available in multiple washes.",
        coverImage: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 8,
        _id: "local_8",
        name: "Women's Summer Dress",
        category: "Fashion",
        price: 1499,
        brand: "Zara",
        stock: 60,
        ratingsAverage: 4.6,
        ratingsQuantity: 312,
        description: "Elegant women's summer dress with floral pattern, lightweight fabric, and flattering silhouette. Perfect for warm weather occasions.",
        coverImage: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=400&fit=crop&q=80"
    },

    // ═══════════════════════════════════════════
    // FOOD & GROCERY
    // ═══════════════════════════════════════════
    {
        id: 9,
        _id: "local_9",
        name: "Gourmet Pizza Large",
        category: "Food",
        price: 499,
        brand: "FreshBite",
        stock: 50,
        ratingsAverage: 4.2,
        ratingsQuantity: 1560,
        description: "Freshly made gourmet pizza with premium toppings, hand-tossed crust, and authentic Italian cheese. Serves 2-3 people.",
        coverImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 10,
        _id: "local_10",
        name: "Double Cheese Burger",
        category: "Food",
        price: 199,
        brand: "BurgerHub",
        stock: 100,
        ratingsAverage: 4.0,
        ratingsQuantity: 2100,
        description: "Juicy double cheese burger with two flame-grilled beef patties, melted cheddar, fresh lettuce, tomatoes, and special sauce.",
        coverImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 11,
        _id: "local_11",
        name: "Fresh Organic Apples (1kg)",
        category: "Food",
        price: 250,
        brand: "NatureFresh",
        stock: 150,
        ratingsAverage: 4.3,
        ratingsQuantity: 345,
        description: "Fresh, organic red apples sourced from Himalayan orchards. Crispy, sweet, and packed with nutrients. 1kg pack.",
        coverImage: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 12,
        _id: "local_12",
        name: "Dark Chocolate Assortment",
        category: "Food",
        price: 350,
        brand: "Cadbury",
        stock: 80,
        ratingsAverage: 4.7,
        ratingsQuantity: 678,
        description: "Premium dark chocolate assortment box with various flavors and cocoa percentages. Perfect gift for chocolate lovers.",
        coverImage: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop&q=80"
    },

    // ═══════════════════════════════════════════
    // SPORTS
    // ═══════════════════════════════════════════
    {
        id: 13,
        _id: "local_13",
        name: "Professional Cricket Bat",
        category: "Sports",
        price: 2499,
        brand: "SG",
        stock: 35,
        ratingsAverage: 4.4,
        ratingsQuantity: 256,
        description: "Professional grade English willow cricket bat with premium handle grip, perfect balance, and excellent pickup. Ideal for competitive matches.",
        coverImage: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 14,
        _id: "local_14",
        name: "FIFA Approved Football",
        category: "Sports",
        price: 999,
        brand: "Adidas",
        stock: 45,
        ratingsAverage: 4.6,
        ratingsQuantity: 789,
        description: "FIFA quality approved match football with thermal bonded panels, excellent flight stability, and premium outer casing.",
        coverImage: "https://images.unsplash.com/photo-1614632537190-23e4146777db?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 15,
        _id: "local_15",
        name: "Pro Running Shoes",
        category: "Sports",
        price: 3499,
        brand: "Nike",
        stock: 55,
        ratingsAverage: 4.5,
        ratingsQuantity: 423,
        description: "High-performance running shoes with responsive cushioning, breathable mesh upper, and grippy rubber outsole for all terrains.",
        coverImage: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 16,
        _id: "local_16",
        name: "Yoga Mat Premium",
        category: "Sports",
        price: 1299,
        brand: "Decathlon",
        stock: 70,
        ratingsAverage: 4.3,
        ratingsQuantity: 198,
        description: "Premium non-slip yoga mat with extra thickness for comfort, alignment markings, and eco-friendly material. 6mm thick.",
        coverImage: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop&q=80"
    },

    // ═══════════════════════════════════════════
    // ELECTRONICS
    // ═══════════════════════════════════════════
    {
        id: 17,
        _id: "local_17",
        name: "Sony Noise Cancelling Headphones",
        category: "Electronics",
        price: 19999,
        brand: "Sony",
        stock: 20,
        ratingsAverage: 4.8,
        ratingsQuantity: 1567,
        description: "Sony WH-1000XM5 wireless headphones with industry-leading noise cancellation, 30-hour battery life, and premium sound quality.",
        coverImage: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 18,
        _id: "local_18",
        name: "Apple iPad Pro 11-inch",
        category: "Electronics",
        price: 85900,
        brand: "Apple",
        stock: 15,
        ratingsAverage: 4.9,
        ratingsQuantity: 2456,
        description: "Apple iPad Pro 11-inch with M4 chip, Liquid Retina XDR display, ProMotion technology, and Apple Pencil Pro support.",
        coverImage: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 19,
        _id: "local_19",
        name: "Smart Watch Ultra",
        category: "Electronics",
        price: 25999,
        brand: "Apple",
        stock: 22,
        ratingsAverage: 4.7,
        ratingsQuantity: 987,
        description: "Advanced smartwatch with GPS, health monitoring, water resistance, AMOLED always-on display, and 7-day battery life.",
        coverImage: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop&q=80"
    },
    {
        id: 20,
        _id: "local_20",
        name: "Wireless Bluetooth Speaker",
        category: "Electronics",
        price: 3499,
        brand: "JBL",
        stock: 65,
        ratingsAverage: 4.4,
        ratingsQuantity: 789,
        description: "Portable wireless Bluetooth speaker with 360-degree sound, IP67 waterproof rating, 20-hour battery, and deep bass.",
        coverImage: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop&q=80"
    }
];

export default products;