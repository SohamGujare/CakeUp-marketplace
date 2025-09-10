// import React, { createContext, useContext, useState, useEffect } from 'react';
// import axios from 'axios';

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Set up axios base URL and default headers
//   useEffect(() => {
//     axios.defaults.baseURL = 'http://localhost:5000/api';
//   }, []);

//   useEffect(() => {
//     // Check if user is logged in on app load
//     const token = localStorage.getItem('token');
//     if (token) {
//       axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//       fetchUserData();
//     } else {
//       setLoading(false);
//     }
//   }, []);

//   const fetchUserData = async () => {
//     try {
//       const response = await axios.get('/auth/me');
//       setUser(response.data.user);
//     } catch (error) {
//       console.error('Error fetching user data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const login = async (email, password) => {
//     try {
//       const response = await axios.post('/auth/login', {
//         email,
//         password
//       });
      
//       const { token, user } = response.data;
//       localStorage.setItem('token', token);
//       axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//       setUser(user);
      
//       return { success: true, user };
//     } catch (error) {
//       const errorMessage = error.response?.data?.error || 'Login failed';
//       return { 
//         success: false, 
//         error: errorMessage 
//       };
//     }
//   };

//   const signup = async (userData) => {
//     try {
//       const response = await axios.post('/auth/signup', userData);
//       return { 
//         success: true, 
//         message: response.data.message,
//         user: response.data.user 
//       };
//     } catch (error) {
//       const errorMessage = error.response?.data?.error || 'Signup failed';
//       return { 
//         success: false, 
//         error: errorMessage 
//       };
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     delete axios.defaults.headers.common['Authorization'];
//     setUser(null);
//   };

//   const hasRole = (role) => {
//     return user?.role === role;
//   };

//   const isVendorApproved = () => {
//     return user?.role === 'vendor' && user?.vendorStatus === 'approved';
//   };

//   const value = {
//     user,
//     loading,
//     login,
//     signup,
//     logout,
//     hasRole,
//     isVendorApproved
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {!loading && children}
//     </AuthContext.Provider>
//   );
// };


import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  // Set up axios base URL and default headers
  useEffect(() => {
    axios.defaults.baseURL = 'http://localhost:5000/api';
    
    // Add request interceptor to include token in all requests
    axios.interceptors.request.use(
      (config) => {
        const authToken = localStorage.getItem('token');
        if (authToken) {
          config.headers.Authorization = `Bearer ${authToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor to handle token expiration
    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Token is invalid or expired
          logout();
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }, []);

  useEffect(() => {
    // Check if user is logged in on app load
    const checkAuth = async () => {
      const storedToken = localStorage.getItem('token');
      
      if (storedToken) {
        try {
          // Verify token with backend
          const response = await axios.get('/auth/verify');
          setUser(response.data.user);
          setToken(storedToken);
        } catch (error) {
          console.error('Token verification failed:', error);
          // Token is invalid, clear it
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await axios.post('/auth/login', {
        email,
        password
      });
      
      const { token: newToken, user: userData } = response.data;
      
      // Store token
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(userData);
      
      return { success: true, user: userData };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Login failed';
      return { 
        success: false, 
        error: errorMessage 
      };
    }
  };

  const signup = async (userData) => {
    try {
      const response = await axios.post('/auth/signup', userData);
      return { 
        success: true, 
        message: response.data.message,
        userId: response.data.userId 
      };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Signup failed';
      return { 
        success: false, 
        error: errorMessage 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const hasRole = (role) => {
    return user?.role === role;
  };

  const isVendorApproved = () => {
    return user?.role === 'vendor' && user?.vendorStatus === 'approved';
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  const forgotPassword = async (email) => {
    try {
      const response = await axios.post('/auth/forgotpassword', { email });
      return { success: true, message: response.data.message };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Password reset request failed';
      return { success: false, error: errorMessage };
    }
  };

  const resetPassword = async (resetToken, password, confirmPassword) => {
    try {
      const response = await axios.put(`/auth/resetpassword/${resetToken}`, {
        password,
        confirmPassword
      });
      
      // If password reset was successful, automatically log the user in
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        setToken(response.data.token);
        setUser(response.data.user);
      }
      
      return { success: true, message: response.data.message };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Password reset failed';
      return { success: false, error: errorMessage };
    }
  };

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    logout,
    hasRole,
    isVendorApproved,
    updateUser,
    forgotPassword,
    resetPassword
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};