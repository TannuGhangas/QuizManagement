import React from 'react';
import { Routes, Route } from 'react-router-dom';
import StudentLayout from '../layouts/StudentLayout';

import StudentDashboard from '../pages/student/StudentDashboard';
import AttemptQuiz from '../pages/student/AttemptQuiz';
import ViewResult from '../pages/student/ViewResult';

const StudentRoutes = () => {
  return (
    <Routes>
      <Route
        path="/student/*"
        element={
          <StudentLayout>
            <Routes>
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="attempt-quiz" element={<AttemptQuiz />} />
              <Route path="view-result" element={<ViewResult />} />
            </Routes>
          </StudentLayout>
        }
      />
    </Routes>
  );
};

export default StudentRoutes;
