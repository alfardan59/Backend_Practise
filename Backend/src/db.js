const mongoose=require("mongoose")

async function connectDB() {
    await mongoose.connect("mongodb+srv://subtlecoder1_db_user:EWKQ58t9MatTraq0@cluster0.rjtxkbg.mongodb.net/alfardan")

    console.log("Connected to DB")
}

module.exports=connectDB