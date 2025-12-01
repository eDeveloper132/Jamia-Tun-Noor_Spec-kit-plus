import React from 'react';
import { useRouter } from 'next/router';
import Layout from '../../../../components/Layout'; // Adjust path as needed

const StudentCourseMaterialsPage = () => {
  const router = useRouter();
  const { id } = router.query; // 'id' will be the course ID

  return (
    <Layout title={`Course Materials (Student) for Course ID: ${id}`}>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Course Materials (Student) for Course ID: {id}</h1>
        <p className="text-gray-600">This is a placeholder for the Student Course Material Viewing UI.</p>
        {/* Course materials listing will go here */}
      </div>
    </Layout>
  );
};

export default StudentCourseMaterialsPage;