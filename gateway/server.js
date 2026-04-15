const express = require('express')
const { createProxyMiddleware } = require('http-proxy-middleware')
const path = require('path')

const app = express()
const PORT = 3000

// Proxy Order Service
app.use('/orders', createProxyMiddleware({
    target: 'http://localhost:3002',
    changeOrigin: true
}))

// Proxy Store Service
app.use('/stores', createProxyMiddleware({
    target: 'http://localhost:3001',
    changeOrigin: true
}))

// Serve frontend
app.use(express.static(__dirname))

app.get('/', (req,res)=>{
    res.sendFile(path.join(__dirname,'index.html'))
})

app.listen(PORT, ()=>{
    console.log(`🚀 API Gateway running at http://localhost:${PORT}`)
})
