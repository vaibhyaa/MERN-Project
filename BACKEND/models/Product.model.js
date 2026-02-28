import mongoose from 'mongoose';

const productSchema=new mongoose.Schema({
	name:{
		type:String,
		required:true
	},
	price:{
		type:Number,
		required:true
	},
	image:{
		type:String,
		required:true
	},

},
   {
		timestamps:true
		// Extra options: { timestamps: true }
        // This is not part of the product data, but adds metadata automatically.
        // ✅ Mongoose will automatically add two fields:        
        // createdAt: when the document was first created
        // updatedAt: when the document was last updated?
	});

const Product=mongoose.model('Product',productSchema);
// This single line is very important — it connects your schema to MongoDB and allows you to interact with the database.

export default Product;