const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const User = require('../models/User');

// Get all enrollments
const getAllEnrollments = async () => {
  return await Enrollment.find().populate('student', 'name email').populate('course', 'name');
};

// Get enrollment by ID
const getEnrollmentById = async (id) => {
  return await Enrollment.findById(id).populate('student', 'name email').populate('course', 'name');
};

// Get enrollments by course
const getEnrollmentsByCourse = async (courseId) => {
  return await Enrollment.find({ course: courseId }).populate('student', 'name email').populate('course', 'name');
};

// Get enrollments by student
const getEnrollmentsByStudent = async (studentId) => {
  return await Enrollment.find({ student: studentId }).populate('student', 'name email').populate('course', 'name');
};

// Create an enrollment
const createEnrollment = async ({ studentId, courseId }) => {
  const student = await User.findById(studentId);
  if (!student) {
    throw new Error('Student not found');
  }

  const course = await Course.findById(courseId);
  if (!course) {
    throw new Error('Course not found');
  }

  const existingEnrollment = await Enrollment.findOne({ student: studentId, course: courseId });
  if (existingEnrollment) {
    throw new Error('Student already enrolled in this course');
  }

  const enrollment = new Enrollment({ student: studentId, course: courseId });
  await enrollment.save();
  return enrollment.populate('student', 'name email').populate('course', 'name');
};

// Delete an enrollment
const deleteEnrollment = async (id) => {
  const enrollment = await Enrollment.findByIdAndDelete(id);
  if (!enrollment) {
    throw new Error('Enrollment not found');
  }
  return { message: 'Enrollment removed' };
};


module.exports = {
  getAllEnrollments,
  getEnrollmentById,
  getEnrollmentsByCourse,
  getEnrollmentsByStudent,
  createEnrollment,
  deleteEnrollment,
};
