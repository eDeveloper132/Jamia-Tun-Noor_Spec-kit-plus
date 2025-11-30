const Course = require('../models/Course');
const Department = require('../models/Department');
const User = require('../models/User');

// Get all courses
const getAllCourses = async () => {
  return await Course.find().populate('department').populate('teacher', 'name email');
};

// Get course by ID
const getCourseById = async (id) => {
  return await Course.findById(id).populate('department').populate('teacher', 'name email');
};

// Create a new course
const createCourse = async ({ name, description, departmentId, teacherId }) => {
  const department = await Department.findById(departmentId);
  if (!department) {
    throw new Error('Department not found');
  }

  const teacher = await User.findById(teacherId);
  if (!teacher) {
    throw new Error('Teacher not found');
  }

  const course = new Course({ name, description, department: departmentId, teacher: teacherId });
  await course.save();
  return course.populate('department').populate('teacher', 'name email');
};

// Update course
const updateCourse = async (id, { name, description, departmentId, teacherId }) => {
  const updates = { name, description };

  if (departmentId) {
    const department = await Department.findById(departmentId);
    if (!department) {
      throw new Error('Department not found');
    }
    updates.department = departmentId;
  }

  if (teacherId) {
    const teacher = await User.findById(teacherId);
    if (!teacher) {
      throw new Error('Teacher not found');
    }
    updates.teacher = teacherId;
  }

  const course = await Course.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
  if (!course) {
    throw new Error('Course not found');
  }
  return course.populate('department').populate('teacher', 'name email');
};

// Delete course
const deleteCourse = async (id) => {
  const course = await Course.findByIdAndDelete(id);
  if (!course) {
    throw new Error('Course not found');
  }
  return { message: 'Course removed' };
};

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
};
