const CourseMaterial = require('../models/CourseMaterial');
const Course = require('../models/Course');

// Upload a new course material
const uploadCourseMaterial = async ({ courseId, title, fileUrl }) => {
  const course = await Course.findById(courseId);
  if (!course) {
    throw new Error('Course not found');
  }

  const courseMaterial = new CourseMaterial({ course: courseId, title, fileUrl });
  await courseMaterial.save();
  return courseMaterial;
};

// Get all course materials (can be filtered by course)
const getAllCourseMaterials = async (courseId) => {
  let query = {};
  if (courseId) {
    query.course = courseId;
  }
  return await CourseMaterial.find(query).populate('course', 'name');
};

// Get course material by ID
const getCourseMaterialById = async (id) => {
  return await CourseMaterial.findById(id).populate('course', 'name');
};

// Update course material
const updateCourseMaterial = async (id, { title, fileUrl }) => {
  const courseMaterial = await CourseMaterial.findByIdAndUpdate(id, { title, fileUrl }, { new: true, runValidators: true });
  if (!courseMaterial) {
    throw new Error('Course material not found');
  }
  return courseMaterial;
};

// Delete course material
const deleteCourseMaterial = async (id) => {
  const courseMaterial = await CourseMaterial.findByIdAndDelete(id);
  if (!courseMaterial) {
    throw new Error('Course material not found');
  }
  return { message: 'Course material removed' };
};

module.exports = {
  uploadCourseMaterial,
  getAllCourseMaterials,
  getCourseMaterialById,
  updateCourseMaterial,
  deleteCourseMaterial,
};
