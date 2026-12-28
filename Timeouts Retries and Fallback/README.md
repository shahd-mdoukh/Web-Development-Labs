
# Lab 8 – Timeouts, Retries, and Fallback

## Student
Shahd Mdoukh

## Objective
To demonstrate client-side fault tolerance using
timeouts, retries, and fallback mechanisms.

## Technologies
- Node.js
- JavaScript
- HTML and CSS
- Chrome DevTools

## Project Files
- server.js: HTTP server and simulated failures.
- index.html: Experiment interface.
- client.js: Request handling and fault tolerance.

## How to Run

1. Open the project folder in VS Code.
2. Open the terminal.
3. Run: node server.js
4. Open http://127.0.0.1:3000/ in Chrome.

No additional npm packages are required.

## Experiment Setup

The server simulates:
- 70% immediate successful responses.
- 15% HTTP 500 errors.
- 15% delayed responses (5 seconds).

The protected client uses:
- A timeout of 2 seconds per attempt.
- Up to 3 additional retries.
- The last successful response as a fallback.

## Experimental Results

| Method | Requests | Success | Failed | Fallback |
|---|---:|---:|---:|---:|
| Without Protection | 20 | 20 | 0 | 0 |
| With Protection | 20 | 20 | 0 | 0 |
| Offline Test | 1 | 0 | 0 | 1 |

## Offline Testing

1. Run the protected experiment while online.
2. Open Chrome DevTools.
3. Select the Network tab.
4. Change No throttling to Offline.
5. Click Test Single Protected Request.

The application returns the last successful
response after all four attempts fail.

Do not reload the page during the offline test,
because the fallback data is stored in memory.

## Conclusion

Both online experiments achieved a 100% final
success rate in this run. However, the protected
client recovered from HTTP errors and timeouts
through retries.

The offline test demonstrated that fallback
can provide previously stored data when the
server is unreachable.

Results may vary because server failures are
generated randomly.
