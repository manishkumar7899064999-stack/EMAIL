const mongoose = require('mongoose');

async function RunServer() {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 5000
    });
    console.log("Database connected successfully!!");
  } catch (error) {
    console.error("Error while connecting to database:", error);
  }
}

module.exports = RunServer;
