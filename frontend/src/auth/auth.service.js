import { loginApi, registerApi } from '../api/auth.api';

/* LOGIN */
export const login = async (credentials) => {
  const data = await loginApi(credentials);

  // Store session
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));

  return data.user;
};

/* REGISTER */
export const register = async (userData) => {
  const data = await registerApi(userData);

  // Store session (auto-login after signup)
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));

  return data.user;
};

/* LOGOUT */
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
