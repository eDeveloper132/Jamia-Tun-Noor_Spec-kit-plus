const User = require('../models/User');
const Role = require('../models/Role'); // Assuming Role model path
const bcrypt = require('bcryptjs');

// Get all users
const getAllUsers = async () => {
  return await User.find().populate('role', 'name').select('-password');
};

// Get user by ID
const getUserById = async (id) => {
  return await User.findById(id).populate('role', 'name').select('-password');
};

// Create a new user (admin functionality)
const createUser = async ({ name, email, password, roleName }) => {
  let user = await User.findOne({ email });
  if (user) {
    throw new Error('User already exists');
  }

  const role = await Role.findOne({ name: roleName });
  if (!role) {
    throw new Error('Role not found');
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  user = new User({
    name,
    email,
    password: hashedPassword,
    role: role._id,
  });

  await user.save();
  return user.populate('role', 'name').select('-password');
};

// Update user details (admin functionality)
const updateUser = async (id, { name, email, roleName }) => {
  const updates = { name, email };

  if (roleName) {
    const role = await Role.findOne({ name: roleName });
    if (!role) {
      throw new Error('Role not found');
    }
    updates.role = role._id;
  }

  const user = await User.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).populate('role', 'name').select('-password');
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};

// Delete user (admin functionality)
const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    throw new Error('User not found');
  }
  return { message: 'User removed' };
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
