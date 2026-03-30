const jwt = require('jsonwebtoken');
const JWT_SECRET = "super_secret_crop_key_123";

const protect = (req, res, next) => {
    const token = req.header('Authorization');
    
    if (!token) return res.status(401).json({ error: "No token, authorization denied" });

    try {
        // Verify token
        const decoded = jwt.verify(token.replace("Bearer ", ""), JWT_SECRET);
        req.user = decoded; // Add user payload to request
        next(); // Move to the next function
    } catch (err) {
        res.status(401).json({ error: "Token is not valid" });
    }
};

module.exports = protect;