import React, { useState } from 'react';
import InputField from '../../components/InputField';
import Button from '../../components/Button';

const CreateQuestion = () => {
  const [questionData, setQuestionData] = useState({
    text: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    subject: '',
    difficulty: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setQuestionData({ ...questionData, [name]: value });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...questionData.options];
    newOptions[index] = value;
    setQuestionData({ ...questionData, options: newOptions });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Question Submitted:', questionData);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-10">
      <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">Create New Question</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <InputField
          label="Question Text"
          name="text"
          value={questionData.text}
          onChange={handleChange}
          placeholder="Enter your question here"
        />

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Options</label>
          {questionData.options.map((opt, idx) => (
            <input
              key={idx}
              type="text"
              value={opt}
              onChange={(e) => handleOptionChange(idx, e.target.value)}
              placeholder={`Option ${idx + 1}`}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-3"
            />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="Correct Answer"
            name="correctAnswer"
            value={questionData.correctAnswer}
            onChange={handleChange}
            placeholder="Enter correct answer"
          />
          <InputField
            label="Subject"
            name="subject"
            value={questionData.subject}
            onChange={handleChange}
            placeholder="e.g., Math, Science"
          />
        </div>

        <InputField
          label="Difficulty"
          name="difficulty"
          value={questionData.difficulty}
          onChange={handleChange}
          placeholder="e.g., Easy, Medium, Hard"
        />

        <Button type="submit">📩 Submit Question</Button>
      </form>
    </div>
  );
};

export default CreateQuestion;
