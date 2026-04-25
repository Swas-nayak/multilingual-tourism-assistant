import React, { useState, useEffect } from 'react';
import { tourAPI, destinationAPI } from '../api';

function TourManager({ language, onMessage }) {
  const [tours, setTours] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filterDestination, setFilterDestination] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    destination_id: '',
    description: '',
    duration_days: '',
    price: '',
    difficulty_level: '',
    included_activities: '',
    max_participants: ''
  });

  useEffect(() => {
    loadTours();
    loadDestinations();
  }, []);

  const loadTours = async () => {
    setLoading(true);
    try {
      const response = await tourAPI.list(
        0,
        100,
        filterDestination ? parseInt(filterDestination) : null,
        filterDifficulty
      );
      setTours(response.data);
    } catch (error) {
      onMessage('Error loading tours', 'error');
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
        duration_days: parseInt(formData.duration_days),
        price: parseFloat(formData.price),
        max_participants: parseInt(formData.max_participants)
      };

      if (editingId) {
        await tourAPI.update(editingId, submitData);
        onMessage('Tour updated successfully', 'success');
      } else {
        await tourAPI.create(submitData);
        onMessage('Tour created successfully', 'success');
      }
      resetForm();
      loadTours();
    } catch (error) {
      onMessage('Error saving tour', 'error');
    }
  };

  const handleEdit = (tour) => {
    setFormData(tour);
    setEditingId(tour.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this tour?')) {
      try {
        await tourAPI.delete(id);
        onMessage('Tour deleted successfully', 'success');
        loadTours();
      } catch (error) {
        onMessage('Error deleting tour', 'error');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      destination_id: '',
      description: '',
      duration_days: '',
      price: '',
      difficulty_level: '',
      included_activities: '',
      max_participants: ''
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
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
          >
            <option value="">All Difficulty Levels</option>
            <option value="Easy">Easy</option>
            <option value="Moderate">Moderate</option>
            <option value="Hard">Hard</option>
          </select>

          <button className="btn btn-primary" onClick={loadTours}>
            Filter
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add Tour'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label>Tour Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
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
                <label>Duration (Days) *</label>
                <input
                  type="number"
                  name="duration_days"
                  value={formData.duration_days}
                  onChange={handleInputChange}
                  required
                  min="1"
                />
              </div>

              <div className="form-group">
                <label>Price ($) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>Difficulty Level *</label>
                <select
                  name="difficulty_level"
                  value={formData.difficulty_level}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select difficulty</option>
                  <option value="Easy">Easy</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              <div className="form-group">
                <label>Max Participants *</label>
                <input
                  type="number"
                  name="max_participants"
                  value={formData.max_participants}
                  onChange={handleInputChange}
                  required
                  min="1"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Included Activities *</label>
              <textarea
                name="included_activities"
                value={formData.included_activities}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="btn-group">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update Tour' : 'Create Tour'}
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
          {tours.map(tour => (
            <div key={tour.id} className="card">
              <div className="card-header">
                <h3>{tour.title}</h3>
              </div>
              <div className="card-body">
                <p><strong>Description:</strong> {tour.description.substring(0, 100)}...</p>
                <p><strong>Duration:</strong> {tour.duration_days} days</p>
                <p><strong>Price:</strong> ${tour.price.toFixed(2)}</p>
                <p><strong>Difficulty:</strong> {tour.difficulty_level}</p>
                <p><strong>Participants:</strong> {tour.max_participants}</p>
                <p><strong>Activities:</strong> {tour.included_activities.substring(0, 60)}...</p>
              </div>
              <div className="card-footer">
                <button className="btn btn-edit" onClick={() => handleEdit(tour)}>
                  ✏️ Edit
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(tour.id)}>
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tours.length === 0 && !loading && (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>No tours found. Create one to get started!</p>
        </div>
      )}
    </div>
  );
}

export default TourManager;
