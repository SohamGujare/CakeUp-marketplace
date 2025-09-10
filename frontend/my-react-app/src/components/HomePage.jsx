// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './HomePage.css';
// import { FaRobot, FaStar, FaShoppingCart, FaFilter, FaCheck, FaChevronDown } from 'react-icons/fa';
// import { useAuth } from '../context/AuthContext';
// import { useCart } from '../context/CartContext';
// import Login from './Login';
// import Signup from './Signup';
// import axios from 'axios';

// const Header = ({ onLoginClick, onLogoutClick }) => {
//   const navigate = useNavigate();
//   const { user, logout } = useAuth();
//   const { getCartItemsCount } = useCart();

//   const handleCakeBotClick = () => {
//     navigate('/cakebot');
//   };

//   const handleLogout = () => {
//     logout();
//     onLogoutClick();
//   };

//   const handleTrackOrder = () => {
//     if (user) {
//       navigate('/orders');
//     } else {
//       onLoginClick();
//     }
//   };

//   return (
//     <header className="header">
//       <div className="top-bar">
//         <div className="container">
//           <div className="account-links">
//             <a href="#" onClick={handleTrackOrder}>Track Order</a>
//             <a href="/">My Account</a>
//             <a href="/">Wishlist</a>
//             {user && (
//               <span className="welcome-user">
//                 Welcome, {user.name}!
//               </span>
//             )}
//           </div>
//         </div>
//       </div>
      
//       <div className="main-header">
//         <div className="container">
//           <div className="logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
//             <h1>CakeUp</h1>
//           </div>
          
//           <div className="search-bar">
//             <input type="text" placeholder="Search for cakes, flowers, gifts..." />
//             <button>Search</button>
//           </div>
          
//           <button className="cakebot-button" onClick={handleCakeBotClick}>
//             <FaRobot className="cakebot-icon" />
//             <span>CakeBot</span>
//           </button>
          
//           <div className="header-actions">
//             <div className="location">
//               <span>Deliver to: Delhi</span>
//             </div>
//             <div className="cart" onClick={() => navigate('/checkout')}>
//               <span>Cart ({getCartItemsCount()})</span>
//             </div>
            
//             {user ? (
//               <div className="user-menu">
//                 <span className="user-greeting">Hi, {user.name}</span>
//                 <button 
//                   className="auth-button logout"
//                   onClick={handleLogout}
//                 >
//                   Logout
//                 </button>
//                 {(user.role === 'vendor' || user.role === 'admin') && (
//                   <button 
//                     className="vendor-dashboard-button"
//                     onClick={() => navigate('/vendor/dashboard')}
//                   >
//                     Vendor Dashboard
//                   </button>
//                 )}
//               </div>
//             ) : (
//               <button 
//                 className="auth-button login"
//                 onClick={onLoginClick}
//               >
//                 Login
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
      
//       <nav className="main-nav">
//         <div className="container">
//           <ul>
//             <li><a href="/" className="active">Cakes</a></li>
//           </ul>
//         </div>
//       </nav>
//     </header>
//   );
// };

// const HomePage = () => {
//   const [activeFilters, setActiveFilters] = useState({
//     category: [],
//     occasion: [],
//     price: [],
//     weight: []
//   });
//   const [showLogin, setShowLogin] = useState(false);
//   const [showSignup, setShowSignup] = useState(false);
//   const [cakes, setCakes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [sortBy, setSortBy] = useState('relevance');
//   const [showFilters, setShowFilters] = useState(false);
//   const { user } = useAuth();
//   const { addToCart } = useCart();

//   const API_BASE_URL = 'http://localhost:5000';

//   useEffect(() => {
//     fetchCakes();
//   }, []);

//   const fetchCakes = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(`${API_BASE_URL}/api/cakes`);
//       setCakes(response.data);
//     } catch (error) {
//       console.error('Error fetching cakes:', error);
//       setError('Failed to load cakes. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleLoginClick = () => {
//     setShowLogin(true);
//   };

//   const handleLogoutClick = () => {
//     console.log('User logged out');
//   };

//   const handleCloseLogin = () => {
//     setShowLogin(false);
//   };

//   const handleSwitchToSignup = () => {
//     setShowLogin(false);
//     setShowSignup(true);
//   };

//   const handleCloseSignup = () => {
//     setShowSignup(false);
//   };

//   const handleSwitchToLogin = () => {
//     setShowSignup(false);
//     setShowLogin(true);
//   };

