import api from './axios';

/* CREATE complaint (Citizen) */
export const createComplaintApi = async (data) => {
  const response = await api.post('/complaints', data);
  return response.data;
};

/* GET all complaints (Admin / Department) */
export const getAllComplaintsApi = async () => {
  const response = await api.get('/complaints');
  return response.data;
};

/* UPDATE complaint status (Department) */
export const updateComplaintStatusApi = async (id, data) => {
  const response = await api.put(`/complaints/${id}/status`, data);
  return response.data;
};

/* GET complaint history (Citizen / Admin / Department) */
export const getComplaintHistoryApi = async (complaintId) => {
  const response = await api.get(`/complaint-updates/${complaintId}`);
  return response.data;
};
