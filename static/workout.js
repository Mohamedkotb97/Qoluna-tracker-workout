// Workout tracking JavaScript using MediaPipe Pose
let pose = null;
let camera = null;
// Get workoutType and targetValue from window (set in workout.html template)
const workoutType = window.workoutType || 'squat';
let targetValue = window.targetValue || parseInt(sessionStorage.getItem('targetValue')) || 10;
let counter = 0;
let stage = null;
let startTime = null;
let goodStartTime = null;
let heldSeconds = 0;
let targetReached = false;

// MediaPipe Pose keypoint indices
const POSE_LANDMARKS = {
    LEFT_SHOULDER: 11,
    RIGHT_SHOULDER: 12,
    LEFT_ELBOW: 13,
    RIGHT_ELBOW: 14,
    LEFT_WRIST: 15,
    RIGHT_WRIST: 16,
    LEFT_HIP: 23,
    RIGHT_HIP: 24,
    LEFT_KNEE: 25,
    RIGHT_KNEE: 26,
    LEFT_ANKLE: 27,
    RIGHT_ANKLE: 28
};

function calculateAngle(a, b, c) {
    const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
    let angle = Math.abs(radians * 180.0 / Math.PI);
    if (angle > 180.0) {
        angle = 360 - angle;
    }
    return angle;
}

function getDistance(point1, point2) {
    return Math.sqrt(Math.pow(point1.x - point2.x, 2) + Math.pow(point1.y - point2.y, 2));
}

function onResults(results) {
    const videoElement = document.getElementById('videoElement');
    const canvasElement = document.getElementById('outputCanvas');
    const canvasCtx = canvasElement.getContext('2d');

    canvasElement.width = videoElement.videoWidth;
    canvasElement.height = videoElement.videoHeight;

    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);

    if (results.poseLandmarks) {
        drawConnectors(canvasCtx, results.poseLandmarks, POSE_CONNECTIONS, { color: '#00FF00', lineWidth: 2 });
        drawLandmarks(canvasCtx, results.poseLandmarks, { color: '#FF0000', lineWidth: 1, radius: 3 });

        // Process workout based on type
        processWorkout(results.poseLandmarks);
    }

    canvasCtx.restore();
}

function processWorkout(landmarks) {
    const workoutTitle = document.getElementById('workoutTitle');
    const countDisplay = document.getElementById('countDisplay');
    const statusDisplay = document.getElementById('statusDisplay');
    const targetDisplay = document.getElementById('targetDisplay');
    const instructions = document.getElementById('instructions');

    targetDisplay.textContent = targetValue;

    if (workoutType === 'bicep') {
        processBicep(landmarks, countDisplay, statusDisplay, instructions);
    } else if (workoutType === 'pushup') {
        processPushup(landmarks, countDisplay, statusDisplay, instructions);
    } else if (workoutType === 'squat') {
        processSquat(landmarks, countDisplay, statusDisplay, instructions);
    } else if (workoutType === 'plank') {
        processPlank(landmarks, countDisplay, statusDisplay, instructions);
    }
}

function processBicep(landmarks, countDisplay, statusDisplay, instructions) {
    const rightShoulder = landmarks[POSE_LANDMARKS.RIGHT_SHOULDER];
    const rightElbow = landmarks[POSE_LANDMARKS.RIGHT_ELBOW];
    const rightWrist = landmarks[POSE_LANDMARKS.RIGHT_WRIST];
    const leftShoulder = landmarks[POSE_LANDMARKS.LEFT_SHOULDER];
    const leftElbow = landmarks[POSE_LANDMARKS.LEFT_ELBOW];
    const leftWrist = landmarks[POSE_LANDMARKS.LEFT_WRIST];

    if (rightShoulder && rightElbow && rightWrist && leftShoulder && leftElbow && leftWrist) {
        const rightAngle = calculateAngle(rightShoulder, rightElbow, rightWrist);
        const leftAngle = calculateAngle(leftShoulder, leftElbow, leftWrist);

        if (rightAngle > 160 && leftAngle > 160) {
            stage = 'down';
            statusDisplay.textContent = 'Down';
            statusDisplay.style.color = '#4ade80';
        }

        if (rightAngle < 40 && leftAngle < 40 && stage === 'down') {
            stage = 'up';
            counter++;
            countDisplay.textContent = counter;
            console.log(`Repetition Count: ${counter}`);
        }

        instructions.textContent = `Right Angle: ${Math.round(rightAngle)}° | Left Angle: ${Math.round(leftAngle)}° | Position both arms in frame`;

        if (counter >= targetValue && !targetReached) {
            targetReached = true;
            statusDisplay.textContent = '🎉 YOU DID IT! 🎉';
            statusDisplay.style.color = '#fbbf24';
            instructions.textContent = 'Congratulations! You completed your target!';
        }
    } else {
        instructions.textContent = 'Position both arms in the frame';
        statusDisplay.textContent = 'Positioning...';
        statusDisplay.style.color = '#f87171';
    }
}

