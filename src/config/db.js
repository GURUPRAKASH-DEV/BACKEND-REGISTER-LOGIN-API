const mongoose = require("mongoose");  // package import Without this mongoose.connect() use panna mudiyadhu.

const connectDB = async () => { //connectDB nu oru function create panrom.

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
  } 
  catch (error) {
    console.log(" MongoDB Connection Failed:", error.message);
    process.exit(1); // 1 na error la mudinchi 
  }
};

module.exports = connectDB; //Indha function-a vera file-la use panna export panrom.