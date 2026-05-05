const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    accountId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: true,
    },
    description: String,
    amount: { type: Number, required: true },
    category: {
      type: String,
      enum: ["food", "rent", "salary", "shopping", "other"],
      required: true,
    },
    type: { type: String, enum: ["income", "expense"], required: true },
  },
  { timestamps: true },
);
transactionSchema.index({ userId: 1, accountId: 1 });

const transacModel = mongoose.model("Transaction", transactionSchema);

module.exports = transacModel;
