import { useEffect, useState } from 'react';
import { getAllComplaintsApi } from '../api/complaint.api';
import ComplaintHistory from '../components/ComplaintHistory';

const ComplaintsList = () => {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const data = await getAllComplaintsApi();
        setComplaints(data);
      // eslint-disable-next-line no-unused-vars
      } catch (err) {
        setError('Failed to load complaints');
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  if (loading) {
    return <p className="text-center mt-3">Loading complaints...</p>;
  }

  if (error) {
    return <p className="text-danger text-center mt-3">{error}</p>;
  }

  return (
    <div className="container">
      <h2 className="mb-3">Complaints</h2>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Category</th>
            <th>Status</th>
            <th>History</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.category}</td>
              <td>
                <span
                  className={`badge ${
                    c.status === 'Pending'
                      ? 'bg-warning'
                      : c.status === 'In Progress'
                      ? 'bg-info'
                      : 'bg-success'
                  }`}
                >
                  {c.status}
                </span>
              </td>
              <td>
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => setSelectedComplaint(c.id)}
                >
                  View History
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Complaint History Section */}
      {selectedComplaint && (
        <div className="mt-4">
          <h4>Complaint History (ID: {selectedComplaint})</h4>
          <ComplaintHistory complaintId={selectedComplaint} />
        </div>
      )}
    </div>
  );
};

export default ComplaintsList;
