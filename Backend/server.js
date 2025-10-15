// server.js
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  console.log("📩 Login attempt received:", email);

  db.query("SELECT * FROM users WHERE email = ?", [email], (err, result) => {
    if (err) {
      console.error("❌ Database error:", err);
      return res.status(500).json({ message: "Server error (MySQL issue)" });
    }

    if (result.length === 0) {
      console.log("⚠️ No user found with email:", email);
      return res.status(404).json({ message: "User not found" });
    }

    console.log("✅ User found:", result[0].email);
    console.log("🔍 Checking password...");

    if (password !== result[0].password) {
      console.log("❌ Invalid password for:", email);
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: result[0].id }, "secretkey", { expiresIn: "1h" });
    console.log("🎉 Login successful for:", email);
    res.json({ message: "Login successful", token });
  });
});

// Test route
app.get("/", (req, res) => {
  res.send("✅ Server is up and running!");
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
