const http = require('http');
const fs = require('fs');

const PORT = 3000;

// Helper functions
function getData() {
  const data = fs.readFileSync('data.json');
  return JSON.parse(data);
}

function saveData(data) {
  fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
}
const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  // GET all movies
  if (req.method === 'GET' && req.url === '/movies') {
    const movies = getData();
    res.end(JSON.stringify(movies));
  } else {
    res.end(JSON.stringify({ message: "Server is running" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
