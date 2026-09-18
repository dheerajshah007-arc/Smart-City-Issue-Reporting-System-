import { Link } from 'react-router-dom';

const CitizenDashboard = () => {
  return (
    <div>
      <h2>Citizen Dashboard</h2>

      <ul>
        <li>
          <Link to="/complaints/create">Create Complaint</Link>
        </li>
        <li>
          <Link to="/service-requests/create">Create Service Request</Link>
        </li>
      </ul>
    </div>
  );
};

export default CitizenDashboard;
