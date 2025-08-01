import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ role }) => {
  return (
    <div className="w-64 bg-gray-100 h-screen p-4 shadow">
      <h2 className="text-lg font-semibold mb-4">{role} Dashboard</h2>
      <ul className="space-y-2">
        {role === "Admin" && (
          <>
            <li><Link to="/admin/dashboard">Dashboard</Link></li>
            <li><Link to="/admin/subjects">Subjects</Link></li>
            <li><Link to="/admin/create-question">Create Questions</Link></li>
            <li><Link to="/admin/create-quiz">Create Quiz</Link></li>
            <li><Link to="/admin/results">Results</Link></li>
          </>
        )}
        {role === "Student" && (
          <>
            <li><Link to="/student/dashboard">Dashboard</Link></li>
            <li><Link to="/student/attempt-quiz">Attempt Quiz</Link></li>
            <li><Link to="/student/view-result">View Results</Link></li>
          </>
        )}
      </ul>
    </div>
  );
};

export default Sidebar;
