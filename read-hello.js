const fs = require('fs'); // import file system

fs.readFile('hello.txt', 'utf8', function (err, data) {
  if (err) throw err;
  console.log('Content of hello.txt:', data);
});
