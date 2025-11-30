const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment'); // Assuming Enrollment model path
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST api/enrollments
// @desc    Enroll a student in a course
// @access  Private (Student only or Admin)
router.post('/', protect, authorizeRoles('Student', 'Admin'), async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    // Ensure studentId matches the authenticated user's ID if not Admin
    if (req.user.role.name === 'Student' && req.user._id.toString() !== studentId) {
      return res.status(403).json({ message: 'Not authorized to enroll other students' });
    }

    const enrollment = new Enrollment({ student: studentId, course: courseId });
    await enrollment.save();
    res.status(201).json(enrollment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET api/enrollments
// @desc    Get all enrollments (can be filtered by student or course)
// @access  Private (Admin, Teacher, or Student for their own enrollments)
router.get('/', protect, async (req, res) => {
  try {
    const { studentId, courseId } = req.query;
    let query = {};

    if (studentId) {
      query.student = studentId;
    }
    if (courseId) {
      query.course = courseId;
    }

    // Students can only see their own enrollments
    if (req.user.role.name === 'Student' && req.user._id.toString() !== studentId) {
      return res.status(403).json({ message: 'Not authorized to view other students enrollments' });
    }

    const enrollments = await Enrollment.find(query)
      .populate('student', 'name email')
      .populate('course', 'name');
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET api/enrollments/:id
// @desc    Get enrollment by ID
// @access  Private (Admin, Teacher, or Student for their own enrollment)
router.get('/:id', protect, async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id)
      .populate('student', 'name email')
      .populate('course', 'name');
    if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });

    // Students can only see their own enrollment
    if (req.user.role.name === 'Student' && enrollment.student._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view this enrollment' });
    }

    res.json(enrollment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE api/enrollments/:id
// @desc    Delete an enrollment
// @access  Private (Admin or Teacher only)
router.delete('/:id', protect, authorizeRoles('Admin', 'Teacher'), async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndDelete(req.params.id);
    if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });
    res.json({ message: 'Enrollment removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
