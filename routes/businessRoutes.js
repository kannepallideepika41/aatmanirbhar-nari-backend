const express = require("express");
const router = express.Router();

const {
    addBusiness,
    getAllBusinesses
} = require("../controllers/businessController");

router.post("/add-business", addBusiness);
router.get("/all", getAllBusinesses);

module.exports = router;