//   const categories = ['All Cakes', 'Eggless Cakes', 'Designer Cakes', 'Photo Cakes', 'Theme Cakes'];
//   const occasions = ['Birthday', 'Anniversary', 'Valentine', 'Wedding', 'Congratulations'];
//   const priceRanges = [
//     { label: 'Under ₹500', min: 0, max: 500 },
//     { label: '₹500 - ₹1000', min: 500, max: 1000 },
//     { label: '₹1000 - ₹1500', min: 1000, max: 1500 },
//     { label: 'Over ₹1500', min: 1500, max: 10000 }
//   ];
//   const weights = ['500g', '750g', '1kg', '1.5kg', '2kg'];

//   // Create a simple SVG placeholder as a data URL
//   const createPlaceholderSVG = (width, height, text) => {
//     const svgContent = `
//       <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
//         <rect width="100%" height="100%" fill="#f5f5f5"/>
//         <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="14" fill="#666" text-anchor="middle" dy=".3em">${text}</text>
//       </svg>
//     `;
//     return `data:image/svg+xml;base64,${btoa(svgContent)}`;
//   };

//   const HeroBanner = () => {
//     return (
//       <div className="hero-banner">
//         <div className="hero-content container">
//           <h1>Delicious Cakes for Every Occasion</h1>
//           <p>Freshly baked, handcrafted cakes delivered to your doorstep</p>
//           <button className="cta-button" onClick={() => window.scrollTo({ top: document.querySelector('.content-area').offsetTop, behavior: 'smooth' })}>
//             Shop Now
//           </button>
//         </div>
//       </div>
//     );
//   };

//   const FilterSection = () => {
//     const toggleFilter = (filterType, value) => {
//       setActiveFilters(prev => {
//         const currentFilters = prev[filterType] || [];
        
//         // For price ranges, we need to handle object comparison
//         if (filterType === 'price') {
//           const isAlreadySelected = currentFilters.some(
//             item => item.min === value.min && item.max === value.max
//           );
          
//           if (isAlreadySelected) {
//             return {
//               ...prev,
//               [filterType]: currentFilters.filter(
//                 item => !(item.min === value.min && item.max === value.max)
//               )
//             };
//           } else {
//             return {
//               ...prev,
//               [filterType]: [...currentFilters, value]
//             };
//           }
//         }
        
//         // For other filter types (string values)
//         if (currentFilters.includes(value)) {
//           return {
//             ...prev,
//             [filterType]: currentFilters.filter(item => item !== value)
//           };
//         } else {
//           return {
//             ...prev,
//             [filterType]: [...currentFilters, value]
//           };
//         }
//       });
//     };

//     const isFilterActive = (filterType, value) => {
//       if (filterType === 'price') {
//         return activeFilters.price.some(
//           item => item.min === value.min && item.max === value.max
//         );
//       }
//       return activeFilters[filterType]?.includes(value);
//     };

//     return (
//       <div className="filters">
//         <div className="filter-header">
//           <FaFilter />
//           <h3>Filters</h3>
//           <button onClick={() => setActiveFilters({
//             category: [],
//             occasion: [],
//             price: [],
//             weight: []
//           })} className="clear-filters">
//             Clear All
//           </button>
//         </div>

//         <div className="filter-group">
//           <h3>Categories</h3>
//           {categories.map(category => (
//             <div 
//               key={category} 
//               className={`filter-item ${isFilterActive('category', category) ? 'active' : ''}`}
//               onClick={() => toggleFilter('category', category)}
//             >
//               <div className="filter-checkbox">
//                 {isFilterActive('category', category) && <FaCheck className="check-icon" />}
//               </div>
//               <span className="filter-label-text">{category}</span>
//             </div>
//           ))}
//         </div>

//         <div className="filter-group">
//           <h3>Occasions</h3>
//           {occasions.map(occasion => (
//             <div 
//               key={occasion} 
//               className={`filter-item ${isFilterActive('occasion', occasion) ? 'active' : ''}`}
//               onClick={() => toggleFilter('occasion', occasion)}
//             >
//               <div className="filter-checkbox">
//                 {isFilterActive('occasion', occasion) && <FaCheck className="check-icon" />}
//               </div>
//               <span className="filter-label-text">{occasion}</span>
//             </div>
//           ))}
//         </div>

//         <div className="filter-group">
//           <h3>Price Range (₹)</h3>
//           {priceRanges.map(range => (
//             <div 
//               key={range.label} 
//               className={`filter-item ${isFilterActive('price', range) ? 'active' : ''}`}
//               onClick={() => toggleFilter('price', range)}
//             >
//               <div className="filter-checkbox">
//                 {isFilterActive('price', range) && <FaCheck className="check-icon" />}
//               </div>
//               <span className="filter-label-text">{range.label}</span>
//             </div>
//           ))}
//         </div>

