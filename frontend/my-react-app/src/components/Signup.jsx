// import React, { useState } from 'react';
// import './Signup.css';

// const Signup = ({ onClose, onSwitchToLogin, onSignupSuccess }) => {
//   const [accountType, setAccountType] = useState(null);
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     phone: '',
//     password: '',
//     confirmPassword: '',
//     // Vendor specific fields
//     businessName: '',
//     businessAddress: '',
//     businessPhone: ''
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//     // Clear error when user starts typing
//     if (error) setError('');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError('');
    
//     // Validate passwords match
//     if (formData.password !== formData.confirmPassword) {
//       setError('Passwords do not match!');
//       setIsLoading(false);
//       return;
//     }
    
//     // Basic validation
//     if (!formData.fullName.trim() || !formData.email.trim() || !formData.password.trim()) {
//       setError('Please fill in all required fields');
//       setIsLoading(false);
//       return;
//     }
    
//     // Simulate API call
//     setTimeout(() => {
//       setIsLoading(false);
//       console.log('Signup successful:', { accountType, formData });
//       // Call the parent function to handle successful signup
//       onSignupSuccess(formData.fullName, accountType);
//       onClose();
//     }, 1000);
//   };

//   const renderAccountTypeSelection = () => (
//     <div className="account-type-selection">
//       <h3>Choose Account Type</h3>
//       <div className="account-type-options">
//         <div 
//           className={`account-type-option ${accountType === 'user' ? 'selected' : ''}`}
//           onClick={() => setAccountType('user')}
//         >
//           <div className="option-icon">👤</div>
//           <div className="option-content">
//             <h4>User Account</h4>
//             <p>Create an account to browse and order cakes</p>
//           </div>
//         </div>
        
//         <div 
//           className={`account-type-option ${accountType === 'vendor' ? 'selected' : ''}`}
//           onClick={() => setAccountType('vendor')}
//         >
//           <div className="option-icon">🏪</div>
//           <div className="option-content">
//             <h4>Vendor Account</h4>
//             <p>Create an account to sell your cakes</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   const renderUserForm = () => (
//     <form className="signup-form" onSubmit={handleSubmit}>
//       {error && (
//         <div className="error-message">
//           {error}
//         </div>
//       )}
//       <div className="form-group">
//         <label htmlFor="fullName">Full Name</label>
//         <input
//           type="text"
//           id="fullName"
//           name="fullName"
//           value={formData.fullName}
//           onChange={handleInputChange}
//           placeholder="Enter your full name"
//           required
//         />
//       </div>
      
//       <div className="form-group">
//         <label htmlFor="email">Email</label>
//         <input
//           type="email"
//           id="email"
//           name="email"
//           value={formData.email}
//           onChange={handleInputChange}
//           placeholder="Enter your email"
//           required
//         />
//       </div>
      
//       <div className="form-group">
//         <label htmlFor="phone">Phone Number</label>
//         <input
//           type="tel"
//           id="phone"
//           name="phone"
//           value={formData.phone}
//           onChange={handleInputChange}
//           placeholder="Enter your phone number"
//           required
//         />
//       </div>
      
//       <div className="form-group">
//         <label htmlFor="password">Password</label>
//         <input
//           type="password"
//           id="password"
//           name="password"
//           value={formData.password}
//           onChange={handleInputChange}
//           placeholder="Create a password"
//           required
//         />
//       </div>
      
//       <div className="form-group">
//         <label htmlFor="confirmPassword">Confirm Password</label>
//         <input
//           type="password"
//           id="confirmPassword"
//           name="confirmPassword"
//           value={formData.confirmPassword}
//           onChange={handleInputChange}
//           placeholder="Confirm your password"
//           required
//         />
//       </div>
      
//       <button 
//         type="submit" 
//         className="signup-button"
//         disabled={isLoading}
//       >
//         {isLoading ? 'Creating Account...' : 'Create User Account'}
//       </button>
//     </form>
//   );

//   const renderVendorForm = () => (
//     <form className="signup-form" onSubmit={handleSubmit}>
//       {error && (
//         <div className="error-message">
//           {error}
//         </div>
//       )}
//       <div className="form-group">
//         <label htmlFor="fullName">Full Name</label>
//         <input
//           type="text"
//           id="fullName"
//           name="fullName"
//           value={formData.fullName}
//           onChange={handleInputChange}
//           placeholder="Enter your full name"
//           required
//         />
//       </div>
      
