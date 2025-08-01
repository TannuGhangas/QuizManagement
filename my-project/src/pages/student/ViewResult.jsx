import React, { useEffect, useState } from 'react';

const ViewResult = () => {
  const [result, setResult] = useState(null);

  useEffect(() => {
    // Fetch student's result using quiz and student details
    // For now, dummy data is used.
    setResult({
      quiz: 'Science Quiz',
      score: 80,
      totalMarks: 100,
      timeTaken: '18 minutes',
      details: [
        { question: 'What is H2O?', answer: 'Water', correct: true },
        { question: 'What is the boiling point of water?', answer: '100°C', correct: true },
      ],
    });
  }, []);

  if (!result) return <p className="text-center text-lg mt-10">Loading your results...</p>;

  return (
    <>
      {/* Sticky Navbar */}
      <div className="bg-blue-600 text-white px-6 py-4 sticky top-0 z-50 shadow-md">
        <h1 className="text-xl font-semibold">Student Portal</h1>
      </div>

      {/* Main Result Content */}
      <div className="max-w-4xl mx-auto p-6 mt-4 bg-white shadow-lg rounded-lg">
        <h2 className="text-2xl font-bold mb-4 text-blue-700">Your Quiz Result</h2>
        <div className="mb-6 space-y-2">
          <p><span className="font-medium text-gray-700">Quiz:</span> {result.quiz}</p>
          <p><span className="font-medium text-gray-700">Score:</span> {result.score} / {result.totalMarks}</p>
          <p><span className="font-medium text-gray-700">Time Taken:</span> {result.timeTaken}</p>
        </div>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">Question-wise Details</h3>
        <ul className="space-y-3">
          {result.details.map((d, idx) => (
            <li
              key={idx}
              className={`p-4 rounded-lg ${
                d.correct ? 'bg-green-100 border-l-4 border-green-500' : 'bg-red-100 border-l-4 border-red-500'
              }`}
            >
              <p className="font-medium text-gray-700">{d.question}</p>
              <p className="text-sm text-gray-600">
                Your Answer: <span className="font-semibold">{d.answer}</span>{' '}
                <span className={d.correct ? 'text-green-600' : 'text-red-600'}>
                  ({d.correct ? 'Correct' : 'Incorrect'})
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default ViewResult;
