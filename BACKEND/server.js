// const express = require ('express')
import {connectDB } from './config/db.js'
import express from "express";
import productRouter from './routes/product.route.js'

const app=express()
const PORT=process.env.PORT|| 3000

// allows us to accept JSON data in the request,body
//middleware 
app.use(express.json())
// one single common route from product
app.use('/api/product',productRouter)

app.listen(PORT,async ()=>{
// What it's trying to do:
// Start the Express server
// Connect to MongoDB (with connectDB())
	await connectDB();
	console.log(`server started at http://localhost:${PORT}/`);	
})

