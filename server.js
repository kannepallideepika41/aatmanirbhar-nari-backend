const express = require("express");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const businessRoutes = require("./routes/businessRoutes");

const app = express();

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Aatmanirbhar Nari API</title>
        <style>
            body{
                font-family:Arial,sans-serif;
                background:#f4f7fc;
                display:flex;
                justify-content:center;
                align-items:center;
                height:100vh;
                margin:0;
            }
            .card{
                background:white;
                padding:35px;
                width:700px;
                border-radius:12px;
                box-shadow:0 0 15px rgba(0,0,0,.15);
            }
            h1{color:#2e7d32;}
            code{
                display:block;
                background:#f2f2f2;
                padding:10px;
                margin:8px 0;
                border-radius:5px;
            }
        </style>
    </head>
    <body>
        <div class="card">
            <h1>🚀 Aatmanirbhar Nari Backend API</h1>
            <p>Backend for Home Business Enablement Portal.</p>
            <p><b>Developer:</b> Deepika</p>
            <p style="color:green;"><b>Backend Running Successfully ✅</b></p>

            <h3>Available APIs</h3>

            <code>POST /api/auth/register</code>
            <code>POST /api/auth/login</code>
            <code>POST /api/business/add-business</code>
            <code>GET /api/business/all</code>
        </div>
    </body>
    </html>
    `);
});

app.use("/api/auth", authRoutes);
app.use("/api/business", businessRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});