
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
const pathname = new URL(req.url, 'http://localhost').pathname;
    if (pathname === '/api/data') {

        const random = Math.random();

        const sendSuccess = () => {
            res.writeHead(200, {
                'Content-Type': 'application/json',
                'Cache-Control': 'no-store'
            });

            res.end(JSON.stringify({
                message: 'Request successful',
                time: new Date().toISOString()
            }));
        };

        if (random < 0.15) {
            res.writeHead(500);
            res.end('Server error');

        } else if (random < 0.30) {
            setTimeout(sendSuccess, 5000);

        } else {
            sendSuccess();
        }

        return;
    }

    const files = {
        '/': ['index.html', 'text/html'],
        '/client.js': ['client.js', 'text/javascript']
    };

    const file = files[pathname];

    if (!file) {
        res.writeHead(404);
        return res.end('Not found');
    }

    fs.readFile(path.join(__dirname, file[0]), (err, data) => {
        if (err) {
            res.writeHead(500);
            return res.end('File error');
        }

        res.writeHead(200, { 'Content-Type': file[1] });
        res.end(data);
    });
});

server.listen(3000, '127.0.0.1', () => {
    console.log('Server running at http://localhost:3000');
});
