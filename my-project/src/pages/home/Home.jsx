import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-100 to-purple-200 px-4">
      <div className="text-center max-w-xl bg-white shadow-xl rounded-3xl p-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-600 mb-6">
          Welcome to the Quiz App!
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          Test your knowledge, improve your skills, and have fun while learning.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-xl transition duration-300"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-white border border-blue-600 hover:bg-blue-50 text-blue-600 font-medium py-2 px-6 rounded-xl transition duration-300"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
