const jwt = require("jsonwebtoken");

const generatetoken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET_KEY, {
    expiresIn: "1h",
  });
};

module.exports = generatetoken;
