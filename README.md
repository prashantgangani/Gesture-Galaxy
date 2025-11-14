# Deployment Guide for Sign Language Recognition Project

## Prerequisites
- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **MongoDB** (local or cloud)

## Quick Setup

### 1. Backend Setup
```bash
cd backend
npm install
```

### 2. Frontend Setup
```bash
cd learning-app
npm install
```

### 3. ML Environment Setup

#### For Windows:
```bash
# Run the setup script
setup_ml_environment.bat
```

#### For Linux/Mac:
```bash
# Make script executable and run
chmod +x setup_ml_environment.sh
./setup_ml_environment.sh
```

#### Manual Installation (if scripts fail):
```bash
cd Sign_clone3
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate

# Install dependencies
pip install --upgrade pip
pip install numpy==1.24.3
pip install opencv-python==4.8.1.78
pip install scikit-learn==1.3.2
pip install Pillow==10.0.1
pip install mediapipe==0.10.8
```

### 4. Environment Variables
Create `.env` file in `backend/` directory:
```
MONGO_URI=mongodb://localhost:27017/signlanguage
PORT=5000
```

### 5. Database Setup
- Install MongoDB locally or use MongoDB Atlas
- Update MONGO_URI in `.env` file accordingly

## Running the Application

### Start Backend:
```bash
cd backend
node server.js
```

### Start Frontend (in another terminal):
```bash
cd learning-app
npm run dev
```

## Common MediaPipe Installation Issues

### Issue 1: "Microsoft Visual C++ 14.0 is required"
**Solution:**
- Install Visual Studio Build Tools
- Or use conda: `conda install -c conda-forge mediapipe`

### Issue 2: "Failed building wheel for mediapipe"
**Solution:**
```bash
pip install --upgrade pip setuptools wheel
pip install mediapipe --no-cache-dir
```

### Issue 3: "No module named 'mediapipe'"
**Solution:**
- Ensure virtual environment is activated
- Try: `pip install mediapipe==0.10.8 --force-reinstall`

## Alternative MediaPipe Installation Methods

### Method 1: Using Conda
```bash
conda create -n signlang python=3.8
conda activate signlang
conda install -c conda-forge mediapipe
```

### Method 2: Pre-compiled Wheels
```bash
pip install mediapipe --find-links https://github.com/google/mediapipe/releases
```

## Troubleshooting

1. **Port conflicts**: Change PORT in `.env` file
2. **MongoDB connection**: Ensure MongoDB is running
3. **Python path issues**: Use full path to python executable
4. **Permission errors**: Run as administrator (Windows) or use sudo (Linux)

## Testing Installation

```bash
# Test MediaPipe
python -c "import mediapipe; print('MediaPipe OK')"

# Test OpenCV
python -c "import cv2; print('OpenCV OK')"

# Test scikit-learn
python -c "import sklearn; print('Scikit-learn OK')"
```

