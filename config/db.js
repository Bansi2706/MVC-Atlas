const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/node_final_project");

const db = mongoose.connection;

// If error occurs
db.on("error", (err) => {
  console.log("❌ MongoDB connection error:", err);
});

// When successfully connected
db.once("open", () => {
  console.log("✅ MongoDB connected successfully (Local)");
});

module.exports = db;
