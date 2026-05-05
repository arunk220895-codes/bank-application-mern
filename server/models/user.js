const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  password: String,
  email: { type: String, unique: true },
  role: { type: String, enum: ["admin", "user"], default: "user" },
});

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;
