import { getCurrentUser } from '../auth/auth.utils';
import CitizenDashboard from './dashboards/CitizenDashboard.jsx';
import AdminDashboard from './dashboards/AdminDashboard.jsx';
import DepartmentDashboard from './dashboards/DepartmentDashboard.jsx';

const Dashboard = () => {
  const user = getCurrentUser();

  if (!user) return null;

  switch (user.role) {
    case 'citizen':
      return <CitizenDashboard />;

    case 'admin':
      return <AdminDashboard />;

    case 'department':
      return <DepartmentDashboard />;

    default:
      return <h3>Invalid role</h3>;
  }
};

export default Dashboard;
