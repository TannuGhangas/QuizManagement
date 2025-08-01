import axios from './axiosInstance';

export const getQuestionsBySubject = (subject) =>
  axios.get(`/questions?subject=${subject}`);

export const createQuestion = (data) => axios.post('/questions', data);
