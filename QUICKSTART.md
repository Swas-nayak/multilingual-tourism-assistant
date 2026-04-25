# 🚀 Quick Start Guide

Get your Tourism Explorer app up and running in minutes!

## Prerequisites

Make sure you have installed:

- Python 3.8+ ([Download](https://www.python.org/downloads/))
- Node.js 14+ ([Download](https://nodejs.org/))
- Git (optional)

## Option 1: Automated Startup (Windows)

1. **Open Command Prompt** in the project folder

2. **Run the startup script:**

   ```bash
   start.bat
   ```

3. **Two command windows will open automatically:**
   - Backend server on `http://localhost:8000`
   - Frontend on `http://localhost:3000`

4. **Wait for both servers to be ready** (about 30 seconds)

5. **Open your browser and visit:** `http://localhost:3000`

## Option 2: Automated Startup (macOS/Linux)

1. **Open Terminal** in the project folder

2. **Make the script executable:**

   ```bash
   chmod +x start.sh
   ```

3. **Run the startup script:**

   ```bash
   ./start.sh
   ```

4. **Open your browser and visit:** `http://localhost:3000`

## Option 3: Manual Startup

### Backend Setup

1. **Open Terminal/Command Prompt** and navigate to the project folder

2. **Navigate to backend:**

   ```bash
   cd backend
   ```

3. **Create virtual environment:**

   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate

   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

4. **Install dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

5. **Start the backend:**
   ```bash
   uvicorn main:app --reload --port 8000
   ```

### Frontend Setup (In a new terminal)

1. **Navigate to frontend:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the frontend:**
   ```bash
   npm run dev
   ```

## Load Sample Data

Once both servers are running, load sample tourism data:

```bash
# In a new terminal/command prompt
cd data
python load_data.py
```

You'll see output like:

```
Loading sample tourism data...

📍 Loading destinations...
  ✅ Created destination: Bali
  ✅ Created destination: Paris
  ...

🎫 Loading tours...
  ✅ Created tour: Ubud Cultural Experience
  ...

🏨 Loading hotels...
  ✅ Created hotel: Ubud Luxury Resort
  ...

✨ Data loading complete!
```

## Access the Application

- **Frontend App:** http://localhost:3000
- **Backend API:** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs
- **Interactive Docs:** http://localhost:8000/redoc

## First Steps in the App

1. **Browse Destinations:** Click the 🌍 Destinations tab to see tourism destinations
2. **Check Tours:** Click the 🎫 Tours tab to view available tours
3. **Find Hotels:** Click the 🏨 Hotels tab to browse accommodations
4. **Ask AI:** Click the 🔍 Ask AI tab to query tourism info using RAG
5. **Change Language:** Use the language selector at the top to switch languages

## Features You Can Try

### Add New Data

- Click "+ Add Destination", "+ Add Tour", or "+ Add Hotel"
- Fill in the form and submit
- New items appear immediately

### Edit Existing Data

- Click the ✏️ Edit button on any card
- Modify the information
- Save your changes

### Delete Data

- Click the 🗑️ Delete button
- Confirm when prompted
- Item is removed

### Search & Filter

- Use search boxes to find destinations by country
- Filter tours by difficulty level
- Filter hotels by rating

### Query with AI

- Go to the "Ask AI" tab
- Enter a tourism question or use sample queries
- Get AI-powered responses based on your data

### Change Language

- Use the language selector buttons at the top
- Switch between English, Spanish, French, German, Chinese, Japanese, Portuguese, and Italian

## Environment Configuration

Edit `backend/.env` to customize:

```env
DATABASE_URL=sqlite:///./tourism.db
SECRET_KEY=your-secret-key-here
OPENAI_API_KEY=your-openai-key
ANTHROPIC_API_KEY=your-anthropic-key
MCP_ENABLED=true
DEFAULT_LANGUAGE=en
```

## Troubleshooting

### Backend won't start

- Make sure port 8000 is not in use
- Check that all dependencies are installed
- Try: `pip install --upgrade -r requirements.txt`

### Frontend shows blank page

- Clear browser cache (Ctrl+Shift+Delete)
- Make sure backend is running on localhost:8000
- Check browser console for errors (F12)

### Can't load sample data

- Ensure backend is running
- Verify database exists at `backend/tourism.db`
- Run load script from the project root: `python data/load_data.py`

### Port already in use errors

- Backend uses port 8000 by default
- Frontend uses port 3000 by default
- Change ports by editing startup script or server configuration

## Need Help?

1. Check the main [README.md](README.md) for complete documentation
2. Review the [API Endpoints](README.md#-api-endpoints) section
3. Check browser console (F12) for JavaScript errors
4. Check terminal for Python errors

## Next Steps

- Explore the AI Query interface for advanced searches
- Add your own tourism data
- Connect your own LLM APIs for better responses
- Customize the styling and branding

---

**Enjoy exploring with Tourism Explorer! 🌍✈️**