//         <div className="filter-group">
//           <h3>Weight</h3>
//           {weights.map(weight => (
//             <div 
//               key={weight} 
//               className={`filter-item ${isFilterActive('weight', weight) ? 'active' : ''}`}
//               onClick={() => toggleFilter('weight', weight)}
//             >
//               <div className="filter-checkbox">
//                 {isFilterActive('weight', weight) && <FaCheck className="check-icon" />}
//               </div>
//               <span className="filter-label-text">{weight}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   const ProductCard = ({ cake }) => {
//     const navigate = useNavigate();
//     const [imageError, setImageError] = useState(false);

//     const handleCardClick = () => {
//       navigate(`/cake/${cake._id}`);
//     };

//     const handleAddToCart = (e) => {
//       e.stopPropagation();
//       addToCart({
//         ...cake,
//         quantity: 1,
//         image: cake.image ? cake.image : 'default-cake.jpg'
//       });
      
//       // Show a quick confirmation
//       const button = e.target.closest('.add-to-cart');
//       const originalText = button.innerHTML;
//       button.innerHTML = '✓ Added!';
//       button.style.background = '#4caf50';
      
//       setTimeout(() => {
//         button.innerHTML = originalText;
//         button.style.background = '';
//       }, 1500);
//     };

//     const handleImageError = () => {
//       setImageError(true);
//     };

//     const getImageUrl = () => {
//       if (imageError) {
//         return createPlaceholderSVG(300, 200, 'No Image');
//       }
//       return cake.image 
//         ? `${API_BASE_URL}/uploads/${cake.image}`
//         : createPlaceholderSVG(300, 200, 'No Image');
//     };

//     const discountPercentage = cake.discountedPrice && cake.price > 0
//       ? Math.round((1 - cake.discountedPrice / cake.price) * 100)
//       : 0;

//     return (
//       <div className="product-card" onClick={handleCardClick}>
//         {cake.isBestSeller && <div className="badge best-seller">Best Seller</div>}
//         {cake.isNew && <div className="badge new">New</div>}
        
//         <div className="product-image">
//           <img 
//             src={getImageUrl()}
//             alt={cake.name}
//             onError={handleImageError}
//           />
//         </div>
        
//         <div className="product-info">
//           <h3>{cake.name}</h3>
//           <div className="weight">{cake.weight || '500g'}</div>
//           <div className="vendor">By {cake.vendorId?.businessName || 'Unknown Vendor'}</div>
          
//           <div className="rating">
//             <FaStar className="star" />
//             <FaStar className="star" />
//             <FaStar className="star" />
//             <FaStar className="star" />
//             <FaStar className="star half" />
//             <span>(4.8)</span>
//           </div>
          
//           <div className="pricing">
//             <span className="price">₹{cake.discountedPrice || cake.price}</span>
//             {cake.discountedPrice && cake.discountedPrice < cake.price && (
//               <>
//                 <span className="original-price">₹{cake.price}</span>
//                 <span className="discount">{discountPercentage}% off</span>
//               </>
//             )}
//           </div>
          
//           <button className="add-to-cart" onClick={handleAddToCart}>
//             <FaShoppingCart /> Add to Cart
//           </button>
//         </div>
//       </div>
//     );
//   };

//   const ProductGrid = () => {
//     // Apply all active filters to the cakes
//     const filteredCakes = cakes.filter(cake => {
//       // Filter by category
//       if (activeFilters.category && activeFilters.category.length > 0) {
//         // Handle "All Cakes" specially
//         if (activeFilters.category.includes('All Cakes')) {
//           // If "All Cakes" is selected, don't filter by category
//         } else if (!activeFilters.category.includes(cake.category)) {
//           return false;
//         }
//       }
      
//       // Filter by occasion
//       if (activeFilters.occasion && activeFilters.occasion.length > 0) {
//         // Assuming cake has an occasions array field
//         if (!cake.occasions || !cake.occasions.some(occasion => 
//             activeFilters.occasion.includes(occasion))) {
//           return false;
//         }
//       }
      
//       // Filter by price range
//       if (activeFilters.price && activeFilters.price.length > 0) {
//         const price = cake.discountedPrice || cake.price;
//         const matchesPrice = activeFilters.price.some(range => {
//           return price >= range.min && price <= range.max;
//         });
//         if (!matchesPrice) return false;
//       }
      
