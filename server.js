const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db"); // 👈 ایمپورت اتصال دیتابیس
const apiRoutes = require("./routes");

dotenv.config();

const app = express();

// اتصال به دیتابیس MongoDB
connectDB();

app.use(express.json());

// متصل کردن مسیرها با پیشوند /api
app.use("/api", apiRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
