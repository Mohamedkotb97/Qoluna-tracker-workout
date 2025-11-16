from flask import Flask, render_template, request, jsonify, send_from_directory
import os

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = '.'

@app.route('/')
def index():
    """Home page with logo and workout selection"""
    return render_template('index.html')

@app.route('/workout/<workout_type>')
def workout(workout_type):
    """Workout tracking page"""
    return render_template('workout.html', workout_type=workout_type)

@app.route('/logo/<filename>')
def logo(filename):
    """Serve logo image"""
    return send_from_directory('.', filename)

@app.route('/test-camera')
def test_camera():
    """Test camera page"""
    return render_template('test_camera.html')

if __name__ == '__main__':
    # For local development
    app.run(debug=True, host='0.0.0.0', port=5000)
    # For production, use: gunicorn app:app

