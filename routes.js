const express = require("express");
const router = express.Router();
const User = require("./models/User");

// GET: دریافت همه کاربران
router.get("/users", async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "DB error", details: err.message });
  }
});

// POST: ساخت اولین (یا هر) کاربر
router.post("/users", async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    // ولیدیشن ساده
    if (!name || !phone || !email) {
      return res.status(400).json({ error: "name, phone, email are required" });
    }

    const user = await User.create({ name, phone, email });
    res.status(201).json(user); // با این کار document ساخته می‌شود و collection هم ایجاد می‌شود
  } catch (err) {
    // خطاهای unique (شماره/ایمیل تکراری)
    if (err.code === 11000) {
      return res.status(409).json({ error: "Duplicate value", details: err.keyValue });
    }
    res.status(500).json({ error: "DB error", details: err.message });
  }
});

module.exports = router;
