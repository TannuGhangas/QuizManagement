import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const AdminLayout = ({ children }) => {
  return (
    <div className="flex h-screen">
      <Sidebar role="Admin" />
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="p-4 overflow-y-auto bg-gray-50 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
