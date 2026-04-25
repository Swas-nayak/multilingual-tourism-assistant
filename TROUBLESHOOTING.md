# 🔧 Troubleshooting Guide - Tourism Explorer

Common issues and their solutions.

## 🔴 Backend Issues

### Issue: Backend won't start

**Error:** `Address already in use` or `Port 8000 in use`

**Solutions:**

1. Check if another process is using port 8000:

   ```bash
   # Windows
   netstat -ano | findstr :8000

   # macOS/Linux
   lsof -i :8000
   ```

2. Kill the process:

   ```bash
   # Windows
   taskkill /PID <PID> /F

   # macOS/Linux
   kill -9 <PID>
   ```

3. Or run on a different port:
   ```bash
   uvicorn main:app --reload --port 8001
   ```

---

### Issue: `ModuleNotFoundError` or `ImportError`

**Error:** `No module named 'fastapi'` or similar

**Solutions:**

1. Ensure virtual environment is activated:

   ```bash
   # Windows
   venv\Scripts\activate

   # macOS/Linux
   source venv/bin/activate
   ```

2. Install dependencies:

   ```bash
   pip install -r requirements.txt --upgrade
   ```

3. Check pip version:
   ```bash
   pip install --upgrade pip
   ```

---

### Issue: Database errors

**Error:** `database.db is locked` or `no such table`

**Solutions:**

1. Delete the database and restart (data will be lost):

   ```bash
   rm backend/tourism.db
   # Backend will recreate it on restart
   ```

2. Check database path in `.env`:

   ```
   DATABASE_URL=sqlite:///./tourism.db
   ```

3. Ensure write permissions to backend folder

---

### Issue: API returns 500 errors

**Error:** Internal Server Error

**Solutions:**

1. Check backend console for detailed error messages
2. Verify all dependencies are installed:

   ```bash
   pip install -r requirements.txt
   ```

3. Check `.env` file is properly configured
4. Review API documentation at http://localhost:8000/docs

---

### Issue: CORS errors when calling from frontend

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solutions:**

1. Ensure backend is running on `http://localhost:8000`
2. Check frontend API configuration in `api.js`:

   ```javascript
   const API_BASE_URL = "http://localhost:8000";
   ```

3. Backend already has CORS enabled, but if issues persist:
   - Check if port 8000 has the correct backend running
   - Check browser console for exact error message

---

## 🔵 Frontend Issues

### Issue: Frontend shows blank page or doesn't load

**Solutions:**

1. Clear browser cache:
   - Windows: Ctrl + Shift + Delete
   - macOS: Cmd + Shift + Delete
   - Chrome: Open DevTools (F12) → Settings → Clear browsing data

2. Refresh the page: Ctrl + R or Cmd + R

3. Check if frontend server is running:
   - Should see `http://localhost:3000` in terminal

4. Check browser console for errors (F12)

---

### Issue: `Cannot find module` in frontend

**Error:** `Module not found: Can't resolve 'axios'`

**Solutions:**

1. Install dependencies:

   ```bash
   cd frontend
   npm install
   ```

2. Clear npm cache:

   ```bash
   npm cache clean --force
   npm install
   ```

3. Delete `node_modules` and reinstall:
   ```bash
   rm -rf node_modules
   npm install
   ```

---

### Issue: Frontend stuck on loading

**Solutions:**

1. Check if backend is running:
   - Visit http://localhost:8000 in browser
   - Should see API welcome message

2. Check Network tab in DevTools (F12) for failed requests

3. Restart both frontend and backend:

   ```bash
   # Kill frontend (Ctrl+C in terminal)
   npm run dev

   # Kill backend (Ctrl+C in terminal)
   uvicorn main:app --reload --port 8000
   ```

---

### Issue: API calls fail with 404 error

**Solutions:**

1. Verify backend is running
2. Check API endpoint URL in `api.js`
3. Verify the endpoint exists in `main.py`
4. Check API documentation at http://localhost:8000/docs

---

### Issue: Forms not submitting

**Solutions:**

1. Open DevTools (F12) → Network tab
2. Try submitting the form
3. Check the request in Network tab:
   - Status code should be 201 or 200
   - If error, check response for details

4. Verify all required fields are filled
5. Check browser console for JavaScript errors

---

## 🟡 Data Loading Issues

### Issue: Sample data won't load

**Error:** `Connection refused` or `No such file`

**Solutions:**

1. Ensure backend is running first:

   ```bash
   cd backend
   uvicorn main:app --reload --port 8000
   ```

2. Verify data loader path:

   ```bash
   cd data
   python load_data.py
   ```

3. Check if `sample_tourism_data.json` exists:

   ```bash
   ls data/sample_tourism_data.json  # macOS/Linux
   dir data\sample_tourism_data.json # Windows
   ```

4. Try loading with verbose output:
   ```bash
   python -u load_data.py
   ```

---

### Issue: Only some data loads

**Solutions:**

