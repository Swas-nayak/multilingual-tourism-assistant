# 🌍 Tourism Explorer - Multilingual RAG App with MCP

A comprehensive web application for tourism exploration with Retrieval-Augmented Generation (RAG) and Model Context Protocol (MCP) support. Plan your travels, discover destinations, book tours, and find accommodations with AI-powered recommendations in your preferred language.

## ✨ Features

- **🌐 Multilingual Support**: English, Spanish, French, German, Chinese, Japanese, Portuguese, Italian
- **🤖 RAG System**: Advanced Retrieval-Augmented Generation for intelligent tourism queries
- **🛠️ MCP Integration**: Model Context Protocol for enhanced functionality
- **🎫 Complete CRUD Operations**: Manage destinations, tours, and hotels
- **🔍 Advanced Search & Filtering**: Find exactly what you're looking for
- **✏️ Edit & Delete**: Full control over tourism data
- **🎨 Beautiful UI**: Modern, responsive design with appealing visuals
- **🌍 Location-Based**: Coordinates and map integration support

## 📁 Project Structure

```
tourism-explorer/
├── backend/                 # Python FastAPI backend
│   ├── main.py             # FastAPI application
│   ├── database.py         # Database models and setup
│   ├── schemas.py          # Pydantic schemas
│   ├── rag_system.py       # RAG implementation
│   ├── mcp_manager.py      # MCP server management
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Environment variables
├── frontend/               # React frontend
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── main.jsx       # Entry point
│   │   ├── api.js         # API client
│   │   ├── styles/
│   │   │   └── main.css   # Global styles
│   │   └── components/
│   │       ├── DestinationManager.jsx
│   │       ├── TourManager.jsx
│   │       ├── HotelManager.jsx
│   │       └── QueryInterface.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── data/                   # Tourism data
│   ├── sample_tourism_data.json  # Sample data
│   └── load_data.py        # Data loader script
└── README.md              # This file
```

## 🚀 Installation & Setup

### Prerequisites

- Python 3.8+
- Node.js 14+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**

   ```bash
   cd backend
   ```

2. **Create a virtual environment (recommended):**

   ```bash
   python -m venv venv

   # On Windows:
   venv\Scripts\activate

   # On macOS/Linux:
   source venv/bin/activate
   ```

3. **Install Python dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables:**
   - Edit `.env` file with your API keys and settings

   ```env
   DATABASE_URL=sqlite:///./tourism.db
   SECRET_KEY=your-secret-key
   OPENAI_API_KEY=your-openai-key
   ANTHROPIC_API_KEY=your-anthropic-key
   MCP_ENABLED=true
   DEFAULT_LANGUAGE=en
   ```

5. **Start the backend server:**
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   The API will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

### Load Sample Data

1. **Navigate to data directory:**

   ```bash
   cd data
   ```

2. **Run the data loader:**
   ```bash
   python load_data.py
   ```
   This will load sample destinations, tours, and hotels into the database.

## 📚 API Endpoints

### Destinations

- `GET /destinations` - List all destinations
- `POST /destinations` - Create a new destination
- `GET /destinations/{id}` - Get destination details
- `PUT /destinations/{id}` - Update a destination
- `DELETE /destinations/{id}` - Delete a destination

### Tours

- `GET /tours` - List all tours
- `POST /tours` - Create a new tour
- `GET /tours/{id}` - Get tour details
- `PUT /tours/{id}` - Update a tour
- `DELETE /tours/{id}` - Delete a tour

### Hotels

- `GET /hotels` - List all hotels
- `POST /hotels` - Create a new hotel
- `GET /hotels/{id}` - Get hotel details
- `PUT /hotels/{id}` - Update a hotel
- `DELETE /hotels/{id}` - Delete a hotel

### RAG & Query

- `POST /query` - Submit a tourism query with RAG
- `GET /languages` - Get supported languages
- `POST /translate/{key}` - Get translation

### MCP

- `GET /mcp/tools` - Get available MCP tools
- `POST /mcp/tools/call/{tool_name}` - Call an MCP tool
- `GET /mcp/status` - Get MCP server status

### Health

- `GET /health` - Health check endpoint

## 🎨 UI/UX Features

### Beautiful Design

