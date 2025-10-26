const express = require('express');
const app = express()

const PORT = 3000
const bodyParser=require('body-parser')

app.use(bodyParser.urlencoded())
app.use(bodyParser.json())


app.get("/",(req,res)=>{

res.sendFile(__dirname + "/index.html")
  
})

app.get("/circle",(req,res)=>{

res.sendFile(__dirname + "/circle.html")
  
})

app.get("/triangle",(req,res)=>{

res.sendFile(__dirname + "/triangle.html")
  
})


app.post("/triangle",(req,res)=>{
 const base = req.body.base;
 const height = req.body.height;
 const area = 0.5*base*height;

res.send(`<h3>The Area of Tringle : ${area}</h3>`)
  
})


app.post("/circle",(req,res)=>{
 const radious = req.body.radious;
 const area = Math.PI*radious*radious;

res.send(`<h3>The Area of Circle : ${area}</h3>`)
  
})

app.listen(PORT,()=>{

    console.log('Server is Running');
})