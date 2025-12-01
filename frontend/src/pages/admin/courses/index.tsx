import React from 'react';
import Layout from '../../../../components/Layout'; // Adjust path as needed

const CourseManagementPage = () => {
  return (
    <Layout title="Course Management">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Course Management (Admin)</h1>
        <p className="text-gray-600">This is a placeholder for the Administrator Course Management UI.</p>
        {/* Course listing, add/edit/delete forms will go here */}
      </div>
    </Layout>
  );
};

export default CourseManagementPage;