- Modern gradient backgrounds
- Smooth animations and transitions
- Responsive grid layouts
- Card-based interface with hover effects
- Color-coded buttons and alerts

### User-Friendly Interface

- Tabbed navigation for easy access
- Language selector in header
- Search and filter capabilities
- Modal forms for data entry
- Real-time feedback messages

### Accessibility

- Clear visual hierarchy
- Readable typography
- Adequate color contrast
- Mobile-responsive design
- Keyboard-friendly navigation

## 🌐 Supported Languages

The app supports the following languages:

- 🇬🇧 English
- 🇪🇸 Spanish (Español)
- 🇫🇷 French (Français)
- 🇩🇪 German (Deutsch)
- 🇨🇳 Chinese (中文)
- 🇯🇵 Japanese (日本語)
- 🇵🇹 Portuguese (Português)
- 🇮🇹 Italian (Italiano)

## 🤖 RAG System

The RAG (Retrieval-Augmented Generation) system provides:

- Semantic search of tourism content
- Context-aware responses
- Multi-language query support
- Relevant source identification
- AI-powered recommendations

### How RAG Works

1. User submits a query
2. System retrieves relevant tourism data
3. Context is passed to LLM
4. AI generates comprehensive response
5. Sources are identified and returned

## 🛠️ MCP Integration

The app includes MCP server integration for:

- `get_destination_info` - Comprehensive destination information
- `search_tours` - Find tours by destination or activity
- `find_accommodations` - Search hotels and resorts
- `plan_itinerary` - Create personalized travel plans

## 📊 Data Management

### CRUD Operations Supported

- ✅ **Create** - Add new destinations, tours, and hotels
- ✅ **Read** - View all items or specific details
- ✅ **Update** - Edit existing data with inline forms
- ✅ **Delete** - Remove items with confirmation

### Search & Filter

- Search destinations by country
- Filter tours by difficulty level or destination
- Filter hotels by rating and price range

## 🔒 Security

- Environment variables for sensitive data
- CORS middleware for cross-origin requests
- Input validation through Pydantic schemas
- SQLAlchemy ORM for SQL injection prevention

## 📈 Performance

- Efficient database queries with pagination
- Vector-based RAG for fast retrieval
- Responsive UI with React
- Caching strategies for frequently accessed data

## 🐛 Troubleshooting

### Backend Issues

- **Port already in use**: Change port in `uvicorn` command
- **Database locked**: Delete `tourism.db` and restart
- **Missing dependencies**: Run `pip install -r requirements.txt`

### Frontend Issues

- **Cannot reach backend**: Check if backend is running on `localhost:8000`
- **CORS errors**: Verify CORS configuration in `main.py`
- **Module not found**: Run `npm install` in frontend directory

## 📝 Environment Variables

```env
# Database
DATABASE_URL=sqlite:///./tourism.db

# Security
SECRET_KEY=your-secret-key-change-in-production

# AI APIs
OPENAI_API_KEY=your-openai-key
ANTHROPIC_API_KEY=your-anthropic-key

# MCP
MCP_ENABLED=true

# Defaults
DEFAULT_LANGUAGE=en
```

## 🚀 Deployment

### Backend Deployment

```bash
# Using Gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 main:app

# Using Docker
docker build -t tourism-explorer-api .
docker run -p 8000:8000 tourism-explorer-api
```

### Frontend Deployment

```bash
# Build for production
npm run build

# Deploy to static hosting (Vercel, Netlify, etc.)
```

## 📦 Dependencies

### Backend

- FastAPI - Web framework
- SQLAlchemy - ORM
- Pydantic - Data validation
- LangChain - RAG framework
- ChromaDB - Vector database
- Uvicorn - ASGI server

### Frontend

- React - UI library
- Axios - HTTP client
- Vite - Build tool

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📄 License

This project is open source and available for educational and commercial use.

## 🎯 Future Enhancements

- [ ] Real-time booking system
- [ ] Payment gateway integration
- [ ] User authentication
- [ ] Review and rating system
- [ ] Image gallery
- [ ] Interactive maps
- [ ] Email notifications
- [ ] Advanced analytics
- [ ] AI chatbot for real-time assistance
- [ ] Mobile app version

## 📞 Support

For issues or questions, please create an issue or contact the development team.

---

**Built with ❤️ for travelers and tourism enthusiasts worldwide**
