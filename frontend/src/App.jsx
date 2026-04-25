import React, { useState, useEffect } from 'react';
import DestinationManager from './components/DestinationManager';
import TourManager from './components/TourManager';
import HotelManager from './components/HotelManager';
import QueryInterface from './components/QueryInterface';
import { languageAPI } from './api';

function App() {
  const [activeTab, setActiveTab] = useState('destinations');
  const [language, setLanguage] = useState('en');
  const [languages, setLanguages] = useState({});
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadLanguages();
  }, []);

  const loadLanguages = async () => {
    try {
      const response = await languageAPI.list();
      setLanguages(response.data);
    } catch (error) {
      console.error('Error loading languages:', error);
    }
  };

  const showMessage = (text, type = 'info') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 5000);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>✈️ Tourism Explorer</h1>
        <p>Multilingual Travel Planning with RAG & MCP</p>
      </header>

      <div className="container">
        {message && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        <div className="language-selector">
          <label>Language: </label>
          {Object.entries(languages).map(([code, name]) => (
            <button
              key={code}
              className={`language-btn ${language === code ? 'active' : ''}`}
              onClick={() => setLanguage(code)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="tabs">
          <button
            className={`tab-button ${activeTab === 'destinations' ? 'active' : ''}`}
            onClick={() => setActiveTab('destinations')}
          >
            🌍 Destinations
          </button>
          <button
            className={`tab-button ${activeTab === 'tours' ? 'active' : ''}`}
            onClick={() => setActiveTab('tours')}
          >
            🎫 Tours
          </button>
          <button
            className={`tab-button ${activeTab === 'hotels' ? 'active' : ''}`}
            onClick={() => setActiveTab('hotels')}
          >
            🏨 Hotels
          </button>
          <button
            className={`tab-button ${activeTab === 'query' ? 'active' : ''}`}
            onClick={() => setActiveTab('query')}
          >
            🔍 Ask AI
          </button>
        </div>

        {activeTab === 'destinations' && (
          <DestinationManager
            language={language}
            onMessage={showMessage}
          />
        )}

        {activeTab === 'tours' && (
          <TourManager
            language={language}
            onMessage={showMessage}
          />
        )}

        {activeTab === 'hotels' && (
          <HotelManager
            language={language}
            onMessage={showMessage}
          />
        )}

        {activeTab === 'query' && (
          <QueryInterface
            language={language}
            onMessage={showMessage}
          />
        )}
      </div>
    </div>
  );
}

export default App;
