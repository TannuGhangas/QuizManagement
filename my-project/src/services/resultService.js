import axios from './axiosInstance';

export const submitQuizResult = (resultData) => axios.post('/results', resultData);

export const getResultByStudent = (studentId) => axios.get(`/results/student/${studentId}`);

export const getAllResults = () => axios.get('/results');
