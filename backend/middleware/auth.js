const jwt = require("jsonwebtoken");

// Har protected route se pehle token check hota hai
module.exports = (req, res, next) => {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  if (!token) return res.status(401).json({ message: "Login karein" });
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ message: "Token ghalat ya expire ho gaya" });
  }
};              