//       // Filter by weight
//       if (activeFilters.weight && activeFilters.weight.length > 0) {
//         if (!activeFilters.weight.includes(cake.weight)) return false;
//       }
      
//       return true;
//     });

//     const sortedCakes = [...filteredCakes].sort((a, b) => {
//       const priceA = a.discountedPrice || a.price;
//       const priceB = b.discountedPrice || b.price;
      
//       switch (sortBy) {
//         case 'price-low-high':
//           return priceA - priceB;
//         case 'price-high-low':
//           return priceB - priceA;
//         case 'newest':
//           return new Date(b.createdAt) - new Date(a.createdAt);
//         default:
//           return 0;
//       }
//     });

//     if (loading) {
//       return (
//         <div className="loading">
//           <div className="loading-spinner"></div>
//           <p>Loading delicious cakes...</p>
//         </div>
//       );
//     }

//     if (error) {
//       return (
//         <div className="error-message">
//           <p>{error}</p>
//           <button onClick={fetchCakes}>Try Again</button>
//         </div>
//       );
//     }

//     return (
//       <div className="product-grid">
//         <div className="grid-header">
//           <h2>Fresh Cakes ({sortedCakes.length})</h2>
//           <div className="sort-options">
//             <span className="sort-label">Sort by:</span>
//             <div className="custom-select">
//               <select 
//                 value={sortBy} 
//                 onChange={(e) => setSortBy(e.target.value)}
//                 className="sort-select"
//               >
//                 <option value="relevance">Relevance</option>
//                 <option value="price-low-high">Price: Low to High</option>
//                 <option value="price-high-low">Price: High to Low</option>
//                 <option value="newest">Newest</option>
//               </select>
//               <FaChevronDown className="select-arrow" />
//             </div>
//           </div>
//         </div>
        
//         <div className="grid">
//           {sortedCakes.length === 0 ? (
//             <div className="no-cakes-found">
//               <p>No cakes found matching your filters.</p>
//               <button onClick={() => setActiveFilters({
//                 category: [],
//                 occasion: [],
//                 price: [],
//                 weight: []
//               })}>Clear Filters</button>
//             </div>
//           ) : (
//             sortedCakes.map(cake => (
//               <ProductCard key={cake._id} cake={cake} />
//             ))
//           )}
//         </div>
//       </div>
//     );
//   };

//   const Footer = () => {
//     return (
//       <footer className="footer">
//         <div className="container">
//           <div className="footer-top">
//             <div className="footer-column">
//               <h3>Shop By Category</h3>
//               <ul>
//                 <li><a href="/">Flowers</a></li>
//                 <li><a href="/">Cakes</a></li>
//                 <li><a href="/">Gifts</a></li>
//                 <li><a href="/">Plants</a></li>
//                 <li><a href="/">Personalised Gifts</a></li>
//               </ul>
//             </div>
            
//             <div className="footer-column">
//               <h3>Help & Support</h3>
//               <ul>
//                 <li><a href="/">Track Order</a></li>
//                 <li><a href="/">FAQs</a></li>
//                 <li><a href="/">Cancellation Policy</a></li>
//                 <li><a href="/">Shipping Policy</a></li>
//                 <li><a href="/">Contact Us</a></li>
//               </ul>
//             </div>
            
//             <div className="footer-column">
//               <h3>About Us</h3>
//               <ul>
//                 <li><a href="/">Our Story</a></li>
//                 <li><a href="/">Careers</a></li>
//                 <li><a href="/">Terms & Conditions</a></li>
//                 <li><a href="/">Privacy Policy</a></li>
//                 <li><a href="/">Sitemap</a></li>
//               </ul>
//             </div>
            
//             <div className="footer-column">
//               <h3>Subscribe to Newsletter</h3>
//               <p>Get the latest updates on new products and upcoming sales</p>
//               <div className="newsletter">
//                 <input type="email" placeholder="Your email address" />
//                 <button>Subscribe</button>
//               </div>
//               <div className="app-download">
//                 <h4>Download App</h4>
//                 <div className="app-buttons">
//                   <button className="app-store">App Store</button>
//                   <button className="play-store">Google Play</button>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <div className="footer-bottom">
//             <div className="copyright">© 2025 CakeUP. All Rights Reserved.</div>
//             <div className="payment-methods">
//               <span>We accept:</span>
//               <div className="payment-icons">
//                 <span>Visa</span>
//                 <span>Mastercard</span>
//                 <span>PayPal</span>
//                 <span>UPI</span>
//               </div>
//             </div>
//             <div className="social-media">
//               <a href="/">Facebook</a>
//               <a href="/">Twitter</a>
//               <a href="/">Instagram</a>
//               <a href="/">Pinterest</a>
//             </div>
//             <div className="security-badge">
//               <span>🔒 Secure Payment • 🚚 Fast Delivery • 👍 100% Quality Guarantee</span>
//             </div>
//           </div>
//         </div>
//       </footer>
//     );
//   };

