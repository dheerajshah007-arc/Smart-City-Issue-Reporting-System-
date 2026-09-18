import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';

import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Unauthorized from './pages/Unauthorized.jsx';
import ComplaintsList from './pages/ComplaintsList.jsx';
import DepartmentComplaints from './pages/DepartmentComplaints.jsx';
import CreateComplaint from './pages/CreateComplaint.jsx';
import CreateServiceRequest from './pages/CreateServiceRequest.jsx';
import ServiceRequestsList from './pages/ServiceRequestsList.jsx';

import ProtectedRoute from './routes/ProtectedRoute.jsx';
import RoleRoute from './routes/RoleRoute.jsx';
import Navbar from './components/Navbar.jsx';

import { setTheme, getTheme } from './utils/theme.js';

function App() {

  /* Initialize theme on app load */
  useEffect(() => {
    setTheme(getTheme());
  }, []);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard (all authenticated users) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Citizen Routes */}
        <Route
          path="/complaints/create"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['citizen']}>
                <CreateComplaint />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/service-requests/create"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['citizen']}>
                <CreateServiceRequest />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* Admin + Department Routes */}
        <Route
          path="/complaints"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['admin', 'department']}>
                <ComplaintsList />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/service-requests"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['admin', 'department']}>
                <ServiceRequestsList />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* Department-only */}
        <Route
          path="/department/complaints"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['department']}>
                <DepartmentComplaints />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* Unauthorized */}
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Default redirect */}
        <Route path="*" element={<Navigate to="/signup" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
