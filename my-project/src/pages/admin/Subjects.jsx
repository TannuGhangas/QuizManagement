import React, { useState } from 'react';

export default function Subjects() {
  const [subjectName, setSubjectName] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleAddOrUpdate = () => {
    if (!subjectName.trim()) return;

    if (editIndex !== null) {
      const updated = [...subjects];
      updated[editIndex] = subjectName;
      setSubjects(updated);
      setEditIndex(null);
    } else {
      setSubjects([...subjects, subjectName]);
    }

    setSubjectName('');
  };

  const handleEdit = (index) => {
    setSubjectName(subjects[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updated = subjects.filter((_, i) => i !== index);
    setSubjects(updated);
  };

  return (
    <div className="p-8 bg-white shadow-lg rounded-lg max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6 text-center">📘 Manage Subjects</h1>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Enter Subject"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
          className="border border-gray-300 px-4 py-2 rounded-md w-full sm:w-1/2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleAddOrUpdate}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow-md transition duration-200"
        >
          {editIndex !== null ? 'Update ✏️' : 'Add ➕'}
        </button>
      </div>

      {subjects.length === 0 ? (
        <p className="text-center text-gray-500">No subjects added yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto border border-gray-200 shadow-md rounded-lg overflow-hidden">
            <thead className="bg-blue-100 text-blue-800">
              <tr>
                <th className="border px-4 py-2">#</th>
                <th className="border px-4 py-2">Subject</th>
                <th className="border px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {subjects.map((subj, i) => (
                <tr key={i} className="hover:bg-gray-50 transition">
                  <td className="border px-4 py-2">{i + 1}</td>
                  <td className="border px-4 py-2 font-medium">{subj}</td>
                  <td className="border px-4 py-2 space-x-2">
                    <button
                      onClick={() => handleEdit(i)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(i)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
