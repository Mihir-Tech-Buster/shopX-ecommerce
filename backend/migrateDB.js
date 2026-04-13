const mongoose = require('mongoose');

async function migrate() {
    try {
        const oldConn = await mongoose.createConnection('mongodb://127.0.0.1:27017/flipkart-clone').asPromise();
        const newConn = await mongoose.createConnection('mongodb://127.0.0.1:27017/auspious_db').asPromise();

        // Clear new database just in case
        await newConn.db.collection('users').deleteMany({});
        await newConn.db.collection('products').deleteMany({});

        const users = await oldConn.db.collection('users').find().toArray();
        const products = await oldConn.db.collection('products').find().toArray();

        if (users.length > 0) {
            await newConn.db.collection('users').insertMany(users);
        }
        if (products.length > 0) {
            await newConn.db.collection('products').insertMany(products);
        }

        console.log(`Migrated ${users.length} users and ${products.length} products to auspious_db!`);
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

migrate();