function processPushup(landmarks, countDisplay, statusDisplay, instructions) {
    const rightShoulder = landmarks[POSE_LANDMARKS.RIGHT_SHOULDER];
    const rightElbow = landmarks[POSE_LANDMARKS.RIGHT_ELBOW];
    const rightWrist = landmarks[POSE_LANDMARKS.RIGHT_WRIST];
    const leftShoulder = landmarks[POSE_LANDMARKS.LEFT_SHOULDER];
    const leftElbow = landmarks[POSE_LANDMARKS.LEFT_ELBOW];
    const leftWrist = landmarks[POSE_LANDMARKS.LEFT_WRIST];

    let shoulder, elbow, wrist;
    if (rightShoulder && rightElbow && rightWrist) {
        shoulder = rightShoulder;
        elbow = rightElbow;
        wrist = rightWrist;
    } else if (leftShoulder && leftElbow && leftWrist) {
        shoulder = leftShoulder;
        elbow = leftElbow;
        wrist = leftWrist;
    } else {
        instructions.textContent = 'Make sure your arm is visible';
        statusDisplay.textContent = 'Positioning...';
        statusDisplay.style.color = '#f87171';
        return;
    }

    const elbowAngle = calculateAngle(shoulder, elbow, wrist);

    if (elbowAngle > 150) {
        stage = 'up';
        statusDisplay.textContent = 'Up';
        statusDisplay.style.color = '#4ade80';
    }

    if (elbowAngle < 80 && stage === 'up') {
        stage = 'down';
        counter++;
        countDisplay.textContent = counter;
        console.log(`Repetition Count: ${counter}`);
    }

    instructions.textContent = `Elbow Angle: ${Math.round(elbowAngle)}° | Stage: ${stage || 'Starting'}`;

    if (counter >= targetValue && !targetReached) {
        targetReached = true;
        statusDisplay.textContent = '🎉 YOU DID IT! 🎉';
        statusDisplay.style.color = '#fbbf24';
        instructions.textContent = 'Congratulations! You completed your target!';
    }
}

function processSquat(landmarks, countDisplay, statusDisplay, instructions) {
    const rightHip = landmarks[POSE_LANDMARKS.RIGHT_HIP];
    const rightKnee = landmarks[POSE_LANDMARKS.RIGHT_KNEE];
    const rightAnkle = landmarks[POSE_LANDMARKS.RIGHT_ANKLE];
    const leftHip = landmarks[POSE_LANDMARKS.LEFT_HIP];
    const leftKnee = landmarks[POSE_LANDMARKS.LEFT_KNEE];
    const leftAnkle = landmarks[POSE_LANDMARKS.LEFT_ANKLE];

    let hip, knee, ankle;
    if (rightHip && rightKnee && rightAnkle) {
        hip = rightHip;
        knee = rightKnee;
        ankle = rightAnkle;
    } else if (leftHip && leftKnee && leftAnkle) {
        hip = leftHip;
        knee = leftKnee;
        ankle = leftAnkle;
    } else {
        instructions.textContent = 'Show full legs in frame';
        statusDisplay.textContent = 'Positioning...';
        statusDisplay.style.color = '#f87171';
        return;
    }

    const kneeAngle = calculateAngle(hip, knee, ankle);

    if (kneeAngle > 165) {
        stage = 'up';
        statusDisplay.textContent = 'Up';
        statusDisplay.style.color = '#4ade80';
    }

    if (kneeAngle < 95 && stage === 'up') {
        stage = 'down';
    }

    if (kneeAngle > 150 && stage === 'down') {
        stage = 'up';
        counter++;
        countDisplay.textContent = counter;
        console.log(`Repetition Count: ${counter}`);
    }

    instructions.textContent = `Knee Angle: ${Math.round(kneeAngle)}° | Stage: ${stage || 'Starting'}`;
}

