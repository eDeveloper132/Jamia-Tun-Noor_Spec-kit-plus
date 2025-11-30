const express = require('express');
const router = express.Router();
const Grade = require('../models/Grade'); // Assuming Grade model path
const Enrollment = require('../models/Enrollment'); // Assuming Enrollment model path
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST api/grades
// @desc    Assign a grade to an enrollment
// @access  Private (Teacher or Admin only)
router.post('/', protect, authorizeRoles('Teacher', 'Admin'), async (req, res) => {
  try {
    const { enrollment, grade } = req.body;

    const existingEnrollment = await Enrollment.findById(enrollment);
    if (!existingEnrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    const newGrade = new Grade({ enrollment, grade });
    await newGrade.save();
    res.status(201).json(newGrade);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET api/grades
// @desc    Get all grades (can be filtered by enrollment, student or course)
// @access  Private (Teacher, Admin, or Student for their own grades)
router.get('/', protect, async (req, res) => {
  try {
    const { enrollmentId, studentId, courseId } = req.query;
    let query = {};

    if (enrollmentId) {
      query.enrollment = enrollmentId;
    } else if (studentId) {
      const enrollments = await Enrollment.find({ student: studentId });
      const enrollmentIds = enrollments.map(e => e._id);
      query.enrollment = { $in: enrollmentIds };
    } else if (courseId) {
      const enrollments = await Enrollment.find({ course: courseId });
      const enrollmentIds = enrollments.map(e => e._id);
      query.enrollment = { $in: enrollmentIds };
    }

    // Students can only see their own grades
    if (req.user.role.name === 'Student' && req.user._id.toString() !== studentId) {
      return res.status(403).json({ message: 'Not authorized to view these grades' });
    }

    const grades = await Grade.find(query)
      .populate({
        path: 'enrollment',
        populate: [
          { path: 'student', select: 'name email' },
          { path: 'course', select: 'name' }
        ]
      });
    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET api/grades/:id
// @desc    Get grade by ID
// @access  Private (Teacher, Admin, or Student for their own grade)
router.get('/:id', protect, async (req, res) => {
  try {
    const grade = await Grade.findById(req.params.id)
      .populate({
        path: 'enrollment',
        populate: [
          { path: 'student', select: 'name email' },
          { path: 'course', select: 'name' }
        ]
      });
    if (!grade) return res.status(404).json({ message: 'Grade not found' });

    // Students can only see their own grade
    if (req.user.role.name === 'Student' && grade.enrollment.student._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view this grade' });
    }

    res.json(grade);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT api/grades/:id
// @desc    Update a grade
// @access  Private (Teacher or Admin only)
router.put('/:id', protect, authorizeRoles('Teacher', 'Admin'), async (req, res) => {
  try {
    const grade = await Grade.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!grade) return res.status(404).json({ message: 'Grade not found' });
    res.json(grade);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE api/grades/:id
// @desc    Delete a grade
// @access  Private (Teacher or Admin only)
router.delete('/:id', protect, authorizeRoles('Teacher', 'Admin'), async (req, res) => {
  try {
    const grade = await Grade.findByIdAndDelete(req.params.id);
    if (!grade) return res.status(404).json({ message: 'Grade not found' });
    res.json({ message: 'Grade removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
