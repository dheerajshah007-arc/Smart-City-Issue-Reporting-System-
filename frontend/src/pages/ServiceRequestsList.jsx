import { useEffect, useState } from 'react';
import { getAllServiceRequestsApi } from '../api/serviceRequest.api';

const ServiceRequestsList = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllServiceRequestsApi()
      .then(setRequests)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading service requests...</p>;

  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>User</th>
          <th>Request</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {requests.map((r) => (
          <tr key={r.id}>
            <td>{r.id}</td>
            <td>{r.user?.name}</td>
            <td>{r.request_type}</td>
            <td>{r.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ServiceRequestsList;
