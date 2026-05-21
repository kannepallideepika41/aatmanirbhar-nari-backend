const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://deepika:deepika123@cluster0.mkpliwl.mongodb.net/aatmanirbhar-nari?retryWrites=true&w=majority&appName=Cluster0"
        );

        console.log("MongoDB Connected ✔");

    } catch (error) {

        console.log("DB connection failed ❌", error);

    }
};

module.exports = connectDB;