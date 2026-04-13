const mongoose = require('mongoose');

async function debugDB() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/flipkart-clone');
    console.log('Connected to DB');
    const users = await mongoose.connection.db.collection('users').find().toArray();
    console.log('Users in DB:');
    users.forEach(u => console.log(`Email: ${u.email}, Password: ${u.password}`));
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

debugDB();
