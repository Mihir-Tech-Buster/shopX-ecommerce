try {
  require('./app');
  console.log('App loaded successfully');
} catch (e) {
  console.error("ERROR MESSAGE:", e.message);
  console.error("ERROR STACK:", e.stack);
}
