# Express.js — Complete Study Notes & Practical Guide

> Simple English notes with practical examples, API development, middleware, authentication, MongoDB, ContactApp and PostApp. Prepared using the supplied Express project ZIP as the primary reference. General practice examples are marked separately from the existing project implementation.

## How to use these notes

1. Read the concept in simple English.
2. Type and run the small practical example yourself.
3. Study the ContactApp CRUD APIs.
4. Study the PostApp register/login/JWT/image-upload flow.
5. Revise the status codes, middleware flow and interview questions.

---

# Part 1 — Express.js Fundamentals

## 1. What is Node.js?

Node.js is a JavaScript runtime. It allows JavaScript code to run outside a web browser, for example on a server.

## 2. What is Express.js?

Express.js is a minimal and flexible web framework built on Node.js. It makes it easier to create web servers and REST APIs.

**In simple words:** Node.js provides the environment to run JavaScript on the server. Express provides convenient methods such as `app.get()`, `app.post()`, middleware and routing to build the server.

### Why do we use Express?

- To create a server with less code.
- To handle client requests and send responses.
- To create REST APIs.
- To organize routes and middleware.
- To connect a backend application with databases such as MongoDB.

### Minimal server

```js
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to the home page");
});

app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
```

**Run:** `node Server.js`

Open `http://localhost:8000/`.

### Important terms

| Term | Meaning |
|---|---|
| `express` | Imported Express package |
| `express()` | Creates an Express application |
| `app` | The application/server instance |
| `req` | Request object sent by the client |
| `res` | Response object used by the server |
| `app.listen()` | Starts the server on a port |

## 3. Create an Express project

```bash
mkdir my-express-app
cd my-express-app
npm init -y
npm install express
```

Create `Server.js`:

```js
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("My first Express server");
});

app.listen(8000, () => {
  console.log("Server started");
});
```

### What is npm?

npm is the package manager commonly used with Node.js. It installs packages and manages project dependencies.

- `npm init -y` — creates `package.json` with default values.
- `npm install express` — installs Express.
- `npm install -D nodemon` — installs nodemon as a development dependency.
- `npm start` — runs the `start` script defined in `package.json`.

## 4. What is a port?

A port is a numbered communication endpoint through which a server accepts connections. For example, a local Express server may listen on port `8000`.

```js
const PORT = 8000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
```

## 5. Routing in Express

A route defines how the server responds to a particular HTTP method and URL.

General syntax:

```js
app.METHOD(PATH, HANDLER);
```

Examples:

```js
app.get("/", (req, res) => {
  res.send("Home page");
});

app.get("/about", (req, res) => {
  res.send("About page");
});

app.get("/contact", (req, res) => {
  res.send("Contact page");
});
```

### Common HTTP methods

| Method | Purpose | Example |
|---|---|---|
| GET | Read/fetch data | Get all contacts |
| POST | Create data | Create a contact |
| PUT | Update data | Update a contact |
| PATCH | Partially update data | Change only a phone number |
| DELETE | Delete data | Delete a contact |

**Remember:** The HTTP method and URL together identify the route. A `GET /contacts` route and a `POST /contacts` route can have different jobs.

## 6. Request object (`req`)

The request object contains information sent by the client.

### `req.body` — data in the request body

Used mainly with POST, PUT and PATCH requests. JSON body parsing middleware is needed to read JSON data.

```js
app.use(express.json());

app.post("/student", (req, res) => {
  console.log(req.body);
  res.json({ received: req.body });
});
```

Example JSON body:

```json
{
  "name": "Aarav",
  "age": 21
}
```

### `req.params` — route parameters

Used to read dynamic values from the URL.

```js
app.get("/user/:id", (req, res) => {
  res.send(`User ID is ${req.params.id}`);
});
```

Request: `GET /user/101`  
Value: `req.params.id` is `"101"`.

### `req.query` — query string values

Used for optional filters, searching, sorting or pagination.

```js
app.get("/search", (req, res) => {
  res.json({
    keyword: req.query.keyword,
    city: req.query.city
  });
});
```

Request: `/search?keyword=express&city=Indore`

Values: `req.query.keyword` is `"express"` and `req.query.city` is `"Indore"`.

### Difference between body, params and query

| Feature | `req.body` | `req.params` | `req.query` |
|---|---|---|---|
| Comes from | Request body | URL path | URL after `?` |
| Example | `{ "name": "Aarav" }` | `/users/10` | `/users?city=Indore` |
| Access | `req.body.name` | `req.params.id` | `req.query.city` |
| Common use | Create/update data | Identify one resource | Filter/search |

## 7. Response object (`res`)

The response object is used to send a result back to the client.

```js
res.send("Hello");
res.json({ success: true, message: "Done" });
res.status(201).json({ message: "Created" });
res.sendStatus(404);
```

Useful response methods:

- `res.send()` — sends text, HTML or another supported response.
- `res.json()` — sends a JSON response.
- `res.status()` — sets the HTTP status code.
- `res.sendStatus()` — sets a status and sends its standard text.

---

# Part 2 — Middleware

## 8. What is middleware?

Middleware is a function that runs during the request-response cycle. It can read or change the request and response objects, end the response, or pass control to the next middleware using `next()`.

Basic syntax:

```js
function myMiddleware(req, res, next) {
  console.log("Middleware executed");
  next();
}
```

Register it:

```js
app.use(myMiddleware);
```

**Important:** If middleware neither sends a response nor calls `next()`, the request may remain pending.

## 9. Types of middleware

### A. Application-level middleware

It is attached to the Express app. It can run for every request or only for paths that match its mount path.

```js
app.use((req, res, next) => {
  console.log("Application-level middleware");
  next();
});

app.get("/", (req, res) => {
  res.send("Home");
});
```

### B. Router-level middleware

It is attached to an Express Router or a particular route.

```js
const express = require("express");
const router = express.Router();

router.use((req, res, next) => {
  console.log("Router middleware");
  next();
});

router.get("/profile", (req, res) => {
  res.send("Profile page");
});

app.use("/users", router);
```

Now the route is `GET /users/profile`.

### C. Built-in middleware

Express provides built-in middleware.

**`express.json()`** parses incoming JSON request bodies.

```js
app.use(express.json());
```

**`express.urlencoded()`** parses URL-encoded form data.

```js
app.use(express.urlencoded({ extended: true }));
```

**`express.static()`** serves static files such as images, CSS or HTML.

```js
const path = require("path");
app.use("/public", express.static(path.join(__dirname, "public")));
```

If `public/photo.jpg` exists, it can be requested at `/public/photo.jpg`.

### D. Third-party middleware

Third-party middleware is installed separately and added to the application.

Examples:

- `cors` — controls which origins can access the server from browsers.
- `morgan` — HTTP request logging.
- `cookie-parser` — reads cookies and makes them available on the request.
- `multer` — handles `multipart/form-data`, commonly used for file uploads.
- `express-session` — manages server-side sessions.

Install an example:

```bash
npm install cors
```

Use it:

```js
const cors = require("cors");
app.use(cors());
```

### E. Error-handling middleware

Error-handling middleware has four parameters: `err`, `req`, `res`, `next`.

```js
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});
```

Place the error handler after routes and other middleware. In Express 5, rejected promises from async route handlers are forwarded to error handling automatically. A custom error handler is still useful for consistent responses.

## 10. Middleware execution order

Express executes matching middleware and route handlers in the order in which they are registered.

```js
app.use((req, res, next) => {
  console.log("1. First middleware");
  next();
});

app.use((req, res, next) => {
  console.log("2. Second middleware");
  next();
});

app.get("/", (req, res) => {
  res.send("3. Route handler");
});
```

Expected server log for `GET /`:

```text
1. First middleware
2. Second middleware
```

The browser receives `3. Route handler` as the response.

## 11. What is `next()`?

`next()` passes control to the next matching middleware or route handler.

```js
app.get("/contact",
  (req, res, next) => {
    console.log("Checking request");
    next();
  },
  (req, res) => {
    res.send("Contact page");
  }
);
```

`next("route")` skips the remaining callbacks for the current route and looks for a later matching route. `next(err)` passes an error to error-handling middleware.

---

# Part 3 — Routers and Project Structure

## 12. What is Express Router?

Router helps divide API routes into separate files. This keeps the server file clean and makes the project easier to maintain.

```js
// routes/userRouter.js
const { Router } = require("express");
const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "All users" });
});

module.exports = router;
```

Mount it in the server:

```js
const userRouter = require("./routes/userRouter");
app.use("/api/users", userRouter);
```

The final endpoint is `GET /api/users`.

## 13. MVC architecture

MVC stands for Model, View and Controller.

| Part | Responsibility |
|---|---|
| Model | Defines data structure and database operations |
| View | User interface shown to the user |
| Controller | Contains request-handling/business logic |

In the supplied backend projects:

- `models/` contains Mongoose schemas.
- `Controller/` or `controllers/` contains API logic.
- `Routes/` or `routes/` maps URLs to controller functions.
- `config/` contains database configuration.
- `middleware/` contains reusable request-processing functions.
- `Server.js` configures and starts Express.

**Note:** The ContactApp uses a plain HTML/CSS/JavaScript frontend. PostApp uses a React frontend.

## 14. CommonJS import and export

The supplied Express backends use CommonJS.

Export:

```js
module.exports = router;
```

Export multiple functions:

