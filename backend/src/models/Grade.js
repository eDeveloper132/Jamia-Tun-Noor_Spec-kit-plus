const mongoose = require('mongoose');

const GradeSchema = new mongoose.Schema({
  enrollment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Enrollment',
    required: true,
  },
  grade: {
    type: String, // Could be letter grade like 'A', 'B', etc. or numeric like 85
    required: true,
  },
  dateAssigned: {
    type: Date,
    default: Date.now,
  },
  // Optional: Additional details about the grade
  feedback: {
    type: String,
    required: false,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Usually a teacher/admin who assigned the grade
    required: true,
  }
});

module.exports = mongoose.model('Grade', GradeSchema);