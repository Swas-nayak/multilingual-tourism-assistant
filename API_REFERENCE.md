# 📚 API Reference - Tourism Explorer

Complete API documentation for the Tourism Explorer backend.

## Base URL

```
http://localhost:8000
```

## 🔐 Headers

```
Content-Type: application/json
```

---

## 🏠 Root Endpoint

### GET /

Returns welcome message and API info.

**Response:**

```json
{
  "message": "Welcome to Tourism Explorer API",
  "version": "1.0.0",
  "docs": "/docs"
}
```

---

## 🌍 Destinations API

### Create Destination

```
POST /destinations
```

**Request Body:**

```json
{
  "name": "Bali",
  "country": "Indonesia",
  "description": "A tropical paradise...",
  "attractions": "Beaches, temples, rice fields",
  "best_season": "April-October",
  "latitude": -8.6705,
  "longitude": 115.2126,
  "image_url": "https://example.com/image.jpg"
}
```

**Response:** 201 Created

```json
{
  "id": 1,
  "name": "Bali",
  "country": "Indonesia",
  "description": "A tropical paradise...",
  "attractions": "Beaches, temples, rice fields",
  "best_season": "April-October",
  "latitude": -8.6705,
  "longitude": 115.2126,
  "image_url": "https://example.com/image.jpg",
  "created_at": "2024-04-25T10:30:00",
  "updated_at": "2024-04-25T10:30:00"
}
```

---

### List Destinations

```
GET /destinations
```

**Query Parameters:**

- `skip` (integer, default: 0) - Number of items to skip
- `limit` (integer, default: 10) - Number of items to return
- `country` (string, optional) - Filter by country name

**Example:**

```
GET /destinations?skip=0&limit=10&country=Indonesia
```

**Response:** 200 OK

```json
[
  {
    "id": 1,
    "name": "Bali",
    "country": "Indonesia",
    ...
  }
]
```

---

### Get Destination

```
GET /destinations/{destination_id}
```

**Parameters:**

- `destination_id` (integer) - ID of the destination

**Response:** 200 OK

```json
{
  "id": 1,
  "name": "Bali",
  "country": "Indonesia",
  ...
}
```

**Error Response:** 404 Not Found

```json
{
  "detail": "Destination not found"
}
```

---

### Update Destination

```
PUT /destinations/{destination_id}
```

**Request Body:** (all fields optional)

```json
{
  "name": "Updated Name",
  "description": "Updated description",
  "attractions": "Updated attractions",
  "best_season": "May-September",
  "image_url": "https://new-image.url"
}
```

**Response:** 200 OK

```json
{
  "id": 1,
  "name": "Updated Name",
  ...
  "updated_at": "2024-04-25T11:00:00"
}
```

---

### Delete Destination

```
DELETE /destinations/{destination_id}
```

**Parameters:**

- `destination_id` (integer) - ID of the destination

**Response:** 200 OK

```json
{
  "message": "Destination deleted successfully"
}
```

---

## 🎫 Tours API

### Create Tour

```
POST /tours
```

**Request Body:**

```json
{
  "title": "Mount Batur Sunrise Trek",
  "destination_id": 1,
  "description": "Hike to the summit of an active volcano...",
  "duration_days": 1,
  "price": 79.99,
  "difficulty_level": "Moderate",
  "included_activities": "Hiking, breakfast, volcano views",
  "max_participants": 20
}
```

**Response:** 201 Created

```json
{
  "id": 1,
  "title": "Mount Batur Sunrise Trek",
  "destination_id": 1,
  "description": "Hike to the summit of an active volcano...",
  "duration_days": 1,
  "price": 79.99,
  "difficulty_level": "Moderate",
  "included_activities": "Hiking, breakfast, volcano views",
  "max_participants": 20,
  "created_at": "2024-04-25T10:30:00",
  "updated_at": "2024-04-25T10:30:00"
}
```

---

### List Tours

```
GET /tours
```

**Query Parameters:**

- `skip` (integer, default: 0) - Number of items to skip
- `limit` (integer, default: 10) - Number of items to return
- `destination_id` (integer, optional) - Filter by destination
- `difficulty_level` (string, optional) - Filter by difficulty

**Example:**

```
GET /tours?skip=0&limit=10&destination_id=1&difficulty_level=Moderate
```

---

### Get Tour

```
GET /tours/{tour_id}
```

---

### Update Tour

```
PUT /tours/{tour_id}
```

**Request Body:** (all fields optional)

```json
{
  "title": "Updated Title",
  "price": 99.99,
  "duration_days": 2,
  "difficulty_level": "Hard"
}
```

---

### Delete Tour

```
DELETE /tours/{tour_id}
```

---

## 🏨 Hotels API

### Create Hotel

```
POST /hotels
```

**Request Body:**

```json
{
  "name": "Ubud Luxury Resort",
  "destination_id": 1,
  "description": "Five-star resort nestled in Ubud...",
  "rating": 4.8,
  "price_per_night": 250.0,
  "amenities": "Pool, Spa, Restaurant, WiFi",
  "contact": "+62-361-978-888"
}
```

**Response:** 201 Created

---

### List Hotels

