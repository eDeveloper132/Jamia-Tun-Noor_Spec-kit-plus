import React from 'react';
import Layout from '../../components/Layout'; // Adjust path as needed

const TeacherDashboardPage = () => {
  return (
    <Layout title="Teacher Dashboard">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Teacher Dashboard</h1>
        <p className="text-gray-600">This is a placeholder for the Teacher Dashboard UI.</p>
        {/* List of assigned courses will go here */}
      </div>
    </Layout>
  );
};

export default TeacherDashboardPage;
