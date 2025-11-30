const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config({ path: '../../.env' }); // Adjust path as needed for app.js location

// Connect to database
connectDB();

const app = express();

// Import API routes
const userRoutes = require('./api/userRoutes');
const departmentRoutes = require('./api/departmentRoutes');
const courseRoutes = require('./api/courseRoutes');
const courseMaterialRoutes = require('./api/courseMaterialRoutes');
const gradeRoutes = require('./api/gradeRoutes');
const enrollmentRoutes = require('./api/enrollmentRoutes');

// Middleware
app.use(express.json()); // Body parser for JSON requests

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/coursematerials', courseMaterialRoutes);
app.use('/api/grades', gradeRoutes);
app.use('/api/enrollments', enrollmentRoutes);

// Basic Route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Error handling middleware (must have 4 parameters and come after all other middleware/routers)
const errorHandler = require('./middleware/errorMiddleware');
app.use(errorHandler);

// TODO: Implement comprehensive security hardening:
// - Input validation (e.g., using express-validator)
// - Data sanitization (e.g., using xss-clean)
// - Protection against common web vulnerabilities (e.g., Helmet for setting security headers)
// - Rate limiting, CORS configuration, etc. in a production environment.

module.exports = app;
