import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './VendorCakeManager.css';

const VendorCakeManager = () => {
  const [cakes, setCakes] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    discountedPrice: '',
    weight: '500g',
    category: 'All Cakes',
    flavor: 'vanilla',
    occasion: '',
    isBestSeller: false,
    isNew: false,
    inStock: true,
    image: null
  });
  const [editingId, setEditingId] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { user } = useAuth();

  const API_BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    fetchCakes();
  }, []);

  const fetchCakes = async () => {
    try {
      const response = await axios.get('/cakes/vendor/my-cakes');
      setCakes(response.data);
    } catch (error) {
      console.error('Error fetching cakes:', error);
      setMessage('Error loading cakes');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: file });
    setImagePreview(file ? URL.createObjectURL(file) : null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    const submitData = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        submitData.append(key, value);
      }
    });

    try {
      if (editingId) {
        await axios.put(`/cakes/${editingId}`, submitData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage('Cake updated successfully!');
      } else {
        await axios.post('/cakes', submitData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage('Cake added successfully!');
      }
      
      resetForm();
      fetchCakes();
    } catch (error) {
      console.error('Error saving cake:', error);
      setMessage('Error saving cake: ' + (error.response?.data?.error || 'Please try again'));
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (cake) => {
    setFormData({
      name: cake.name,
      description: cake.description,
      price: cake.price,
      discountedPrice: cake.discountedPrice || '',
      weight: cake.weight,
      category: cake.category,
      flavor: cake.flavor || 'vanilla',
      occasion: cake.occasion ? cake.occasion.join(', ') : '',
      isBestSeller: cake.isBestSeller || false,
      isNew: cake.isNew || false,
      inStock: cake.inStock !== undefined ? cake.inStock : true,
      image: null
    });
    setImagePreview(cake.image ? `${API_BASE_URL}/uploads/${cake.image}` : null);
    setEditingId(cake._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this cake?')) return;
    
    try {
      await axios.delete(`/cakes/${id}`);
      setMessage('Cake deleted successfully!');
      fetchCakes();
    } catch (error) {
      console.error('Error deleting cake:', error);
      setMessage('Error deleting cake');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      discountedPrice: '',
      weight: '500g',
      category: 'All Cakes',
      flavor: 'vanilla',
      occasion: '',
      isBestSeller: false,
      isNew: false,
      inStock: true,
      image: null
    });
    setImagePreview(null);
    setEditingId(null);
    setMessage('');
  };

  return (
    <div className="vendor-cake-manager">
      <div className="manager-header">
        <h2>Manage Your Cakes</h2>
        <p>Welcome, {user?.name}! Add and manage your cake listings here.</p>
      </div>

      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      {/* ACTUAL FORM CONTENT - REPLACED THE COMMENT */}
      <form onSubmit={handleSubmit} className="cake-form">
        <div className="form-section">
          <h3>{editingId ? 'Edit Cake' : 'Add New Cake'}</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label>Cake Name *</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
                placeholder="Chocolate Truffle Cake"
              />
            </div>
            
            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                <option value="All Cakes">All Cakes</option>
                <option value="Eggless Cakes">Eggless Cakes</option>
                <option value="Designer Cakes">Designer Cakes</option>
                <option value="Photo Cakes">Photo Cakes</option>
                <option value="Theme Cakes">Theme Cakes</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea 
              name="description" 
              value={formData.description} 
              onChange={handleChange} 
              required 
              placeholder="Describe your delicious cake..."
              rows="3"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price (₹) *</label>
              <input 
                type="number" 
                name="price" 
                value={formData.price} 
                onChange={handleChange} 
                required 
                min="0"
                placeholder="499"
              />
            </div>
            
            <div className="form-group">
              <label>Discounted Price (₹)</label>
              <input 
                type="number" 
                name="discountedPrice" 
                value={formData.discountedPrice} 
                onChange={handleChange} 
                min="0"
                placeholder="399"
              />
            </div>
            
            <div className="form-group">
              <label>Weight *</label>
              <select name="weight" value={formData.weight} onChange={handleChange} required>
                <option value="500g">500g</option>
                <option value="750g">750g</option>
                <option value="1kg">1kg</option>
                <option value="1.5kg">1.5kg</option>
                <option value="2kg">2kg</option>
                <option value="custom">Custom</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Flavor</label>
              <select name="flavor" value={formData.flavor} onChange={handleChange}>
                <option value="vanilla">Vanilla</option>
                <option value="chocolate">Chocolate</option>
                <option value="strawberry">Strawberry</option>
                <option value="red-velvet">Red Velvet</option>
                <option value="butterscotch">Butterscotch</option>
                <option value="pineapple">Pineapple</option>
                <option value="mango">Mango</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Occasions (comma separated)</label>
              <input 
                type="text" 
                name="occasion" 
                value={formData.occasion} 
                onChange={handleChange} 
                placeholder="Birthday, Anniversary, Wedding"
              />
            </div>
          </div>

          <div className="form-row checkboxes">
            <div className="form-group checkbox">
              <label>
                <input 
                  type="checkbox" 
                  name="isBestSeller" 
                  checked={formData.isBestSeller} 
                  onChange={handleChange} 
                />
                Best Seller
              </label>
            </div>
            
            <div className="form-group checkbox">
              <label>
                <input 
                  type="checkbox" 
                  name="isNew" 
                  checked={formData.isNew} 
                  onChange={handleChange} 
                />
                New Arrival
              </label>
            </div>
            
            <div className="form-group checkbox">
              <label>
                <input 
                  type="checkbox" 
                  name="inStock" 
                  checked={formData.inStock} 
                  onChange={handleChange} 
                />
                In Stock
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Cake Image</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange} 
              className="file-input"
            />
            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Preview" />
                <button 
                  type="button" 
                  onClick={() => {
                    setFormData({...formData, image: null});
                    setImagePreview(null);
                  }}
                  className="remove-image"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Saving...' : editingId ? 'Update Cake' : 'Add Cake'}
          </button>
          <button type="button" onClick={resetForm} className="cancel-btn">
            Cancel
          </button>
        </div>
      </form>

      <div className="cakes-list">
        <h3>Your Cake Listings ({cakes.length})</h3>
        {cakes.length === 0 ? (
          <p className="no-cakes">No cakes listed yet. Add your first cake above!</p>
        ) : (
          <div className="cakes-grid">
            {cakes.map(cake => (
              <div key={cake._id} className="cake-card">
                <div className="cake-image">
                  {cake.image ? (
                    <img src={`${API_BASE_URL}/uploads/${cake.image}`} alt={cake.name} 
                         onError={(e) => {
                           e.target.src = 'https://via.placeholder.com/150?text=No+Image';
                         }} />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                  <div className="cake-badges">
                    {cake.isBestSeller && <span className="badge best-seller">Best Seller</span>}
                    {cake.isNew && <span className="badge new">New</span>}
                    {!cake.inStock && <span className="badge out-of-stock">Out of Stock</span>}
                  </div>
                </div>
                <div className="cake-info">
                  <h4>{cake.name}</h4>
                  <p className="cake-weight">{cake.weight}</p>
                  <div className="cake-price">
                    <span className="current-price">₹{cake.discountedPrice || cake.price}</span>
                    {cake.discountedPrice && (
                      <span className="original-price">₹{cake.price}</span>
                    )}
                  </div>
                  <div className="cake-actions">
                    <button 
                      onClick={() => handleEdit(cake)}
                      className="edit-btn"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(cake._id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorCakeManager;