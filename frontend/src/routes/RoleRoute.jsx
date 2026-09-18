import { Navigate } from 'react-router-dom';
import { getCurrentUser } from '../auth/auth.utils';

const RoleRoute = ({ allowedRoles, children }) => {
  const user = getCurrentUser();

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default RoleRoute;
