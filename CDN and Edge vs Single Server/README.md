# Lab 3 - CDN and Edge vs Single Server

## Student
Shahd Mdoukh

## Objective
Compare the performance of a public Content Delivery
Network (CDN) and a single origin server when delivering
the same JavaScript file.

## Technologies Used
- HTML, CSS, and JavaScript
- Node.js and Express
- jQuery 3.7.1
- jsDelivr CDN
- Render
- Chrome DevTools

## Live Demo
https://lab3-cdn-origin.onrender.com

## Experiment
The same jQuery file (85.48 KB) was requested 10 times
from each source. Load time and cache status were recorded.

## Performance Results

| Environment | CDN Average | Origin Server Average |
|---|---:|---:|
| Local | 148.39 ms | 5.17 ms |
| Cloud (Render) | 230.47 ms | 387.85 ms |

The local server was faster by 143.22 ms.
In the cloud experiment, the CDN was faster by
157.38 ms, reducing average load time by approximately 40.6%.

## Cache Analysis
- CDN: HIT
- Cloud Origin Server: DYNAMIC

The CDN served cached content, while the cloud origin
response was not served from the Cloudflare cache.

## Ping Results

| Source | Average RTT | Packet Loss |
|---|---:|---:|
| jsDelivr CDN | 49.464 ms | 0% |
| Render | 46.390 ms | 0% |

Both addresses use Cloudflare, so ping results do not
necessarily represent the latency to the actual origin server.

## How to Run Locally

```bash
npm install
node server.js
```

## Screenshots
Experiment screenshots document the performance results,
HTTP response headers, cache status, and ping tests.

## Conclusion
The local server performed better because it was running
on the same machine. However, in the cloud experiment,
the CDN delivered the file faster than the origin server.

The results demonstrate the potential benefits of CDN
caching for remote content delivery. Performance may vary
depending on network conditions, server location, and caching.
