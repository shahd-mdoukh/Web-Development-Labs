
const http = require("http");
const fs = require("fs");
const path = require("path");
const WebSocket = require("ws");

const PORT = 3000;

let sequence = 0;

const clients = new Set();
const sseClients = new Set();

let currentUpdate = {
  sequence: 0,
  value: 0,
  timestamp: Date.now()
};

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, "http://localhost").pathname;

  // REST API
  if (pathname === "/api/update") {
    res.writeHead(200, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    });

    res.end(JSON.stringify(currentUpdate));
    return;
  }

  // Server-Sent Events
  if (pathname === "/events") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive"
    });

    res.write("\n");
    sseClients.add(res);

    res.on("close", () => {
  sseClients.delete(res);
});

    return;
  }

  // Serve frontend files
  const files = {
    "/": "index.html",
    "/index.html": "index.html",
    "/client.js": "client.js"
  };

  const file = files[pathname];

  if (!file) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  const filePath = path.join(__dirname, file);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end("Server error");
      return;
    }

    const type = file.endsWith(".html")
      ? "text/html"
      : "application/javascript";

    res.writeHead(200, {
      "Content-Type": type
    });

    res.end(data);
  });
});

// WebSocket server
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  clients.add(ws);

  ws.on("close", () => {
    clients.delete(ws);
  });
});

// Generate the same updates for all methods
setInterval(() => {
  sequence++;

  currentUpdate = {
    sequence,
    value: Math.floor(Math.random() * 100),
    timestamp: Date.now()
  };

  const message = JSON.stringify(currentUpdate);

  // Send through SSE
  for (const client of sseClients) {
    if (!client.destroyed) {
      client.write(`data: ${message}\n\n`);
    }
  }

  // Send through WebSocket
  for (const client of clients) {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  }

}, 1000);

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
