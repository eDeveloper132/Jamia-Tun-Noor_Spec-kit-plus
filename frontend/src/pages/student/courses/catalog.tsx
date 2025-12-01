import React from 'react';
import Layout from '../../../components/Layout'; // Adjust path as needed

const StudentCourseCatalogPage = () => {
  return (
    <Layout title="Course Catalog">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Course Catalog (Student)</h1>
        <p className="text-gray-600">This is a placeholder for the Student Course Catalog and Enrollment UI.</p>
        {/* Course listing and enrollment buttons will go here */}
      </div>
    </Layout>
  );
};

export default StudentCourseCatalogPage;