const bcrypt = require("bcrypt");
const User = require("../models/User");
const { generateToken } = require("../utils/jwt");
const { generateMFA, verifyMFA } = require("../utils/mfa");

exports.register = async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  const user = await User.create({ ...req.body, password: hashed });
  res.json(user);
};

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await bcrypt.compare(req.body.password, user.password)))
    return res.status(401).json({ message: "Invalid credentials" });

  if (!user.mfaSecret) {
    const mfa = await generateMFA();
    user.mfaSecret = mfa.secret;
    await user.save();
    return res.json({ qr: mfa.qr });
  }

  res.json({ temp: "MFA_REQUIRED" });
};

exports.verifyMFA = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!verifyMFA(req.body.token, user.mfaSecret))
    return res.status(401).json({ message: "Invalid MFA" });

  res.json({ token: generateToken(user) });
};