//       <div className="form-group">
//         <label htmlFor="businessName">Business Name</label>
//         <input
//           type="text"
//           id="businessName"
//           name="businessName"
//           value={formData.businessName}
//           onChange={handleInputChange}
//           placeholder="Enter your business name"
//           required
//         />
//       </div>
      
//       <div className="form-group">
//         <label htmlFor="email">Email</label>
//         <input
//           type="email"
//           id="email"
//           name="email"
//           value={formData.email}
//           onChange={handleInputChange}
//           placeholder="Enter your email"
//           required
//         />
//       </div>
      
//       <div className="form-group">
//         <label htmlFor="businessPhone">Business Phone</label>
//         <input
//           type="tel"
//           id="businessPhone"
//           name="businessPhone"
//           value={formData.businessPhone}
//           onChange={handleInputChange}
//           placeholder="Enter your business phone"
//           required
//         />
//       </div>
      
//       <div className="form-group">
//         <label htmlFor="businessAddress">Business Address</label>
//         <textarea
//           id="businessAddress"
//           name="businessAddress"
//           value={formData.businessAddress}
//           onChange={handleInputChange}
//           placeholder="Enter your business address"
//           rows="3"
//           required
//         />
//       </div>
      
//       <div className="form-group">
//         <label htmlFor="password">Password</label>
//         <input
//           type="password"
//           id="password"
//           name="password"
//           value={formData.password}
//           onChange={handleInputChange}
//           placeholder="Create a password"
//           required
//         />
//       </div>
      
//       <div className="form-group">
//         <label htmlFor="confirmPassword">Confirm Password</label>
//         <input
//           type="password"
//           id="confirmPassword"
//           name="confirmPassword"
//           value={formData.confirmPassword}
//           onChange={handleInputChange}
//           placeholder="Confirm your password"
//           required
//         />
//       </div>
      
//       <button 
//         type="submit" 
//         className="signup-button"
//         disabled={isLoading}
//       >
//         {isLoading ? 'Creating Account...' : 'Create Vendor Account'}
//       </button>
//     </form>
//   );

//   return (
//     <div className="signup-overlay" onClick={onClose}>
//       <div className="signup-modal" onClick={(e) => e.stopPropagation()}>
//         <div className="signup-header">
//           <h2>Create Account</h2>
//           <button className="close-button" onClick={onClose}>
//             ×
//           </button>
//         </div>
        
//         {!accountType ? (
//           renderAccountTypeSelection()
//         ) : (
//           <>
//             <div className="back-button-container">
//               <button 
//                 className="back-button"
//                 onClick={() => setAccountType(null)}
//               >
//                 ← Back to Account Type
//               </button>
//             </div>
            
//             {accountType === 'user' ? renderUserForm() : renderVendorForm()}
//           </>
//         )}
        
//         <div className="signup-footer">
//           <div className="login-section">
//             <span>Already have an account? </span>
//             <button 
//               className="login-link"
//               onClick={onSwitchToLogin}
//             >
//               Click here to login
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;


// //////////new
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Signup.css';

