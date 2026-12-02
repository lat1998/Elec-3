# N6: Middleware and API Testing

Run from this activity folder:

```powershell
node index.js
```

Port 8002; in-memory resource: courses.

| Method | URL | Meaning |
| --- | --- | --- |
| GET | /api/courses | Get all items |
| GET | /api/courses/:id | Get one or 404 |
| POST | /api/courses | Create; returns 201 |
| PUT | /api/courses/:id | Replace editable fields |
| DELETE | /api/courses/:id | Remove an item |

POST/PUT JSON needs title and units. Invalid input returns 400.
Use the included Postman collection; data resets after restart.

Logger prints method, URL and time, then next() passes to the JSON-header middleware. Its next() runs the route. Test all five endpoints in Postman or Thunder Client yourself.
