// routes/simulationRoute.js
const express = require("express");
const router = express.Router();
const fs = require("fs");

router.get("/simulation-log", (req, res) => {
  const folder = "./logs";

  const files = fs.readdirSync(folder)
    .filter(f => f.startsWith("simulation"))
    .sort((a, b) => fs.statSync(`${folder}/${b}`).mtime - fs.statSync(`${folder}/${a}`).mtime);

  if (files.length === 0) {
    return res.status(404).json({ message: "No simulation logs found." });
  }

  const latestFile = `${folder}/${files[0]}`;
  const content = fs.readFileSync(latestFile, "utf-8");

  res.send(`<pre>${content}</pre>`);
});

module.exports = router;
