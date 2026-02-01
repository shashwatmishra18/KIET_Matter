const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/data", require("./routes/dataRoutes"));
app.use("/api/posts", require("./routes/postRoutes")); // 👈 YE ADD KARO

const PORT = process.env.PORT || 5000;

connectDB();

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
