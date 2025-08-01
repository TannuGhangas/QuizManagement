import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const StudentLayout = ({ children }) => {
  return (
    <div className="flex h-screen">
      <Sidebar role="Student" />
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="p-4 overflow-y-auto bg-white flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
