const express = require("express");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const businessRoutes = require("./routes/businessRoutes");

const app = express();

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        project: "Aatmanirbhar Nari - Home Business Enablement Portal",
        status: "Backend Running Successfully ✅",
        version: "1.0",
        developedBy: "Deepika",
        endpoints: {
            register: "/api/auth/register",
            login: "/api/auth/login",
            addBusiness: "/api/business/add-business"
        }
    });
});


// routes
app.get("/", (req, res) => {
    res.status(200).json({
        project: "Aatmanirbhar Nari - Home Business Enablement Portal",
        developer: "Deepika",
        status: "Backend Running Successfully ✅",
        version: "1.0",
        techStack: ["Node.js", "Express.js", "MongoDB Atlas"],
        endpoints: {
            register: "POST /api/auth/register",
            login: "POST /api/auth/login",
            addBusiness: "POST /api/business/add-business",
            allBusinesses: "GET /api/business/all"
        }
    });
});