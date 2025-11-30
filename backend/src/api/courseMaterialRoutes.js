const express = require('express');
const router = express.Router();
const CourseMaterial = require('../models/CourseMaterial'); // Assuming CourseMaterial model path
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST api/coursematerials
// @desc    Upload a new course material
// @access  Private (Teacher or Admin only)
router.post('/', protect, authorizeRoles('Teacher', 'Admin'), async (req, res) => {
  try {
    const { course, title, fileUrl } = req.body;
    const courseMaterial = new CourseMaterial({ course, title, fileUrl });
    await courseMaterial.save();
    res.status(201).json(courseMaterial);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET api/coursematerials
// @desc    Get all course materials (can be filtered by course)
// @access  Private (Teacher, Admin, or Student in that course)
router.get('/', protect, async (req, res) => {
  try {
    const { courseId } = req.query;
    let query = {};
    if (courseId) {
      query.course = courseId;
    }
    const courseMaterials = await CourseMaterial.find(query).populate('course', 'name');
    res.json(courseMaterials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET api/coursematerials/:id
// @desc    Get course material by ID
// @access  Private (Teacher, Admin, or Student in that course)
router.get('/:id', protect, async (req, res) => {
  try {
    const courseMaterial = await CourseMaterial.findById(req.params.id).populate('course', 'name');
    if (!courseMaterial) return res.status(404).json({ message: 'Course material not found' });
    res.json(courseMaterial);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT api/coursematerials/:id
// @desc    Update course material
// @access  Private (Teacher or Admin only)
router.put('/:id', protect, authorizeRoles('Teacher', 'Admin'), async (req, res) => {
  try {
    const courseMaterial = await CourseMaterial.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!courseMaterial) return res.status(404).json({ message: 'Course material not found' });
    res.json(courseMaterial);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE api/coursematerials/:id
// @desc    Delete course material
// @access  Private (Teacher or Admin only)
router.delete('/:id', protect, authorizeRoles('Teacher', 'Admin'), async (req, res) => {
  try {
    const courseMaterial = await CourseMaterial.findByIdAndDelete(req.params.id);
    if (!courseMaterial) return res.status(404).json({ message: 'Course material not found' });
    res.json({ message: 'Course material removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
