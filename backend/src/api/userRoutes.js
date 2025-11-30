const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { registerUser, loginUser } = require('../services/auth');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const userService = require('../services/UserService'); // Import UserService

// @route   POST api/users/register
// @desc    Register a new user (can be public for initial user creation or admin-only if all users are created by admin)
// @access  Public (for now)
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, roleName } = req.body;
    // For initial setup, allow any role to register. Later, this might be restricted to Admin only.
    const token = await registerUser({ name, email, password, role: roleName || 'Student' }); // Default to Student role if not specified
    res.status(201).json({ token });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   POST api/users/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const token = await loginUser(req.body);
    res.json({ token });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET api/users
// @desc    Get all users
// @access  Private (Admin only)
router.get('/', protect, authorizeRoles('Admin'), async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET api/users/:id
// @desc    Get user by ID
// @access  Private (Admin or owner)
router.get('/:id', protect, async (req, res) => {
  try {
    // Only admin can view any user, other roles can view their own profile
    if (req.user.role.name === 'Admin' || req.user._id.toString() === req.params.id) {
      const user = await userService.getUserById(req.params.id);
      if (!user) return res.status(404).json({ message: 'User not found' });
      res.json(user);
    } else {
      res.status(403).json({ message: 'Not authorized to view this user profile' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT api/users/:id
// @desc    Update user
// @access  Private (Admin or owner)
router.put('/:id', protect, async (req, res) => {
  try {
    // Only admin can update any user, other roles can update their own profile
    if (req.user.role.name === 'Admin' || req.user._id.toString() === req.params.id) {
      const { name, email, roleName } = req.body;
      const user = await userService.updateUser(req.params.id, { name, email, roleName });
      if (!user) return res.status(404).json({ message: 'User not found' });
      res.json(user);
    } else {
      res.status(403).json({ message: 'Not authorized to update this user profile' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE api/users/:id
// @desc    Delete user
// @access  Private (Admin only)
router.delete('/:id', protect, authorizeRoles('Admin'), async (req, res) => {
  try {
    await userService.deleteUser(req.params.id);
    res.json({ message: 'User removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
