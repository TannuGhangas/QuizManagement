import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-100 via-purple-100 to-pink-100 p-10">
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-3xl p-10">
        <h1 className="text-4xl font-extrabold text-purple-800 mb-6 border-b-4 border-purple-300 pb-2">
          Admin Dashboard
        </h1>
        <p className="text-lg text-gray-700 mb-8">
          Welcome, Admin! Manage your platform from the options below.
        </p>

        {/* Linked Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/admin/subjects" className="bg-purple-100 hover:bg-purple-200 transition-all rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-semibold text-purple-800">📚 Manage Subjects</h2>
            <p className="text-sm text-gray-600">Create, update, or delete subjects.</p>
          </Link>

          <Link to="/admin/quizzes" className="bg-pink-100 hover:bg-pink-200 transition-all rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-semibold text-pink-800">📝 Manage Quizzes</h2>
            <p className="text-sm text-gray-600">Add or modify quiz content.</p>
          </Link>

          <Link to="/admin/results" className="bg-blue-100 hover:bg-blue-200 transition-all rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-semibold text-blue-800">📊 View Results</h2>
            <p className="text-sm text-gray-600">Analyze student performance.</p>
          </Link>

          <Link to="/admin/users" className="bg-yellow-100 hover:bg-yellow-200 transition-all rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-semibold text-yellow-800">👥 Manage Users</h2>
            <p className="text-sm text-gray-600">View or update user profiles.</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
