import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";
import {
  FaRobot,
  FaStar,
  FaShoppingCart,
  FaFilter,
  FaCheck,
  FaChevronDown,
  FaStore,
  FaShoppingBag,
  FaSearch,
  FaHeart,
  FaUser,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaInstagram,
  FaTwitter,
  FaFacebookF,
  FaPinterest,
  FaShippingFast,
  FaShieldAlt,
  FaUndo,
  FaGift,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import Login from "./Login";
import Signup from "./Signup";
import axios from "axios";

const Header = ({ onLoginClick, onLogoutClick, onSearch }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { getCartItemsCount } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handleCakeBotClick = () => {
    navigate("/cakebot");
  };

  const handleLogout = () => {
    logout();
    onLogoutClick();
  };

  const handleTrackOrder = () => {
    if (user) {
      navigate("/orders");
    } else {
      onLoginClick();
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      document
        .querySelector(".content-area")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="header">
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="welcome-message">
              <span>Welcome to CakeUp - Artisanal Cakes Marketplace</span>
            </div>
            <div className="top-bar-links">
              <a href="#" onClick={handleTrackOrder}>
                <FaShippingFast style={{ marginRight: "5px" }} /> Track Order
              </a>
              <a href="/">
                <FaUser style={{ marginRight: "5px" }} /> My Account
              </a>
              <a href="/">
                <FaHeart style={{ marginRight: "5px" }} /> Wishlist
              </a>
              {user && (
                <span className="welcome-user">Welcome, {user.name}!</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="main-header">
        <div className="container">
          <div className="logo" onClick={() => navigate("/")}>
            <div className="logo-icon">
              <svg
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M50 15L15 50L50 85L85 50L50 15Z"
                  stroke="currentColor"
                  strokeWidth="5"
                />
                <circle cx="50" cy="50" r="20" fill="currentColor" />
                <path
                  d="M30 30L70 70M70 30L30 70"
                  stroke="currentColor"
                  strokeWidth="3"
                />
              </svg>
            </div>
            <div className="logo-text">
              <h1>CakeUp</h1>
              <span className="tagline">Artisanal Cakes Marketplace</span>
            </div>
          </div>

          <form
            className={`search-bar ${isSearchFocused ? "focused" : ""}`}
            onSubmit={handleSearchSubmit}
          >
            <div className="search-input-container">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search for cakes, flavors, occasions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => setSearchQuery("")}
                >
                  ×
                </button>
              )}
            </div>
            <button type="submit" className="search-button">
              Search
            </button>
          </form>

          <div className="header-actions">
            <button className="cakebot-button" onClick={handleCakeBotClick}>
              <FaRobot className="cakebot-icon" />
              <span>CakeBot</span>
            </button>

            <div className="cart" onClick={() => navigate("/checkout")}>
              <div className="cart-icon-container">
                <FaShoppingCart className="cart-icon" />
                <span className="cart-count">{getCartItemsCount()}</span>
              </div>
              <span className="cart-text">Cart</span>
            </div>

            {user ? (
              <div className="user-menu">
                <div className="user-avatar">
                  {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                </div>
                <div className="user-info">
                  <span className="user-greeting">Hi, {user.name}</span>
                  <div className="user-dropdown">
                    {(user.role === "vendor" || user.role === "admin") && (
                      <div className="vendor-buttons">
                        <button
                          className="vendor-dashboard-button"
                          onClick={() =>
                            navigate("/vendor/dashboard?tab=cakes")
                          }
                        >
                          <FaStore /> My Products
                        </button>
                        <button
                          className="vendor-dashboard-button"
                          onClick={() =>
                            navigate("/vendor/dashboard?tab=orders")
                          }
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
                </div>
              </div>
            ) : (
              <button className="auth-button login" onClick={onLoginClick}>
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>

      <nav className="main-nav">
        <div className="container">
          <ul>
            <li>
              <a href="/" className="active">
                All Cakes
              </a>
            </li>
            <li>
              <a href="/">Birthday Cakes</a>
            </li>
            <li>
              <a href="/">Anniversary Cakes</a>
            </li>
            <li>
              <a href="/">Designer Cakes</a>
            </li>
            <li>
              <a href="/">Eggless Cakes</a>
            </li>
            <li>
              <a href="/">Seasonal Specials</a>
            </li>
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
    weight: [],
  });
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [showFilters, setShowFilters] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const { user } = useAuth();
  const { addToCart } = useCart();
  const productGridRef = useRef(null);

  const API_BASE_URL = "http://localhost:5000";

  useEffect(() => {
    fetchCakes();
  }, []);

  const fetchCakes = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/cakes`);
      setCakes(response.data);
    } catch (error) {
      console.error("Error fetching cakes:", error);
      setError("Failed to load cakes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    if (!query.trim()) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    const lowerQuery = query.toLowerCase();

    const results = cakes.filter((cake) => {
      return (
        cake.name.toLowerCase().includes(lowerQuery) ||
        (cake.flavor && cake.flavor.toLowerCase().includes(lowerQuery)) ||
        (cake.occasion && cake.occasion.toLowerCase().includes(lowerQuery)) ||
        (cake.description &&
          cake.description.toLowerCase().includes(lowerQuery)) ||
        (cake.weight && cake.weight.toLowerCase().includes(lowerQuery))
      );
    });

    setSearchResults(results);

    if (results.length > 0 && productGridRef.current) {
      setTimeout(() => {
        const firstResultElement = document.getElementById(
          `cake-${results[0]._id}`
        );
        if (firstResultElement) {
          firstResultElement.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });

          firstResultElement.classList.add("highlight");
          setTimeout(() => {
            firstResultElement.classList.remove("highlight");
          }, 2000);
        }
      }, 300);
    }
  };

  const handleLoginClick = () => {
    setShowLogin(true);
  };

  const handleLogoutClick = () => {
    console.log("User logged out");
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

  const categories = [
    "All Cakes",
    "Eggless Cakes",
    "Designer Cakes",
    "Photo Cakes",
    "Theme Cakes",
  ];
  const occasions = [
    "Birthday",
    "Anniversary",
    "Valentine",
    "Wedding",
    "Congratulations",
  ];
  const priceRanges = [
    { label: "Under ₹500", min: 0, max: 500 },
    { label: "₹500 - ₹1000", min: 500, max: 1000 },
    { label: "₹1000 - ₹1500", min: 1000, max: 1500 },
    { label: "Over ₹1500", min: 1500, max: 10000 },
  ];
  const weights = ["500g", "750g", "1kg", "1.5kg", "2kg"];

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
          <div className="hero-text">
            <h1>Delicious Cakes for Every Occasion</h1>
            <p>
              Freshly baked, handcrafted cakes delivered to your doorstep. Made
              with love by local artisans.
            </p>
            <div className="hero-cta">
              <button
                className="cta-button primary"
                onClick={() =>
                  window.scrollTo({
                    top: document.querySelector(".content-area").offsetTop,
                    behavior: "smooth",
                  })
                }
              >
                Shop Now
              </button>
              {!user && (
                <button
                  className="cta-button secondary"
                  onClick={handleLoginClick}
                >
                  Become a Vendor
                </button>
              )}
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-cakes">
              <div className="floating-cake cake-1">
                <img
                  src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&auto=format&fit=crop&q=60&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJpcnRoZGF5JTIwY2FrZXxlbnwwfHwwfHx8MA%3D%3D"
                  alt="Birthday Cake"
                />
              </div>
              <div className="floating-cake cake-2">
                <img
                  src="https://plus.unsplash.com/premium_photo-1663839412026-51a44cfadfb8?w=600&auto=format&fit=crop&q=60&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmlydGhkYXl8ZW58MHx8MHx8fDA%3D"
                  alt="Birthday Cake"
                />
              </div>
              <div className="floating-cake cake-3">
                <img
                  src="https://images.unsplash.com/photo-1623428454614-abaf00244e52?w=600&auto=format&fit=crop&q=60&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2VkZGluZyUyMGNha2V8ZW58MHx8MHx8fDA%3D"
                  alt="Wedding Cake"
                />
              </div>
              <div className="floating-cake cake-4">
                <img
                  src="https://plus.unsplash.com/premium_photo-1713447395823-2e0b40b75a89?w=600&auto=format&fit=crop&q=60&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FrZXxlbnwwfHwwfHx8MA%3D%3D"
                  alt="Birthday Cake"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="hero-features">
          <div className="container">
            <div className="features-grid">
              <div className="feature">
                <FaShippingFast className="feature-icon" />
                <h3>Free Shipping</h3>
                <p>On orders over ₹999</p>
              </div>
              <div className="feature">
                <FaUndo className="feature-icon" />
                <h3>Freshness Guarantee</h3>
                <p>Always delivered fresh</p>
              </div>
              <div className="feature">
                <FaShieldAlt className="feature-icon" />
                <h3>Secure Payment</h3>
                <p>Safe & encrypted</p>
              </div>
              <div className="feature">
                <FaGift className="feature-icon" />
                <h3>Special Packaging</h3>
                <p>Gift-ready presentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const FilterSection = () => {
    const toggleFilter = (filterType, value) => {
      setActiveFilters((prev) => {
        const currentFilters = prev[filterType] || [];

        if (filterType === "price") {
          const isAlreadySelected = currentFilters.some(
            (item) => item.min === value.min && item.max === value.max
          );

          if (isAlreadySelected) {
            return {
              ...prev,
              [filterType]: currentFilters.filter(
                (item) => !(item.min === value.min && item.max === value.max)
              ),
            };
          } else {
            return {
              ...prev,
              [filterType]: [...currentFilters, value],
            };
          }
        }

        if (currentFilters.includes(value)) {
          return {
            ...prev,
            [filterType]: currentFilters.filter((item) => item !== value),
          };
        } else {
          return {
            ...prev,
            [filterType]: [...currentFilters, value],
          };
        }
      });
    };

    const isFilterActive = (filterType, value) => {
      if (filterType === "price") {
        return activeFilters.price.some(
          (item) => item.min === value.min && item.max === value.max
        );
      }
      return activeFilters[filterType]?.includes(value);
    };

    return (
      <div className="filters">
        <div className="filter-header">
          <FaFilter />
          <h3>Filters</h3>
          <button
            onClick={() =>
              setActiveFilters({
                category: [],
                occasion: [],
                price: [],
                weight: [],
              })
            }
            className="clear-filters"
          >
            Clear All
          </button>
        </div>

        <div className="filter-group">
          <h3>Categories</h3>
          {categories.map((category) => (
            <div
              key={category}
              className={`filter-item ${
                isFilterActive("category", category) ? "active" : ""
              }`}
              onClick={() => toggleFilter("category", category)}
            >
              <div className="filter-checkbox">
                {isFilterActive("category", category) && (
                  <FaCheck className="check-icon" />
                )}
              </div>
              <span className="filter-label-text">{category}</span>
            </div>
          ))}
        </div>

        <div className="filter-group">
          <h3>Occasions</h3>
          {occasions.map((occasion) => (
            <div
              key={occasion}
              className={`filter-item ${
                isFilterActive("occasion", occasion) ? "active" : ""
              }`}
              onClick={() => toggleFilter("occasion", occasion)}
            >
              <div className="filter-checkbox">
                {isFilterActive("occasion", occasion) && (
                  <FaCheck className="check-icon" />
                )}
              </div>
              <span className="filter-label-text">{occasion}</span>
            </div>
          ))}
        </div>

        <div className="filter-group">
          <h3>Price Range (₹)</h3>
          {priceRanges.map((range) => (
            <div
              key={range.label}
              className={`filter-item ${
                isFilterActive("price", range) ? "active" : ""
              }`}
              onClick={() => toggleFilter("price", range)}
            >
              <div className="filter-checkbox">
                {isFilterActive("price", range) && (
                  <FaCheck className="check-icon" />
                )}
              </div>
              <span className="filter-label-text">{range.label}</span>
            </div>
          ))}
        </div>

        <div className="filter-group">
          <h3>Weight</h3>
          {weights.map((weight) => (
            <div
              key={weight}
              className={`filter-item ${
                isFilterActive("weight", weight) ? "active" : ""
              }`}
              onClick={() => toggleFilter("weight", weight)}
            >
              <div className="filter-checkbox">
                {isFilterActive("weight", weight) && (
                  <FaCheck className="check-icon" />
                )}
              </div>
              <span className="filter-label-text">{weight}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const ProductCard = ({ cake, isHighlighted }) => {
    const navigate = useNavigate();
    const [imageError, setImageError] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const handleCardClick = () => {
      navigate(`/cake/${cake._id}`);
    };

    const handleAddToCart = (e) => {
      e.stopPropagation();
      addToCart({
        ...cake,
        quantity: 1,
        image: cake.image ? cake.image : "default-cake.jpg",
      });

      const button = e.target.closest(".add-to-cart");
      const originalText = button.innerHTML;
      button.innerHTML = "✓ Added!";
      button.style.background = "#4caf50";

      setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = "";
      }, 1500);
    };

    const handleImageError = () => {
      setImageError(true);
    };

    const getImageUrl = () => {
      if (imageError) {
        return createPlaceholderSVG(300, 200, "No Image");
      }
      return cake.image
        ? `${API_BASE_URL}/uploads/${cake.image}`
        : createPlaceholderSVG(300, 200, "No Image");
    };

    const discountPercentage =
      cake.discountedPrice && cake.price > 0
        ? Math.round((1 - cake.discountedPrice / cake.price) * 100)
        : 0;

    return (
      <div
        className={`product-card ${isHighlighted ? "highlight" : ""}`}
        id={`cake-${cake._id}`}
        onClick={handleCardClick}
      >
        {cake.isBestSeller && (
          <div className="badge best-seller">Best Seller</div>
        )}
        {cake.isNew && <div className="badge new">New</div>}

        <div className="product-image">
          <img src={getImageUrl()} alt={cake.name} onError={handleImageError} />
          <button className="quick-view">Quick View</button>
          <button
            className={`wishlist-button ${isWishlisted ? "active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              setIsWishlisted(!isWishlisted);
            }}
          >
            <FaHeart />
          </button>
        </div>

        <div className="product-info">
          <h3>{cake.name}</h3>
          <div className="weight">{cake.weight || "500g"}</div>
          <div className="vendor">
            By {cake.vendorId?.businessName || "Unknown Vendor"}
          </div>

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
    const filteredCakes = (isSearching ? searchResults : cakes).filter(
      (cake) => {
        if (activeFilters.category && activeFilters.category.length > 0) {
          if (activeFilters.category.includes("All Cakes")) {
          } else if (!activeFilters.category.includes(cake.category)) {
            return false;
          }
        }

        if (activeFilters.occasion && activeFilters.occasion.length > 0) {
          if (
            !cake.occasions ||
            !cake.occasions.some((occasion) =>
              activeFilters.occasion.includes(occasion)
            )
          ) {
            return false;
          }
        }

        if (activeFilters.price && activeFilters.price.length > 0) {
          const price = cake.discountedPrice || cake.price;
          const matchesPrice = activeFilters.price.some((range) => {
            return price >= range.min && price <= range.max;
          });
          if (!matchesPrice) return false;
        }

        if (activeFilters.weight && activeFilters.weight.length > 0) {
          if (!activeFilters.weight.includes(cake.weight)) return false;
        }

        return true;
      }
    );

    const sortedCakes = [...filteredCakes].sort((a, b) => {
      const priceA = a.discountedPrice || a.price;
      const priceB = b.discountedPrice || b.price;

      switch (sortBy) {
        case "price-low-high":
          return priceA - priceB;
        case "price-high-low":
          return priceB - priceA;
        case "newest":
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
      <div className="product-grid" ref={productGridRef}>
        <div className="grid-header">
          <h2>
            {isSearching
              ? `Search Results (${sortedCakes.length})`
              : `Fresh Cakes (${sortedCakes.length})`}
          </h2>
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

        {isSearching && sortedCakes.length === 0 && (
          <div className="search-no-results">
            <p>No cakes found matching your search.</p>
            <button onClick={() => setIsSearching(false)}>
              Show All Cakes
            </button>
          </div>
        )}

        <div className="grid">
          {sortedCakes.length === 0 && !isSearching ? (
            <div className="no-cakes-found">
              <p>No cakes found matching your filters.</p>
              <button
                onClick={() =>
                  setActiveFilters({
                    category: [],
                    occasion: [],
                    price: [],
                    weight: [],
                  })
                }
              >
                Clear Filters
              </button>
            </div>
          ) : (
            sortedCakes.map((cake) => (
              <ProductCard
                key={cake._id}
                cake={cake}
                isHighlighted={
                  isSearching &&
                  searchResults.some((result) => result._id === cake._id)
                }
              />
            ))
          )}
        </div>
      </div>
    );
  };

  const Footer = () => {
    return (
      <footer className="footer">
        <div className="footer-main">
          <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <div className="footer-logo">
                  <h2>CakeUp</h2>
                  <p>Artisanal Cakes Marketplace</p>
                </div>
                <p className="footer-description">
                  We connect cake lovers with talented local bakers to bring you
                  the finest handmade cakes for every occasion.
                </p>
                <div className="social-links">
                  <a href="https://www.instagram.com/eastern_serenade?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==">
                    <FaInstagram />
                  </a>
                </div>
              </div>

              <div className="footer-section">
                <h3>Quick Links</h3>
                <ul>
                  <li>
                    <a href="/">About Us</a>
                  </li>
                  <li>
                    <a href="/">Contact Us</a>
                  </li>
                  <li>
                    <a href="/">FAQs</a>
                  </li>
                  <li>
                    <a href="/">Terms & Conditions</a>
                  </li>
                  <li>
                    <a href="/">Privacy Policy</a>
                  </li>
                </ul>
              </div>

              <div className="footer-section">
                <h3>Shop</h3>
                <ul>
                  <li>
                    <a href="/">Birthday Cakes</a>
                  </li>
                  <li>
                    <a href="/">Anniversary Cakes</a>
                  </li>
                  <li>
                    <a href="/">Wedding Cakes</a>
                  </li>
                  <li>
                    <a href="/">Custom Cakes</a>
                  </li>
                  <li>
                    <a href="/">All Products</a>
                  </li>
                </ul>
              </div>

              <div className="footer-section">
                <h3>Contact Info</h3>
                <div className="contact-info">
                  <p>
                    <FaMapMarkerAlt /> Pune, Maharashtra
                  </p>
                  <p>
                    <FaPhone /> +91 8446474595
                  </p>
                  <p>
                    <FaEnvelope /> hello@cakeup.com
                  </p>
                </div>
                <div className="newsletter">
                  <h4>Follow our Poetry Page</h4>
                  <div className="newsletter-form">
                    <input type="email" placeholder="Your email address" />
                    <button
                      onClick={() =>
                        window.open(
                          "https://www.instagram.com/eastern_serenade?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
                          "_blank"
                        )
                      }
                    >
                      Follow
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <div className="footer-bottom-content">
              <div className="copyright">
                © 2025 CakeUp. All rights reserved.
              </div>
              <div className="payment-methods">
                <span>We accept:</span>
                <div className="payment-icons">
                  <span>Visa</span>
                  <span>Mastercard</span>
                  <span>UPI</span>
                </div>
              </div>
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
        onSearch={handleSearch}
      />
      <div className="main-content">
        <HeroBanner />
        <div className="container content-area">
          <button
            className="mobile-filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter /> {showFilters ? "Hide Filters" : "Show Filters"}
          </button>
          <div className="content-wrapper">
            <div className={`filters-sidebar ${showFilters ? "show" : ""}`}>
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
