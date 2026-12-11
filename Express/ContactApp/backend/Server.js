//? Steps to create a project
// 1. install node and npm
// 2. create a folder and run npm init -y
// 3. install express, mongoose, dotenv, nodemon
// 4. create server.js file
// 5. create .env file
// 6. create models folder and create schema file
// 7. create controllers folder and create controller file
// 8. create routes folder and create route file
// 9. create index.js file in routes folder and export all routes
// 10. create app.js file and import all routes
// 11. create config folder and create db.js file for db connection
// 12. create middleware folder and create auth.js file for authentication
// 13. create utils folder and create helper.js file for helper functions
// 14. create public folder and create index.html file for frontend


//? Steps to create a project
// 1. Basic server setup
// 2. db connection
// 3.  secure port and db url
// 4. schema
// 5. controllers
// 6. routes

// const express = require("express");
// const { dbConnect } = require("./config/db");
// const app = express();

// dbConnect();

// app.get("/", (req, res) => {
//   res.send("Contact Application");
// });

// app.listen(8000, (err) => {
//     if (err) throw err;
//     console.log("Server is running on port 8000");
// })


//? dotenv: it is a 0 dependency module which is  used to secure our ports and db url. It is used to store environment variables in a .env file and access them in our application using process.env.VARIABLE_NAME. 
// It is used to keep our sensitive information like db url, api keys, etc. secure and not expose them in our code. 
// It is also used to change the values of variables based on the environment (development, production, etc.) without changing the code.

const express = require("express");
const { dbConnect } = require("./config/db");
const app = express();
const dotenv = require("dotenv");
const createRouter = require("./Routes/cntRouter");
dotenv.config();

dbConnect().catch((err) => {
  console.log("MongoDB connection failed:", err.message);
});

//? CORS: allow frontend (running on another port / file) to call these APIs
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

app.use(express.json());
app.use('/api',createRouter)

app.get("/", (req, res) => {
  res.send("Contact Application");
});

app.listen(process.env.PORT, (err) => {
    if (err) throw err;
    console.log(`Server is running on port ${process.env.PORT}`);
})