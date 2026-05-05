const accountModel = require("../models/account.js");

const createAccount = async (req, res) => {
  const { accountType } = req.body;

  //check if already account exists

  const alreadyexists = await accountModel.findOne({
    userId: req.user.userId,
    accountType,
  });
  // console.log(alreadyexists);

  if (alreadyexists)
    return res
      .status(401)
      .json({ msg: "User already having account in this bank" });

  try {
    const addAccount = new accountModel({
      userId: req.user.userId,
      accountType: accountType,
    });

    await addAccount.save();
    res.status(201).json(addAccount);
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

const fetchAccountDetail = async (req, res) => {
  try {
    const accDetails = await accountModel.find({ userId: req.user.userId });
    res.status(200).json(accDetails);
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

module.exports = {
  createAccount,
  fetchAccountDetail,
};
