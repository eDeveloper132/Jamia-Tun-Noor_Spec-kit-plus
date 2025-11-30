const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env' }); // Load environment variables from .env file

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

// TODO: Implement comprehensive database query and indexing optimization after initial development.
// This includes reviewing query performance, adding appropriate indexes, and potentially using
// aggregation pipelines more efficiently.

module.exports = connectDB;
