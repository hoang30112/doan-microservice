const express = require("express")

const app = express()

app.get("/stores",(req,res)=>{

res.json([
{ id:1 , name:"Laptop Dell Store" },
{ id:2 , name:"Iphone Shop" },
{ id:3 , name:"Gaming Gear Store" }
])

})

app.listen(3001,()=>{
console.log("Store service running 3001")
})
