import React, { useState } from 'react';
import Button from '../../components/Button';

const AttemptQuiz = () => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const questions = [
    {
      id: 1,
      text: 'What is the capital of France?',
      options: ['Paris', 'Berlin', 'Rome', 'Madrid'],
    },
    {
      id: 2,
      text: 'Which planet is known as the Red Planet?',
      options: ['Earth', 'Mars', 'Venus', 'Jupiter'],
    },
  ];

  const [selectedOption, setSelectedOption] = useState('');

  const handleNext = () => {
    setSelectedOption('');
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      console.log('Quiz finished');
    }
  };

  const currentQuestion = questions[questionIndex];

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">📝 Attempt Quiz</h2>

      <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 mb-6">
        <p className="text-lg font-medium text-gray-800 mb-4">
          {questionIndex + 1}. {currentQuestion.text}
        </p>

        <ul className="space-y-3">
          {currentQuestion.options.map((opt, idx) => (
            <li key={idx}>
              <label className="flex items-center gap-3 cursor-pointer text-gray-700 hover:text-blue-600">
                <input
                  type="radio"
                  name="option"
                  value={opt}
                  checked={selectedOption === opt}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="accent-blue-500"
                />
                <span>{opt}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleNext}>
          {questionIndex < questions.length - 1 ? 'Next →' : 'Submit Quiz'}
        </Button>
      </div>
    </div>
  );
};

export default AttemptQuiz;
