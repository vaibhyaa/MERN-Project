import express from 'express'
import mongoose from 'mongoose'
// import Product from '../models/Product.model.js'

import { createProduct, deletedProduct, getProducts, updateProduct } from '../controller/product.controller.js'

// const router=express.Router()
const productRouter=express.Router()
// get app product
productRouter.get('/Allproducts',getProducts)

// this id for adding the product in data base with the help of postman as UI
productRouter.post('/Createproduct',createProduct)

// update all field of resources 
productRouter.put('/Updateproduct/:id',updateProduct)

// this id for deletingthe specific product in database with the help of postman as UI (passing id)
productRouter.delete('/Deleteproduct/:idvalue', deletedProduct)


// when ur are updating some field on the resourse use patch 
// route.patch('/api/',()=>{
// })


export default productRouter;