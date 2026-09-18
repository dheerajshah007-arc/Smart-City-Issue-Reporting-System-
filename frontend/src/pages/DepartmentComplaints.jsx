import { useEffect, useState } from 'react';
import {
  getAllComplaintsApi,
  updateComplaintStatusApi
} from '../api/complaint.api';
import { getCurrentUser } from '../auth/auth.utils';

const DepartmentComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const user = getCurrentUser();

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    const data = await getAllComplaintsApi();
    setComplaints(data);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateComplaintStatusApi(id, {
        status: newStatus,
        updated_by: user.id
      });
      fetchComplaints(); // refresh list
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div>
      <h2>Department Complaints</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Category</th>
            <th>Description</th>
            <th>Status</th>
            <th>Update Status</th>
          </tr>
        </thead>

        <tbody>
          {complaints.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.category}</td>
              <td>{c.description}</td>
              <td>{c.status}</td>
              <td>
                <select
                  value={c.status}
                  onChange={(e) =>
                    handleStatusChange(c.id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DepartmentComplaints;
