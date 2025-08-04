const fs = require('fs'); // import the file system module

fs.writeFile('welcome.txt', 'Hello Node', function (err) {
  if (err) throw err;
  console.log('welcome.txt file created with content!');
});
