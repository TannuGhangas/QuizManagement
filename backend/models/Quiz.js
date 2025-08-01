import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema({
  title: String,
  questions: [
    {
      text: String,
      options: [String],
      correctAnswer: String,
    }
  ],
});

export default mongoose.model('Quiz', quizSchema);
