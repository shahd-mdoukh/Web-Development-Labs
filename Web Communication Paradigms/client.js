
const API = "/api/update";

let activeMethod = null;
let pollingTimer = null;
let eventSource = null;
let socket = null;

const stats = {
  rest: { count: 0, requests: 0, latency: 0, bytes: 0 },
  sse: { count: 0, requests: 0, latency: 0, bytes: 0 },
  ws: { count: 0, requests: 0, latency: 0, bytes: 0 }
};

let log = document.getElementById("log");

function addLog(message) {
  log.textContent += "\n" + message;
  log.scrollTop = log.scrollHeight;
}

function updateStatus(message) {
  document.getElementById("status").textContent = message;
}

function updateDisplay(method, data, bytes) {
  const latency = Date.now() - data.timestamp;

  stats[method].count++;
  stats[method].latency += latency;
  stats[method].bytes += bytes;

  document.getElementById("sequence").textContent = data.sequence;
  document.getElementById("value").textContent = data.value;
  document.getElementById("latency").textContent =
    latency + " ms";

  document.getElementById("received").textContent =
    stats[method].count;

  const prefix = method === "rest" ? "rest" :
                 method === "sse" ? "sse" : "ws";

  document.getElementById(prefix + "Count").textContent =
    stats[method].count;

  document.getElementById(prefix + "Latency").textContent =
    (stats[method].latency / stats[method].count).toFixed(2);

  document.getElementById(prefix + "Bytes").textContent =
    stats[method].bytes;
}

function stopExperiment() {
  activeMethod = null;

  clearInterval(pollingTimer);
  pollingTimer = null;

  if (eventSource) {
    eventSource.close();
    eventSource = null;
  }

  if (socket) {
    socket.close();
    socket = null;
  }

  updateStatus("Experiment stopped.");
  addLog("Experiment stopped.");
}

// REST POLLING
async function startREST() {
  stopExperiment();

  activeMethod = "rest";
  updateStatus("REST Polling is running...");
  addLog("Starting REST Polling...");

  async function poll() {
    if (activeMethod !== "rest") return;

    try {
      stats.rest.requests++;

      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }

      const text = await response.text();
      const data = JSON.parse(text);

      document.getElementById("restRequests").textContent =
        stats.rest.requests;

      updateDisplay("rest", data, new Blob([text]).size);
      addLog("REST: Update " + data.sequence + " received.");

    } catch (error) {
      addLog("REST Error: " + error.message);
    }
  }

  poll();
  pollingTimer = setInterval(poll, 1000);
}

// SERVER-SENT EVENTS
function startSSE() {
  stopExperiment();

  activeMethod = "sse";
  updateStatus("Connecting to SSE...");
  addLog("Starting Server-Sent Events...");

  eventSource = new EventSource("/events");
  stats.sse.requests++;

  document.getElementById("sseRequests").textContent =
    stats.sse.requests;

  eventSource.onopen = () => {
    updateStatus("SSE connected.");
    addLog("SSE connection established.");
  };

  eventSource.onmessage = (event) => {
    if (activeMethod !== "sse") return;

    const data = JSON.parse(event.data);

    updateDisplay(
      "sse",
      data,
      new Blob([event.data]).size
    );

    addLog("SSE: Update " + data.sequence + " received.");
  };

  eventSource.onerror = () => {
    addLog("SSE connection error.");
  };
}

// WEBSOCKETS
function startWebSocket() {
  stopExperiment();

  activeMethod = "ws";
  updateStatus("Connecting to WebSocket...");
  addLog("Starting WebSocket...");

  const protocol =
    location.protocol === "https:" ? "wss:" : "ws:";

  socket = new WebSocket(
    protocol + "//" + location.host + "/ws"
  );

  stats.ws.requests++;

  document.getElementById("wsRequests").textContent =
    stats.ws.requests;

  socket.onopen = () => {
    updateStatus("WebSocket connected.");
    addLog("WebSocket connection established.");
  };

  socket.onmessage = (event) => {
    if (activeMethod !== "ws") return;

    const data = JSON.parse(event.data);

    updateDisplay(
      "ws",
      data,
      new Blob([event.data]).size
    );

    addLog("WebSocket: Update " + data.sequence + " received.");
  };

  socket.onerror = () => {
    addLog("WebSocket error.");
  };

  socket.onclose = () => {
    addLog("WebSocket connection closed.");
  };
}

// BUTTON EVENTS
document.getElementById("restBtn").onclick = startREST;
document.getElementById("sseBtn").onclick = startSSE;
document.getElementById("wsBtn").onclick = startWebSocket;
document.getElementById("stopBtn").onclick = stopExperiment;

addLog("Client ready. Select a communication method.");
