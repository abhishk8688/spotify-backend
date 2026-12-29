const mongoose = require("mongoose");
const dns = require("dns");

// Set public DNS servers to resolve MongoDB SRV records if local DNS fails
try {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (err) {
    // preserve default dns if custom servers cannot be applied
}

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Database connection failed: ", error);
    }
}

module.exports = connectDB;