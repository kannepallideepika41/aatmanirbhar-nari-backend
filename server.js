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
            h3{margin-top:25px;}
            code{
                display:block;
                background:#f2f2f2;
                padding:10px;
                margin:8px 0;
                border-radius:5px;
            }
            .status{
                color:green;
                font-weight:bold;
            }
        </style>
    </head>
    <body>

    <div class="card">

    <h1>🚀 Aatmanirbhar Nari Backend API</h1>

   <p>
This project is developed to empower women entrepreneurs by providing a secure platform to register, authenticate, and manage home-based businesses using REST APIs.
</p>

    <p><b>Developer:</b> Deepika</p>

    <p class="status">🟢 Backend Status : Running Successfully</p>

    <h3>Technology Stack</h3>

    <ul>
    <li>Node.js</li>
    <li>Express.js</li>
    <li>MongoDB Atlas</li>
    <li>JWT Authentication</li>
    <li>Render Deployment</li>
    </ul>

    <h3>Available APIs</h3>

    <code>POST /api/auth/register</code>

    <code>POST /api/auth/login</code>

    <code>POST /api/business/add-business</code>

    <code>GET /api/business/all</code>
    <hr>

<p>
<b>Version:</b> 1.0
</p>

<p>
Developed as a Full Stack Web Development Project using Node.js, Express.js, MongoDB Atlas, and Render.
</p>
    </div>

    </body>
    </html>
    `);
});