import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

// Demo users for offline mode (when backend is down)
const DEMO_USERS = [
  { _id: 'demo_admin_1', name: 'Admin', email: 'admin@shopx.com', role: 'admin' },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  // Configure axios base URL
  axios.defaults.baseURL = 'http://localhost:5000/api/v1';

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, [token]);

  const login = async (email, password) => {
    // Try real backend first
    try {
      const res = await axios.post('/users/login', { email, password });
      const { token, data } = res.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setToken(token);
      setUser(data.user);
      return { success: true };
    } catch (error) {
      // If it's a network error (backend down), fall back to demo login
      if (!error.response) {
        // Network error — backend unreachable, use demo mode
        const demoUser = DEMO_USERS.find(u => u.email === email) || {
          _id: 'demo_' + Date.now(),
          name: email.split('@')[0],
          email,
          role: 'user'
        };
        const demoToken = 'demo_token_' + Date.now();

        localStorage.setItem('token', demoToken);
        localStorage.setItem('user', JSON.stringify(demoUser));
        setToken(demoToken);
        setUser(demoUser);
        return { success: true };
      }

      // Real server error (wrong password, etc.)
      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Login failed',
        status: error.response?.status || 500
      };
    }
  };

  const register = async (name, email, password) => {
    // Try real backend first
    try {
      const res = await axios.post('/users/register', { name, email, password });
      const { token, data } = res.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setToken(token);
      setUser(data.user);
      return { success: true };
    } catch (error) {
      // If it's a network error (backend down), fall back to demo registration
      if (!error.response) {
        const demoUser = {
          _id: 'demo_' + Date.now(),
          name,
          email,
          role: 'user'
        };
        const demoToken = 'demo_token_' + Date.now();

        localStorage.setItem('token', demoToken);
        localStorage.setItem('user', JSON.stringify(demoUser));
        setToken(demoToken);
        setUser(demoUser);
        return { success: true };
      }

      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Registration failed',
        status: error.response?.status || 500
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
