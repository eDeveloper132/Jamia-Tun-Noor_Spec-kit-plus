const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const courseService = require('../services/CourseService'); // Import CourseService

// @route   POST api/courses
// @desc    Create a new course
// @access  Private (Admin only)
router.post('/', protect, authorizeRoles('Admin'), async (req, res) => {
  try {
    const course = await courseService.createCourse(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET api/courses
// @desc    Get all courses
// @access  Public
router.get('/', async (req, res) => {
  try {
    const courses = await courseService.getAllCourses();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET api/courses/:id
// @desc    Get course by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const course = await courseService.getCourseById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT api/courses/:id
// @desc    Update course
// @access  Private (Admin only)
router.put('/:id', protect, authorizeRoles('Admin'), async (req, res) => {
  try {
    const course = await courseService.updateCourse(req.params.id, req.body);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE api/courses/:id
// @desc    Delete course
// @access  Private (Admin only)
router.delete('/:id', protect, authorizeRoles('Admin'), async (req, res) => {
  try {
    await courseService.deleteCourse(req.params.id);
    res.json({ message: 'Course removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