```js
exports.createContact = async (req, res) => {
  // controller logic
};

exports.allContacts = async (req, res) => {
  // controller logic
};
```

Import:

```js
const router = require("./routes/userRouter");
const { createContact } = require("./controllers/userController");
```

---

# Part 4 — REST API and Status Codes

## 15. What is an API?

API stands for Application Programming Interface. In a web application, an API allows a client (browser or frontend) to communicate with a backend.

Example flow:

1. User submits a form in the frontend.
2. Frontend sends an HTTP request.
3. Express receives the request.
4. Middleware processes it.
5. Route calls a controller.
6. Controller reads or writes database data.
7. Server sends a response to the frontend.

## 16. What is a REST API?

A REST API uses HTTP methods and resource-based URLs to work with data.

Example contact endpoints:

```text
POST    /api/contacts       Create a contact
GET     /api/contacts       Get all contacts
GET     /api/contacts/:id   Get one contact
PUT     /api/contacts/:id   Update a contact
DELETE  /api/contacts/:id   Delete a contact
```

The supplied ContactApp uses these actual paths instead:

```text
POST    /api/contact
GET     /api/getcontact
GET     /api/getcontact/:id
PUT     /api/updatecontact/:id
DELETE  /api/deletecontact/:id
```

## 17. Important HTTP status codes

| Code | Meaning | When to use |
|---|---|---|
| 200 | OK | Successful fetch/update/delete |
| 201 | Created | Resource created |
| 204 | No Content | Successful response with no body |
| 400 | Bad Request | Invalid or missing input |
| 401 | Unauthorized | Authentication is missing or invalid |
| 403 | Forbidden | Authenticated user lacks permission |
| 404 | Not Found | Resource does not exist |
| 409 | Conflict | Duplicate value or conflicting state |
| 422 | Unprocessable Content | Request format is valid but data fails validation |
| 500 | Internal Server Error | Unexpected server-side error |

**Exam tip:** `401` is about authentication; `403` is about permission.

---

# Part 5 — MongoDB and Mongoose with Express

## 18. What is MongoDB?

MongoDB is a NoSQL document database. It stores data as BSON documents, which look similar to JSON objects.

Example document:

```json
{
  "_id": "generated-id",
  "fname": "Aarav",
  "lname": "Sharma",
  "phno": "9876543210",
  "loc": "mobile"
}
```

## 19. What is Mongoose?

Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js. It provides schemas, models, validation and convenient database methods.

Install:

```bash
npm install mongoose
```

Connect:

```js
const mongoose = require("mongoose");

async function dbConnect() {
  await mongoose.connect("mongodb://127.0.0.1:27017/myDatabase");
  console.log("MongoDB connected");
}

module.exports = { dbConnect };
```

In a real project, keep the connection string in an environment variable rather than hardcoding it.

## 20. Schema and Model

A schema defines the structure and validation rules for documents. A model is created from a schema and is used to interact with a MongoDB collection.

```js
const { Schema, model } = require("mongoose");

const studentSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    required: true,
    min: 1
  }
});

module.exports = model("Student", studentSchema);
```

### Common schema options

- `type` — data type.
- `required` — field must be present.
- `unique` — creates a unique index; duplicate values are not allowed by that index.
- `trim` — removes whitespace from the beginning and end of strings.
- `minLength` / `maxlength` — string length validation.
- `min` / `max` — number validation.
- `enum` — allows only listed values.
- `match` — validates a string against a regular expression.
- `timestamps: true` — adds `createdAt` and `updatedAt`.
- `versionKey: false` — disables the default `__v` field.

**Important:** `unique: true` is a database index constraint, not a normal Mongoose validator. Handle duplicate-key errors as well as checking for an existing record.

## 21. Common Mongoose methods

| Method | Work |
|---|---|
| `Model.create(data)` | Creates a document |
| `Model.find()` | Finds all matching documents |
| `Model.findOne(filter)` | Finds one matching document |
| `Model.findById(id)` | Finds by MongoDB `_id` |
| `Model.findByIdAndUpdate(id, data, options)` | Updates by ID |
| `Model.findByIdAndDelete(id)` | Deletes by ID |
| `document.save()` | Saves changes to a document |

Example:

```js
const students = await Student.find();
const oneStudent = await Student.findById(id);
```

For updated data and validation:

```js
const updated = await Student.findByIdAndUpdate(
  req.params.id,
  req.body,
  { new: true, runValidators: true }
);
```

- `new: true` returns the updated document.
- `runValidators: true` runs schema validators on the update.

---

# Part 6 — Practical Project 1: ContactApp

## 22. ContactApp overview

The supplied ContactApp contains:

- Express backend.
- MongoDB connection through Mongoose.
- Contact schema.
- Controller functions for create, read, update and delete.
- Router mounted at `/api`.
- Plain HTML, CSS and JavaScript frontend.

