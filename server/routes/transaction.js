const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const {
  fetchTransaction,
  addTransaction,
} = require("../controller/transactioncontroller.js");

router.post("/addTransaction", authMiddleware, addTransaction);

router.get("/fetchTransaction", authMiddleware, fetchTransaction);

module.exports = router;
