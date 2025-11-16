# 🚀 Deployment Guide - Qoluna-tracker-workout Web Application

This guide covers free cloud deployment options for short-term use.

## 📋 Prerequisites

1. **Git** installed on your computer
2. **GitHub account** (free)
3. **Python 3.8+** (for local testing)

---

## 🌟 Option 1: Render (Recommended - Easiest)

**Free Tier:** ✅ Free (with limitations)
- 750 hours/month free
- Sleeps after 15 minutes of inactivity
- Free SSL certificate
- Easy deployment

### Steps:

1. **Create GitHub Repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/qoluna-tracker-workout.git
   git push -u origin main
   ```

2. **Sign up for Render:**
   - Go to: https://render.com
   - Sign up with GitHub (free)

3. **Create New Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the repository

4. **Configure Settings:**
   - **Name:** qoluna-tracker-workout (or any name)
   - **Environment:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
   - **Plan:** Free

5. **Add Environment Variables (if needed):**
   - No special variables needed for basic deployment

6. **Deploy:**
   - Click "Create Web Service"
   - Wait 5-10 minutes for first deployment
   - Your app will be live at: `https://qoluna-tracker-workout.onrender.com`

### Install Gunicorn (Required for Render):
```bash
pip install gunicorn
```

Add to `requirements.txt`:
```
gunicorn==21.2.0
```

---

## 🌟 Option 2: Railway (Alternative)

**Free Tier:** ✅ $5 credit/month (usually enough for small apps)

### Steps:

1. **Sign up:** https://railway.app
2. **New Project** → "Deploy from GitHub repo"
3. **Select your repository**
4. **Railway auto-detects Flask** and deploys
5. **Your app will be live** at: `https://your-app-name.up.railway.app`

**Note:** Railway is very easy - it auto-detects everything!

---

## 🌟 Option 3: PythonAnywhere (Python-Specific)

**Free Tier:** ✅ Free (with limitations)
- Good for Python apps
- Limited CPU time on free tier

### Steps:

1. **Sign up:** https://www.pythonanywhere.com
2. **Upload files** via web interface or Git
3. **Configure web app** in dashboard
4. **Set WSGI file** to point to your Flask app
5. **Reload** the web app

---

## 🌟 Option 4: Fly.io (Good for Docker)

**Free Tier:** ✅ Free (with resource limits)

### Steps:

1. **Install Fly CLI:**
   ```bash
   # Windows (PowerShell)
   iwr https://fly.io/install.ps1 -useb | iex
   ```

2. **Sign up:** https://fly.io
3. **Login:** `fly auth login`
4. **Create app:** `fly launch`
5. **Deploy:** `fly deploy`

---

## 📝 Important Notes

### Model File Size
- The `yolov8n-pose.pt` file (~6MB) will be included in deployment
- All free tiers support this size

### Camera Access
- Camera will work on user's device (browser)
- No server-side camera needed
- Users must allow camera permissions

### Free Tier Limitations:
- **Render:** Sleeps after inactivity (wakes up on first request)
- **Railway:** $5 credit/month (usually enough)
- **PythonAnywhere:** Limited CPU time
- **Fly.io:** Limited resources

---

## 🎯 Recommended: Render

**Why Render?**
- ✅ Easiest setup
- ✅ Free tier available
- ✅ Auto-deploys on Git push
- ✅ Free SSL
- ✅ Good documentation

**Quick Start:**
1. Push code to GitHub
2. Connect Render to GitHub
3. Deploy (takes 5-10 minutes)
4. Share your URL!

---

## 🔧 Troubleshooting

### If deployment fails:
1. Check `requirements.txt` includes all dependencies
2. Ensure `Procfile` is correct
3. Check build logs in deployment dashboard
4. Verify Python version compatibility

### If app sleeps (Render):
- First request after sleep takes 30-60 seconds
- Subsequent requests are fast
- Consider upgrading to paid plan for always-on

---

## 📞 Need Help?

Check deployment logs in your chosen platform's dashboard for specific errors.