Backend structure:

```text
ContactApp/
└── backend/
    ├── config/
    │   └── db.js
    ├── Controller/
    │   └── cntController.js
    ├── models/
    │   └── contactSchema.js
    ├── Routes/
    │   └── cntRouter.js
    ├── Server.js
    └── .env
```

## 23. Contact schema

The project defines these fields:

| Field | Type | Rules |
|---|---|---|
| `fname` | String | Required, unique, minimum 2 characters, trimmed |
| `lname` | String | Required, minimum 2 characters, trimmed |
| `phno` | String | Required, unique, 10 digits, starts with 6–9 |
| `loc` | String | Required; `mobile`, `sim` or `email` |

The schema also enables timestamps and disables `__v`.

## 24. ContactApp API routes

Base URL: `http://localhost:8000`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/contact` | Create contact |
| GET | `/api/getcontact` | Get all contacts |
| GET | `/api/getcontact/:id` | Get one contact |
| PUT | `/api/updatecontact/:id` | Update contact |
| DELETE | `/api/deletecontact/:id` | Delete contact |

### A. Create contact API

Request:

```http
POST http://localhost:8000/api/contact
Content-Type: application/json
```

Body:

```json
{
  "fname": "Aarav",
  "lname": "Sharma",
  "phno": "9876543210",
  "loc": "mobile"
}
```

Controller flow:

1. Read `fname`, `lname`, `phno` and `loc` from `req.body`.
2. Check that all fields are provided.
3. Search for an existing contact with the same phone number.
4. Create a document using only the accepted fields.
5. Return a success response.

Example controller pattern:

```js
exports.createContact = async (req, res) => {
  try {
    const { fname, lname, phno, loc } = req.body;

    if (!fname || !lname || !phno || !loc) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const existing = await Contact.findOne({ phno });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Phone number already exists"
      });
    }

    await Contact.create({ fname, lname, phno, loc });

    return res.status(201).json({
      success: true,
      message: "Contact created successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
```

This is a learning example based on the supplied controller. The supplied code currently responds with `400` for the duplicate phone check; `409 Conflict` is a common REST choice.

### B. Get all contacts API

Request:

```http
GET http://localhost:8000/api/getcontact
```

Controller:

```js
exports.allContacts = async (req, res) => {
  try {
    const data = await Contact.find();

    if (data.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No contacts found"
      });
    }

    return res.status(200).json({
      success: true,
      count: data.length,
      data
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
```

### C. Get one contact API

Request:

```http
GET http://localhost:8000/api/getcontact/CONTACT_ID
```

The controller reads the ID from `req.params.id` and searches using `findOne({ _id: req.params.id })` in the supplied project.

### D. Update contact API

Request:

```http
PUT http://localhost:8000/api/updatecontact/CONTACT_ID
Content-Type: application/json
```

Body:

```json
{
  "fname": "Aarav",
  "lname": "Verma",
  "phno": "9876543210",
  "loc": "email"
}
```

Controller pattern:

```js
const data = await Contact.findByIdAndUpdate(
  req.params.id,
  req.body,
  { new: true, runValidators: true }
);
```

If no contact is found, return `404`. Otherwise return the updated document.

### E. Delete contact API

Request:

```http
DELETE http://localhost:8000/api/deletecontact/CONTACT_ID
```

Controller pattern:

```js
const data = await Contact.findByIdAndDelete(req.params.id);

if (!data) {
  return res.status(404).json({
    success: false,
    message: "Contact not found"
  });
}

return res.status(200).json({
  success: true,
  message: "Contact deleted successfully",
  data
});
```

## 25. ContactApp server setup

The supplied server uses this important setup:

```js
const express = require("express");
const dotenv = require("dotenv");
const { dbConnect } = require("./config/db");
const createRouter = require("./Routes/cntRouter");

dotenv.config();

const app = express();

dbConnect().catch((err) => {
  console.log("MongoDB connection failed:", err.message);
});

app.use(express.json());
app.use("/api", createRouter);

app.get("/", (req, res) => {
  res.send("Contact Application");
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
```

`express.json()` must be registered before routes that need to read JSON from `req.body`.

## 26. Run ContactApp

1. Start MongoDB locally.
2. Open a terminal in `ContactApp/backend`.
3. Install dependencies using `npm install`.
4. Ensure `.env` has a suitable `PORT` and `DBURL`.
5. Run `npm start`.
6. Open `ContactApp/frontend/index.html` in a browser.

The supplied local database URL is `mongodb://localhost:27017/contactapp`. Keep your own environment file private.

---

# Part 7 — Practical Project 2: PostApp

## 27. PostApp overview

The supplied PostApp is a photo-story/journal application.

Its backend includes:

- Express.
- MongoDB and Mongoose.
- User registration and login.
- Password hashing with bcrypt.
- JWT creation and verification.
- Authentication middleware.
- Post CRUD controllers.
- Image uploads using Multer.
- Static image serving.

The frontend is built with React and Vite.

## 28. PostApp backend structure

```text
PostApp/
└── Backend/
    ├── config/
    │   ├── db.js
    │   └── multer.js
    ├── controllers/
    │   ├── postController.js
    │   └── userController.js
    ├── middleware/
    │   └── protect.js
    ├── models/
    │   ├── postScema.js
    │   └── userSchema.js
    ├── public/
    ├── routes/
    │   ├── postRouter.js
    │   └── userRouter.js
    └── Server.js
```

## 29. User schema

The supplied user schema contains:

- `username` — required, unique, trimmed, minimum 2 characters.
- `password` — required, minimum 4 characters.
- `role` — either `admin` or `user`; default is `user`.
- Timestamps are enabled.

## 30. What is bcrypt?

bcrypt is a password-hashing library. It converts a password into a one-way hash so the original password is not stored directly in the database.

Install:

```bash
npm install bcrypt
```

Hash a password:

```js
const bcrypt = require("bcrypt");

const hashedPassword = await bcrypt.hash(password, 10);
```

Compare during login:

```js
const isMatch = await bcrypt.compare(password, user.password);
```

The `10` is the salt-rounds/work-factor setting used in the supplied project.

**Remember:** Never store a plain-text password. Never send the stored password hash in an API response.

## 31. Register API

Actual endpoint:

```http
POST http://localhost:8000/userapi/register
Content-Type: application/json
```

Body:

```json
{
  "username": "harsh",
  "password": "12345",
  "role": "user"
}
```

Controller flow:

1. Read username, password and role.
2. Check required username and password.
3. Check whether the username already exists.
4. Hash the password using bcrypt.
5. Create the user in MongoDB.
6. Return a `201 Created` response.

Core code:

```js
const existingUser = await User.findOne({ username });

if (existingUser) {
  return res.status(409).json({
    success: false,
    message: "User already exists"
  });
}

const hashedPassword = await bcrypt.hash(password, 10);

await User.create({
  username,
  password: hashedPassword,
  role
});
```

The supplied frontend registers the account and then calls login separately.

**Security note:** The current supplied registration flow accepts `role` from the request body. In a real application, do not allow a public user to register themselves as an admin. Assign privileged roles only through a trusted, protected admin process.

## 32. Login API

Actual endpoint:

```http
POST http://localhost:8000/userapi/login
Content-Type: application/json
```

Body:

```json
{
  "username": "harsh",
  "password": "12345"
}
```

Controller flow:

1. Read username and password.
2. Check that both are provided.
3. Find the user by username.
4. Compare the entered password with the stored hash using `bcrypt.compare()`.
5. If valid, create a JWT.
6. Send user information and token to the client.

Core code:

```js
const user = await User.findOne({ username });

if (!user) {
  return res.status(401).json({
    success: false,
    message: "Invalid credentials"
  });
}

const isMatch = await bcrypt.compare(password, user.password);

if (!isMatch) {
  return res.status(401).json({
    success: false,
    message: "Invalid credentials"
  });
}

const token = jwt.sign(
  { _id: user._id },
  process.env.SECRET_KEY,
  { expiresIn: "40m" }
);

return res.status(200).json({
  success: true,
  data: {
    _id: user._id,
    username: user.username,
    role: user.role
  },
  token
});
```

The supplied controller currently uses different messages/status handling for an unknown username and a wrong password. A generic message such as `Invalid credentials` is preferable because it does not reveal whether an account exists.

## 33. What is JWT?

JWT stands for JSON Web Token. It is a compact token commonly used to carry signed claims between a client and server.

A JWT has three parts:

```text
header.payload.signature
```

- Header — describes the token type and signing algorithm.
- Payload — contains claims/data such as a user ID.
- Signature — helps verify that the token has not been changed.

Create a token:

```js
const token = jwt.sign(
  { _id: user._id },
  process.env.SECRET_KEY,
  { expiresIn: "40m" }
);
```

Verify a token:

```js
const decoded = jwt.verify(token, process.env.SECRET_KEY);
```

**Important:** A JWT is signed, not automatically encrypted. Do not put passwords or sensitive secrets in its payload.

## 34. What is authentication?

Authentication checks **who the user is**.

Example: A user sends a valid JWT. The server verifies it and identifies the user.

## 35. What is authorization?

Authorization checks **what the authenticated user is allowed to do**.

Example: Both admin and user are logged in, but only an admin may delete another user's content.

Authentication and authorization are different steps.

## 36. Authentication middleware in PostApp

The supplied `middleware/protect.js` reads the `Authorization` header, extracts a Bearer token, verifies it and loads the user from MongoDB.

A typical request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

A safer, complete learning version:

```js
const jwt = require("jsonwebtoken");
const User = require("../models/userSchema");

exports.authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication token required"
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    const user = await User.findById(decoded._id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found"
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};
```

Why use `req.user`?

After verification, the middleware attaches the logged-in user's database record to the request. Later route handlers can access it through `req.user`.

Why use `.select("-password")`?

It excludes the password field from the database result.

## 37. Authorization middleware — practice example

The supplied PostApp has an `authorize` function declared but not implemented. The following is a separate practice implementation:

```js
exports.authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Please login first"
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission"
      });
    }

    next();
  };
};
```

Use it after authentication:

```js
router.delete(
  "/admin/post/:id",
  authenticate,
  authorize("admin"),
  deletePost
);
```

Order matters: authentication first, authorization second, controller last.

## 38. What is Multer?

Multer is a third-party Express middleware used to handle `multipart/form-data`, especially file uploads.

Install:

```bash
npm install multer
```

The supplied PostApp uses disk storage.

```js
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "..", "public"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + file.originalname);
  }
});

module.exports = multer({ storage });
```

### What does `diskStorage()` do?

It tells Multer to save uploaded files on disk.

- `destination` — folder where the file is saved.
- `filename` — name used for the saved file.
- `cb` — callback used to report the destination or filename.

### What does `upload.single()` do?

```js
router.post("/createPost", upload.single("post"), createPost);
```

It accepts one uploaded file from the form field named `post`. The uploaded file details become available in `req.file`.

Example:

```js
const imagePath = req.file?.path;
```

For multiple files, Multer also provides methods such as `array()` and `fields()`.

### File upload request

Use `multipart/form-data`, not raw JSON:

```text
name: My First Story
desc: A story about a photograph
author: Harsh
post: [choose an image file]
```

The field name for the image must match `upload.single("post")`.

### Static file serving

The supplied PostApp server uses:

```js
app.use("/public", express.static(path.join(__dirname, "public")));
```

This makes files in the backend `public` directory available under the `/public` URL path.

**Security note:** Validate file type and size, generate safe filenames, and do not trust a file's original name or browser-provided MIME type alone. Store uploads outside sensitive source folders in production and consider malware scanning.

## 39. Post schema

The supplied post schema contains:

- `name` — required, unique, trimmed, minimum 2 characters.
- `post` — required; stores the uploaded file path.
- `desc` — story description.
- `author` — required.
- Timestamps enabled; version key disabled.

## 40. Post APIs in the supplied project

Base URL: `http://localhost:8000`

| Method | Endpoint | Purpose | Middleware in supplied route |
|---|---|---|---|
| POST | `/postapi/createPost` | Create a post with an image | Multer |
| GET | `/postapi/post` | Get all posts | `aunthenticate` |
| GET | `/postapi/post/:id` | Get one post | None |
| PUT | `/postapi/post/:id` | Update a post/image | Multer |
| DELETE | `/postapi/post/:id` | Delete a post | None |

**Important implementation observation:** In the supplied `postRouter.js`, authentication is currently attached only to the GET-all route. Create, single-post, update and delete routes do not show authentication middleware. Do not assume these operations are protected. A production API should protect the appropriate routes and check post ownership/roles.

### A. Create post

Request: `POST /postapi/createPost`

Use form-data fields:

- `name`
- `desc`
- `author`
- `post` — image file

The controller reads text fields from `req.body` and file information from `req.file.path`. It checks required values and creates a Post document.

### B. Get all posts

Request: `GET /postapi/post`

The supplied route attaches authentication middleware:

```js
router.get("/post", aunthenticate, allPosts);
```

The controller uses:

```js
const data = await Post.find();
```

### C. Get one post

Request: `GET /postapi/post/POST_ID`

The controller uses:

```js
const data = await Post.findById(req.params.id);
```

It returns `404` if no matching post is found.

### D. Update post

Request: `PUT /postapi/post/POST_ID`

The controller starts with request body fields and replaces the stored image path if a new file is uploaded.

```js
let updateData = { ...req.body };

if (req.file) {
  updateData.post = req.file.path;
}

const data = await Post.findByIdAndUpdate(
  req.params.id,
  updateData,
  { new: true, runValidators: true }
);
```

### E. Delete post

Request: `DELETE /postapi/post/POST_ID`

The controller uses:

```js
const data = await Post.findByIdAndDelete(req.params.id);
```

It returns `404` if the post does not exist.

## 41. PostApp server setup

Important parts of the supplied server:

```js
const express = require("express");
const path = require("path");
const cors = require("cors");
const dotenv = require("dotenv");

const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());

app.use("/public", express.static(path.join(__dirname, "public")));

app.use("/postapi", require("./routes/postRouter"));
app.use("/userapi", require("./routes/userRouter"));

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
```

The project also connects to MongoDB through `dbConnect()`.

## 42. PostApp frontend request flow

The React frontend uses a helper in `src/api.js` to send requests using `fetch()`.

- JSON requests set `Content-Type: application/json`.
- Authenticated requests add `Authorization: Bearer <token>`.
- Image uploads send `FormData`; the browser sets the multipart boundary.
- The auth context stores the user and token in browser local storage.
- The Vite development server proxies `/postapi`, `/userapi` and `/public` to the backend at port `8000`.

---

# Part 8 — Environment Variables and CORS

## 43. What is dotenv?

`dotenv` loads values from a `.env` file into `process.env`.

Install:

```bash
npm install dotenv
```

Example `.env`:

```env
PORT=8000
DBURL=mongodb://127.0.0.1:27017/myDatabase
SECRET_KEY=replace_with_a_long_random_secret
```

Load it before using environment variables:

```js
require("dotenv").config();

console.log(process.env.PORT);
```

**Never commit real secrets or database credentials to Git.** Keep `.env` out of version control and provide a safe `.env.example` with placeholder values.

## 44. What is CORS?

CORS stands for Cross-Origin Resource Sharing. Browsers use it to decide whether frontend JavaScript from one origin may access responses from another origin.

An origin is made from the protocol, hostname and port. For example, `http://localhost:5173` and `http://localhost:8000` are different origins because their ports differ.

Example:

```js
const cors = require("cors");

app.use(cors({
  origin: "http://localhost:5173"
}));
```

The supplied ContactApp uses custom CORS response headers. The supplied PostApp uses `cors()`.

**Note:** CORS is a browser access policy, not authentication. It does not stop non-browser clients such as curl or Postman from sending requests.

---

# Part 9 — Error Handling and Validation

## 45. Why use try/catch in controllers?

Database operations are asynchronous and may fail. `try/catch` lets the controller return a controlled error response.

```js
exports.getStudents = async (req, res) => {
  try {
    const data = await Student.find();

    return res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
```

## 46. Common errors

- Missing input — validate request fields and return `400`.
- Duplicate unique value — handle MongoDB duplicate-key error, commonly `E11000`.
- Invalid MongoDB ID — Mongoose may throw a `CastError`; return a client error such as `400`.
- Schema validation failure — Mongoose may throw `ValidationError`.
- Missing record — return `404`.
- Invalid/expired JWT — return `401`.
- Insufficient role/permission — return `403`.

Do not expose stack traces, database credentials, secret keys or internal implementation details in production responses.

---

# Part 10 — API Testing with Postman

## 47. How to test an API

1. Start MongoDB.
2. Start the Express backend.
3. Open Postman.
4. Select the HTTP method.
5. Enter the full URL.
6. For JSON APIs, choose Body → raw → JSON.
7. Enter the request body.
8. Click Send.
9. Check status code and response body.

### Test ContactApp

```text
POST    http://localhost:8000/api/contact
GET     http://localhost:8000/api/getcontact
GET     http://localhost:8000/api/getcontact/ID
PUT     http://localhost:8000/api/updatecontact/ID
DELETE  http://localhost:8000/api/deletecontact/ID
```

### Test PostApp

```text
POST    http://localhost:8000/userapi/register
POST    http://localhost:8000/userapi/login
POST    http://localhost:8000/postapi/createPost
GET     http://localhost:8000/postapi/post
GET     http://localhost:8000/postapi/post/ID
PUT     http://localhost:8000/postapi/post/ID
DELETE  http://localhost:8000/postapi/post/ID
```

For protected requests, add the header:

```http
Authorization: Bearer YOUR_TOKEN
```

For image upload, choose Body → form-data and set the image field type to File.

---

# Part 11 — Additional Practical Exercises

These are practice tasks based on the topics in the supplied projects. They are not claims that these endpoints already exist.

## Beginner

1. Create an Express server on port `5000`.
2. Create GET routes for `/`, `/about` and `/contact`.
3. Create a route `/student/:id` and return the ID.
4. Create `/search?name=Harsh` and return the query value.
5. Add application-level middleware that logs the request method and URL.
6. Create a router for `/products`.

## Intermediate

7. Create a Student model with `name`, `email` and `age`.
8. Create POST `/students` to insert a student.
9. Create GET `/students` to fetch all students.
10. Create GET `/students/:id` to fetch one student.
11. Create PUT `/students/:id` to update a student.
12. Create DELETE `/students/:id` to delete a student.
13. Add validation and proper status codes.
14. Create a middleware that checks whether a custom request header exists.

## Advanced

15. Create register and login APIs using bcrypt.
16. Generate a JWT after successful login.
17. Create authentication middleware to verify the JWT.
18. Create admin-only middleware.
19. Protect create, update and delete routes.
20. Upload one image using Multer.
21. Serve uploaded images using `express.static()`.
22. Add centralized error-handling middleware.

---

# Part 12 — Interview and Exam Revision

## 48. Important questions with simple answers

**Q1. What is Express.js?**  
Express.js is a minimal and flexible web framework for Node.js. It helps us create servers, routes, middleware and REST APIs.

**Q2. What is middleware?**  
Middleware is a function that runs during the request-response cycle. It can process a request, send a response or call `next()`.

**Q3. Why do we use `next()`?**  
We use `next()` to pass control to the next matching middleware or route handler.

**Q4. What is the difference between `req.params` and `req.query`?**  
`req.params` reads values from dynamic URL segments. `req.query` reads values from the query string after `?`.

**Q5. What is `express.json()`?**  
It is built-in middleware that parses incoming JSON request bodies and makes the parsed data available in `req.body`.

**Q6. What is Express Router?**  
Router helps organize routes in separate files and mount them under a common path.

**Q7. What is the difference between PUT and PATCH?**  
PUT is generally used to replace a resource; PATCH is used to apply a partial update.

**Q8. What is Mongoose?**  
Mongoose is an ODM library that helps Node.js applications define schemas and work with MongoDB documents.

**Q9. What is the difference between schema and model?**  
A schema defines document structure and rules. A model is created from the schema and provides methods to interact with the collection.

**Q10. What is JWT?**  
JWT is a signed token format commonly used to carry claims and support stateless authentication.

**Q11. What is bcrypt?**  
bcrypt is a password-hashing library used to store password hashes instead of plain-text passwords.

**Q12. What is the difference between authentication and authorization?**  
Authentication verifies identity. Authorization checks permissions.

**Q13. What is Multer?**  
Multer is middleware for handling multipart form data, commonly used for file uploads.

**Q14. What is CORS?**  
CORS is a browser mechanism that controls whether frontend code from one origin can access a server response from another origin.

**Q15. What is dotenv?**  
dotenv loads environment variables from a `.env` file into `process.env`.

**Q16. What is the use of `express.static()`?**  
It serves static files such as images, CSS and HTML from a folder.

**Q17. What is the difference between 401 and 403?**  
401 means valid authentication is missing or failed. 403 means the user is authenticated but not allowed to perform the action.

**Q18. Why do we use `try/catch` in API controllers?**  
To handle errors from asynchronous operations and return controlled responses.

**Q19. What is MVC?**  
MVC stands for Model, View and Controller. It separates data, user interface and request/business logic.

**Q20. What is REST?**  
REST is an architectural style for designing network APIs around resources and standard HTTP methods.

---

# Part 13 — Quick Revision Sheet

| Topic | Remember |
|---|---|
| Create Express app | `const app = express()` |
| Start server | `app.listen(PORT)` |
| GET route | `app.get(path, handler)` |
| POST route | `app.post(path, handler)` |
| JSON body parser | `express.json()` |
| URL parameter | `req.params.id` |
| Query string | `req.query.name` |
| Request body | `req.body` |
| Send JSON | `res.json(data)` |
| Set status | `res.status(200)` |
| Continue middleware | `next()` |
| Router | `express.Router()` |
| Static files | `express.static()` |
| MongoDB connection | `mongoose.connect()` |
| Create document | `Model.create()` |
| Find documents | `Model.find()` |
| Find by ID | `Model.findById()` |
| Update by ID | `Model.findByIdAndUpdate()` |
| Delete by ID | `Model.findByIdAndDelete()` |
| Hash password | `bcrypt.hash()` |
| Compare password | `bcrypt.compare()` |
| Create JWT | `jwt.sign()` |
| Verify JWT | `jwt.verify()` |
| Upload one file | `upload.single("fieldName")` |
| Environment variable | `process.env.NAME` |

## Final learning order

1. Express introduction and server creation.
2. HTTP methods and routing.
3. Request and response objects.
4. Middleware and `next()`.
5. Router and MVC structure.
6. MongoDB, Mongoose, schema and model.
7. CRUD APIs through ContactApp.
8. dotenv, CORS and error handling.
9. Register/login and bcrypt through PostApp.
10. JWT authentication and authorization.
11. Multer image upload.
12. Test all APIs in Postman.

**Source alignment:** The ContactApp and PostApp endpoint paths, field names and main implementation flow above are based on the supplied ZIP. Some code blocks are simplified teaching versions. Where a supplied feature is incomplete or not protected, the notes explicitly identify it instead of presenting it as finished production functionality.
