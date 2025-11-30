const express = require('express');
const router = express.Router();
const Department = require('../models/Department');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const departmentService = require('../services/DepartmentService'); // Import DepartmentService

// @route   POST api/departments
// @desc    Create a new department
// @access  Private (Admin only)
router.post('/', protect, authorizeRoles('Admin'), async (req, res) => {
  try {
    const department = await departmentService.createDepartment(req.body);
    res.status(201).json(department);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET api/departments
// @desc    Get all departments
// @access  Public
router.get('/', async (req, res) => {
  try {
    const departments = await departmentService.getAllDepartments();
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET api/departments/:id
// @desc    Get department by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const department = await departmentService.getDepartmentById(req.params.id);
    if (!department) return res.status(404).json({ message: 'Department not found' });
    res.json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT api/departments/:id
// @desc    Update department
// @access  Private (Admin only)
router.put('/:id', protect, authorizeRoles('Admin'), async (req, res) => {
  try {
    const department = await departmentService.updateDepartment(req.params.id, req.body);
    if (!department) return res.status(404).json({ message: 'Department not found' });
    res.json(department);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE api/departments/:id
// @desc    Delete department
// @access  Private (Admin only)
router.delete('/:id', protect, authorizeRoles('Admin'), async (req, res) => {
  try {
    await departmentService.deleteDepartment(req.params.id);
    res.json({ message: 'Department removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
