const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "M3hroz_0", 
  database: "login-db", 
});

db.connect((err) => {
  if (err) console.log("❌ DB connection failed:", err);
  else console.log("✅ Connected to MySQL");
});

module.exports = db;
