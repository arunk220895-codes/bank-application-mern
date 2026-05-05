const express = require("express");
const router = express.Router();
const authmiddleware = require("../middleware/auth.js");
const {
  createAccount,
  fetchAccountDetail,
} = require("../controller/accountcontroller.js");

router.post("/createAccount", authmiddleware, createAccount);

// fetch accounts details
router.get("/fetchAccountDetail", authmiddleware, fetchAccountDetail);

module.exports = router;