function processPlank(landmarks, countDisplay, statusDisplay, instructions) {
    const rightShoulder = landmarks[POSE_LANDMARKS.RIGHT_SHOULDER];
    const rightHip = landmarks[POSE_LANDMARKS.RIGHT_HIP];
    const rightKnee = landmarks[POSE_LANDMARKS.RIGHT_KNEE];

    if (rightShoulder && rightHip && rightKnee) {
        const hipAngle = calculateAngle(rightShoulder, rightHip, rightKnee);
        const plankQuality = (hipAngle >= 160 && hipAngle <= 195) ? 'Good Plank' : 'Bad Plank';

        if (plankQuality === 'Good Plank') {
            if (goodStartTime === null) {
                goodStartTime = Date.now();
            } else {
                heldSeconds = Math.floor((Date.now() - goodStartTime) / 1000);
            }

            statusDisplay.textContent = plankQuality;
            statusDisplay.style.color = '#4ade80';
            countDisplay.textContent = `${heldSeconds}/${targetValue}`;
            instructions.textContent = `Hip Angle: ${Math.round(hipAngle)}° | Hold time: ${heldSeconds}s`;

            if (heldSeconds >= targetValue && !targetReached) {
                targetReached = true;
                statusDisplay.textContent = '🎉 YOU DID IT! 🎉';
                statusDisplay.style.color = '#fbbf24';
                instructions.textContent = `Congratulations! You held the plank for ${targetValue} seconds!`;
            }
        } else {
            goodStartTime = null;
            heldSeconds = 0;
            statusDisplay.textContent = plankQuality;
            statusDisplay.style.color = '#f87171';
            countDisplay.textContent = `${heldSeconds}/${targetValue}`;
            instructions.textContent = `Hip Angle: ${Math.round(hipAngle)}° | Adjust your position`;
        }
    } else {
        instructions.textContent = 'Position yourself in the frame';
        statusDisplay.textContent = 'Positioning...';
        statusDisplay.style.color = '#f87171';
    }
}

// Wait for MediaPipe to load and initialize
function initializePose() {
    try {
        // Initialize MediaPipe Pose
        const poseConfig = {
            locateFile: (file) => {
                return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
            }
        };

        pose = new Pose(poseConfig);
        pose.setOptions({
            modelComplexity: 1,
            smoothLandmarks: true,
            enableSegmentation: false,
            smoothSegmentation: false,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5
        });

        pose.onResults(onResults);
        console.log('MediaPipe Pose initialized successfully');
    } catch (error) {
        console.error('MediaPipe initialization error:', error);
        document.getElementById('instructions').textContent = 'Pose detection unavailable, but camera will still work.';
    }
}

