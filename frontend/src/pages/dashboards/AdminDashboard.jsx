import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div>
      <h2>Admin Dashboard</h2>

      <ul>
        <li>
          <Link to="/complaints">View Complaints</Link>
        </li>
        <li>
          <Link to="/service-requests">View Service Requests</Link>
        </li>
        <li>
          <Link to="/departments">Manage Departments</Link>
        </li>
      </ul>
    </div>
  );
};

export default AdminDashboard;
