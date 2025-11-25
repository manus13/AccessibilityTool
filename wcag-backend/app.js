// app.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const routes = require("./routes/scanRoute");

const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", require("./routes/simulationRoute"));
app.use("/logs", express.static(path.join(__dirname, "logs")));
app.use("/", routes);

// 🔴 Global error handler (catches async errors too)
app.use((err, req, res, next) => {
  console.error("[UNCAUGHT ERROR]", err);
  res.status(500).json({ error: err.message || "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
