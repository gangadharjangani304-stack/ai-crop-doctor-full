const express = require('express');
const cors = require('cors');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ==========================================
// 1. DATABASE CONNECTION (Direct Connect Bypass)
// ==========================================
const MONGO_URI = "mongodb://priyanka:XfmqxfxHuejpGCju@ac-gy3kyik-shard-00-00.dumoth8.mongodb.net:27017,ac-gy3kyik-shard-00-01.dumoth8.mongodb.net:27017,ac-gy3kyik-shard-00-02.dumoth8.mongodb.net:27017/crop_doctor_db?ssl=true&replicaSet=atlas-gg28z6-shard-0&authSource=admin&appName=Cluster0";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Successfully connected to MongoDB Atlas!"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ==========================================
// 2. AUTHENTICATION ROUTES
// ==========================================
app.use('/api/auth', require('./routes/authRoutes'));

// ==========================================
// 3. AI DIAGNOSIS ROUTE
// ==========================================
const upload = multer({ storage: multer.memoryStorage() });

app.post('/api/diagnose', upload.single('cropImage'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: "No image provided" });

        const formData = new FormData();
        formData.append('file', req.file.buffer, req.file.originalname);

        const aiResponse = await axios.post('https://ai-crop-doctor-full.onrender.com/predict', formData, {
            headers: formData.getHeaders(),
        });

        res.json({ success: true, diagnosis: aiResponse.data });
    } catch (error) {
        console.error("AI Service Error:", error.message);
        res.status(500).json({ error: "AI Service is unavailable. Is Python running?" });
    }
});

// ==========================================
// 4. START SERVER
// ==========================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend Gateway running on port ${PORT}`));