const Department = require('../models/Department');

// Get all departments
const getAllDepartments = async () => {
  return await Department.find();
};

// Get department by ID
const getDepartmentById = async (id) => {
  return await Department.findById(id);
};

// Create a new department
const createDepartment = async ({ name }) => {
  let department = await Department.findOne({ name });
  if (department) {
    throw new Error('Department with this name already exists');
  }
  department = new Department({ name });
  await department.save();
  return department;
};

// Update department
const updateDepartment = async (id, { name }) => {
  const department = await Department.findByIdAndUpdate(id, { name }, { new: true, runValidators: true });
  if (!department) {
    throw new Error('Department not found');
  }
  return department;
};

// Delete department
const deleteDepartment = async (id) => {
  const department = await Department.findByIdAndDelete(id);
  if (!department) {
    throw new Error('Department not found');
  }
  return { message: 'Department removed' };
};

module.exports = {
  getAllDepartments,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartment,
};
