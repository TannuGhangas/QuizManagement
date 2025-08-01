import React, { useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
  useEffect(() => {
    axios.get("http://localhost:5000/api/quizzes/all")
      .then(res => console.log(res.data))
      .catch(err => console.error("Error fetching quizzes:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md p-4 flex justify-between items-center">
        <h2 className="text-xl font-bold text-blue-600">Quiz Portal</h2>
        <ul className="flex space-x-6 text-gray-700 font-medium">
          <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
          <li><Link to="/quizzes" className="hover:text-blue-600">Quizzes</Link></li>
          <li><Link to="/results" className="hover:text-blue-600">Results</Link></li>
          <li><Link to="/login" className="hover:text-red-500">Logout</Link></li>
        </ul>
      </nav>

      {/* Main Content */}
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-4 text-gray-800">Student Dashboard</h1>
        <p className="text-gray-600 mb-6 text-lg">
          Welcome! You can view available quizzes and your past results.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Linked Cards only */}
          <Link to="/quizzes">
            <div className="bg-white rounded-xl shadow-md p-6 border hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">Your Quizzes</h3>
              <p className="text-gray-500">Start or resume available quizzes.</p>
            </div>
          </Link>

          <Link to="/results">
            <div className="bg-white rounded-xl shadow-md p-6 border hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">Your Results</h3>
              <p className="text-gray-500">Check your scores and progress.</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
