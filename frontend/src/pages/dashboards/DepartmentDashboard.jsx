import { Link } from 'react-router-dom';

const DepartmentDashboard = () => {
  return (
    <div>
      <h2>Department Dashboard</h2>

      <ul>
        <li>
          <Link to="/complaints">Assigned Complaints</Link>
        </li>
        <li>
          <Link to="/service-requests">Assigned Service Requests</Link>
        </li>
      </ul>
    </div>
  );
};

export default DepartmentDashboard;
