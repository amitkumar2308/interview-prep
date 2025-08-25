const mongoose = require('mongoose');



const connectDB = async()=>{
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/notesapp",{

        });
        console.log("DB CONNECTED SUCCESFULLY!")
    } catch (error) {
        console.log("mongo db failed to connect",error);
        process.exit(1);
    }


};

module.exports = connectDB;