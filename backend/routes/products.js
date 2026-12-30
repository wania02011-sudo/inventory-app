const router = require("express").Router();
const auth = require("../middleware/auth");
const Product = require("../models/Product");

router.use(auth); // neeche ke sab routes protected hain

router.get("/", async (req, res) => {
  try {
    res.json(await Product.find({ user: req.userId }).sort("-createdAt"));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, price, quantity } = req.body;
    const product = await Product.create({ name, price, quantity, user: req.userId });
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { name, price, quantity } = req.body;
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, user: req.userId }, // sirf apna product
      { name, price, quantity },
      { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ message: "Product nahi mila" });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!product) return res.status(404).json({ message: "Product nahi mila" });
    res.json({ message: "Delete ho gaya" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
