// import React, { useState } from 'react';
// import { useCart } from '../context/CartContext';
// import { useAuth } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import './Checkout.css';

// const Checkout = () => {
//   const { cartItems, getCartTotal, clearCart, updateQuantity, removeFromCart } = useCart();
//   const { user, token } = useAuth();
//   const navigate = useNavigate();
  
//   const [shippingInfo, setShippingInfo] = useState({
//     fullName: user?.name || '',
//     address: '',
//     city: '',
//     state: '',
//     zipCode: '',
//     phone: ''
//   });
  
//   const [paymentMethod, setPaymentMethod] = useState('cod');
//   const [orderPlaced, setOrderPlaced] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [errors, setErrors] = useState({});

//   const API_BASE_URL = 'http://localhost:5000';

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setShippingInfo(prev => ({
//       ...prev,
//       [name]: value
//     }));
    
//     // Clear error when user starts typing
//     if (errors[name]) {
//       setErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
    
//     if (!shippingInfo.fullName.trim()) newErrors.fullName = 'Full name is required';
//     if (!shippingInfo.address.trim()) newErrors.address = 'Address is required';
//     if (!shippingInfo.city.trim()) newErrors.city = 'City is required';
//     if (!shippingInfo.state.trim()) newErrors.state = 'State is required';
//     if (!shippingInfo.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
//     if (!shippingInfo.phone.trim()) newErrors.phone = 'Phone number is required';
//     else if (!/^\d{10}$/.test(shippingInfo.phone)) newErrors.phone = 'Phone number must be 10 digits';
    
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handlePlaceOrder = async () => {
//     if (!validateForm()) {
//       alert('Please fix the form errors before placing your order.');
//       return;
//     }
    
//     setIsLoading(true);
    
//     try {
//       // Check if we have a valid token
//       if (!token) {
//         throw new Error('No authentication token found. Please log in again.');
//       }
      
//       // Verify token is still valid before making the order request
//       try {
//         const verifyResponse = await fetch(`${API_BASE_URL}/api/auth/verify`, {
//           headers: {
//             'Authorization': `Bearer ${token}`
//           }
//         });
        
//         if (!verifyResponse.ok) {
//           throw new Error('Token verification failed');
//         }
//       } catch (verifyError) {
//         console.error('Token verification error:', verifyError);
//         localStorage.removeItem('token');
//         throw new Error('Your session has expired. Please log in again.');
//       }
      
//       // Prepare order data
//       const orderData = {
//         orderItems: cartItems.map(item => ({
//           cake: item._id,
//           quantity: item.quantity,
//         })),
//         shippingInfo,
//         paymentMethod: paymentMethod.toUpperCase(),
//         itemsPrice: getCartTotal(),
//         shippingPrice: getCartTotal() > 500 ? 0 : 50,
//         totalPrice: getCartTotal() + (getCartTotal() > 500 ? 0 : 50),
//       };
      
//       console.log('Sending order request to:', `${API_BASE_URL}/api/orders`);
      
//       const response = await fetch(`${API_BASE_URL}/api/orders`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(orderData)
//       });
      
//       console.log('Response status:', response.status);
      
//       // Handle specific error cases
//       if (response.status === 401) {
//         // Token is invalid, log user out
//         localStorage.removeItem('token');
//         throw new Error('Your session has expired. Please log in again.');
//       }
      
//       if (response.status === 400) {
//         const errorData = await response.json();
//         throw new Error(errorData.error || 'Invalid order data. Please check your information.');
//       }
      
//       if (!response.ok) {
//         throw new Error(`Server error: ${response.status}`);
//       }
      
//       const order = await response.json();
//       console.log('Order created successfully:', order);
      
//       setOrderPlaced(true);
//       clearCart();
      
//       setTimeout(() => {
//         navigate('/order-confirmation', { 
//           state: { 
//             orderId: order._id,
//             total: order.totalPrice,
//             items: cartItems,
//             shippingInfo: shippingInfo
//           } 
//         });
//       }, 2000);
//     } catch (error) {
//       console.error('Error placing order:', error);
      
//       if (error.message.includes('session has expired') || 
//           error.message.includes('token') || 
//           error.message.includes('authentication')) {
//         // Clear any invalid token and reload the page
//         localStorage.removeItem('token');
//         alert(error.message);
//         window.location.reload(); // Refresh to reset state
//       } else {
//         alert(`Failed to place order: ${error.message}`);
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleQuantityChange = (id, newQuantity) => {
//     if (newQuantity < 1) return;
//     updateQuantity(id, newQuantity);
//   };

//   const handleRemoveItem = (id) => {
//     removeFromCart(id);
//   };

//   if (orderPlaced) {
//     return (
//       <div className="checkout-container">
//         <div className="order-success">
//           <div className="success-animation">
//             <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
//               <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
//               <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
//             </svg>
//           </div>
//           <h2>Order Placed Successfully!</h2>
//           <p>Your order is being processed. You will be redirected shortly.</p>
//         </div>
//       </div>
//     );
//   }

//   if (cartItems.length === 0 && !orderPlaced) {
//     return (
//       <div className="checkout-container">
//         <div className="empty-cart">
//           <div className="empty-cart-icon">🎂</div>
//           <h2>Your cart is empty</h2>
//           <p>Add some delicious cakes to your cart before checking out.</p>
//           <button onClick={() => navigate('/')} className="continue-shopping-btn">
//             Continue Shopping
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="checkout-container">
//       <div className="checkout-header">
//         <h1>Checkout</h1>
//         <div className="checkout-steps">
//           <div className="step active">Cart</div>
//           <div className="step active">Information</div>
//           <div className="step">Shipping</div>
//           <div className="step">Payment</div>
//         </div>
//       </div>
      
//       <div className="checkout-content">
//         <div className="order-summary-section">
//           <div className="section-card">
//             <h2>Order Summary</h2>
//             <p className="items-count">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</p>
            
//             <div className="checkout-items">
//               {cartItems.map(item => (
//                 <div key={item._id} className="checkout-item">
//                   <div className="item-image">
//                  <img 
//   src={item.image 
//     ? item.image.startsWith('http') 
//       ? item.image 
//       : `${API_BASE_URL}/uploads/${item.image}`
//     : 'https://via.placeholder.com/100x100?text=No+Image'
//   } 
//   alt={item.name}
//   onError={(e) => {
//     e.target.src = 'https://via.placeholder.com/100x100?text=Image+Error';
//   }}
// />
//                   </div>
                  
//                   <div className="item-details">
//                     <h3>{item.name}</h3>
//                     <p className="item-weight">{item.weight || '500g'}</p>
//                     <p className="item-price">
//                       ₹{(item.discountedPrice || item.price) * item.quantity}
//                       {item.quantity > 1 && (
//                         <span> (₹{item.discountedPrice || item.price} each)</span>
//                       )}
//                     </p>
                    
//                     <div className="item-controls">
//                       <div className="quantity-controls">
//                         <button 
//                           onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
//                           disabled={item.quantity <= 1}
//                         >
//                           −
//                         </button>
//                         <span>{item.quantity}</span>
//                         <button 
//                           onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
//                         >
//                           +
//                         </button>
//                       </div>
                      
//                       <button 
//                         className="remove-item-btn"
//                         onClick={() => handleRemoveItem(item._id)}
//                       >
//                         Remove
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
            
//             <div className="checkout-total">
//               <div className="total-line">
//                 <span>Subtotal</span>
//                 <span>₹{getCartTotal()}</span>
//               </div>
//               <div className="total-line">
//                 <span>Shipping</span>
//                 <span>₹{getCartTotal() > 500 ? 0 : 50}</span>
//               </div>
//               {getCartTotal() > 500 && (
//                 <div className="free-shipping-note">
//                   🎉 You qualify for free shipping!
//                 </div>
//               )}
//               <div className="total-line grand-total">
//                 <span>Total</span>
//                 <span>₹{getCartTotal() + (getCartTotal() > 500 ? 0 : 50)}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="customer-info-section">
//           <div className="section-card">
//             <h2>Customer Information</h2>
//             <div className="user-info">
//               <div className="user-avatar">
//                 {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
//               </div>
//               <div className="user-details">
//                 <p className="user-name">{user?.name || 'Guest'}</p>
//                 <p className="user-email">{user?.email || 'Not provided'}</p>
//               </div>
//             </div>
            
//             <div className="shipping-form">
//               <h3>Shipping Address</h3>
              
//               <div className="form-grid">
//                 <div className="form-group">
//                   <label>Full Name</label>
//                   <input 
//                     type="text" 
//                     name="fullName"
//                     placeholder="Enter your full name" 
//                     value={shippingInfo.fullName}
//                     onChange={handleInputChange}
//                     className={errors.fullName ? 'error' : ''}
//                     required 
//                   />
//                   {errors.fullName && <span className="error-text">{errors.fullName}</span>}
//                 </div>
                
//                 <div className="form-group">
//                   <label>Address</label>
//                   <input 
//                     type="text" 
//                     name="address"
//                     placeholder="Enter your address" 
//                     value={shippingInfo.address}
//                     onChange={handleInputChange}
//                     className={errors.address ? 'error' : ''}
//                     required 
//                   />
//                   {errors.address && <span className="error-text">{errors.address}</span>}
//                 </div>
                
//                 <div className="form-group">
//                   <label>City</label>
//                   <input 
//                     type="text" 
//                     name="city"
//                     placeholder="Enter your city" 
//                     value={shippingInfo.city}
//                     onChange={handleInputChange}
//                     className={errors.city ? 'error' : ''}
//                     required 
//                   />
//                   {errors.city && <span className="error-text">{errors.city}</span>}
//                 </div>
                
//                 <div className="form-group">
//                   <label>State</label>
//                   <input 
//                     type="text" 
//                     name="state"
//                     placeholder="Enter your state" 
//                     value={shippingInfo.state}
//                     onChange={handleInputChange}
//                     className={errors.state ? 'error' : ''}
//                     required 
//                   />
//                   {errors.state && <span className="error-text">{errors.state}</span>}
//                 </div>
                
//                 <div className="form-group">
//                   <label>ZIP Code</label>
//                   <input 
//                     type="text" 
//                     name="zipCode"
//                     placeholder="Enter ZIP code" 
//                     value={shippingInfo.zipCode}
//                     onChange={handleInputChange}
//                     className={errors.zipCode ? 'error' : ''}
//                     required 
//                   />
//                   {errors.zipCode && <span className="error-text">{errors.zipCode}</span>}
//                 </div>
                
//                 <div className="form-group">
//                   <label>Phone Number</label>
//                   <input 
//                     type="tel" 
//                     name="phone"
//                     placeholder="Enter phone number" 
//                     value={shippingInfo.phone}
//                     onChange={handleInputChange}
//                     className={errors.phone ? 'error' : ''}
//                     required 
//                   />
//                   {errors.phone && <span className="error-text">{errors.phone}</span>}
//                 </div>
//               </div>
//             </div>

//             <div className="payment-method">
//               <h3>Payment Method</h3>
//               <div className="payment-options">
//                 <div 
//                   className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}
//                   onClick={() => setPaymentMethod('cod')}
//                 >
//                   <div className="payment-radio">
//                     <input 
//                       type="radio" 
//                       name="payment" 
//                       value="cod" 
//                       checked={paymentMethod === 'cod'}
//                       onChange={() => setPaymentMethod('cod')}
//                     />
//                   </div>
//                   <div className="payment-content">
//                     <span className="payment-title">Cash on Delivery</span>
//                     <span className="payment-desc">Pay when you receive your order</span>
//                   </div>
//                   <div className="payment-icon">
//                     <span>💰</span>
//                   </div>
//                 </div>
                
//                 <div 
//                   className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}
//                   onClick={() => setPaymentMethod('card')}
//                 >
//                   <div className="payment-radio">
//                     <input 
//                       type="radio" 
//                       name="payment" 
//                       value="card" 
//                       checked={paymentMethod === 'card'}
//                       onChange={() => setPaymentMethod('card')}
//                     />
//                   </div>
//                   <div className="payment-content">
//                     <span className="payment-title">Credit/Debit Card</span>
//                     <span className="payment-desc">Pay securely with your card</span>
//                   </div>
//                   <div className="payment-icon">
//                     <span>💳</span>
//                   </div>
//                 </div>
                
//                 <div 
//                   className={`payment-option ${paymentMethod === 'upi' ? 'selected' : ''}`}
//                   onClick={() => setPaymentMethod('upi')}
//                 >
//                   <div className="payment-radio">
//                     <input 
//                       type="radio" 
//                       name="payment" 
//                       value="upi" 
//                       checked={paymentMethod === 'upi'}
//                       onChange={() => setPaymentMethod('upi')}
//                     />
//                   </div>
//                   <div className="payment-content">
//                     <span className="payment-title">UPI</span>
//                     <span className="payment-desc">Pay using UPI apps</span>
//                   </div>
//                   <div className="payment-icon">
//                     <span>📱</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <button 
//               className="place-order-btn" 
//               onClick={handlePlaceOrder}
//               disabled={isLoading || cartItems.length === 0}
//             >
//               {isLoading ? (
//                 <>
//                   <div className="spinner"></div>
//                   Processing...
//                 </>
//               ) : (
//                 `Place Order - ₹${getCartTotal() + (getCartTotal() > 500 ? 0 : 50)}`
//               )}
//             </button>
            
//             <div className="secure-checkout-note">
//               <div className="secure-icon">🔒</div>
//               <div className="secure-text">
//                 <span>Secure Checkout</span>
//                 <p>Your personal information is always protected</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Checkout;

import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';
import { FaArrowLeft } from 'react-icons/fa'; // Import the arrow icon

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart, updateQuantity, removeFromCart } = useCart();
  const { user, token } = useAuth();
  const navigate = useNavigate();
  
  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const API_BASE_URL = 'http://localhost:5000';

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!shippingInfo.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!shippingInfo.address.trim()) newErrors.address = 'Address is required';
    if (!shippingInfo.city.trim()) newErrors.city = 'City is required';
    if (!shippingInfo.state.trim()) newErrors.state = 'State is required';
    if (!shippingInfo.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
    if (!shippingInfo.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(shippingInfo.phone)) newErrors.phone = 'Phone number must be 10 digits';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) {
      alert('Please fix the form errors before placing your order.');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Check if we have a valid token
      if (!token) {
        throw new Error('No authentication token found. Please log in again.');
      }
      
      // Verify token is still valid before making the order request
      try {
        const verifyResponse = await fetch(`${API_BASE_URL}/api/auth/verify`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!verifyResponse.ok) {
          throw new Error('Token verification failed');
        }
      } catch (verifyError) {
        console.error('Token verification error:', verifyError);
        localStorage.removeItem('token');
        throw new Error('Your session has expired. Please log in again.');
      }
      
      // Prepare order data
      const orderData = {
        orderItems: cartItems.map(item => ({
          cake: item._id,
          quantity: item.quantity,
        })),
        shippingInfo,
        paymentMethod: paymentMethod.toUpperCase(),
        itemsPrice: getCartTotal(),
        shippingPrice: getCartTotal() > 500 ? 0 : 50,
        totalPrice: getCartTotal() + (getCartTotal() > 500 ? 0 : 50),
      };
      
      console.log('Sending order request to:', `${API_BASE_URL}/api/orders`);
      
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });
      
      console.log('Response status:', response.status);
      
      // Handle specific error cases
      if (response.status === 401) {
        // Token is invalid, log user out
        localStorage.removeItem('token');
        throw new Error('Your session has expired. Please log in again.');
      }
      
      if (response.status === 400) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Invalid order data. Please check your information.');
      }
      
      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
      
      const order = await response.json();
      console.log('Order created successfully:', order);
      
      setOrderPlaced(true);
      clearCart();
      
      setTimeout(() => {
        navigate('/order-confirmation', { 
          state: { 
            orderId: order._id,
            total: order.totalPrice,
            items: cartItems,
            shippingInfo: shippingInfo
          } 
        });
      }, 2000);
    } catch (error) {
      console.error('Error placing order:', error);
      
      if (error.message.includes('session has expired') || 
          error.message.includes('token') || 
          error.message.includes('authentication')) {
        // Clear any invalid token and reload the page
        localStorage.removeItem('token');
        alert(error.message);
        window.location.reload(); // Refresh to reset state
      } else {
        alert(`Failed to place order: ${error.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(id, newQuantity);
  };

  const handleRemoveItem = (id) => {
    removeFromCart(id);
  };

  if (orderPlaced) {
    return (
      <div className="checkout-container">
        <div className="order-success">
          <div className="success-animation">
            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
              <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
          </div>
          <h2>Order Placed Successfully!</h2>
          <p>Your order is being processed. You will be redirected shortly.</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="checkout-container">
        <div className="empty-cart">
          <div className="empty-cart-icon">🎂</div>
          <h2>Your cart is empty</h2>
          <p>Add some delicious cakes to your cart before checking out.</p>
          <button onClick={() => navigate('/')} className="continue-shopping-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <button className="back-to-home-btn" onClick={() => navigate('/')}>
          <FaArrowLeft /> Continue Shopping
        </button>
        <h1>Checkout</h1>
        <div className="checkout-steps">
          <div className="step active">Cart</div>
          <div className="step active">Information</div>
          <div className="step">Shipping</div>
          <div className="step">Payment</div>
        </div>
      </div>
      
      <div className="checkout-content">
        <div className="order-summary-section">
          <div className="section-card">
            <h2>Order Summary</h2>
            <p className="items-count">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</p>
            
            <div className="checkout-items">
              {cartItems.map(item => (
                <div key={item._id} className="checkout-item">
                  <div className="item-image">
                 <img 
  src={item.image 
    ? item.image.startsWith('http') 
      ? item.image 
      : `${API_BASE_URL}/uploads/${item.image}`
    : 'https://via.placeholder.com/100x100?text=No+Image'
  } 
  alt={item.name}
  onError={(e) => {
    e.target.src = 'https://via.placeholder.com/100x100?text=Image+Error';
  }}
/>
                  </div>
                  
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p className="item-weight">{item.weight || '500g'}</p>
                    <p className="item-price">
                      ₹{(item.discountedPrice || item.price) * item.quantity}
                      {item.quantity > 1 && (
                        <span> (₹{item.discountedPrice || item.price} each)</span>
                      )}
                    </p>
                    
                    <div className="item-controls">
                      <div className="quantity-controls">
                        <button 
                          onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button 
                          onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      
                      <button 
                        className="remove-item-btn"
                        onClick={() => handleRemoveItem(item._id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="checkout-total">
              <div className="total-line">
                <span>Subtotal</span>
                <span>₹{getCartTotal()}</span>
              </div>
              <div className="total-line">
                <span>Shipping</span>
                <span>₹{getCartTotal() > 500 ? 0 : 50}</span>
              </div>
              {getCartTotal() > 500 && (
                <div className="free-shipping-note">
                  🎉 You qualify for free shipping!
                </div>
              )}
              <div className="total-line grand-total">
                <span>Total</span>
                <span>₹{getCartTotal() + (getCartTotal() > 500 ? 0 : 50)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="customer-info-section">
          <div className="section-card">
            <h2>Customer Information</h2>
            <div className="user-info">
              <div className="user-avatar">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
              </div>
              <div className="user-details">
                <p className="user-name">{user?.name || 'Guest'}</p>
                <p className="user-email">{user?.email || 'Not provided'}</p>
              </div>
            </div>
            
            <div className="shipping-form">
              <h3>Shipping Address</h3>
              
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    name="fullName"
                    placeholder="Enter your full name" 
                    value={shippingInfo.fullName}
                    onChange={handleInputChange}
                    className={errors.fullName ? 'error' : ''}
                    required 
                  />
                  {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                </div>
                
                <div className="form-group">
                  <label>Address</label>
                  <input 
                    type="text" 
                    name="address"
                    placeholder="Enter your address" 
                    value={shippingInfo.address}
                    onChange={handleInputChange}
                    className={errors.address ? 'error' : ''}
                    required 
                  />
                  {errors.address && <span className="error-text">{errors.address}</span>}
                </div>
                
                <div className="form-group">
                  <label>City</label>
                  <input 
                    type="text" 
                    name="city"
                    placeholder="Enter your city" 
                    value={shippingInfo.city}
                    onChange={handleInputChange}
                    className={errors.city ? 'error' : ''}
                    required 
                  />
                  {errors.city && <span className="error-text">{errors.city}</span>}
                </div>
                
                <div className="form-group">
                  <label>State</label>
                  <input 
                    type="text" 
                    name="state"
                    placeholder="Enter your state" 
                    value={shippingInfo.state}
                    onChange={handleInputChange}
                    className={errors.state ? 'error' : ''}
                    required 
                  />
                  {errors.state && <span className="error-text">{errors.state}</span>}
                </div>
                
                <div className="form-group">
                  <label>ZIP Code</label>
                  <input 
                    type="text" 
                    name="zipCode"
                    placeholder="Enter ZIP code" 
                    value={shippingInfo.zipCode}
                    onChange={handleInputChange}
                    className={errors.zipCode ? 'error' : ''}
                    required 
                  />
                  {errors.zipCode && <span className="error-text">{errors.zipCode}</span>}
                </div>
                
                <div className="form-group">
                  <label>Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    placeholder="Enter phone number" 
                    value={shippingInfo.phone}
                    onChange={handleInputChange}
                    className={errors.phone ? 'error' : ''}
                    required 
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>
              </div>
            </div>

            <div className="payment-method">
              <h3>Payment Method</h3>
              <div className="payment-options">
                <div 
                  className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('cod')}
                >
                  <div className="payment-radio">
                    <input 
                      type="radio" 
                      name="payment" 
                      value="cod" 
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />
                  </div>
                  <div className="payment-content">
                    <span className="payment-title">Cash on Delivery</span>
                    <span className="payment-desc">Pay when you receive your order</span>
                  </div>
                  <div className="payment-icon">
                    <span>💰</span>
                  </div>
                </div>
                
                <div 
                  className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <div className="payment-radio">
                    <input 
                      type="radio" 
                      name="payment" 
                      value="card" 
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                    />
                  </div>
                  <div className="payment-content">
                    <span className="payment-title">Credit/Debit Card</span>
                    <span className="payment-desc">Pay securely with your card</span>
                  </div>
                  <div className="payment-icon">
                    <span>💳</span>
                  </div>
                </div>
                
                <div 
                  className={`payment-option ${paymentMethod === 'upi' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('upi')}
                >
                  <div className="payment-radio">
                    <input 
                      type="radio" 
                      name="payment" 
                      value="upi" 
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                    />
                  </div>
                  <div className="payment-content">
                    <span className="payment-title">UPI</span>
                    <span className="payment-desc">Pay using UPI apps</span>
                  </div>
                  <div className="payment-icon">
                    <span>📱</span>
                  </div>
                </div>
              </div>
            </div>

            <button 
              className="place-order-btn" 
              onClick={handlePlaceOrder}
              disabled={isLoading || cartItems.length === 0}
            >
              {isLoading ? (
                <>
                  <div className="spinner"></div>
                  Processing...
                </>
              ) : (
                `Place Order - ₹${getCartTotal() + (getCartTotal() > 500 ? 0 : 50)}`
              )}
            </button>
            
            <div className="secure-checkout-note">
              <div className="secure-icon">🔒</div>
              <div className="secure-text">
                <span>Secure Checkout</span>
                <p>Your personal information is always protected</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;