//   return (
//     <div className="home-page">
//       <Header 
//         onLoginClick={handleLoginClick}
//         onLogoutClick={handleLogoutClick}
//       />
//       <div className="main-content">
//         <HeroBanner />
//         <div className="container content-area">
//           <button 
//             className="mobile-filter-toggle"
//             onClick={() => setShowFilters(!showFilters)}
//           >
//             <FaFilter /> {showFilters ? 'Hide Filters' : 'Show Filters'}
//           </button>
//           <div className="content-wrapper">
//             <div className={`filters-sidebar ${showFilters ? 'show' : ''}`}>
//               <FilterSection />
//             </div>
//             <ProductGrid />
//           </div>
//         </div>
//       </div>
//       <Footer />
      
//       {showLogin && (
//         <Login 
//           onClose={handleCloseLogin}
//           onSwitchToSignup={handleSwitchToSignup}
//         />
//       )}
      
//       {showSignup && (
//         <Signup 
//           onClose={handleCloseSignup}
//           onSwitchToLogin={handleSwitchToLogin}
//         />
//       )}
//     </div>
//   );
// };

// export default HomePage;



//  ----------------------------------------------------------------------------------------------------


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';
import { FaRobot, FaStar, FaShoppingCart, FaFilter, FaCheck, FaChevronDown, FaStore, FaShoppingBag } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Login from './Login';
import Signup from './Signup';
import axios from 'axios';