const Signup = ({ onClose, onSwitchToLogin }) => {
  const [accountType, setAccountType] = useState(null);
  const [formData, setFormData] = useState({
    name: '', // Changed from fullName to match backend
    email: '',
    phoneNumber: '', // Changed from phone to match backend
    password: '',
    confirmPassword: '',
    // Vendor specific fields
    businessName: '',
    businessAddress: '',
    businessPhone: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
    if (successMessage) setSuccessMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccessMessage('');
    
    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      setIsLoading(false);
      return;
    }
    
    // Basic validation
    const requiredFields = ['name', 'email', 'password'];
    for (const field of requiredFields) {
      if (!formData[field].trim()) {
        setError('Please fill in all required fields');
        setIsLoading(false);
        return;
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    try {
      // Prepare data for backend
      const userData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: accountType
      };

      // Add role-specific fields
      if (accountType === 'user') {
        userData.phoneNumber = formData.phoneNumber;
      } else if (accountType === 'vendor') {
        userData.businessName = formData.businessName;
        userData.businessPhone = formData.businessPhone;
        userData.businessAddress = formData.businessAddress;
      }

      // Call the actual signup API
      const result = await signup(userData);
      
      if (result.success) {
        setSuccessMessage(result.message);
        
        // If it's a vendor, show pending message and redirect to home
        if (accountType === 'vendor') {
          setTimeout(() => {
            if (onClose) onClose();
            navigate('/');
          }, 2000);
        } else {
          // For regular users, redirect to login after success
          setTimeout(() => {
            if (onClose) onClose();
            onSwitchToLogin();
          }, 2000);
        }
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const renderAccountTypeSelection = () => (
    <div className="account-type-selection">
      <h3>Choose Account Type</h3>
      <div className="account-type-options">
        <div 
          className={`account-type-option ${accountType === 'user' ? 'selected' : ''}`}
          onClick={() => setAccountType('user')}
        >
          <div className="option-icon">👤</div>
          <div className="option-content">
            <h4>User Account</h4>
            <p>Create an account to browse and order cakes</p>
          </div>
        </div>
        
        <div 
          className={`account-type-option ${accountType === 'vendor' ? 'selected' : ''}`}
          onClick={() => setAccountType('vendor')}
        >
          <div className="option-icon">🏪</div>
          <div className="option-content">
            <h4>Vendor Account</h4>
            <p>Create an account to sell your cakes</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUserForm = () => (
    <form className="signup-form" onSubmit={handleSubmit}>
      {error && <div className="error-message">{error}</div>}
      {successMessage && <div className="success-message">{successMessage}</div>}
      
      <div className="form-group">
        <label htmlFor="name">Full Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Enter your full name"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="email">Email *</label>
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
        <label htmlFor="phoneNumber">Phone Number *</label>
        <input
          type="tel"
          id="phoneNumber"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleInputChange}
          placeholder="Enter your phone number"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="password">Password *</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Create a password (min. 6 characters)"
          minLength="6"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="confirmPassword">Confirm Password *</label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          placeholder="Confirm your password"
          required
        />
      </div>
      
      <button 
        type="submit" 
        className="signup-button"
        disabled={isLoading}
      >
        {isLoading ? 'Creating Account...' : 'Create User Account'}
      </button>
    </form>
  );

  const renderVendorForm = () => (
    <form className="signup-form" onSubmit={handleSubmit}>
      {error && <div className="error-message">{error}</div>}
      {successMessage && <div className="success-message">{successMessage}</div>}
      
      <div className="form-group">
        <label htmlFor="name">Full Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Enter your full name"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="businessName">Business Name *</label>
        <input
          type="text"
          id="businessName"
          name="businessName"
          value={formData.businessName}
          onChange={handleInputChange}
          placeholder="Enter your business name"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="email">Email *</label>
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
        <label htmlFor="businessPhone">Business Phone *</label>
        <input
          type="tel"
          id="businessPhone"
          name="businessPhone"
          value={formData.businessPhone}
          onChange={handleInputChange}
          placeholder="Enter your business phone"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="businessAddress">Business Address *</label>
        <textarea
          id="businessAddress"
          name="businessAddress"
          value={formData.businessAddress}
          onChange={handleInputChange}
          placeholder="Enter your business address"
          rows="3"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="password">Password *</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Create a password (min. 6 characters)"
          minLength="6"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="confirmPassword">Confirm Password *</label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          placeholder="Confirm your password"
          required
        />
      </div>
      
      <button 
        type="submit" 
        className="signup-button"
        disabled={isLoading}
      >
        {isLoading ? 'Creating Account...' : 'Create Vendor Account'}
      </button>
    </form>
  );

  return (
    <div className="signup-overlay" onClick={onClose}>
      <div className="signup-modal" onClick={(e) => e.stopPropagation()}>
        <div className="signup-header">
          <h2>Create Account</h2>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>
        
        {!accountType ? (
          renderAccountTypeSelection()
        ) : (
          <>
            <div className="back-button-container">
              <button 
                className="back-button"
                onClick={() => {
                  setAccountType(null);
                  setError('');
                  setSuccessMessage('');
                }}
              >
                ← Back to Account Type
              </button>
            </div>
            
            {accountType === 'user' ? renderUserForm() : renderVendorForm()}
          </>
        )}
        
        <div className="signup-footer">
          <div className="login-section">
            <span>Already have an account? </span>
            <button 
              className="login-link"
              onClick={onSwitchToLogin}
            >
              Click here to login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;