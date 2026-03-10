const User = require("../models/User");

exports.getPendingUsers = async (req, res) => {
  const users = await User.find({ isVerified: false });
  res.json(users);
};

exports.verifyUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.isVerified = true;
  await user.save();

  res.json({ message: "User verified", user });
};