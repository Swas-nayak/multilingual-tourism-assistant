import React, { useState, useEffect } from 'react';
import { hotelAPI, destinationAPI } from '../api';

function HotelManager({ language, onMessage }) {
  const [hotels, setHotels] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filterDestination, setFilterDestination] = useState('');
  const [filterRating, setFilterRating] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    destination_id: '',
    description: '',
    rating: '',
    price_per_night: '',
    amenities: '',
    contact: ''
  });

  useEffect(() => {
    loadHotels();
    loadDestinations();
  }, []);

  const loadHotels = async () => {
    setLoading(true);
    try {
      const response = await hotelAPI.list(
        0,
        100,
        filterDestination ? parseInt(filterDestination) : null,
        filterRating ? parseFloat(filterRating) : null
      );
      setHotels(response.data);
    } catch (error) {
      onMessage('Error loading hotels', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadDestinations = async () => {
    try {
      const response = await destinationAPI.list(0, 100);
      setDestinations(response.data);
    } catch (error) {
      console.error('Error loading destinations:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        destination_id: parseInt(formData.destination_id),
        rating: parseFloat(formData.rating),
        price_per_night: parseFloat(formData.price_per_night)
      };

      if (editingId) {
        await hotelAPI.update(editingId, submitData);
        onMessage('Hotel updated successfully', 'success');
      } else {
        await hotelAPI.create(submitData);
        onMessage('Hotel created successfully', 'success');
      }
      resetForm();
      loadHotels();
    } catch (error) {
      onMessage('Error saving hotel', 'error');
    }
  };

  const handleEdit = (hotel) => {
    setFormData(hotel);
    setEditingId(hotel.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this hotel?')) {
      try {
        await hotelAPI.delete(id);
        onMessage('Hotel deleted successfully', 'success');
        loadHotels();
      } catch (error) {
        onMessage('Error deleting hotel', 'error');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      destination_id: '',
      description: '',
      rating: '',
      price_per_night: '',
      amenities: '',
      contact: ''
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div>
      <div className="form-section">
        <div className="search-box">
          <select
            value={filterDestination}
            onChange={(e) => setFilterDestination(e.target.value)}
          >
            <option value="">All Destinations</option>
            {destinations.map(dest => (
              <option key={dest.id} value={dest.id}>{dest.name}</option>
            ))}
          </select>

          <select
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
          >
            <option value="">All Ratings</option>
            <option value="5">⭐ 5 Stars</option>
            <option value="4">⭐ 4+ Stars</option>
            <option value="3">⭐ 3+ Stars</option>
          </select>

          <button className="btn btn-primary" onClick={loadHotels}>
            Filter
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add Hotel'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label>Hotel Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Destination *</label>
              <select
                name="destination_id"
                value={formData.destination_id}
                onChange={handleInputChange}
                required
              >
                <option value="">Select a destination</option>
                {destinations.map(dest => (
                  <option key={dest.id} value={dest.id}>{dest.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>Rating (0-5) *</label>
                <input
                  type="number"
                  name="rating"
                  value={formData.rating}
                  onChange={handleInputChange}
                  required
                  step="0.1"
                  min="0"
                  max="5"
                />
              </div>

              <div className="form-group">
                <label>Price per Night ($) *</label>
                <input
                  type="number"
                  name="price_per_night"
                  value={formData.price_per_night}
                  onChange={handleInputChange}
                  required
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Amenities *</label>
              <textarea
                name="amenities"
                value={formData.amenities}
                onChange={handleInputChange}
                placeholder="e.g., Wi-Fi, Pool, Gym, Restaurant, Spa"
                required
              />
            </div>

            <div className="form-group">
              <label>Contact Information *</label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleInputChange}
                placeholder="Phone or email"
                required
              />
            </div>

            <div className="btn-group">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update Hotel' : 'Create Hotel'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Clear
              </button>
            </div>
          </form>
        )}
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      ) : (
        <div className="grid">
          {hotels.map(hotel => (
            <div key={hotel.id} className="card">
              <div className="card-header">
                <h3>{hotel.name}</h3>
              </div>
              <div className="card-body">
                <p><strong>Description:</strong> {hotel.description.substring(0, 100)}...</p>
                <p><strong>Rating:</strong> {'⭐'.repeat(Math.floor(hotel.rating))} ({hotel.rating}/5)</p>
                <p><strong>Price per Night:</strong> ${hotel.price_per_night.toFixed(2)}</p>
                <p><strong>Amenities:</strong> {hotel.amenities.substring(0, 80)}...</p>
                <p><strong>Contact:</strong> {hotel.contact}</p>
              </div>
              <div className="card-footer">
                <button className="btn btn-edit" onClick={() => handleEdit(hotel)}>
                  ✏️ Edit
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(hotel.id)}>
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {hotels.length === 0 && !loading && (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>No hotels found. Create one to get started!</p>
        </div>
      )}
    </div>
  );
}

export default HotelManager;