function initializeCamera() {
    console.log('=== initializeCamera() called ===');
    const videoElement = document.getElementById('videoElement');
    const instructions = document.getElementById('instructions');
    const cameraStatus = document.getElementById('cameraStatus');
    const cameraPlaceholder = document.getElementById('cameraPlaceholder');
    const startCameraBtn = document.getElementById('startCameraBtn');

    if (!videoElement) {
        console.error('ERROR: Video element not found in DOM');
        if (instructions) instructions.textContent = 'Error: Video element not found';
        return;
    }

    console.log('✓ Video element found:', videoElement);

    // Hide placeholder and button, show status
    if (cameraPlaceholder) {
        cameraPlaceholder.style.display = 'none';
    }
    if (startCameraBtn) {
        startCameraBtn.style.display = 'none';
    }
    if (cameraStatus) {
        cameraStatus.style.display = 'block';
        cameraStatus.textContent = 'Requesting camera access...';
        cameraStatus.style.color = 'rgba(255,255,255,0.9)';
    }
    if (instructions) {
        instructions.textContent = 'Requesting camera access...';
    }

    // Check if getUserMedia is available
    if (!navigator.mediaDevices) {
        console.error('ERROR: navigator.mediaDevices is not available');
        const errorMsg = 'Camera API not available. Please use HTTPS or localhost.';
        if (instructions) instructions.textContent = errorMsg;
        if (cameraStatus) {
            cameraStatus.textContent = 'API Error';
            cameraStatus.style.color = '#ff6b6b';
        }
        // Show placeholder again with error
        if (cameraPlaceholder) {
            cameraPlaceholder.style.display = 'flex';
            if (cameraStatus) cameraStatus.textContent = errorMsg;
        }
        if (startCameraBtn) startCameraBtn.style.display = 'block';
        return;
    }

    if (!navigator.mediaDevices.getUserMedia) {
        console.error('ERROR: getUserMedia is not available');
        const errorMsg = 'Camera API not available. Please use a modern browser (Chrome, Firefox, Edge, Safari).';
        if (instructions) instructions.textContent = errorMsg;
        if (cameraStatus) {
            cameraStatus.textContent = 'Browser Error';
            cameraStatus.style.color = '#ff6b6b';
        }
        // Show placeholder again with error
        if (cameraPlaceholder) {
            cameraPlaceholder.style.display = 'flex';
            if (cameraStatus) cameraStatus.textContent = errorMsg;
        }
        if (startCameraBtn) startCameraBtn.style.display = 'block';
        return;
    }

    console.log('✓ getUserMedia is available, requesting camera...');

    // Request camera access with simpler constraints first
    const constraints = {
        video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: 'user'
        }
    };

    console.log('Camera constraints:', JSON.stringify(constraints));

    navigator.mediaDevices.getUserMedia(constraints)
    .then(stream => {
        console.log('✓ Camera stream obtained successfully');
        console.log('Stream tracks:', stream.getTracks().map(t => ({kind: t.kind, label: t.label, enabled: t.enabled, readyState: t.readyState})));
        
        // Stop any existing stream
        if (videoElement.srcObject) {
            const oldStream = videoElement.srcObject;
            oldStream.getTracks().forEach(track => track.stop());
        }
        
        videoElement.srcObject = stream;
        console.log('✓ Stream assigned to video element');
        
        // Hide placeholder, show video
        if (cameraPlaceholder) {
            cameraPlaceholder.style.display = 'none';
        }
        videoElement.style.display = 'block';
        videoElement.style.visibility = 'visible';
        
        // Wait for video to be ready
        const onLoadedMetadata = () => {
            console.log('✓ Video metadata loaded');
            console.log('Video dimensions:', videoElement.videoWidth, 'x', videoElement.videoHeight);
            console.log('Video element display:', window.getComputedStyle(videoElement).display);
            console.log('Video element visibility:', window.getComputedStyle(videoElement).visibility);
            
            videoElement.play().then(() => {
                console.log('✓ Video is playing');
                console.log('Video paused?', videoElement.paused);
                console.log('Video readyState:', videoElement.readyState);
                
                if (cameraStatus) {
                    cameraStatus.style.display = 'none';
                }
                if (instructions) {
                    instructions.textContent = 'Camera ready! Position yourself in the frame.';
                }
                
                // Start processing frames
                console.log('Starting video processing...');
                processVideo();
            }).catch(err => {
                console.error('✗ Video play error:', err);
                if (instructions) instructions.textContent = 'Error playing video: ' + err.message;
                if (cameraStatus) {
                    cameraStatus.textContent = 'Play Error';
                    cameraStatus.style.background = 'rgba(255,0,0,0.7)';
                }
            });
        };
        
        if (videoElement.readyState >= 2) {
            // Already loaded
            onLoadedMetadata();
        } else {
            videoElement.addEventListener('loadedmetadata', onLoadedMetadata, { once: true });
        }
        
        videoElement.onerror = (error) => {
            console.error('✗ Video element error:', error);
            if (instructions) instructions.textContent = 'Video error occurred. Please refresh the page.';
        };
    })
    .catch(error => {
        console.error('✗ Camera access error:', error);
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        
        let errorMsg = 'Error accessing camera. ';
        if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
            errorMsg += 'Please allow camera permissions. Click the lock icon in the address bar and allow camera access, then refresh.';
        } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
            errorMsg += 'No camera found. Please connect a camera to your laptop.';
        } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
            errorMsg += 'Camera is being used by another application. Please close other apps using the camera (Zoom, Teams, etc.)';
        } else if (error.name === 'OverconstrainedError' || error.name === 'ConstraintNotSatisfiedError') {
            errorMsg += 'Camera constraints not supported. Trying with basic settings...';
            // Try again with minimal constraints
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    videoElement.srcObject = stream;
                    videoElement.play();
                    if (instructions) instructions.textContent = 'Camera ready!';
                })
                .catch(err => {
                    console.error('Fallback also failed:', err);
                    if (instructions) instructions.textContent = 'Camera access failed: ' + err.message;
                });
        } else {
            errorMsg += 'Error: ' + error.message + ' (Code: ' + error.name + ')';
        }
        
        if (instructions) instructions.textContent = errorMsg;
        if (cameraStatus) {
            cameraStatus.textContent = 'Camera Error';
            cameraStatus.style.color = '#ff6b6b';
        }
        // Show placeholder again with error and retry button
        if (cameraPlaceholder) {
            cameraPlaceholder.style.display = 'flex';
            if (cameraStatus) {
                cameraStatus.textContent = errorMsg;
                cameraStatus.style.display = 'block';
            }
        }
        if (startCameraBtn) startCameraBtn.style.display = 'block';
    });
}

