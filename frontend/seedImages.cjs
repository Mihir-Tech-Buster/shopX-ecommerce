const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

try {
  // Check if mongoose is installed, if not try to install it locally
  require.resolve('mongoose');
} catch (e) {
  console.log('Installing mongoose temporarily...');
  execSync('npm install mongoose --no-save', { stdio: 'inherit' });
}

const mongoose = require('mongoose');

const ARTIFACTS_DIR = 'C:\\Users\\mihir\\.gemini\\antigravity\\brain\\76eecd5f-6458-4e8c-a34c-5f69503b687d';
const PUBLIC_DIR = path.join(__dirname, 'public', 'images');

if (!fs.existsSync(PUBLIC_DIR)) {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
}

// Function to find the exact filename in the artifacts dir dynamically
function findFilePrefix(prefix) {
  const files = fs.readdirSync(ARTIFACTS_DIR);
  const found = files.find(f => f.startsWith(prefix) && f.endsWith('.png'));
  return found ? found : null;
}

const imagesMap = {
  smartphone_android: findFilePrefix('smartphone_android_'),
  sneakers_casual: findFilePrefix('sneakers_casual_'),
  white_tshirt: findFilePrefix('white_tshirt_'),
  premium_jeans: findFilePrefix('premium_jeans_'),
  summer_dress: findFilePrefix('summer_dress_'),
  gourmet_pizza: findFilePrefix('gourmet_pizza_'),
  juicy_burger: findFilePrefix('juicy_burger_'),
  fresh_apples: findFilePrefix('fresh_apples_'),
  dark_chocolate: findFilePrefix('dark_chocolate_'),
  cricket_bat: findFilePrefix('cricket_bat_'),
  football_pro: findFilePrefix('football_pro_'),
  gk_gloves: findFilePrefix('gk_gloves_'),
  cycling_helmet: findFilePrefix('cycling_helmet_'),
  headphones_anc: findFilePrefix('headphones_anc_'),
  ipad_tablet: findFilePrefix('ipad_tablet_'),
  smartwatch_pro: findFilePrefix('smartwatch_pro_')
};

// Copy files to public/images and map to a readable name
const copiedPaths = {};
for (const [key, filename] of Object.entries(imagesMap)) {
  if (filename) {
    const src = path.join(ARTIFACTS_DIR, filename);
    const dest = path.join(PUBLIC_DIR, `${key}.png`);
    fs.copyFileSync(src, dest);
    copiedPaths[key] = `/images/${key}.png`;
  } else {
    // missing file, fallback to ipad
    copiedPaths[key] = `/images/ipad_tablet.png`;
  }
}

const products = [
  { name: "Samsung Galaxy S26 Ultra", coverImage: copiedPaths.smartphone_android },
  { name: "iPhone 17 Pro Max", coverImage: copiedPaths.smartphone_android },
  { name: "Google Pixel 9 Pro", coverImage: copiedPaths.smartphone_android },
  { name: "OnePlus 12 5G", coverImage: copiedPaths.smartphone_android },
  { name: "Men's Casual Sneakers", coverImage: copiedPaths.sneakers_casual },
  { name: "Classic White T-Shirt", coverImage: copiedPaths.white_tshirt },
  { name: "Denim Jeans Premium", coverImage: copiedPaths.premium_jeans },
  { name: "Women's Summer Dress", coverImage: copiedPaths.summer_dress },
  { name: "Gourmet Pizza Large", coverImage: copiedPaths.gourmet_pizza },
  { name: "Double Cheese Burger", coverImage: copiedPaths.juicy_burger },
  { name: "Fresh Organic Apples (1kg)", coverImage: copiedPaths.fresh_apples },
  { name: "Dark Chocolate Assortment", coverImage: copiedPaths.dark_chocolate },
  { name: "Professional Cricket Bat", coverImage: copiedPaths.cricket_bat },
  { name: "FIFA Approved Football", coverImage: copiedPaths.football_pro },
  { name: "Goalkeeper Gloves Pro", coverImage: copiedPaths.gk_gloves },
  { name: "Protective Cycling Helmet", coverImage: copiedPaths.cycling_helmet },
  { name: "Sony Noise Cancelling Headphones", coverImage: copiedPaths.headphones_anc },
  { name: "Apple iPad Pro 11-inch", coverImage: copiedPaths.ipad_tablet },
  { name: "Smart Watch Series 8", coverImage: copiedPaths.smartwatch_pro },
  { name: "Wireless Bluetooth Speaker", coverImage: copiedPaths.headphones_anc } // Fallback
];

mongoose.connect('mongodb://127.0.0.1:27017/auspious_db').then(async () => {
  console.log('Connected to DB');
  
  // We need to fetch the existing products and update their coverImage URL
  // But wait, it's easier to just update by name!
  const db = mongoose.connection;
  const collection = db.collection('products');
  
  for (const prod of products) {
    if (prod.coverImage) {
      await collection.updateOne(
        { name: prod.name },
        { $set: { coverImage: prod.coverImage } }
      );
      console.log(`Updated ${prod.name} -> ${prod.coverImage}`);
    }
  }

  console.log('Successfully updated all products with local photos!');
  process.exit(0);
}).catch(err => {
  console.error("DB Error:", err);
  process.exit(1);
});
