# Lab 2: Web Communication Paradigms

## Student
Shahd Mdoukh

## Objective
This lab compares three web communication methods:
- REST Polling
- Server-Sent Events (SSE)
- WebSocket

## Requirements
- Node.js
- npm
- Web browser

## How to Run

1. Open the project folder in VS Code.
2. Open the terminal.
3. Install the required dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node server.js
   ```

5. Open the following address in your browser:

   http://localhost:3000

## How to Use
- Click Start REST Polling to test REST.
- Click Start SSE to test Server-Sent Events.
- Click Start WebSocket to test WebSocket.
- Click Stop Experiment to stop each test.
- Compare the communication measurements.

## Experimental Results

| Metric | REST | SSE | WebSocket |
|---|---:|---:|---:|
| Updates Received | 43 | 24 | 29 |
| Requests / Connections | 43 | 1 | 1 |
| Average Update Age (ms) | 635.35 | 1.46 | 1.00 |
| Received Data (bytes) | 2277 | 1272 | 1536 |

## Conclusion
SSE and WebSocket delivered updates with a lower
average update age than REST Polling in this experiment.
Both used a single persistent connection.

The experiments had different numbers of received
updates, so total received bytes cannot be directly
compared as a measure of efficiency.

## Screenshots
Experiment screenshots are available in the
screenshots folder.