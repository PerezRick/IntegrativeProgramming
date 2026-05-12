const bcrypt = require("bcryptjs");

// In-memory database
const users = [];

// Create default admin immediately
const admin = {
    username: "admin",
    passwordHash: bcrypt.hashSync("admin123", 10),
    role: "admin"
};

users.push(admin);

module.exports = users;