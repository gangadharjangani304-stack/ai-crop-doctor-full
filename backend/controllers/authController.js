const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Secret key for JWT (In production, put this in a .env file!)
const JWT_SECRET = "super_secret_crop_key_123"; 

exports.registerUser = async (req, res) => {
    try {
        const { name, phone, password } = req.body;
        
        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user (Mocking DB save for now)
        // const newUser = new User({ name, phone, password: hashedPassword });
        // await newUser.save();

        res.status(201).json({ success: true, message: "Farmer registered successfully!" });
    } catch (error) {
        res.status(500).json({ error: "Server error during registration." });
    }
};

exports.loginUser = async (req, res) => {
    // Mock login logic
    const token = jwt.sign({ id: "mock_user_id", role: "farmer" }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ success: true, token, message: "Login successful" });
};