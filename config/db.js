const mongoose = require("mongoose");

// MongoDB Atlas connection URL
mongoose.connect(
    "mongodb+srv://bansivataliya:Bansi2706@cluster.uauzkm6.mongodb.net/?appName=Cluster"
);

const db = mongoose.connection;

// If error occurs
db.on("error", (err) => {
  console.log("Database connection error:", err);
});

// When successfully connected
db.once("connected", () => {
  console.log("MongoDB Atlas connected successfully");
});

module.exports = { db };