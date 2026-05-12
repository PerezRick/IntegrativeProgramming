const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const users = require("../models/userModel");

// REGISTER
exports.register = async (req, res) => {
    const { username, email, password } = req.body; // 🔥 Added email

    // Check if username already exists
    const exists = users.find(u => u.username === username);
    if (exists) {
        return res.status(400).json({ 
            success: false, 
            message: "User already exists" 
        });
    }

    // Check if email already exists
    const emailExists = users.find(u => u.email === email);
    if (emailExists) {
        return res.status(400).json({ 
            success: false, 
            message: "Email already registered" 
        });
    }

    const hash = await bcrypt.hash(password, 10);

    users.push({
        username,
        email, // 🔥 Save email
        passwordHash: hash,
        role: "user"
    });

    res.json({ 
        success: true, // 🔥 Added success: true
        message: "Registered successfully" 
    });
};

// LOGIN
exports.login = async (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username);

    if (!user) {
        return res.status(401).json({ 
            success: false, 
            message: "Invalid credentials" 
        });
    }

    const match = await bcrypt.compare(password, user.passwordHash);

    if (!match) {
        return res.status(401).json({ 
            success: false, 
            message: "Invalid credentials" 
        });
    }

    const token = jwt.sign(
        { username: user.username, role: user.role },
        "secretkey",
        { expiresIn: "1h" }
    );

    res.json({ 
        success: true, // 🔥 Added success: true
        token 
    });
};