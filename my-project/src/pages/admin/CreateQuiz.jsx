import React, { useState } from 'react';
import Button from '../../components/Button';

const CreateQuiz = () => {
  const [quizData, setQuizData] = useState({
    title: '',
    subject: '',
    totalMarks: '',
    duration: '',
    schedule: '',
    questions: []
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setQuizData({ ...quizData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Quiz Submitted:', quizData);
  };

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white rounded-2xl shadow-lg">
      <h2 className="text-3xl font-semibold text-blue-700 mb-6 text-center">📝 Create New Quiz</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2">Quiz Title</label>
          <input
            type="text"
            name="title"
            value={quizData.title}
            onChange={handleChange}
            placeholder="Enter quiz title"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Subject</label>
          <input
            type="text"
            name="subject"
            value={quizData.subject}
            onChange={handleChange}
            placeholder="e.g., Math, Science"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Total Marks</label>
            <input
              type="number"
              name="totalMarks"
              value={quizData.totalMarks}
              onChange={handleChange}
              placeholder="100"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Duration (mins)</label>
            <input
              type="number"
              name="duration"
              value={quizData.duration}
              onChange={handleChange}
              placeholder="60"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Schedule Date & Time</label>
          <input
            type="datetime-local"
            name="schedule"
            value={quizData.schedule}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        {/* Optional: Add Question Bank Selector Here */}

        <div className="text-center">
          <Button type="submit" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition duration-200">
            ➕ Create Quiz
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateQuiz;
