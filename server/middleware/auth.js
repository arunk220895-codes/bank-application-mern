const jwt = require("jsonwebtoken");

const authMiddlewareFn = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token missing or malformed" });
  }

  const token = authHeader.split(" ")[1];

  // console.log(token);

  if (!token) return res.status(401).json({ msg: "access denied" });
  try {
    // console.log('Received Token:', token);

    const verified = jwt.verify(token, process.env.JWT_SECRET_KEY);
    // console.log(verified);
    // console.log('here');
    req.user = verified;
    next();
  } catch (err) {
    console.log(err.message);
    res.status(400).json({ msg: err.message });
  }
};

module.exports = authMiddlewareFn;
