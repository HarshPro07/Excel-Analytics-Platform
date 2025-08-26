const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const xlsx = require("xlsx");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// Models
const User = require("./models/User");       // User schema
const DataModel = require("./models/ExcelData"); // Excel data schema

// Express app
const app = express();
app.use(cors());
app.use(express.json());

// ===================== MONGODB CONNECTION =====================
mongoose.connect(
  // ✅ Connect to your own database (ExcelUploadDB)
  process.env.MONGO_URI.replace("<DB_NAME>", "ExcelUploadDB"),
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)
.then(() => console.log("✅ MongoDB Connected to ExcelUploadDB"))
.catch(err => console.error("❌ MongoDB Error:", err));

// ===================== MULTER SETUP =====================
const upload = multer({ dest: "uploads/" });

// ===================== AUTH ROUTES =====================

// Signup
app.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "User already exists" });

    const hashedPass = await bcrypt.hash(password, 10);
    const newUser = new User({ email, password: hashedPass });
    await newUser.save();

    res.json({ message: "✅ User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "❌ Signup failed" });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "❌ Login failed" });
  }
});

// ===================== FILE UPLOAD ROUTES =====================

// Upload & Parse Excel
app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const workbook = xlsx.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet);

    await DataModel.insertMany(data);

    res.json({ message: "✅ File uploaded & data saved!", rows: data.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "❌ Failed to upload data" });
  }
});

// Fetch Data
app.get("/data", async (req, res) => {
  try {
    const rows = await DataModel.find({});
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "❌ Failed to fetch data" });
  }
});

// ===================== START SERVER =====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
