const http = require('http'); // core module for creating a server

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' }); // set header
  res.end('<h1>Hello Node!!!!</h1>\n'); // send response
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});
