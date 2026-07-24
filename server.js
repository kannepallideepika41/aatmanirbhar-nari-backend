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
app.use("/api/auth", authRoutes);
app.use("/api/business", businessRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});