1. Check data format in `sample_tourism_data.json`
2. Verify no duplicate IDs
3. Check for special characters that need escaping
4. Check API response status codes in load script

---

## 🟢 Environment Issues

### Issue: `.env` file not being read

**Solutions:**

1. Ensure `.env` is in the `backend` folder
2. Restart backend after creating/modifying `.env`
3. Verify format (no spaces around `=`):

   ```
   CORRECT=value
   WRONG = value
   WRONG2 = value
   ```

4. Check that values don't need quotes (usually don't)

---

### Issue: API keys not working

**Solutions:**

1. Verify correct keys in `.env`:
   - Double-check for typos
   - Ensure keys are valid and not expired

2. Restart backend after updating `.env`

3. Test key validity with a simple request:
   ```python
   import openai
   openai.api_key = "your-key"
   # Make test call
   ```

---

## 🟣 Performance Issues

### Issue: App is slow or sluggish

**Solutions:**

1. Close other applications to free up resources
2. Check if backend is running (should show ~100ms response times)
3. Clear browser cache
4. Restart both frontend and backend

---

### Issue: Large numbers of items slow down UI

**Solutions:**

1. App uses pagination (10 items by default)
2. Increase/decrease limit as needed:
   - Edit API calls in `api.js`
   - Change `limit` parameter

3. Add search filters to reduce items shown

---

## 📱 Platform-Specific Issues

### Windows

**Issue:** `python` command not found

**Solutions:**

1. Use `python3` instead:

   ```bash
   python3 -m venv venv
   python3 -m pip install -r requirements.txt
   ```

2. Or add Python to PATH:
   - Reinstall Python
   - Check "Add Python to PATH" during installation

**Issue:** Virtual environment won't activate

**Solutions:**

```bash
# Try different command
venv\Scripts\activate.bat  # Instead of just 'activate'

# Or use
python -m venv venv
```

---

### macOS/Linux

**Issue:** `permission denied` when running scripts

**Solutions:**

```bash
chmod +x start.sh
./start.sh
```

**Issue:** Homebrew package manager issues

**Solutions:**

```bash
brew install python3
brew install node
```

---

## 🆘 Debug Mode

### Enable Debug Logging

**Backend:**

1. Edit `main.py` and add:

   ```python
   import logging
   logging.basicConfig(level=logging.DEBUG)
   ```

2. Check console output for detailed logs

**Frontend:**

1. Check browser DevTools (F12)
2. Console tab shows JavaScript errors
3. Network tab shows API calls and responses

---

### Browser DevTools

**Opening DevTools:**

- Windows/Linux: F12
- macOS: Cmd + Option + I

**Useful tabs:**

1. **Console** - JavaScript errors and logs
2. **Network** - API requests/responses
3. **Application** - LocalStorage, SessionStorage
4. **Sources** - Debug JavaScript

---

## 📞 Getting Help

### Collect Debug Information

When reporting issues, provide:

1. Error message (full text)
2. Operating System (Windows/macOS/Linux)
3. Python version: `python --version`
4. Node version: `node --version`
5. npm version: `npm --version`
6. Steps to reproduce

### Common Commands for Troubleshooting

```bash
# Check Python installation
python --version

# Check Node installation
node --version
npm --version

# Check port usage
# Windows
netstat -ano | findstr :8000

# macOS/Linux
lsof -i :8000

# Test backend connectivity
curl http://localhost:8000/health

# Test frontend server
# Just visit http://localhost:3000 in browser
```

---

## 🔄 Restart Guide

Sometimes the solution is to restart everything:

### Complete Reset (Windows)

```batch
@echo off
REM Kill all Node processes
taskkill /IM node.exe /F

REM Kill all Python processes
taskkill /IM python.exe /F

REM Start fresh
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Complete Reset (macOS/Linux)

```bash
#!/bin/bash
# Kill Node
killall node 2>/dev/null || true

# Kill Python
killall python 2>/dev/null || true

# Start fresh
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

---

## ✅ Verification Checklist

Before reporting an issue, verify:

- [ ] Backend is running (http://localhost:8000 returns JSON)
- [ ] Frontend is running (http://localhost:3000 loads page)
- [ ] No port conflicts on 8000 or 3000
- [ ] `.env` file is configured
- [ ] Dependencies are installed
- [ ] Database file exists or can be created
- [ ] No other applications interfering
- [ ] Tried restarting both services

---

## 🆘 Emergency Reset

If everything is broken:

```bash
# Backend
rm backend/tourism.db  # Delete database
rm -rf backend/venv    # Delete virtual environment
# Then reinstall: see QUICKSTART.md

# Frontend
rm -rf frontend/node_modules  # Delete dependencies
cd frontend && npm install    # Reinstall
```

---

For more help, see:

- [README.md](README.md) - Full documentation
- [QUICKSTART.md](QUICKSTART.md) - Getting started
- [API_REFERENCE.md](API_REFERENCE.md) - API endpoints
