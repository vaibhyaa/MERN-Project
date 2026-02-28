import mongoose from "mongoose"
import dotenv from "dotenv"

// mongoose: A library that makes it easy to connect to MongoDB and interact with the database.
// dotenv: Helps load secret values (like your MongoDB connection URL) from a .env file.

//This code helps your Express (Node.js) app connect to a MongoDB database. 

dotenv.config();
// console.log('the key is in db file ',process.env.MONGO_URI);

// This reads your .env file and loads variables like
// So later you can use:
// process.env.MONGO_URI

// Define connectDB function
// export const connectDB = async () => {
// You’re making an async function so you can use await (used for promises like DB connections

export const connectDB=async () => {
	try {
		console.log('the key is in db file ',process.env.MONGO_URI);
		const connection=await mongoose.connect(process.env.MONGO_URI)
// mongoose.connect(...): This connects your app to the MongoDB database.
// process.env.MONGO_URI: Reads the connection string from .env.
// The result is saved into a variable called connection.
// Try to connect to the database. If it works, move on. If it fails, go to catch block
		console.log(`MOngoDB connected :${connection.connection.host}`);
		
	} catch (error) {
		console.error(`Erros :${error.message}`);
		// If the connection fails, it logs the error and shuts down the server.
		// process.exit(1) = exit with error
		// process.exit(0) = normal/clean exit (used when everything is fine)

		process.exit(1) //process code 1 means exit with failure ,and 0 means success
	}
}