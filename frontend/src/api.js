import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    }
});

// Destinations
export const destinationAPI = {
    list: (skip = 0, limit = 10, country = null) => 
        api.get('/destinations', { params: { skip, limit, country } }),
    get: (id) => api.get(`/destinations/${id}`),
    create: (data) => api.post('/destinations', data),
    update: (id, data) => api.put(`/destinations/${id}`, data),
    delete: (id) => api.delete(`/destinations/${id}`)
};

// Tours
export const tourAPI = {
    list: (skip = 0, limit = 10, destinationId = null, difficulty = null) => 
        api.get('/tours', { params: { skip, limit, destination_id: destinationId, difficulty_level: difficulty } }),
    get: (id) => api.get(`/tours/${id}`),
    create: (data) => api.post('/tours', data),
    update: (id, data) => api.put(`/tours/${id}`, data),
    delete: (id) => api.delete(`/tours/${id}`)
};

// Hotels
export const hotelAPI = {
    list: (skip = 0, limit = 10, destinationId = null, minRating = null) => 
        api.get('/hotels', { params: { skip, limit, destination_id: destinationId, min_rating: minRating } }),
    get: (id) => api.get(`/hotels/${id}`),
    create: (data) => api.post('/hotels', data),
    update: (id, data) => api.put(`/hotels/${id}`, data),
    delete: (id) => api.delete(`/hotels/${id}`)
};

// RAG Query
export const queryAPI = {
    submit: (query, language = 'en') => 
        api.post('/query', { query, language })
};

// Languages
export const languageAPI = {
    list: () => api.get('/languages'),
    translate: (key, language) => api.post(`/translate/${key}`, { language })
};

// MCP
export const mcpAPI = {
    getTools: () => api.get('/mcp/tools'),
    callTool: (toolName, params) => api.post(`/mcp/tools/call/${toolName}`, params),
    getStatus: () => api.get('/mcp/status')
};

export default api;
