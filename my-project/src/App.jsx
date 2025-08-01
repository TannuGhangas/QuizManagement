import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';


// Home & Auth
import Home from './pages/home/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import CreateQuestion from './pages/admin/CreateQuestion';
import CreateQuiz from './pages/admin/CreateQuiz';
import Subjects from './pages/admin/Subjects';
import ViewResults from './pages/admin/ViewResults';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import AttemptQuiz from './pages/student/AttemptQuiz';
import ViewResult from './pages/student/ViewResult';

export default function App() {
  return (
    <Router>
      <div>
      <nav className="bg-gradient-to-r from-blue-50 to-purple-100 shadow-lg border-b border-blue-200 px-6 py-4 sticky top-0 z-50">
  <ul className="flex flex-wrap justify-center gap-6 text-base font-semibold text-gray-700 tracking-wide">
    <li><Link to="/" className="hover:text-blue-700 transition-colors duration-200">Home</Link></li>
    <li><Link to="/login" className="hover:text-blue-700 transition-colors duration-200">Login</Link></li>
    <li><Link to="/register" className="hover:text-blue-700 transition-colors duration-200">Register</Link></li>
    <li><Link to="/admin/dashboard" className="hover:text-blue-700 transition-colors duration-200">Admin Dashboard</Link></li>
    <li><Link to="/admin/create-question" className="hover:text-blue-700 transition-colors duration-200">Create Question</Link></li>
    <li><Link to="/admin/create-quiz" className="hover:text-blue-700 transition-colors duration-200">Create Quiz</Link></li>
    <li><Link to="/admin/view-results" className="hover:text-blue-700 transition-colors duration-200">View Results</Link></li>
    <li><Link to="/admin/subjects" className="hover:text-blue-700 transition-colors duration-200">Subjects</Link></li>
    <li><Link to="/student/dashboard" className="hover:text-blue-700 transition-colors duration-200">Student Dashboard</Link></li>
    <li><Link to="/student/attempt-quiz" className="hover:text-blue-700 transition-colors duration-200">Attempt Quiz</Link></li>
    <li><Link to="/student/view-result" className="hover:text-blue-700 transition-colors duration-200">View Result</Link></li>
  </ul>
</nav>


        <Routes>
          {/* Home & Auth */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin Pages */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/create-question" element={<CreateQuestion />} />
          <Route path="/admin/create-quiz" element={<CreateQuiz />} />
          <Route path="/admin/subjects" element={<Subjects />} />
          <Route path="/admin/view-results" element={<ViewResults />} />

          {/* Student Pages */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/attempt-quiz" element={<AttemptQuiz />} />
          <Route path="/student/view-result" element={<ViewResult />} />
        </Routes>
      </div>
    </Router>
  );
}
