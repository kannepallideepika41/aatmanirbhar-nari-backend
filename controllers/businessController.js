const Business = require("../models/Business");

// Add Business
const addBusiness = async (req, res) => {
    try {
        const business = await Business.create(req.body);
        res.status(201).json({ success: true, message: "Business added successfully", business });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get All Businesses
const getAllBusinesses = async (req, res) => {
    try {
        const businesses = await Business.find();
        res.status(200).json({
            success: true,
            totalBusinesses: businesses.length,
            businesses
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    addBusiness,
    getAllBusinesses
};