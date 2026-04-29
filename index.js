const http = require('http');
const PORT = process.env.PORT || 8080;
http.createServer((req, res) => {
  res.writeHead(200);
  res.end(JSON.stringify({ status: 'luis-pipeline-mvp live', ts: new Date().toISOString() }));
}).listen(PORT, () => console.log(`Running on :${PORT}`));
