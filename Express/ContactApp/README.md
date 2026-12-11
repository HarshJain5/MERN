# ContactApp

Contact book app — Express + MongoDB backend, simple HTML/CSS/JS frontend.

```
ContactApp/
├── backend/                 # Express API (port 8000)
│   ├── config/db.js         # MongoDB connection
│   ├── models/              # Mongoose schema (fname, lname, phno, loc)
│   ├── Controller/          # CRUD logic
│   ├── Routes/              # API routes (mounted on /api)
│   ├── Server.js            # entry point
│   └── .env                 # PORT + DBURL
└── frontend/                # static UI, no build step
    ├── index.html
    ├── styles.css
    └── app.js               # API calls, search, filter, modals
```

## Chalane ka tarika

1. MongoDB local me chal raha hona chahiye (`mongodb://localhost:27017/contactapp`).
2. Backend start karo:
   ```powershell
   cd backend
   npm install
   npm start
   ```
   `Server is running on port 8000` dikhega.
3. Frontend kholo: `frontend/index.html` ko browser me double-click karke kholo.
   Page khud `http://localhost:8000/api` se connect karegi (top-right me status dot).

## API

| Method | Path                    | Kaam             |
| ------ | ----------------------- | ---------------- |
| POST   | /api/contact            | Naya contact     |
| GET    | /api/getcontact         | Saare contacts   |
| GET    | /api/getcontact/:id     | Ek contact       |
| PUT    | /api/updatecontact/:id  | Contact update   |
| DELETE | /api/deletecontact/:id  | Contact delete   |

Body: `{ "fname": "Aarav", "lname": "Sharma", "phno": "9876543210", "loc": "mobile" }`
`loc` sirf `mobile`, `sim` ya `email` ho sakta hai.
