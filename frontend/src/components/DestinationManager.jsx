import React, { useState, useEffect } from 'react';
import { destinationAPI } from '../api';

function DestinationManager({ language, onMessage }) {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchCountry, setSearchCountry] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    description: '',
    attractions: '',
    best_season: '',
    latitude: '',
    longitude: '',
    image_url: ''
  });

  useEffect(() => {
    loadDestinations();
  }, []);

  const loadDestinations = async () => {
    setLoading(true);
    try {
      const response = await destinationAPI.list(0, 100, searchCountry);
      setDestinations(response.data);
    } catch (error) {
      onMessage('Error loading destinations', 'error');
    } finally {
      setLoading(false);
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
      if (editingId) {
        await destinationAPI.update(editingId, formData);
        onMessage('Destination updated successfully', 'success');
      } else {
        await destinationAPI.create(formData);
        onMessage('Destination created successfully', 'success');
      }
      resetForm();
      loadDestinations();
    } catch (error) {
      onMessage('Error saving destination', 'error');
    }
  };

  const handleEdit = (destination) => {
    setFormData(destination);
    setEditingId(destination.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this destination?')) {
      try {
        await destinationAPI.delete(id);
        onMessage('Destination deleted successfully', 'success');
        loadDestinations();
      } catch (error) {
        onMessage('Error deleting destination', 'error');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      country: '',
      description: '',
      attractions: '',
      best_season: '',
      latitude: '',
      longitude: '',
      image_url: ''
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div>
      <div className="form-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by country..."
            value={searchCountry}
            onChange={(e) => setSearchCountry(e.target.value)}
          />
          <button className="btn btn-primary" onClick={loadDestinations}>
            Search
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add Destination'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label>Destination Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Country *</label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                required
              />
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

            <div className="form-group">
              <label>Attractions *</label>
              <textarea
                name="attractions"
                value={formData.attractions}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Best Season *</label>
              <input
                type="text"
                name="best_season"
                value={formData.best_season}
                onChange={handleInputChange}
                placeholder="e.g., April-October"
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>Latitude</label>
                <input
                  type="number"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleInputChange}
                  step="0.0001"
                />
              </div>

              <div className="form-group">
                <label>Longitude</label>
                <input
                  type="number"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleInputChange}
                  step="0.0001"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Image URL</label>
              <input
                type="url"
                name="image_url"
                value={formData.image_url}
                onChange={handleInputChange}
              />
            </div>

            <div className="btn-group">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update Destination' : 'Create Destination'}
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
          {destinations.map(destination => (
            <div key={destination.id} className="card">
              {destination.image_url && (
                <img
                  src={destination.image_url}
                  alt={destination.name}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover'
                  }}
                />
              )}
              <div className="card-header">
                <h3>{destination.name}</h3>
              </div>
              <div className="card-body">
                <p><strong>Country:</strong> {destination.country}</p>
                <p><strong>Description:</strong> {destination.description.substring(0, 100)}...</p>
                <p><strong>Best Season:</strong> {destination.best_season}</p>
                <p><strong>Attractions:</strong> {destination.attractions.substring(0, 80)}...</p>
                {destination.latitude && (
                  <p><strong>Location:</strong> {destination.latitude.toFixed(4)}, {destination.longitude.toFixed(4)}</p>
                )}
              </div>
              <div className="card-footer">
                <button className="btn btn-edit" onClick={() => handleEdit(destination)}>
                  ✏️ Edit
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(destination.id)}>
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {destinations.length === 0 && !loading && (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>No destinations found. Create one to get started!</p>
        </div>
      )}
    </div>
  );
}

export default DestinationManager;
