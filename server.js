
const http = require("http");

let device = {
  id: "NOVA-001",
  name: "NOVA Android",
  status: "offline",
  startedAt: null
};

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.url === "/") {
    return res.end(JSON.stringify({
      name: "NOVA CLOUD",
      message: "Server berjalan",
      status: "online"
    }));
  }

  if (req.url === "/status") {
    return res.end(JSON.stringify({
      ...device,
      uptime: device.startedAt
        ? Math.floor((Date.now() - device.startedAt) / 1000)
        : 0
    }));
  }

  if (req.url === "/start" && req.method === "POST") {
    device.status = "online";
    device.startedAt = Date.now();
    return res.end(JSON.stringify({
      success: true,
      message: "Perangkat simulasi dinyalakan",
      device
    }));
  }

  if (req.url === "/stop" && req.method === "POST") {
    device.status = "offline";
    device.startedAt = null;
    return res.end(JSON.stringify({
      success: true,
      message: "Perangkat simulasi dimatikan",
      device
    }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Endpoint tidak ditemukan" }));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, "0.0.0.0", () => {
  console.log("NOVA CLOUD berjalan pada port " + PORT);
});
                                 
