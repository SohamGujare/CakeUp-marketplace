// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import './Login.css';

// const Login = ({ onClose, onSwitchToSignup }) => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//     if (error) setError('');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError('');
    
//     // Validation
//     if (!formData.email.trim() || !formData.password.trim()) {
//       setError('Please fill in all fields');
//       setIsLoading(false);
//       return;
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(formData.email)) {
//       setError('Please enter a valid email address');
//       setIsLoading(false);
//       return;
//     }

//     try {
//       // Call the actual login API through AuthContext
//       const result = await login(formData.email, formData.password);

//       if (result.success) {
//         console.log('Login successful, user role:', result.user.role);
        
//         // FIXED: Proper role-based redirection
//         if (result.user.role === 'admin') {
//           navigate('/admin/dashboard'); // Admins go to admin dashboard
//         } else if (result.user.role === 'vendor') {
//           navigate('/vendor/dashboard'); // Vendors go to vendor dashboard
//         } else {
//           navigate('/'); // Regular users go to homepage
//         }
        
//         // Close modal if it's a modal
//         if (onClose) onClose();
//       } else {
//         setError(result.error);
//       }
//     } catch (err) {
//       setError('An unexpected error occurred');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleForgotPassword = () => {
//     console.log('Forgot password clicked');
//     // TODO: Implement forgot password functionality
//   };

//   return (
//     <div className="login-overlay" onClick={onClose}>
//       <div className="login-modal" onClick={(e) => e.stopPropagation()}>
//         <div className="login-header">
//           <h2>Login</h2>
//           <button className="close-button" onClick={onClose}>
//             ×
//           </button>
//         </div>
        
//         <form className="login-form" onSubmit={handleSubmit}>
//           {error && (
//             <div className="error-message">
//               {error}
//             </div>
//           )}
          
//           <div className="form-group">
//             <label htmlFor="email">Email</label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleInputChange}
//               placeholder="Enter your email"
//               required
//             />
//           </div>
          
//           <div className="form-group">
//             <label htmlFor="password">Password</label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               value={formData.password}
//               onChange={handleInputChange}
//               placeholder="Enter your password"
//               required
//             />
//           </div>
          
//           <button 
//             type="submit" 
//             className="login-button"
//             disabled={isLoading}
//           >
//             {isLoading ? 'Logging in...' : 'Login'}
//           </button>
//         </form>
        
//         <div className="login-footer">
//           <button 
//             className="forgot-password-button"
//             onClick={handleForgotPassword}
//           >
//             Forgot Password?
//           </button>
          
//           <div className="signup-section">
//             <span>Don't have an account? </span>
//             <button 
//               className="signup-link"
//               onClick={onSwitchToSignup}
//             >
//               Click here to sign up
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;


import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Import Link
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = ({ onClose, onSwitchToSignup }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Validation
    if (!formData.email.trim() || !formData.password.trim()) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    try {
      // Call the actual login API through AuthContext
      const result = await login(formData.email, formData.password);

      if (result.success) {
        console.log('Login successful, user role:', result.user.role);
        
        // FIXED: Proper role-based redirection
        if (result.user.role === 'admin') {
          navigate('/admin/dashboard'); // Admins go to admin dashboard
        } else if (result.user.role === 'vendor') {
          navigate('/vendor/dashboard'); // Vendors go to vendor dashboard
        } else {
          navigate('/'); // Regular users go to homepage
        }
        
        // Close modal if it's a modal
        if (onClose) onClose();
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    // Navigate to the forgot password page
    navigate('/forgot-password');
    // Close the login modal if it's open
    if (onClose) onClose();
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <div className="login-header">
          <h2>Login</h2>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>
        
        <form className="login-form" onSubmit={handleSubmit}>
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <div className="login-footer">
          <button 
            className="forgot-password-button"
            onClick={handleForgotPassword}
            type="button" // Prevents form submission
          >
            Forgot Password?
          </button>
          
          <div className="signup-section">
            <span>Don't have an account? </span>
            <button 
              className="signup-link"
              onClick={onSwitchToSignup}
              type="button" // Prevents form submission
            >
              Click here to sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;