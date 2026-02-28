import mongoose from 'mongoose'
import Product from '../models/Product.model.js'


export const getProducts=async(req,res)=>{
	try {
		// req (Request)	From client → Express server
		// console.log(process.env.MONGO_URI);
		// Product.find({})	From Express server → MongoDB
		// res.json(...)	From Express server → client
		const allProduct=await Product.find({});
		// {} is the filter or query — in this case, an empty object {} mean
		// this one line send request from server of express from monodb database
		res.status(200).json({success:true ,productData:allProduct});

// 🔵 Client (Postman/browser/frontend) sends a GET request to your server
// 🟡 Server (Express) receives that request
// 🟢 Server then asks MongoDB to give all product data using Product.find({})
// 🟡 Server waits (await) for MongoDB to respond
// 🔵 Server sends the data back to the client using res.status(...).json(...)
		
	} catch (error) {
		// console.log('error in fetching products: ' ,error.message);
		res.status(500).json({succes:false, message:'server error'})	
	}	
}






export const createProduct=async (request,response)=>{
	// response.send('Server is ready ')
	// product	You're storing that data into a variable for easy use
	const productDataByUser=request.body; //client/user send this data to server from browsers
	

	 // 🛑 Validation — check if required fields are missing
	if (!productDataByUser.name || !productDataByUser.price || !productDataByUser.image) {
		return response.status(400).json({succes:false , message:'Please provide all fields '})
	}

	// 🆕 Create a new Mongoose document
	const newProduct=new Product(productDataByUser)
	// new Product(...)	Creates a new Mongoose document using the data from request.body
	// newProduct	A JavaScript object ready to be saved in MongoDB
	// 🧠 It's like filling out a form before saving to the database.

	try {
		// 💾 Save to MongoDB
		await newProduct.save();
		// It saves the new product (which you created using new Product(...)) into MongoDB database.
		// This is an asynchronous operation, so we use await to wait for it to finish
		// Please insert this product into the products collection of MongoDB
		response.status(201).json({success:true , productData:newProduct});
		// ✅ Return success response

	} catch (error) {
		console.error("Error in Create product", error.message);
		return response.status(500).json({succes:false,message:'server error ...!'})
	}
}





export const updateProduct=async(req,res)=>{
	// const { id } = req.params;
	// Extracts the :id from the URL.
	// For example, if the URL is /api/product/123, then id = "123"
	const {id}=req.params;

	if (!mongoose.Types.ObjectId.isValid(id)) {
		return res.status(404).json({success:false,message:'INvalid Product id...!'})	
	}
	// const product = req.body;
	// This extracts the updated product data sent by the client in the body of the request
	const updatedProductBody=req.body
	try {
		// Product is the Mongoose model from dbconfig that connects your Express route (Node.js server) to the MongoDB database, specifically to the products collection
		const updatedProduct=await Product.findByIdAndUpdate(id,updatedProductBody,{new:true})
		res.status(200).json({success:true,productData:updatedProduct})
	} catch (error) {
		res.status(404).json({success:false,message:'Product not found'})
		
	}
// 	| Line                          | Meaning                                                |
// | ----------------------------- | ------------------------------------------------------ |
// | `app.put(...)`                | Defines a PUT route to update a product                |
// | `:id`                         | Express captures the ID from the URL (`req.params.id`) |
// | `req.body`                    | Contains the new data sent by the client               |
// | `Product.findByIdAndUpdate()` | Mongoose method to find and update a document          |
// | `{ new: true }`               | Returns the updated document instead of the old one    |
// | `res.status(200).json(...)`   | Sends success response with the updated product        |
// | `res.status(404).json(...)`   | Sends error if update failed or product not found      |

}


// export const deleteProduct=async (request,response) => {
// 	const {idvalue}=request.params;
// 	// console.log(idvalue);

// 	try {
// 		const deletedProduct=await Product.findByIdAndDelete(idvalue)
// 		// const deletedProduct = await Product.findByIdAndDelete(id);
// 			if (!mongoose.Types.ObjectId.isValid(idvalue)) {
// 		return res.status(404).json({success:false,message:'INvalid Product id...!'})	
// 	}
// 		if (!deletedProduct) {
// 			// this will appear wit you giv 24-char object format id if you give any other id like 12 or diff format it will give server error and not this one 
// 			return response.status(404).json({ succes:false, message: `Product doen not exist with given id...` });
// 		}
// 		response.status(200).json({succes:true , message :`Produst is deleted with id of ${idvalue}`})
// 	} catch (error) {
// 		console.log('error in deleting products: ' ,error.message);
// 		return response.status(500).json({succes:false,message:'server error....!'})
		
// 	}
// }


export const deletedProduct= async (request,response) => {
	const {idvalue}=request.params;
	if (!mongoose.Types.ObjectId.isValid(idvalue)) {
		return response.status(404).json({success:false,message:'invalid Product id'})
	}

	try {
		const deletedProduct=await Product.findByIdAndDelete(idvalue);

		if (!deletedProduct) {
      return response
        .status(404)
        .json({ success: false, message: 'Product not found or already deleted' });
    }
		response.status(200).json({success:true,message:'product deleted'})
		
	} catch (error) {
		console.log('error in deleting product :',error.message);
		response.status(500).json({success:false,message:'server error'})
	}
}