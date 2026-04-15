const express = require("express")
const axios = require("axios")

const app = express()

app.get("/orders",async(req,res)=>{

const stores=await axios.get("http://localhost:3001/stores")

const orders=[
{ id:1, product:"Laptop", storeId:1 },
{ id:2, product:"Iphone", storeId:2 }
]

const result=orders.map(o=>{
const store=stores.data.find(s=>s.id===o.storeId)
return {...o,store}
})

res.json(result)

})

app.listen(3002,()=>{
console.log("Order service running 3002")
})
