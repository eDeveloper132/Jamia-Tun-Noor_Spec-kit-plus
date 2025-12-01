import React from 'react';
import Layout from '../../components/Layout'; // Adjust path as needed

const StudentGradesPage = () => {
  return (
    <Layout title="My Grades">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">My Grades (Student)</h1>
        <p className="text-gray-600">This is a placeholder for the Student Grades Viewing UI.</p>
        {/* Grades listing will go here */}
      </div>
    </Layout>
  );
};

export default StudentGradesPage;