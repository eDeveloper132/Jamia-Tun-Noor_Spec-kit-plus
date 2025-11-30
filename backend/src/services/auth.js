const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// Placeholder for User model - will be defined in T008
const User = require('../models/User'); // Assuming User model path

// Register User
const registerUser = async ({ name, email, password, role }) => {
  // Check if user already exists
  let user = await User.findOne({ email });
  if (user) {
    throw new Error('User already exists');
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create new user
  user = new User({
    name,
    email,
    password: hashedPassword,
    role,
  });

  await user.save();

  return generateToken(user._id);
};

// Login User
const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error('Invalid credentials');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }

  return generateToken(user._id);
};

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '1h', // Token expires in 1 hour
  });
};

module.exports = {
  registerUser,
  loginUser,
  generateToken,
};
