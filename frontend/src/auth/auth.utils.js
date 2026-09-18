/* Check if user is logged in */
export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

/* Get logged-in user */
export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

/* Check user role */
export const hasRole = (role) => {
  const user = getCurrentUser();
  return user?.role === role;
};
