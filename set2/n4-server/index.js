// Full name: Marvin [ADD YOUR FULL NAME]
// IV-BSIT C | N4 | 2026-11-22
const http = require('node:http');
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  function choosePage(address) {
    if (address === '/') return [200, 'Marvin campus page', 'Manuelito Latiza | IV-BSIT C'];
    if (address === '/about') return [200, 'Who I am', 'I study information technology and practice server programming. Personalize this.'];
    if (address === '/contact') return [200, 'Message me', 'manuelito@gmail.com'];
    return [404, 'Unknown address', 'Page not found'];
  }
  const [status, title, message] = choosePage(url);

  res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title></head>
    <body><p>Manuelito Latiza | IV-BSIT C | N4</p><h1>${title}</h1><p>${message}</p>
    <a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a><p>Status: ${status}</p></body></html>`);
});
server.on('error', error => console.log('Server error:', error.message));
if (require.main === module) server.listen(8000, () => console.log('Marvin [ADD YOUR FULL NAME] | N4 running at http://localhost:8000'));
module.exports = server;
