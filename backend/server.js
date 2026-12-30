require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors()); // frontend (dusra domain) ko request bhejne deta hai
app.use(express.json()); // request ki JSON body parhta hai

app.get("/", (req, res) => res.send("Inventory API chal rahi hai"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log("Server running on port " + port));
  })
  .catch((err) => console.log("DB error:", err.message));
