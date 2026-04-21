const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: "brainbench",
    });

    console.log(`MongoDB connected: ${conn.connection.name}`);
  } catch (err) {
    console.error("DB ERROR:", err);
    process.exit(1);
  }
};

module.exports = connectDB;
