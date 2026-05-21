const Business = require("../models/Business");

const addBusiness = async (req, res) => {

    try {

        const business = await Business.create(req.body);

        res.status(201).json({
            message: "Business added successfully",
            business
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error",
            error: error.message
        });

    }
};

module.exports = { addBusiness };