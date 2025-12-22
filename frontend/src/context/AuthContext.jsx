import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import axios from 'axios';

// Create Auth Context
const AuthContext = createContext();

// Initial state
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(initialState);

  // Initialize axios defaults
  useEffect(() => {
    const token = localStorage.getItem('haraJewelsToken');
    const user = localStorage.getItem('haraJewelsUser');
    
    if (token && user) {
      setAuthState({
        user: JSON.parse(user),
        token,
        isAuthenticated: true,
        isLoading: false,
      });
      
      // Set axios default headers
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      setAuthState(prev => ({ ...prev, isLoading: false }));
    }
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      const response = await axios.post('http://localhost:5000/api/users/login', {
        email,
        password,
      });

      const { token, ...userData } = response.data;

      // Update state
      setAuthState({
        user: userData,
        token,
        isAuthenticated: true,
        isLoading: false,
      });

      // Store in localStorage
      localStorage.setItem('haraJewelsToken', token);
      localStorage.setItem('haraJewelsUser', JSON.stringify(userData));

      // Set axios default headers
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      toast.success('Welcome back to Hara Jewels!', {
        icon: '👑',
        style: {
          background: '#1a237e',
          color: '#fff',
          border: '1px solid #d4af37',
        },
      });

      return { success: true, data: response.data };
    } catch (error) {
      toast.error(error.response?.data?.error || 'Login failed', {
        style: {
          background: '#b00020',
          color: '#fff',
        },
      });
      return { success: false, error: error.response?.data?.error };
    }
  };

  // Register function
  const register = async (name, email, password) => {
    try {
      const response = await axios.post('http://localhost:5000/api/users/register', {
        name,
        email,
        password,
      });

      const { token, ...userData } = response.data;

      // Update state
      setAuthState({
        user: userData,
        token,
        isAuthenticated: true,
        isLoading: false,
      });

      // Store in localStorage
      localStorage.setItem('haraJewelsToken', token);
      localStorage.setItem('haraJewelsUser', JSON.stringify(userData));

      // Set axios default headers
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      toast.success('Account created successfully! Welcome to Hara Jewels!', {
        icon: '💎',
        style: {
          background: '#1a237e',
          color: '#fff',
          border: '1px solid #d4af37',
        },
      });

      return { success: true, data: response.data };
    } catch (error) {
      toast.error(error.response?.data?.error || 'Registration failed', {
        style: {
          background: '#b00020',
          color: '#fff',
        },
      });
      return { success: false, error: error.response?.data?.error };
    }
  };

  // Logout function
  const logout = () => {
    // Clear state
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });

    // Clear localStorage
    localStorage.removeItem('haraJewelsToken');
    localStorage.removeItem('haraJewelsUser');

    // Clear axios headers
    delete axios.defaults.headers.common['Authorization'];

    toast.success('Logged out successfully', {
      icon: '👋',
      style: {
        background: '#1a237e',
        color: '#fff',
      },
    });
  };

  // Update user profile
  const updateProfile = async (userData) => {
    try {
      const response = await axios.put(
        'http://localhost:5000/api/users/profile',
        userData
      );

      // Update state
      setAuthState(prev => ({
        ...prev,
        user: response.data,
      }));

      // Update localStorage
      localStorage.setItem('haraJewelsUser', JSON.stringify(response.data));

      toast.success('Profile updated successfully', {
        icon: '✅',
        style: {
          background: '#1a237e',
          color: '#fff',
          border: '1px solid #d4af37',
        },
      });

      return { success: true, data: response.data };
    } catch (error) {
      toast.error(error.response?.data?.error || 'Update failed', {
        style: {
          background: '#b00020',
          color: '#fff',
        },
      });
      return { success: false, error: error.response?.data?.error };
    }
  };

  // Forgot password
  const forgotPassword = async (email) => {
    try {
      await axios.post('http://localhost:5000/api/users/forgot-password', {
        email,
      });

      toast.success('Password reset instructions sent to your email', {
        icon: '📧',
        style: {
          background: '#1a237e',
          color: '#fff',
          border: '1px solid #d4af37',
        },
      });

      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.error || 'Request failed', {
        style: {
          background: '#b00020',
          color: '#fff',
        },
      });
      return { success: false, error: error.response?.data?.error };
    }
  };

  // Check if user is admin
  const isAdmin = () => {
    return authState.user?.role === 'admin';
  };

  // Auth context value
  const authContextValue = {
    ...authState,
    login,
    register,
    logout,
    updateProfile,
    forgotPassword,
    isAdmin,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};