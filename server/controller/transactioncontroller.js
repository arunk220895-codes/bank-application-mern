const transacModel = require("../models/transaction.js");
const accountModel = require("../models/account.js");

const addTransaction = async (req, res) => {
  const { accountId, amount, category, type } = req.body;
  try {
    const account = await accountModel.findOne({
      _id: accountId,
      userId: req.user.userId,
    });

    if (!account) {
      return res.status(404).json({ msg: "Account not found" });
    }

    if (type === "expense" && account.balance < amount) {
      return res.status(400).json({ msg: "Insufficient balance" });
    }

    const addtrans = new transacModel({
      userId: req.user.userId,
      accountId: accountId,
      amount: amount,
      category: category,
      type: type,
    });
    const savedtrans = await addtrans.save();

    account.balance += type === "income" ? amount : -amount;
    await account.save();

    //    console.log(savedtrans);
    res.status(201).json(savedtrans);
  } catch (err) {
    // console.log(err);
    return res.status(500).json({ msg: err.message });
  }
};

const fetchTransaction = async (req, res) => {
  try {
    const gettdata = await transacModel
      .find({ userId: req.user.userId })
      .sort({ createdAt: -1 });
    res.status(200).json(gettdata);
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

module.exports = {
  addTransaction,
  fetchTransaction,
};
