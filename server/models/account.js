const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    accountType: {
      type: String,
      enum: ["saving", "current", "credit"],
      required: true,
    },
    balance: { type: Number, default: 0, required: true },
  },
  { timestamps: true },
);

accountSchema.index({ userId: 1 });

const accountModel = mongoose.model("Account", accountSchema);

module.exports = accountModel;
