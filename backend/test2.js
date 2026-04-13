const fs = require('fs');
try {
  require('./app');
} catch (e) {
  fs.writeFileSync('error_dump.json', JSON.stringify({ message: e.message, stack: e.stack }, null, 2));
}
