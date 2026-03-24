const http = require('http');
const fs = require('fs');
const path = require('path');
const logic = require('./logic');

const PORT = 3000;

const server = http.createServer((req, res) => {
  // Определяем путь к файлу
  let filePath = '';

  if (req.url === '/') {
    filePath = path.join(__dirname, '../html/index.html');
  } else if (req.url === '/result') {
    filePath = path.join(__dirname, '../html/result.html');
  } else if (req.url === '/api/data') {
    const rawArray = logic.generateArray();
    const sortedArray = logic.sortDescending(rawArray);
    const minVal = logic.findMin(rawArray);

    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ rawArray, sortedArray, minVal }));
  } else {

    filePath = path.join(__dirname, '..', req.url);
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('File not found');
    } else {
      const ext = path.extname(filePath);
      let contentType = 'text/html';
      if (ext === '.css') contentType = 'text/css';
      if (ext === '.js') contentType = 'text/javascript';

      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});