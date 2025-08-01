import axios from './axiosInstance';

export const getAllQuizzes = () => axios.get('/quizzes');

export const createQuiz = (quizData) => axios.post('/quizzes', quizData);

export const getQuizById = (id) => axios.get(`/quizzes/${id}`);
