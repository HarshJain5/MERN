//? Express:
// minialistic, unopinionated web framework of node js
// minimalistic : we will write less code
// unopinionated: no fixed structure to build 

// why we use it? 
// to improve the communication b/w client and server
// to built REST API's
// can handle 9000 per/sec
// IBM, netflix, uber uses express
// follows MVC Architecture
// model: schema, view: frontend, controller: logic backend and routing


//? install express
// npm i express


//? Create server using express
const express = require('express')
const app = express()

app.get("/",(req,res)=>{
    res.send("Home Page")
})
app.get("/about",(req,res)=>{
    res.send("About Page")
})
app.get("/login",(req,res)=>{
    res.send("Login Page")
})
app.get("/contact",(req,res)=>{
    res.send("Contact Page")
}).listen(5000,(err)=>{
    if(err) throw err
    else console.log("Server is running on port 5000")
})