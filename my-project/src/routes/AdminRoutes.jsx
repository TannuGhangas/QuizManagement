import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';

import AdminDashboard from '../pages/admin/AdminDashboard';
import Subjects from '../pages/admin/Subjects';
import CreateQuestion from '../pages/admin/CreateQuestion';
import CreateQuiz from '../pages/admin/CreateQuiz';
import ViewResults from '../pages/admin/ViewResults';

const AdminRoutes = () => {
  return (
    <Routes>
      <Route
        path="/admin/*"
        element={
          <AdminLayout>
            <Routes>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="subjects" element={<Subjects />} />
              <Route path="create-question" element={<CreateQuestion />} />
              <Route path="create-quiz" element={<CreateQuiz />} />
              <Route path="results" element={<ViewResults />} />
            </Routes>
          </AdminLayout>
        }
      />
    </Routes>
  );
};

export default AdminRoutes;
