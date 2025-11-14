# Local Development Setup

This guide will help you run the Fast ML project locally on your machine.

## Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- MongoDB (local or cloud)

## Project Structure

```
Fast ml/
├── frontend/          # React + Vite frontend (port 5173)
├── backend/           # Node.js + Express API (port 5000)
├── ml-service/        # Python Flask ML service (port 8000)
└── startup scripts    # Batch files for easy startup
```

## Quick Start

### Option 1: Start All Services at Once
1. Double-click `start-all.bat`
2. This will start all three services in separate command windows
3. Wait for all services to fully start up

### Option 2: Start Services Individually
1. **Start ML Service**: Double-click `start-ml-service.bat`
2. **Start Backend**: Double-click `start-backend.bat`  
3. **Start Frontend**: Double-click `start-frontend.bat`

## Service URLs

Once all services are running, you can access:

- **Frontend Application**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **ML Service**: http://localhost:8000

## Manual Setup (if needed)

### 1. Install Dependencies

**Frontend:**
```bash
cd frontend
npm install
```

**Backend:**
```bash
cd backend
npm install
```

**ML Service:**
```bash
cd ml-service
pip install -r requirements.txt
```

### 2. Environment Setup

**Backend Environment Variables:**
Create a `.env` file in the `backend` folder with:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

**ML Service:**
The ML service will run on port 8000 by default.

### 3. Start Services Manually

**Terminal 1 - ML Service:**
```bash
cd ml-service
python app.py
```

**Terminal 2 - Backend:**
```bash
cd backend
npm start
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
```

## Troubleshooting

### Common Issues:

1. **Port already in use**: Make sure no other services are using ports 5000, 5173, or 8000
2. **ML service not starting**: Ensure Python dependencies are installed
3. **Backend connection issues**: Check MongoDB connection string
4. **Frontend not loading**: Ensure backend is running first

### Checking Service Status:

- ML Service: Visit http://localhost:8000/predict (should return an error for GET, but service is running)
- Backend: Visit http://localhost:5000/api/auth (should return 404, but service is running)
- Frontend: Visit http://localhost:5173 (should show the application)

## Development Notes

- The frontend uses Vite proxy to forward `/api` requests to the backend
- The backend forwards ML prediction requests to the ML service
- All services must be running for the full application to work
- The ML service requires the trained model files to be present

## Stopping Services

To stop all services:
1. Close all command windows
2. Or press `Ctrl+C` in each terminal window
