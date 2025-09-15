const mongoose = require("mongoose");


const connectDb = async () => {
    try{
const connect = await mongoose.connect('mongodb://localhost:27017/mycontacts')
console.log("Database Connected", connect)
    }
    catch(err){
    console.log("error database failed", err.message)
    }
}

module.exports = connectDb