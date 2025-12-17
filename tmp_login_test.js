const http = require('http');
const data = JSON.stringify({ email: 'shilpicse.avit@gmail.com', password: 'againagain' });
const options = {
  hostname: '127.0.0.1',
  port: 5000,
  path: '/api/auth/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};
const req = http.request(options, (res) => {
  console.log('STATUS', res.statusCode);
  res.setEncoding('utf8');
  res.on('data', (chunk) => process.stdout.write(chunk));
});
req.on('error', (e) => { console.error('ERR', e.message); });
req.write(data);
req.end();
