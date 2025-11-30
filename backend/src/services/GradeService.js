const Grade = require('../models/Grade');
const Enrollment = require('../models/Enrollment');

// Assign a grade to an enrollment
const assignGrade = async ({ enrollmentId, gradeValue }) => {
  const enrollment = await Enrollment.findById(enrollmentId);
  if (!enrollment) {
    throw new Error('Enrollment not found');
  }

  const newGrade = new Grade({ enrollment: enrollmentId, grade: gradeValue });
  await newGrade.save();
  return newGrade;
};

// Update a grade
const updateGrade = async (id, { gradeValue }) => {
  const grade = await Grade.findByIdAndUpdate(id, { grade: gradeValue }, { new: true, runValidators: true });
  if (!grade) {
    throw new Error('Grade not found');
  }
  return grade;
};

// Get all grades (can be filtered)
const getAllGrades = async ({ enrollmentId, studentId, courseId }) => {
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

  return await Grade.find(query)
    .populate({
      path: 'enrollment',
      populate: [
        { path: 'student', select: 'name email' },
        { path: 'course', select: 'name' }
      ]
    });
};

// Get grade by ID
const getGradeById = async (id) => {
  return await Grade.findById(id)
    .populate({
      path: 'enrollment',
      populate: [
        { path: 'student', select: 'name email' },
        { path: 'course', select: 'name' }
      ]
    });
};

// Delete a grade
const deleteGrade = async (id) => {
  const grade = await Grade.findByIdAndDelete(id);
  if (!grade) {
    throw new Error('Grade not found');
  }
  return { message: 'Grade removed' };
};

module.exports = {
  assignGrade,
  updateGrade,
  getAllGrades,
  getGradeById,
  deleteGrade,
};
