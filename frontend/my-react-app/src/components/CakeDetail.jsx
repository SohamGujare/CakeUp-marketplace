
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaHeart, FaShare, FaArrowLeft } from 'react-icons/fa';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import './CakeDetail.css';

const CakeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [cake, setCake] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [relatedCakes, setRelatedCakes] = useState([]);
  const [addingToCart, setAddingToCart] = useState(false);
  const [imageError, setImageError] = useState(false);

  const API_BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    fetchCakeDetails();
  }, [id]);

  const fetchCakeDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/cakes/${id}`);
      setCake(response.data);
      
      // Fetch related cakes from the same category, excluding current cake
      const relatedResponse = await axios.get(
        `${API_BASE_URL}/api/cakes?category=${response.data.category}&limit=4`
      );
      setRelatedCakes(
        relatedResponse.data.filter(cake => cake._id !== response.data._id)
      );
    } catch (error) {
      console.error('Error fetching cake details:', error);
      setError('Failed to load cake details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    try {
      setAddingToCart(true);
      addToCart({
        ...cake,
        quantity,
        image: cake.image ? cake.image : 'default-cake.jpg'
      });
      console.log('Added to cart:', cake.name, 'Quantity:', quantity);
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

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

  const getImageUrl = () => {
    if (imageError) {
      return createPlaceholderSVG(500, 500, 'Image Not Available');
    }
    return cake.image ? `${API_BASE_URL}/uploads/${cake.image}` : 
      createPlaceholderSVG(500, 500, 'No Image Available');
  };

  const getRelatedImageUrl = (relatedCake) => {
    return relatedCake.image ? `${API_BASE_URL}/uploads/${relatedCake.image}` : 
      createPlaceholderSVG(200, 200, 'No Image');
  };

  const renderRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="star full" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStar key={i} className="star half" />);
      } else {
        stars.push(<FaStar key={i} className="star empty" />);
      }
    }
    
    return stars;
  };

  if (loading) {
    return (
      <div className="cake-detail-loading">
        <div className="loading-spinner"></div>
        <p>Loading cake details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cake-detail-error">
        <p>{error}</p>
        <div className="error-actions">
          <button onClick={fetchCakeDetails}>Try Again</button>
          <button onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    );
  }

  if (!cake) {
    return (
      <div className="cake-detail-error">
        <p>Cake not found</p>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="cake-detail-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>

      <div className="cake-detail-content">
        <div className="cake-images">
          <div className="main-image">
            <img 
              src={getImageUrl()}
              alt={cake.name}
              onError={handleImageError}
            />
          </div>
        </div>

        <div className="cake-info">
          <h1>{cake.name}</h1>
          <div className="cake-meta">
            <div className="rating">
              {renderRatingStars(cake.averageRating || 4.8)}
              <span>{cake.averageRating || 4.8} ({cake.reviewCount || 128} reviews)</span>
            </div>
            <div className="vendor">
              By <span>{cake.vendorId?.businessName || cake.vendor || 'Our Bakery'}</span>
            </div>
          </div>

          <div className="price-section">
            <div className="current-price">₹{cake.discountedPrice || cake.price}</div>
            {cake.discountedPrice && cake.discountedPrice < cake.price && (
              <>
                <div className="original-price">₹{cake.price}</div>
                <div className="discount">
                  {Math.round((1 - cake.discountedPrice / cake.price) * 100)}% off
                </div>
              </>
            )}
          </div>

          <div className="description">
            <h3>Description</h3>
            <p>{cake.description || 'A delicious cake perfect for any occasion. Made with high-quality ingredients and baked to perfection.'}</p>
          </div>

          <div className="details">
            <div className="detail-item">
              <span className="label">Weight:</span>
              <span className="value">{cake.weight || '500g'}</span>
            </div>
            <div className="detail-item">
              <span className="label">Flavor:</span>
              <span className="value">{cake.flavor || 'Vanilla'}</span>
            </div>
            <div className="detail-item">
              <span className="label">Category:</span>
              <span className="value">{cake.category || 'Cake'}</span>
            </div>
            <div className="detail-item">
              <span className="label">Occasion:</span>
              <span className="value">{cake.occasion || 'All Occasions'}</span>
            </div>
            <div className="detail-item">
              <span className="label">Eggless:</span>
              <span className="value">{cake.eggless ? 'Yes' : 'No'}</span>
            </div>
            {cake.servings && (
              <div className="detail-item">
                <span className="label">Serves:</span>
                <span className="value">{cake.servings} people</span>
              </div>
            )}
          </div>

          <div className="quantity-selector">
            <span>Quantity:</span>
            <div className="quantity-controls">
              <button 
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >-</button>
              <span>{quantity}</span>
              <button 
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= 10}
              >+</button>
            </div>
          </div>

          <div className="action-buttons">
            <button 
              className="add-to-cart-btn" 
              onClick={handleAddToCart}
              disabled={addingToCart}
            >
              {addingToCart ? (
                'Adding...'
              ) : (
                <>
                  <FaShoppingCart /> Add to Cart
                </>
              )}
            </button>
            <button className="buy-now-btn" onClick={handleBuyNow}>
              Buy Now
            </button>
            <button className="wishlist-btn">
              <FaHeart /> Wishlist
            </button>
            <button className="share-btn">
              <FaShare /> Share
            </button>
          </div>

          <div className="delivery-info">
            <h3>Delivery Information</h3>
            <p>Free delivery for orders above ₹499. Same-day delivery available in select areas.</p>
            <div className="delivery-options">
              <div className="delivery-option">
                <span className="option-title">Standard Delivery</span>
                <span className="option-details">Tomorrow • Free</span>
              </div>
              <div className="delivery-option">
                <span className="option-title">Express Delivery</span>
                <span className="option-details">Today • ₹99</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {relatedCakes.length > 0 && (
        <div className="related-cakes">
          <h2>You Might Also Like</h2>
          <div className="related-cakes-grid">
            {relatedCakes.map(relatedCake => (
              <div 
                key={relatedCake._id} 
                className="related-cake-card"
                onClick={() => navigate(`/cake/${relatedCake._id}`)}
              >
                <div className="related-cake-image">
                  <img 
                    src={getRelatedImageUrl(relatedCake)}
                    alt={relatedCake.name}
                    onError={(e) => {
                      e.target.src = createPlaceholderSVG(200, 200, 'No Image');
                    }}
                  />
                </div>
                <div className="related-cake-info">
                  <h4>{relatedCake.name}</h4>
                  <div className="related-cake-price">
                    ₹{relatedCake.discountedPrice || relatedCake.price}
                    {relatedCake.discountedPrice && relatedCake.discountedPrice < relatedCake.price && (
                      <span className="original-price">₹{relatedCake.price}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CakeDetail;