const mongoose = require('mongoose');

const ConnectDB = async () => {
    try{
         if (!process.env.MONGO_URI) {
             throw new Error('MONGO_URI is not set');
         }

         await mongoose.connect(process.env.MONGO_URI, {
             serverSelectionTimeoutMS: 5000,
         });
        console.log("MongoDB Connected");
          return true;
    }
    catch(error){
         console.error("MongoDB connection failed:", error.message);
         return false;
    }
}

 module.exports = ConnectDB;