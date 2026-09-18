import api from './axios';

/* CREATE service request */
export const createServiceRequestApi = async (data) => {
  const response = await api.post('/service-requests', data);
  return response.data;
};

/* GET all service requests */
export const getAllServiceRequestsApi = async () => {
  const response = await api.get('/service-requests');
  return response.data;
};

/* UPDATE service request status */
export const updateServiceRequestStatusApi = async (id, data) => {
  const response = await api.put(`/service-requests/${id}/status`, data);
  return response.data;
};
