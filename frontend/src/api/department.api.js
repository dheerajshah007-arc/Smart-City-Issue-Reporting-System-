import api from './axios';

/* GET all departments */
export const getDepartmentsApi = async () => {
  const response = await api.get('/departments');
  return response.data;
};
