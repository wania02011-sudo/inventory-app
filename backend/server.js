require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors()); // frontend (dusra domain) ko request bhejne deta hai
app.use(express.json()); // request ki JSON body parhta hai

app.get("/", (req, res) => res.send("Inventory API chal rahi hai"));

// Vercel par server har waqt nahi chalta, is liye request aane par DB connect karte hain
app.use(async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGO_URI);
    }
    next();
  } catch (err) {
    console.log("DB error:", err.message);
    res.status(500).json({ message: "Database connect nahi hua" });
  }
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));

// Laptop par "npm run dev" se port khulta hai, Vercel sirf app ko use karta hai
if (require.main === module) {
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log("Server running on port " + port));
}

module.exports = app;
