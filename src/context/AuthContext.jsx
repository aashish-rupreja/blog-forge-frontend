import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  // Auto-load profile if token exists
  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          // Set authorization header for initial load
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          // In a real application, we would call /api/v1/users/me or /api/v1/authors/me
          // We will attempt to fetch from API, if it fails, we fall back to a mock/cached user
          const cachedUser = localStorage.getItem('user_profile');
          if (cachedUser) {
            setUser(JSON.parse(cachedUser));
          } else {
            // Let's create a generic user details fallback
            const decoded = parseJwt(token);
            setUser({
              username: decoded?.sub || 'user',
              name: decoded?.name || 'Blog Forge User',
              email: decoded?.email || 'user@blogforge.com',
              role: decoded?.role || 'ROLE_USER'
            });
          }
        } catch (e) {
          console.error("Auth init error:", e);
          logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [token]);

  const login = async (username, password, apiCall) => {
    setLoading(true);
    try {
      let jwtToken;
      let userData;

      if (apiCall) {
        // Run real API call passed in
        const res = await apiCall(username, password);
        jwtToken = res.data || res;
        // Decode username or fetch profile
        const decoded = parseJwt(jwtToken);
        userData = {
          username: username,
          name: username.charAt(0).toUpperCase() + username.slice(1),
          email: `${username}@blogforge.com`,
          role: decoded?.role || 'ROLE_USER'
        };
      } else {
        // Mock success for offline demo
        jwtToken = "mock-jwt-token-xyz";
        userData = {
          username: username,
          name: username.charAt(0).toUpperCase() + username.slice(1),
          email: `${username}@blogforge.com`,
          role: username.toLowerCase() === 'admin' ? 'ROLE_ADMIN' : 'ROLE_USER'
        };
      }

      setToken(jwtToken);
      setUser(userData);
      localStorage.setItem('token', jwtToken);
      localStorage.setItem('user_profile', JSON.stringify(userData));
      axios.defaults.headers.common['Authorization'] = `Bearer ${jwtToken}`;
      return userData;
    } catch (err) {
      logout();
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (details, apiCall) => {
    setLoading(true);
    try {
      if (apiCall) {
        await apiCall(details);
      }
      // Automate login after registering
      return true;
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user_profile');
    delete axios.defaults.headers.common['Authorization'];
  };

  const updateProfile = (updatedData) => {
    setUser(prev => {
      const newUser = { ...prev, ...updatedData };
      localStorage.setItem('user_profile', JSON.stringify(newUser));
      return newUser;
    });
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

// Utility function to parse JWT token without external libraries
function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}
