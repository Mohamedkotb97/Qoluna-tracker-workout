# 🏋️‍♂️ Qoluna-tracker-workout - Real-Time Smart Workout Monitoring

This project is designed to build an intelligent gym assistant using computer vision techniques. It tracks workout activities, detects exercise forms in real-time, and provides feedback on posture, counts, and performance, aiming to enhance solo gym sessions without requiring human supervision.

## 🚀 Project Overview

**Qoluna-tracker-workout** leverages real-time video processing with technologies like **OpenCV**, **MediaPipe**, and **YOLO** to:
- Monitor workout movements via webcam or video input
- Detect posture using keypoints
- Count repetitions and track time duration
- Alert user on incorrect form or incomplete range of motion

## 🧠 Tech Stack

- 🔍 **Computer Vision**: OpenCV, MediaPipe, YOLOv8
- 🐍 **Programming Language**: Python
- 🌐 **Web Framework**: Flask
- 📱 **Frontend**: HTML5, CSS3, JavaScript (MediaPipe Pose)
- 💾 **Data Handling**: Pandas, NumPy
- 📦 **Model Integration**: Pre-trained pose estimation models

## 🎯 Objectives

- Build a real-time monitoring system for common gym workouts (e.g., squats, push-ups, curls)
- Provide visual feedback on user posture using pose estimation
- Track and display workout statistics: reps, sets, form alerts, etc.
- Lay the foundation for integrating this system into smart mirrors or mobile apps

## 🧩 Features

- ✅ Real-time video feed processing
- ✅ Human pose detection and landmark tracking
- ✅ Smart rep counter with customizable thresholds
- ✅ Posture accuracy feedback
- ✅ Modular design for adding new exercises easily
- ✅ **Web Application Interface** - Accessible from laptop or mobile browser
- ✅ **Responsive Design** - Works on desktop and mobile devices

## 🌐 Web Application Usage

### Running the Web Application

1. **Install Dependencies:**
   ```bash
   pip install flask opencv-python numpy pandas ultralytics
   ```

2. **Start the Web Server:**
   ```bash
   python app.py
   ```

3. **Access the Application:**
   - Open your web browser
   - Navigate to: `http://localhost:5000`
   - Or access from mobile device on same network: `http://YOUR_IP:5000`

### Web Application Features

- **Home Page**: 
  - Displays QOLUNA logo
  - Select from 4 workout options (Bicep Curls, Push-ups, Squats, Plank)
  - Enter your target (reps or seconds)
  - Click "Start Workout" button

- **Workout Tracking Page**:
  - Real-time camera access (laptop or mobile)
  - Live pose detection and tracking
  - Repetition counting
  - Form feedback and status updates
  - Automatic return to home page on refresh

### Supported Workouts

1. **Bicep Curls** - Tracks both arms simultaneously
2. **Push-ups** - Monitors elbow angle and form
3. **Squats** - Tracks knee angle and depth
4. **Plank** - Monitors hold time and posture quality

## 💻 Command Line Usage (Original)

You can also run the original command-line version:

```bash
python main.py
```

Then select an exercise (1-4) and follow the prompts.

## ☁️ Cloud Deployment

For deploying to the cloud (free options available), see [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

### Quick Deploy Options:
1. **Render** (Recommended) - Free tier, easy setup
2. **Railway** - $5 free credit/month
3. **PythonAnywhere** - Free Python hosting
4. **Fly.io** - Free tier available

See `DEPLOYMENT.md` for step-by-step instructions.

Project By-
Hriday Patel and
Anshu Trivedi

