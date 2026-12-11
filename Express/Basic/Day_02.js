//? Middleware
// it is a function 
// access of both req and res object
// used to protect the route
// all middleware must be wrapped inside the app.use() or http methods
// to create middleware , pass third argument as "next" to the callback function
// to pass the conntroller, we have to invoke next() compulsary
// middleware must be placed before routing handler's


//? Types of middlewares
// 1. Appliction level middleware
// which is used for application level, it is used for all the routes in the application

// const express = require("express");
// const app = express();

// app.use((req, res, next) => {
//     console.log("Application level middleware");
//     next();  //if you not invoke this the request will stuck in the middleware and continuously loading only
// });

// app.get("/", (req, res) => {
//     res.send("Welcome to the home page");
// }); 
// app.get("/about", (req, res) => {
//     res.send("Welcome to the about page");
// });
// app.get("/login", (req, res) => {
//     res.send("Welcome to the Login page");
// });
// app.get("/contact", (req, res) => {
//     res.send("Welcome to the contact page");
// })
// .listen(8000, () => {
//     console.log("Server is running on port 8000");
// });

// 2 Router level middleware
// it is used for specific route, it is used for specific route in the application
// const express = require("express");
// const app = express();

// app.use((req, res, next) => {
//     console.log("Application level middleware");
//     next();  //if you not invoke this the request will stuck in the middleware and continuously loading only
// });

// app.get("/", (req, res) => {
//     res.send("Welcome to the home page");
// }); 
// app.get("/about", (req, res) => {
//     res.send("Welcome to the about page");
// });
// app.get("/login", (req, res) => {
//     res.send("Welcome to the Login page");
// });
// app.get("/contact", (req, res, next) => {
//     console.log("Router level middleware");
//     next()  //if you not invoke this the request will stuck in the middleware and continuously loading only
// },(req, res) => {
//     res.send("Welcome to the contact page");
// })
// .listen(8000, () => {
//     console.log("Server is running on port 8000");
// });


// 3. Built-in level middleware
// it is used for built-in middleware, it is used for built-in middleware in the application. 
// it is present in express
const express = require("express");
const app = express();

app.use((req, res, next) => {
    console.log("Application level middleware");
    next();  //if you not invoke this the request will stuck in the middleware and continuously loading only
});

app.get("/", (req, res) => {
    res.send("Welcome to the home page");
}); 
app.get("/about", (req, res) => {
    res.send("Welcome to the about page");
});
app.get("/login", (req, res) => {
    res.send("Welcome to the Login page");
});
app.get("/contact", (req, res, next) => {
    console.log("Router level middleware");
    next()  //if you not invoke this the request will stuck in the middleware and continuously loading only
},(req, res) => {
    res.send("Welcome to the contact page");
})
.listen(8000, () => {
    console.log("Server is running on port 8000");
});

// 4. Third party middleware
// it is used for third party middleware, it is used for third party middleware in the application.
// we have to install the third party middleware using npm install command
// types of third party middleware
// 1. body-parser
// 2. cookie-parser
// 3. morgan
// 4. express-session

// 5. Error Handling middleware
// it is used for error handling middleware, it is used for error handling middleware in the application.



//? create a middleware
