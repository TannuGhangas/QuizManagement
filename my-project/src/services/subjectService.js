import axios from './axiosInstance';

export const getSubjects = () => axios.get('/subjects');

export const createSubject = (subject) => axios.post('/subjects', subject);

export const deleteSubject = (id) => axios.delete(`/subjects/${id}`);
