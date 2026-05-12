const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const placeRoutes = require("./routes/placeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

/* FRONTEND - Serve static files */
app.use(express.static(path.join(__dirname, "Frontend")));

/* API ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/places", placeRoutes);

/* MANUAL ROUTES FOR HTML FILES */
app.get("/login.html", (req, res) => {
    res.sendFile(path.join(__dirname, "Frontend", "login.html"));
});

app.get("/signup.html", (req, res) => {
    res.sendFile(path.join(__dirname, "Frontend", "signup.html"));
});

app.get("/index.html", (req, res) => {
    res.sendFile(path.join(__dirname, "Frontend", "index.html"));
});

/* HOME - Redirect to login */
app.get("/", (req, res) => {
    res.redirect("/login.html");
});

/* LOGOUT ROUTE */
app.get("/logout", (req, res) => {
    res.send(`
        <script>
            alert("Logged out successfully!");
            window.location.href = "/login.html";
        </script>
    `);
});

/* SERVER */
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Login: http://localhost:${PORT}/login.html`);
    console.log(`Signup: http://localhost:${PORT}/signup.html`);
});