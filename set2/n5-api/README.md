# N5: REST API

Run from this activity folder:

```powershell
node index.js
```

Port 8001; in-memory resource: courses.

| Method | URL | Meaning |
| --- | --- | --- |
| GET | /api/courses | Get all items |
| GET | /api/courses/:id | Get one or 404 |
| POST | /api/courses | Create; returns 201 |
| PUT | /api/courses/:id | Replace editable fields |
| DELETE | /api/courses/:id | Remove an item |

POST/PUT JSON needs title and units. Invalid input returns 400.
Use the included Postman collection; data resets after restart.