function processVideo() {
    const videoElement = document.getElementById('videoElement');
    
    if (!videoElement) {
        console.error('Video element not found for processing');
        return;
    }
    
    function processFrame() {
        if (videoElement.readyState === videoElement.HAVE_ENOUGH_DATA) {
            if (pose) {
                // Process with MediaPipe Pose
                pose.send({ image: videoElement }).catch(err => {
                    console.error('Pose processing error:', err);
                });
            } else {
                // Just show video without pose detection
                const canvas = document.getElementById('outputCanvas');
                const ctx = canvas.getContext('2d');
                if (canvas && ctx) {
                    canvas.width = videoElement.videoWidth || 640;
                    canvas.height = videoElement.videoHeight || 480;
                    ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
                }
            }
        }
        requestAnimationFrame(processFrame);
    }
    
    processFrame();
}

// Check if page was refreshed - redirect to home
function checkRefresh() {
    // Check if we came from home page
    const fromHomePage = sessionStorage.getItem('fromHomePage');
    
    // If fromHomePage flag doesn't exist, it means page was refreshed or accessed directly
    if (!fromHomePage) {
        console.log('Page refreshed or accessed directly - redirecting to home');
        sessionStorage.clear();
        window.location.href = '/';
        return true;
    }
    
    // Clear the flag after checking (so refresh will be detected next time)
    sessionStorage.removeItem('fromHomePage');
    
    return false;
}

// Initialize when page loads
window.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded');
    
    // Check if page was refreshed first
    if (checkRefresh()) {
        return; // Will redirect, so exit
    }
    
    // Set target display
    const targetDisplay = document.getElementById('targetDisplay');
    if (targetDisplay) {
        targetDisplay.textContent = targetValue;
    }
    
    // Add start camera button handler
    const startCameraBtn = document.getElementById('startCameraBtn');
    if (startCameraBtn) {
        console.log('Start camera button found:', startCameraBtn);
        
        // Remove any existing event listeners by cloning
        const newBtn = startCameraBtn.cloneNode(true);
        startCameraBtn.parentNode.replaceChild(newBtn, startCameraBtn);
        
        // Add click handler
        newBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Start camera button clicked!');
            
            // Disable button to prevent double-click
            this.disabled = true;
            this.style.opacity = '0.7';
            this.style.cursor = 'wait';
            
            // Call initialize camera
            initializeCamera();
        });
        
        // Also add mousedown for better responsiveness
        newBtn.addEventListener('mousedown', function(e) {
            e.preventDefault();
            this.style.transform = 'scale(0.95)';
        });
        
        newBtn.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        // Make sure button is visible and enabled
        newBtn.style.display = 'block';
        newBtn.disabled = false;
        newBtn.style.pointerEvents = 'auto';
        newBtn.style.cursor = 'pointer';
        
        console.log('Button event listeners added');
    } else {
        console.error('Start camera button NOT found!');
    }
    
    // Don't auto-start camera - wait for user to click button
    console.log('Waiting for user to click Start Camera button...');
    
    // Try to initialize MediaPipe in parallel (non-blocking)
    if (typeof Pose !== 'undefined') {
        console.log('MediaPipe already loaded');
        initializePose();
    } else {
        console.log('Waiting for MediaPipe to load...');
        // Wait for MediaPipe to load (non-blocking)
        let attempts = 0;
        const maxAttempts = 100; // 10 seconds
        
        const checkMediaPipe = setInterval(() => {
            attempts++;
            if (typeof Pose !== 'undefined') {
                console.log('MediaPipe loaded after', attempts * 100, 'ms');
                clearInterval(checkMediaPipe);
                initializePose();
            } else if (attempts >= maxAttempts) {
                clearInterval(checkMediaPipe);
                console.warn('MediaPipe failed to load - continuing without pose detection');
            }
        }, 100);
    }
});

// Clean up camera on page unload
window.addEventListener('beforeunload', function() {
    const videoElement = document.getElementById('videoElement');
    if (videoElement && videoElement.srcObject) {
        const tracks = videoElement.srcObject.getTracks();
        tracks.forEach(track => track.stop());
    }
    if (camera) {
        camera.stop();
    }
});

// Check refresh immediately on script load (before DOMContentLoaded)
(function() {
    const fromHomePage = sessionStorage.getItem('fromHomePage');
    if (!fromHomePage && window.location.pathname.startsWith('/workout/')) {
        console.log('Direct access or refresh detected - redirecting to home');
        sessionStorage.clear();
        window.location.href = '/';
    }
})();

// Also handle page visibility changes (user navigates away)
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden, but don't clear sessionStorage yet
        // Only clear if user comes back after a long time
    }
});