```
GET /hotels
```

**Query Parameters:**

- `skip` (integer, default: 0)
- `limit` (integer, default: 10)
- `destination_id` (integer, optional)
- `min_rating` (float, optional) - Minimum rating filter

**Example:**

```
GET /hotels?destination_id=1&min_rating=4.0
```

---

### Get Hotel

```
GET /hotels/{hotel_id}
```

---

### Update Hotel

```
PUT /hotels/{hotel_id}
```

**Request Body:** (all fields optional)

```json
{
  "name": "Updated Name",
  "rating": 4.9,
  "price_per_night": 300.0,
  "amenities": "Updated amenities"
}
```

---

### Delete Hotel

```
DELETE /hotels/{hotel_id}
```

---

## 🤖 RAG Query API

### Submit Query

```
POST /query
```

**Request Body:**

```json
{
  "query": "What are the best beaches in tropical destinations?",
  "language": "en"
}
```

**Response:** 200 OK

```json
{
  "query": "What are the best beaches in tropical destinations?",
  "response": "Based on the tourism data...",
  "language": "en",
  "sources": ["destination_id_1", "destination_id_2"]
}
```

**Query Parameters:**

- `query` (string, required) - The tourism query
- `language` (string, default: "en") - Response language

**Supported Languages:**

- en, es, fr, de, zh, ja, pt, it

---

## 🌐 Language API

### Get Supported Languages

```
GET /languages
```

**Response:** 200 OK

```json
{
  "en": "English",
  "es": "Spanish",
  "fr": "French",
  "de": "German",
  "zh": "Chinese",
  "ja": "Japanese",
  "pt": "Portuguese",
  "it": "Italian"
}
```

---

### Translate Key

```
POST /translate/{key}
```

**Parameters:**

- `key` (string) - Translation key
- `language` (string, query param) - Target language code

**Example:**

```
POST /translate/welcome?language=es
```

**Response:** 200 OK

```json
{
  "key": "welcome",
  "language": "es",
  "translation": "Bienvenido"
}
```

---

## 🛠️ MCP API

### Get Available Tools

```
GET /mcp/tools
```

**Response:** 200 OK

```json
{
  "tools": [
    {
      "name": "get_destination_info",
      "description": "Get comprehensive destination information",
      "parameters": {
        "destination": "str",
        "language": "str"
      }
    },
    {
      "name": "search_tours",
      "description": "Search for available tours",
      "parameters": {
        "query": "str",
        "language": "str"
      }
    }
  ]
}
```

---

### Call Tool

```
POST /mcp/tools/call/{tool_name}
```

**Parameters:**

- `tool_name` (string) - Name of the tool to call

**Request Body:**

```json
{
  "destination": "Bali",
  "language": "en"
}
```

**Response:** 200 OK

```json
{
  "destination": "Bali",
  "language": "en",
  "info": "Destination information..."
}
```

---

### Get MCP Status

```
GET /mcp/status
```

**Response:** 200 OK

```json
{
  "enabled": true,
  "servers": {
    "tourism_tools": "running"
  }
}
```

---

## ❤️ Health Check

### Health Endpoint

```
GET /health
```

**Response:** 200 OK

```json
{
  "status": "healthy"
}
```

---

## 📊 Error Responses

### 400 Bad Request

```json
{
  "detail": "Invalid request parameters"
}
```

### 404 Not Found

```json
{
  "detail": "Resource not found"
}
```

### 422 Unprocessable Entity

```json
{
  "detail": [
    {
      "loc": ["body", "field_name"],
      "msg": "Field validation error",
      "type": "value_error"
    }
  ]
}
```

### 500 Internal Server Error

```json
{
  "detail": "Internal server error"
}
```

---

## 📝 Pagination

All list endpoints support pagination:

**Request:**

```
GET /destinations?skip=0&limit=10
```

**Response:**

```json
[
  { "id": 1, ... },
  { "id": 2, ... },
  ...
]
```

**Pagination Info:**

- Default limit: 10
- Max recommended limit: 100
- Use `skip` to paginate

---

## 🔄 Rate Limiting

No rate limiting currently implemented. For production deployment, consider:

- Rate limiting by IP
- Rate limiting by API key
- Throttling for expensive operations

---

## 📖 API Documentation

### Swagger UI

```
http://localhost:8000/docs
```

### ReDoc

```
http://localhost:8000/redoc
```

---

## 🧪 Testing with cURL

### Create a destination

```bash
curl -X POST http://localhost:8000/destinations \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Destination",
    "country": "Test Country",
    "description": "Test description",
    "attractions": "Test attractions",
    "best_season": "Test season",
    "latitude": 0.0,
    "longitude": 0.0
  }'
```

### List destinations

```bash
curl http://localhost:8000/destinations?skip=0&limit=10
```

### Query with RAG

```bash
curl -X POST http://localhost:8000/query \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Best beaches",
    "language": "en"
  }'
```

---

## 📱 Testing with Postman

1. Import the API endpoints into Postman
2. Set base URL to `http://localhost:8000`
3. Create requests for each endpoint
4. Save as collection for team sharing

---

For frontend implementation examples, see [api.js](frontend/src/api.js)