const Header = ({ onLoginClick, onLogoutClick }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { getCartItemsCount } = useCart();

  const handleCakeBotClick = () => {
    navigate('/cakebot');
  };

  const handleLogout = () => {
    logout();
    onLogoutClick();
  };

  const handleTrackOrder = () => {
    if (user) {
      navigate('/orders');
    } else {
      onLoginClick();
    }
  };

  return (
    <header className="header">
      <div className="top-bar">
        <div className="container">
          <div className="account-links">
            <a href="#" onClick={handleTrackOrder}>Track Order</a>
            <a href="/">My Account</a>
            <a href="/">Wishlist</a>
            {user && (
              <span className="welcome-user">
                Welcome, {user.name}!
              </span>
            )}
          </div>
        </div>
      </div>
      
      <div className="main-header">
        <div className="container">
          <div className="logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
            <h1>CakeUp</h1>
            <span className="tagline">Artisanal Cakes Marketplace</span>
          </div>
          
          <div className="search-bar">
            <input type="text" placeholder="Search for cakes, flowers, gifts..." />
            <button>Search</button>
          </div>
          
          <button className="cakebot-button" onClick={handleCakeBotClick}>
            <FaRobot className="cakebot-icon" />
            <span>CakeBot</span>
          </button>
          
          <div className="header-actions">
            <div className="location">
              <span>Deliver to: Delhi</span>
            </div>
            <div className="cart" onClick={() => navigate('/checkout')}>
              <FaShoppingCart className="cart-icon" />
              <span className="cart-count">{getCartItemsCount()}</span>
            </div>
            
            {user ? (
              <div className="user-menu">
                <span className="user-greeting">Hi, {user.name}</span>
                {(user.role === 'vendor' || user.role === 'admin') && (
                  <div className="vendor-buttons">
                    <button 
                      className="vendor-dashboard-button"
                      onClick={() => navigate('/vendor/dashboard?tab=cakes')}
                    >
                      <FaStore /> My Products
                    </button>
                    <button 
                      className="vendor-dashboard-button"
                      onClick={() => navigate('/vendor/dashboard?tab=orders')}
                    >
                      <FaShoppingBag /> My Orders
                    </button>
                  </div>
                )}
                <button 
                  className="auth-button logout"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                className="auth-button login"
                onClick={onLoginClick}
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
      
      <nav className="main-nav">
        <div className="container">
          <ul>
            <li><a href="/" className="active">Cakes</a></li>
            <li><a href="/">Flowers</a></li>
            <li><a href="/">Gifts</a></li>
            <li><a href="/">Occasions</a></li>
            <li><a href="/">Best Sellers</a></li>
            <li><a href="/">New Arrivals</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

const HomePage = () => {
  const [activeFilters, setActiveFilters] = useState({
    category: [],
    occasion: [],
    price: [],
    weight: []
  });
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [showFilters, setShowFilters] = useState(false);
  const { user } = useAuth();
  const { addToCart } = useCart();

  const API_BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    fetchCakes();
  }, []);

  const fetchCakes = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/cakes`);
      setCakes(response.data);
    } catch (error) {
      console.error('Error fetching cakes:', error);
      setError('Failed to load cakes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoginClick = () => {
    setShowLogin(true);
  };

  const handleLogoutClick = () => {
    console.log('User logged out');
  };

  const handleCloseLogin = () => {
    setShowLogin(false);
  };

  const handleSwitchToSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  const handleCloseSignup = () => {
    setShowSignup(false);
  };

  const handleSwitchToLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  const categories = ['All Cakes', 'Eggless Cakes', 'Designer Cakes', 'Photo Cakes', 'Theme Cakes'];
  const occasions = ['Birthday', 'Anniversary', 'Valentine', 'Wedding', 'Congratulations'];
  const priceRanges = [
    { label: 'Under ₹500', min: 0, max: 500 },
    { label: '₹500 - ₹1000', min: 500, max: 1000 },
    { label: '₹1000 - ₹1500', min: 1000, max: 1500 },
    { label: 'Over ₹1500', min: 1500, max: 10000 }
  ];
  const weights = ['500g', '750g', '1kg', '1.5kg', '2kg'];

  // Create a simple SVG placeholder as a data URL
  const createPlaceholderSVG = (width, height, text) => {
    const svgContent = `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#f5f5f5"/>
        <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="14" fill="#666" text-anchor="middle" dy=".3em">${text}</text>
      </svg>
    `;
    return `data:image/svg+xml;base64,${btoa(svgContent)}`;
  };

  const HeroBanner = () => {
    return (
      <div className="hero-banner">
        <div className="hero-content container">
          <h1>Delicious Cakes for Every Occasion</h1>
          <p>Freshly baked, handcrafted cakes delivered to your doorstep</p>
          <div className="hero-cta">
            <button className="cta-button primary" onClick={() => window.scrollTo({ top: document.querySelector('.content-area').offsetTop, behavior: 'smooth' })}>
              Shop Now
            </button>
            {!user && (
              <button className="cta-button secondary" onClick={handleLoginClick}>
                Become a Vendor
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const FilterSection = () => {
    const toggleFilter = (filterType, value) => {
      setActiveFilters(prev => {
        const currentFilters = prev[filterType] || [];
        
        // For price ranges, we need to handle object comparison
        if (filterType === 'price') {
          const isAlreadySelected = currentFilters.some(
            item => item.min === value.min && item.max === value.max
          );
          
          if (isAlreadySelected) {
            return {
              ...prev,
              [filterType]: currentFilters.filter(
                item => !(item.min === value.min && item.max === value.max)
              )
            };
          } else {
            return {
              ...prev,
              [filterType]: [...currentFilters, value]
            };
          }
        }
        
        // For other filter types (string values)
        if (currentFilters.includes(value)) {
          return {
            ...prev,
            [filterType]: currentFilters.filter(item => item !== value)
          };
        } else {
          return {
            ...prev,
            [filterType]: [...currentFilters, value]
          };
        }
      });
    };

    const isFilterActive = (filterType, value) => {
      if (filterType === 'price') {
        return activeFilters.price.some(
          item => item.min === value.min && item.max === value.max
        );
      }
      return activeFilters[filterType]?.includes(value);
    };

    return (
      <div className="filters">
        <div className="filter-header">
          <FaFilter />
          <h3>Filters</h3>
          <button onClick={() => setActiveFilters({
            category: [],
            occasion: [],
            price: [],
            weight: []
          })} className="clear-filters">
            Clear All
          </button>
        </div>

        <div className="filter-group">
          <h3>Categories</h3>
          {categories.map(category => (
            <div 
              key={category} 
              className={`filter-item ${isFilterActive('category', category) ? 'active' : ''}`}
              onClick={() => toggleFilter('category', category)}
            >
              <div className="filter-checkbox">
                {isFilterActive('category', category) && <FaCheck className="check-icon" />}
              </div>
              <span className="filter-label-text">{category}</span>
            </div>
          ))}
        </div>

        <div className="filter-group">
          <h3>Occasions</h3>
          {occasions.map(occasion => (
            <div 
              key={occasion} 
              className={`filter-item ${isFilterActive('occasion', occasion) ? 'active' : ''}`}
              onClick={() => toggleFilter('occasion', occasion)}
            >
              <div className="filter-checkbox">
                {isFilterActive('occasion', occasion) && <FaCheck className="check-icon" />}
              </div>
              <span className="filter-label-text">{occasion}</span>
            </div>
          ))}
        </div>

        <div className="filter-group">
          <h3>Price Range (₹)</h3>
          {priceRanges.map(range => (
            <div 
              key={range.label} 
              className={`filter-item ${isFilterActive('price', range) ? 'active' : ''}`}
              onClick={() => toggleFilter('price', range)}
            >
              <div className="filter-checkbox">
                {isFilterActive('price', range) && <FaCheck className="check-icon" />}
              </div>
              <span className="filter-label-text">{range.label}</span>
            </div>
          ))}
        </div>

        <div className="filter-group">
          <h3>Weight</h3>
          {weights.map(weight => (
            <div 
              key={weight} 
              className={`filter-item ${isFilterActive('weight', weight) ? 'active' : ''}`}
              onClick={() => toggleFilter('weight', weight)}
            >
              <div className="filter-checkbox">
                {isFilterActive('weight', weight) && <FaCheck className="check-icon" />}
              </div>
              <span className="filter-label-text">{weight}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const ProductCard = ({ cake }) => {
    const navigate = useNavigate();
    const [imageError, setImageError] = useState(false);

    const handleCardClick = () => {
      navigate(`/cake/${cake._id}`);
    };

    const handleAddToCart = (e) => {
      e.stopPropagation();
      addToCart({
        ...cake,
        quantity: 1,
        image: cake.image ? cake.image : 'default-cake.jpg'
      });
      
      // Show a quick confirmation
      const button = e.target.closest('.add-to-cart');
      const originalText = button.innerHTML;
      button.innerHTML = '✓ Added!';
      button.style.background = '#4caf50';
      
      setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
      }, 1500);
    };

    const handleImageError = () => {
      setImageError(true);
    };

    const getImageUrl = () => {
      if (imageError) {
        return createPlaceholderSVG(300, 200, 'No Image');
      }
      return cake.image 
        ? `${API_BASE_URL}/uploads/${cake.image}`
        : createPlaceholderSVG(300, 200, 'No Image');
    };

    const discountPercentage = cake.discountedPrice && cake.price > 0
      ? Math.round((1 - cake.discountedPrice / cake.price) * 100)
      : 0;

    return (
      <div className="product-card" onClick={handleCardClick}>
        {cake.isBestSeller && <div className="badge best-seller">Best Seller</div>}
        {cake.isNew && <div className="badge new">New</div>}
        
        <div className="product-image">
          <img 
            src={getImageUrl()}
            alt={cake.name}
            onError={handleImageError}
          />
          <button className="quick-view">Quick View</button>
        </div>
        
        <div className="product-info">
          <h3>{cake.name}</h3>
          <div className="weight">{cake.weight || '500g'}</div>
          <div className="vendor">By {cake.vendorId?.businessName || 'Unknown Vendor'}</div>
          
          <div className="rating">
            <div className="stars">
              <FaStar className="star" />
              <FaStar className="star" />
              <FaStar className="star" />
              <FaStar className="star" />
              <FaStar className="star half" />
            </div>
            <span className="rating-count">(4.8)</span>
          </div>
          
          <div className="pricing">
            <span className="price">₹{cake.discountedPrice || cake.price}</span>
            {cake.discountedPrice && cake.discountedPrice < cake.price && (
              <>
                <span className="original-price">₹{cake.price}</span>
                <span className="discount">{discountPercentage}% off</span>
              </>
            )}
          </div>
          
          <button className="add-to-cart" onClick={handleAddToCart}>
            <FaShoppingCart /> Add to Cart
          </button>
        </div>
      </div>
    );
  };

  const ProductGrid = () => {
    // Apply all active filters to the cakes
    const filteredCakes = cakes.filter(cake => {
      // Filter by category
      if (activeFilters.category && activeFilters.category.length > 0) {
        // Handle "All Cakes" specially
        if (activeFilters.category.includes('All Cakes')) {
          // If "All Cakes" is selected, don't filter by category
        } else if (!activeFilters.category.includes(cake.category)) {
          return false;
        }
      }
      
      // Filter by occasion
      if (activeFilters.occasion && activeFilters.occasion.length > 0) {
        // Assuming cake has an occasions array field
        if (!cake.occasions || !cake.occasions.some(occasion => 
            activeFilters.occasion.includes(occasion))) {
          return false;
        }
      }
      
      // Filter by price range
      if (activeFilters.price && activeFilters.price.length > 0) {
        const price = cake.discountedPrice || cake.price;
        const matchesPrice = activeFilters.price.some(range => {
          return price >= range.min && price <= range.max;
        });
        if (!matchesPrice) return false;
      }
      
      // Filter by weight
      if (activeFilters.weight && activeFilters.weight.length > 0) {
        if (!activeFilters.weight.includes(cake.weight)) return false;
      }
      
      return true;
    });

    const sortedCakes = [...filteredCakes].sort((a, b) => {
      const priceA = a.discountedPrice || a.price;
      const priceB = b.discountedPrice || b.price;
      
      switch (sortBy) {
        case 'price-low-high':
          return priceA - priceB;
        case 'price-high-low':
          return priceB - priceA;
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        default:
          return 0;
      }
    });

    if (loading) {
      return (
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading delicious cakes...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={fetchCakes}>Try Again</button>
        </div>
      );
    }

    return (
      <div className="product-grid">
        <div className="grid-header">
          <h2>Fresh Cakes ({sortedCakes.length})</h2>
          <div className="sort-options">
            <span className="sort-label">Sort by:</span>
            <div className="custom-select">
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
              <FaChevronDown className="select-arrow" />
            </div>
          </div>
        </div>
        
        <div className="grid">
          {sortedCakes.length === 0 ? (
            <div className="no-cakes-found">
              <p>No cakes found matching your filters.</p>
              <button onClick={() => setActiveFilters({
                category: [],
                occasion: [],
                price: [],
                weight: []
              })}>Clear Filters</button>
            </div>
          ) : (
            sortedCakes.map(cake => (
              <ProductCard key={cake._id} cake={cake} />
            ))
          )}
        </div>
      </div>
    );
  };

  const Footer = () => {
    return (
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-column">
              <h3>Shop By Category</h3>
              <ul>
                <li><a href="/">Flowers</a></li>
                <li><a href="/">Cakes</a></li>
                <li><a href="/">Gifts</a></li>
                <li><a href="/">Plants</a></li>
                <li><a href="/">Personalised Gifts</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>Help & Support</h3>
              <ul>
                <li><a href="/">Track Order</a></li>
                <li><a href="/">FAQs</a></li>
                <li><a href="/">Cancellation Policy</a></li>
                <li><a href="/">Shipping Policy</a></li>
                <li><a href="/">Contact Us</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>About Us</h3>
              <ul>
                <li><a href="/">Our Story</a></li>
                <li><a href="/">Careers</a></li>
                <li><a href="/">Terms & Conditions</a></li>
                <li><a href="/">Privacy Policy</a></li>
                <li><a href="/">Sitemap</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>Subscribe to Newsletter</h3>
              <p>Get the latest updates on new products and upcoming sales</p>
              <div className="newsletter">
                <input type="email" placeholder="Your email address" />
                <button>Subscribe</button>
              </div>
              <div className="app-download">
                <h4>Download App</h4>
                <div className="app-buttons">
                  <button className="app-store">App Store</button>
                  <button className="play-store">Google Play</button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <div className="copyright">© 2025 CakeUP. All Rights Reserved.</div>
            <div className="payment-methods">
              <span>We accept:</span>
              <div className="payment-icons">
                <span>Visa</span>
                <span>Mastercard</span>
                <span>PayPal</span>
                <span>UPI</span>
              </div>
            </div>
            <div className="social-media">
              <a href="/">Facebook</a>
              <a href="/">Twitter</a>
              <a href="/">Instagram</a>
              <a href="/">Pinterest</a>
            </div>
            <div className="security-badge">
              <span>🔒 Secure Payment • 🚚 Fast Delivery • 👍 100% Quality Guarantee</span>
            </div>
          </div>
        </div>
      </footer>
    );
  };

  return (
    <div className="home-page">
      <Header 
        onLoginClick={handleLoginClick}
        onLogoutClick={handleLogoutClick}
      />
      <div className="main-content">
        <HeroBanner />
        <div className="container content-area">
          <button 
            className="mobile-filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter /> {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
          <div className="content-wrapper">
            <div className={`filters-sidebar ${showFilters ? 'show' : ''}`}>
              <FilterSection />
            </div>
            <ProductGrid />
          </div>
        </div>
      </div>
      <Footer />
      
      {showLogin && (
        <Login 
          onClose={handleCloseLogin}
          onSwitchToSignup={handleSwitchToSignup}
        />
      )}
      
      {showSignup && (
        <Signup 
          onClose={handleCloseSignup}
          onSwitchToLogin={handleSwitchToLogin}
        />
      )}
    </div>
  );
};

export default HomePage;