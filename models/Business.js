const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema({

    ownerName: {
        type: String,
        required: true
    },

    businessName: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: [
            "Tiffin Service",
            "Tailoring",
            "Beauty Services",
            "Handicrafts"
        ]
    },

    location: {
        type: String
    },

    pricing: {
        type: String
    },

    description: {
        type: String
    },

    availability: {
        type: String
    }

}, { timestamps: true });

module.exports = mongoose.model("Business", businessSchema);