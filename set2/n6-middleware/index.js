// Full name: Marvin [ADD YOUR FULL NAME]
// IV-BSIT C | N6 | 2026-11-22
const http = require('node:http');
let courses = [
  {
    "id": 1,
    "title": "Python Programming",
    "units": 3
  },
  {
    "id": 2,
    "title": "Node.js",
    "units": 3
  },
  {
    "id": 3,
    "title": "Networking",
    "units": 3
  }
];
let nextId = 4;

function reply(response, status, data) {
  // Header is set by middleware.
  response.statusCode = status;
  response.end(JSON.stringify(data));
}

function valid(data) {
  return data && typeof data === 'object' && !Array.isArray(data) && typeof data.title === 'string' && data.title.trim() && typeof data.units === 'number' && Number.isFinite(data.units) && data.units >= 0 && Number.isInteger(data.units) && data.units > 0;
}

// Read a small JSON body, then continue with the supplied callback.
function readBody(request, response, done) {
  let text = '';
  let tooLarge = false;
  request.setEncoding('utf8');
  request.on('data', chunk => {
    if (tooLarge) return;
    text += chunk;
    if (text.length > 10000) {
      tooLarge = true;
      reply(response, 413, { message: 'Body too large' });
    }
  });
  request.on('end', () => {
    if (tooLarge) return;
    let data;
    try { data = JSON.parse(text); }
    catch { return reply(response, 400, { message: 'Invalid JSON' }); }
    if (!valid(data)) return reply(response, 400, { message: 'Supply valid title and units fields' });
    done({ title: data.title.trim(), units: data.units });
  });
  request.on('error', () => {
    if (!response.writableEnded) reply(response, 400, { message: 'Request could not be read' });
  });
}

function route(request, response) {
  const address = request.url.split('?')[0];
  const root = '/api/courses';
  let id = null;
  if (address !== root && address !== root + '/') {
    if (!address.startsWith(root + '/') || !/^\d+$/.test(address.slice(root.length + 1))) return reply(response, 404, { message: 'No matching route' });
    id = Number(address.slice(root.length + 1));
  }
  if (id !== null && (!Number.isInteger(id) || id < 1)) return reply(response, 404, { message: 'Invalid item ID' });
  const index = courses.findIndex(item => item.id === id);
  if (request.method === 'GET') {
    if (id === null) return reply(response, 200, courses);
      if (index < 0) return reply(response, 404, { message: 'Item not found' });
      return reply(response, 200, courses[index]);
  }
  if (request.method === 'POST') {
    if (id !== null) return reply(response, 405, { message: 'POST uses the collection URL' });
      return readBody(request, response, data => {
        const item = { id: nextId++, ...data };
        courses.push(item);
        reply(response, 201, item);
      });
  }
  if (request.method === 'PUT') {
    if (id === null) return reply(response, 405, { message: 'PUT requires an ID' });
      if (index < 0) return reply(response, 404, { message: 'Item not found' });
      return readBody(request, response, data => {
        courses[index] = { id, ...data };
        reply(response, 200, courses[index]);
      });
  }
  if (request.method === 'DELETE') {
    if (id === null) return reply(response, 405, { message: 'DELETE requires an ID' });
      if (index < 0) return reply(response, 404, { message: 'Item not found' });
      const removed = courses.splice(index, 1)[0];
      return reply(response, 200, { message: 'Deleted', item: removed });
  }
  reply(response, 405, { message: 'Unsupported HTTP method' });
}
function logger(request, response, next) {
  const time = new Date().toISOString();
  console.log('Time:', time, '| Method:', request.method, '| URL:', request.url);
  next();
}
function contentType(request, response, next) {
  response.setHeader('Content-Type', 'application/json');
  next();
}
const server = http.createServer(function (request, response) {
  function goToRoute() { route(request, response); }
  function prepareJson() { contentType(request, response, goToRoute); }
  logger(request, response, prepareJson);
});
server.on('error', error => console.log('Server error:', error.message));
if (require.main === module) server.listen(8002, () => console.log('Manuelito Latiza | IV-BSIT C | N6 | http://localhost:8002'));
module.exports = server;
