const mongoose = require('mongoose');
const Product = require('./models/Product');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const products = [
    { name: "Samsung Galaxy S26 Ultra", description: "Flagship Android Smartphone", brand: "Samsung", category: "Mobiles", price: 129999, coverImage: "https://m.media-amazon.com/images/I/71cxhjiM+2L._SL1500_.jpg", stock: 50 },
    { name: "iPhone 17 Pro Max", description: "The ultimate Apple flagship", brand: "Apple", category: "Mobiles", price: 149999, coverImage: "https://m.media-amazon.com/images/I/81Os1SDWpcL._SL1500_.jpg", stock: 30 },
    { name: "Google Pixel 9 Pro", description: "AI First Android camera phone", brand: "Google", category: "Mobiles", price: 99999, coverImage: "https://m.media-amazon.com/images/I/61k1JzU312L._SX679_.jpg", stock: 20 },
    { name: "OnePlus 12 5G", description: "Fast and Smooth", brand: "OnePlus", category: "Mobiles", price: 64999, coverImage: "https://m.media-amazon.com/images/I/717Qo4MH97L._SL1500_.jpg", stock: 40 },
    { name: "Men's Casual Sneakers", description: "Comfortable high-quality sneakers", brand: "Puma", category: "Fashion", price: 2999, coverImage: "https://m.media-amazon.com/images/I/71zKuNICJAL._SY695_.jpg", stock: 100 },
    { name: "Classic White T-Shirt", description: "100% Cotton shirt", brand: "Allen Solly", category: "Fashion", price: 999, coverImage: "https://m.media-amazon.com/images/I/51rJluoeP8L._SX679_.jpg", stock: 200 },
    { name: "Denim Jeans Premium", description: "Classic rugged denim", brand: "Levi's", category: "Fashion", price: 1999, coverImage: "https://m.media-amazon.com/images/I/616xchp1ECL._SY879_.jpg", stock: 150 },
    { name: "Women's Summer Dress", description: "Light and airy summer clothing", brand: "Biba", category: "Fashion", price: 1499, coverImage: "https://m.media-amazon.com/images/I/71H0G3Q24eL._SY879_.jpg", stock: 80 },
    { name: "Gourmet Pizza Large", description: "Freshly baked pizza", brand: "Domino's", category: "Food", price: 499, coverImage: "https://images.dominos.co.in/new_peppy_paneer.jpg", stock: 500 },
    { name: "Double Cheese Burger", description: "Juicy cheese burger", brand: "McDonald's", category: "Food", price: 199, coverImage: "https://s7d1.scene7.com/is/image/mcdonalds/DC_202201_0007-005_DoubleCheeseburger_StraightOn_832x472:product-header-desktop?wid=832&hei=472&dpr=off", stock: 1000 },
    { name: "Fresh Organic Apples (1kg)", description: "Farm fresh organic apples", brand: "FreshFarm", category: "Food", price: 250, coverImage: "https://m.media-amazon.com/images/I/71-kINtxL9L._SL1500_.jpg", stock: 100 },
    { name: "Dark Chocolate Assortment", description: "Delicious rich dark chocolate", brand: "Lindt", category: "Food", price: 350, coverImage: "https://m.media-amazon.com/images/I/71SlsD+DpwL._SL1500_.jpg", stock: 300 },
    { name: "Professional Cricket Bat", description: "Kashmir Willow Bat", brand: "MRF", category: "Sports", price: 2499, coverImage: "https://m.media-amazon.com/images/I/51WfF+x5yvL._SL1200_.jpg", stock: 10 },
    { name: "FIFA Approved Football", description: "Official Match Ball", brand: "Adidas", category: "Sports", price: 999, coverImage: "https://m.media-amazon.com/images/I/81kS2RzN39L._SL1500_.jpg", stock: 40 },
    { name: "Goalkeeper Gloves Pro", description: "Professional goalkeeper gloves", brand: "Nivia", category: "Sports", price: 899, coverImage: "https://m.media-amazon.com/images/I/61Nl5zS-ZNL._SL1500_.jpg", stock: 60 },
    { name: "Protective Cycling Helmet", description: "Aero dynamic carbon helmet", brand: "Decathlon", category: "Sports", price: 1299, coverImage: "https://m.media-amazon.com/images/I/61J246IAReL._SL1200_.jpg", stock: 50 },
    { name: "Sony Noise Cancelling Headphones", description: "WH-1000XM5 ANC Headphones", brand: "Sony", category: "Electronics", price: 19999, coverImage: "https://m.media-amazon.com/images/I/51aXvjzcukL._SL1200_.jpg", stock: 25 },
    { name: "Apple iPad Pro 11-inch", description: "M2 Chip iPad Pro", brand: "Apple", category: "Electronics", price: 85900, coverImage: "https://m.media-amazon.com/images/I/61wL3zV-A3L._SL1500_.jpg", stock: 15 },
    { name: "Smart Watch Series 8", description: "Advanced health tracking smartwatch", brand: "Apple", category: "Electronics", price: 25999, coverImage: "https://m.media-amazon.com/images/I/71XMTLWvt8L._SL1500_.jpg", stock: 30 },
    { name: "Wireless Bluetooth Speaker", description: "Waterproof portable speaker", brand: "JBL", category: "Electronics", price: 3499, coverImage: "https://m.media-amazon.com/images/I/71YDAiHOs-L._SL1500_.jpg", stock: 45 }
];

const DB = 'mongodb://127.0.0.1:27017/auspious_db';

mongoose.connect(DB).then(() => console.log('DB Connection Successful'));

const importData = async () => {
    try {
        await Product.deleteMany();
        await Product.create(products);
        console.log('Data Successfully Loaded!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

importData();
