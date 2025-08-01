import React, { useEffect, useState } from 'react';

const ViewResults = () => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Fetch quiz results via resultService API
    // For now, we'll use static dummy data.
    setResults([
      { id: 1, student: 'Alice', quiz: 'Math Quiz', marks: 85, time: '15m' },
      { id: 2, student: 'Bob', quiz: 'Science Quiz', marks: 90, time: '12m' },
    ]);
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-extrabold text-center text-indigo-700 mb-6">
        📊 Quiz Results
      </h2>

      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full text-sm text-gray-800">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Student</th>
              <th className="px-4 py-3 text-left">Quiz</th>
              <th className="px-4 py-3 text-left">Marks</th>
              <th className="px-4 py-3 text-left">Time Taken</th>
            </tr>
          </thead>
          <tbody>
            {results.map((res, index) => (
              <tr
                key={res.id}
                className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white hover:bg-indigo-50'}
              >
                <td className="px-4 py-3">{res.id}</td>
                <td className="px-4 py-3">{res.student}</td>
                <td className="px-4 py-3">{res.quiz}</td>
                <td className="px-4 py-3 font-semibold">{res.marks}</td>
                <td className="px-4 py-3">{res.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewResults;
