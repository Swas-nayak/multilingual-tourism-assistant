import React, { useState, useEffect } from 'react';
import { queryAPI, mcpAPI } from '../api';

function QueryInterface({ language, onMessage }) {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mcpTools, setMcpTools] = useState([]);
  const [mcpStatus, setMcpStatus] = useState(null);
  const [selectedTool, setSelectedTool] = useState('');
  const [toolParams, setToolParams] = useState({});
  const [queryHistory, setQueryHistory] = useState([]);

  useEffect(() => {
    loadMCPInfo();
    loadQueryHistory();
  }, []);

  const loadMCPInfo = async () => {
    try {
      const [tools, status] = await Promise.all([
        mcpAPI.getTools(),
        mcpAPI.getStatus()
      ]);
      setMcpTools(tools.data.tools || []);
      setMcpStatus(status.data);
    } catch (error) {
      console.error('Error loading MCP info:', error);
    }
  };

  const loadQueryHistory = async () => {
    // In a real app, fetch from API
    setQueryHistory([]);
  };

  const handleQuerySubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      onMessage('Please enter a query', 'error');
      return;
    }

    setLoading(true);
    try {
      const result = await queryAPI.submit(query, language);
      setResponse(result.data);
      setQueryHistory(prev => [result.data, ...prev.slice(0, 9)]);
      onMessage('Query processed successfully', 'success');
    } catch (error) {
      onMessage('Error processing query', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleMCPToolCall = async (e) => {
    e.preventDefault();
    if (!selectedTool) {
      onMessage('Please select a tool', 'error');
      return;
    }

    setLoading(true);
    try {
      const result = await mcpAPI.callTool(selectedTool, toolParams);
      setResponse({
        query: `MCP Tool: ${selectedTool}`,
        response: JSON.stringify(result.data, null, 2),
        language: language,
        sources: ['MCP Server']
      });
      onMessage('MCP tool executed successfully', 'success');
    } catch (error) {
      onMessage('Error calling MCP tool', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleToolParamChange = (e) => {
    const { name, value } = e.target;
    setToolParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getStarRating = (score) => {
    return '⭐'.repeat(Math.floor(score * 5));
  };

  return (
    <div>
      <div className="query-section">
        <h2>🔍 AI Tourism Assistant (RAG)</h2>
        <form onSubmit={handleQuerySubmit} style={{ marginTop: '1rem' }}>
          <div className="form-group">
            <label>Ask about destinations, tours, or accommodations</label>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., What are the best beaches in South Asia? Tell me about adventure tours. Where can I find luxury hotels in mountain regions?"
              style={{ minHeight: '100px' }}
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%' }}
          >
            {loading ? 'Processing...' : '🚀 Ask AI'}
          </button>
        </form>

        {response && (
          <div className="query-result">
            <h4>📋 Response</h4>
            <p><strong>Query:</strong> {response.query}</p>
            <p><strong>Language:</strong> {response.language}</p>
            <div style={{
              background: 'white',
              padding: '1rem',
              borderRadius: '6px',
              marginTop: '1rem',
              maxHeight: '300px',
              overflowY: 'auto'
            }}>
              {response.response}
            </div>
            {response.sources && response.sources.length > 0 && (
              <p><strong>Sources:</strong> {response.sources.join(', ')}</p>
            )}
          </div>
        )}
      </div>

      {mcpStatus && mcpStatus.enabled && (
        <div className="form-section">
          <h2>🛠️ MCP Tools</h2>
          <p>
            <strong>Status:</strong>{' '}
            {mcpStatus.enabled ? (
              <span style={{ color: 'var(--success-color)' }}>✅ Enabled</span>
            ) : (
              <span style={{ color: 'var(--danger-color)' }}>❌ Disabled</span>
            )}
          </p>

          {mcpTools.length > 0 && (
            <form onSubmit={handleMCPToolCall} style={{ marginTop: '1rem' }}>
              <div className="form-group">
                <label>Select a Tool</label>
                <select
                  value={selectedTool}
                  onChange={(e) => {
                    setSelectedTool(e.target.value);
                    setToolParams({});
                  }}
                >
                  <option value="">-- Choose a tool --</option>
                  {mcpTools.map((tool, idx) => (
                    <option key={idx} value={tool.name}>
                      {tool.name} - {tool.description}
                    </option>
                  ))}
                </select>
              </div>

              {selectedTool && mcpTools.find(t => t.name === selectedTool) && (
                <div>
                  <h4>Parameters</h4>
                  {Object.entries(
                    mcpTools.find(t => t.name === selectedTool).parameters || {}
                  ).map(([key, type]) => (
                    <div key={key} className="form-group">
                      <label>{key} ({type})</label>
                      <input
                        type="text"
                        name={key}
                        value={toolParams[key] || ''}
                        onChange={handleToolParamChange}
                        placeholder={key}
                      />
                    </div>
                  ))}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-success"
                disabled={loading}
                style={{ width: '100%' }}
              >
                {loading ? 'Executing...' : '▶️ Execute Tool'}
              </button>
            </form>
          )}
        </div>
      )}

      {queryHistory.length > 0 && (
        <div className="form-section">
          <h2>📚 Query History</h2>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {queryHistory.map((item, idx) => (
              <div
                key={idx}
                className="card"
                style={{ marginBottom: '1rem', cursor: 'pointer' }}
                onClick={() => setResponse(item)}
              >
                <div className="card-body">
                  <p><strong>Q:</strong> {item.query.substring(0, 80)}...</p>
                  <p><strong>A:</strong> {item.response.substring(0, 80)}...</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="form-section">
        <h2>📖 Sample Queries</h2>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
          {[
            'Best beaches in tropical destinations',
            'Mountain hiking tours for beginners',
            'Luxury resorts with spa facilities',
            'Cultural tours with local guides',
            'Budget-friendly accommodations',
            'Adventure sports destinations',
            'Historical landmarks and museums',
            'Family-friendly vacation spots'
          ].map((sample, idx) => (
            <button
              key={idx}
              className="btn btn-secondary"
              onClick={() => {
                setQuery(sample);
              }}
              style={{ textAlign: 'left', whiteSpace: 'normal', height: 'auto' }}
            >
              {sample}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default QueryInterface;
