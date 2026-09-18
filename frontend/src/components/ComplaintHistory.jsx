import { useEffect, useState } from 'react';
import { getComplaintHistoryApi } from '../api/complaint.api';

const ComplaintHistory = ({ complaintId }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getComplaintHistoryApi(complaintId);
        setHistory(data);
      } catch {
        setError('Failed to load complaint history');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [complaintId]);

  if (loading) {
    return <p className="text-center mt-2">Loading history...</p>;
  }

  if (error) {
    return <p className="text-danger text-center mt-2">{error}</p>;
  }

  if (history.length === 0) {
    return <p className="text-muted">No updates yet.</p>;
  }

  return (
    <div className="card shadow-sm mt-3">
      <div className="card-header bg-secondary text-white">
        Complaint Status History
      </div>

      <div className="card-body p-0">
        <table className="table table-sm table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>Old Status</th>
              <th>New Status</th>
              <th>Updated By</th>
              <th>Updated At</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h) => (
              <tr key={h.id}>
                <td>{h.old_status}</td>
                <td>
                  <span className={`badge ${
                    h.new_status === 'Pending'
                      ? 'bg-warning'
                      : h.new_status === 'In Progress'
                      ? 'bg-info'
                      : 'bg-success'
                  }`}>
                    {h.new_status}
                  </span>
                </td>
                <td>{h.user?.name}</td>
                <td>{new Date(h.updated_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComplaintHistory;
