import React from 'react';

const QuizCard = ({ quiz, onClick }) => {
  return (
    <div className="border p-4 rounded shadow-md bg-white cursor-pointer hover:bg-gray-50" onClick={onClick}>
      <h3 className="text-lg font-bold">{quiz.title}</h3>
      <p>Subject: {quiz.subject}</p>
      <p>Total Marks: {quiz.totalMarks}</p>
      <p>Duration: {quiz.duration} mins</p>
      <p className="text-sm text-gray-400">Scheduled: {quiz.schedule}</p>
    </div>
  );
};

export default QuizCard;
