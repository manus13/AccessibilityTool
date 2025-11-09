// const express = require("express");
// const router = express.Router();
// const { scanUrl } = require("../controllers/scanController");

// router.post("/scan", scanUrl);

// module.exports = router;
const express = require("express");
const router = express.Router();
const { scan } = require("../controllers/scanController");

// Single, clean route
router.post("/scan", scan);

module.exports = router;
