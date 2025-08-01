import React from 'react';

const QuestionCard = ({ question }) => {
  return (
    <div className="border p-4 rounded shadow-sm bg-white mb-4">
      <p className="font-semibold mb-2">{question.text}</p>
      <ul className="list-disc ml-6">
        {question.options.map((opt, idx) => (
          <li key={idx}>{opt}</li>
        ))}
      </ul>
      <p className="text-sm text-gray-500 mt-2">Correct: {question.correctAnswer}</p>
      <p className="text-xs text-gray-400">Subject: {question.subject} | Difficulty: {question.difficulty}</p>
    </div>
  );
};

export default QuestionCard;
