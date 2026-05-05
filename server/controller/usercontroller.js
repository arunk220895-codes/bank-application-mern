const bcrypt = require("bcrypt");
const userModel = require("../models/user");
const generatetoken = require("../utils/generatetoken.js");

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let alreadyexists = await userModel.findOne({ email: email });
    if (alreadyexists)
      return res.status(401).json({ msg: "User already exists" });

    let passwordHashed = await bcrypt.hash(password, 10);
    let user = new userModel({
      name,
      password: passwordHashed,
      email,
    });

    let usersave = await user.save();
    res.status(201).json({ msg: "user created succesfully" });
  } catch (err) {
    return res.status(400).json({ msg: err.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await userModel.findOne({ email: email });
    if (!user)
      return res.status(401).json({ msg: "Invalid email credentials" });

    const ismatch = await bcrypt.compare(password, user.password);
    if (!ismatch)
      return res.status(401).json({
        msg: "Invalid password credentials",
        match: ismatch,
      });

    // const token = jwt.sign({userId:user._id},process.env.JWT_SECRET_KEY,{expiresIn:'1h'});
    /* const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1h",
    }); */
    // console.log(password);
    // console.log(ismatch);
    const token = generatetoken(user._id);
    // console.log(token);
    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

module.exports = {
  registerUser: registerUser,
  loginUser: loginUser,
};
