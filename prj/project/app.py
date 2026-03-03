"""
Saferide - AI Women Safety Monitoring System
Main Flask Application

This application provides:
1. Real-time emotion detection using webcam and DeepFace
2. Emergency alert system for conductors and police
3. GPS location tracking
4. Nearby police station finder
"""

from flask import Flask, render_template, Response, jsonify, request
import cv2
import numpy as np
from deepface import DeepFace
import time
import os
from datetime import datetime
from supabase import create_client, Client
import base64

# ========================================
# CONFIGURATION
# ========================================

app = Flask(__name__)

# Supabase Configuration
SUPABASE_URL = os.getenv('VITE_SUPABASE_URL', '')
SUPABASE_KEY = os.getenv('VITE_SUPABASE_ANON_KEY', '')
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# Global variables for emotion detection
fear_start_time = None  # Track when fear was first detected
FEAR_THRESHOLD = 5  # Seconds of continuous fear before alert
current_emotion = "neutral"
confidence = 0
alert_triggered = False
current_bus_id = "BUS001"  # Default bus for demo

# Camera configuration
camera = None

# ========================================
# HELPER FUNCTIONS
# ========================================

def get_camera():
    """
    Initialize and return the webcam camera object
    Returns the camera if available, None otherwise
    """
    global camera
    if camera is None:
        camera = cv2.VideoCapture(0)
        # Set camera resolution for better performance
        camera.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
        camera.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
    return camera

def analyze_emotion(frame):
    """
    Analyze emotion from a video frame using DeepFace

    Args:
        frame: OpenCV image frame from webcam

    Returns:
        dict: Contains emotion and confidence level
    """
    try:
        # DeepFace analyzes the frame for emotions
        result = DeepFace.analyze(frame, actions=['emotion'], enforce_detection=False)

        # Extract the dominant emotion and its confidence
        if isinstance(result, list):
            result = result[0]

        dominant_emotion = result['dominant_emotion']
        emotion_scores = result['emotion']
        confidence_level = emotion_scores[dominant_emotion]

        return {
            'emotion': dominant_emotion,
            'confidence': confidence_level,
            'all_emotions': emotion_scores
        }
    except Exception as e:
        print(f"Error in emotion detection: {e}")
        return {
            'emotion': 'neutral',
            'confidence': 0,
            'all_emotions': {}
        }

def check_fear_duration(emotion):
    """
    Check if fear has been detected continuously for threshold duration

    Args:
        emotion: The current detected emotion

    Returns:
        bool: True if fear threshold exceeded, False otherwise
    """
    global fear_start_time

    # If fear, sad, or angry (distress emotions) detected
    if emotion in ['fear', 'sad', 'angry']:
        if fear_start_time is None:
            # Start tracking fear duration
            fear_start_time = time.time()
        else:
            # Check if threshold exceeded
            duration = time.time() - fear_start_time
            if duration >= FEAR_THRESHOLD:
                return True
    else:
        # Reset timer if emotion changes
        fear_start_time = None

    return False

def send_alert(emotion, confidence, latitude=None, longitude=None, image_data=None):
    """
    Send alert to database and trigger SMS notifications

    Args:
        emotion: Detected emotion
        confidence: Confidence level of detection
        latitude: GPS latitude coordinate
        longitude: GPS longitude coordinate
        image_data: Base64 encoded image
    """
    global alert_triggered

    try:
        # Get bus route information
        bus_info = supabase.table('bus_routes').select('*').eq('bus_id', current_bus_id).execute()

        conductor_phone = ""
        driver_phone = ""

        if bus_info.data and len(bus_info.data) > 0:
            conductor_phone = bus_info.data[0]['conductor_phone']
            driver_phone = bus_info.data[0]['driver_phone']

        # Insert alert into database
        alert_data = {
            'emotion_detected': emotion,
            'confidence_level': confidence,
            'alert_triggered': True,
            'conductor_notified': True,
            'police_notified': False,
            'bus_id': current_bus_id,
            'latitude': latitude,
            'longitude': longitude,
            'image_url': image_data
        }

        supabase.table('alerts').insert(alert_data).execute()

        # Simulate SMS sending (for demo purposes)
        print(f"\n{'='*60}")
        print(f"🚨 ALERT TRIGGERED - {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        print(f"{'='*60}")
        print(f"Bus ID: {current_bus_id}")
        print(f"Emotion Detected: {emotion.upper()}")
        print(f"Confidence: {confidence:.2f}%")
        print(f"Location: Lat {latitude}, Long {longitude}")
        print(f"\n📱 SMS SENT TO:")
        print(f"   Conductor: {conductor_phone}")
        print(f"   Driver: {driver_phone}")
        print(f"   Message: 'EMERGENCY! Passenger in distress detected on {current_bus_id}. Location: {latitude}, {longitude}'")
        print(f"{'='*60}\n")

        alert_triggered = True

        return True
    except Exception as e:
        print(f"Error sending alert: {e}")
        return False

def generate_frames():
    """
    Generate video frames with emotion detection overlay
    This function continuously captures frames from webcam,
    analyzes emotions, and yields them for video streaming
    """
    global current_emotion, confidence, fear_start_time, alert_triggered

    camera = get_camera()
    frame_count = 0

    while True:
        success, frame = camera.read()
        if not success:
            break

        # Analyze emotion every 30 frames (approximately once per second)
        if frame_count % 30 == 0:
            emotion_result = analyze_emotion(frame)
            current_emotion = emotion_result['emotion']
            confidence = emotion_result['confidence']

            # Check if fear threshold exceeded
            if check_fear_duration(current_emotion) and not alert_triggered:
                # Get current location (using dummy coordinates for demo)
                latitude = 37.7749
                longitude = -122.4194

                # Convert frame to base64 for storage
                _, buffer = cv2.imencode('.jpg', frame)
                image_base64 = base64.b64encode(buffer).decode('utf-8')

                # Send alert
                send_alert(current_emotion, confidence, latitude, longitude, image_base64)

        # Draw emotion information on frame
        # Set color based on emotion
        if current_emotion in ['fear', 'sad', 'angry']:
            color = (0, 0, 255)  # Red for distress
        elif current_emotion == 'happy':
            color = (0, 255, 0)  # Green for happy
        else:
            color = (255, 255, 0)  # Yellow for neutral

        # Add text overlay
        cv2.putText(frame, f"Emotion: {current_emotion}", (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.7, color, 2)
        cv2.putText(frame, f"Confidence: {confidence:.1f}%", (10, 60),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.7, color, 2)

        # Show fear duration if applicable
        if fear_start_time is not None:
            duration = time.time() - fear_start_time
            cv2.putText(frame, f"Alert in: {max(0, FEAR_THRESHOLD - duration):.1f}s",
                        (10, 90), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 255), 2)

        # Add alert status
        if alert_triggered:
            cv2.putText(frame, "ALERT SENT!", (10, 120),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 255), 2)

        # Encode frame to JPEG format
        ret, buffer = cv2.imencode('.jpg', frame)
        frame = buffer.tobytes()

        # Yield frame in byte format for streaming
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')

        frame_count += 1

# ========================================
# ROUTES
# ========================================

@app.route('/')
def index():
    """
    Render the main dashboard page
    """
    return render_template('index.html')

@app.route('/video_feed')
def video_feed():
    """
    Video streaming route
    Returns a multipart response with video frames
    """
    return Response(generate_frames(),
                    mimetype='multipart/x-mixed-replace; boundary=frame')

@app.route('/api/emotion')
def get_emotion():
    """
    API endpoint to get current emotion data
    Returns JSON with emotion and confidence
    """
    return jsonify({
        'emotion': current_emotion,
        'confidence': confidence,
        'alert_triggered': alert_triggered
    })

@app.route('/api/bus_routes')
def get_bus_routes():
    """
    API endpoint to get all bus routes
    Returns JSON array of bus routes
    """
    try:
        result = supabase.table('bus_routes').select('*').execute()
        return jsonify(result.data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/police_stations')
def get_police_stations():
    """
    API endpoint to get all police stations
    Returns JSON array of police stations
    """
    try:
        result = supabase.table('police_stations').select('*').execute()
        return jsonify(result.data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/alerts')
def get_alerts():
    """
    API endpoint to get recent alerts
    Returns JSON array of alerts
    """
    try:
        result = supabase.table('alerts').select('*').order('created_at', desc=True).limit(10).execute()
        return jsonify(result.data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/set_bus', methods=['POST'])
def set_bus():
    """
    API endpoint to set current bus ID
    """
    global current_bus_id
    data = request.json
    current_bus_id = data.get('bus_id', 'BUS001')
    return jsonify({'success': True, 'bus_id': current_bus_id})

@app.route('/api/reset_alert', methods=['POST'])
def reset_alert():
    """
    API endpoint to reset alert status
    """
    global alert_triggered, fear_start_time
    alert_triggered = False
    fear_start_time = None
    return jsonify({'success': True})

# ========================================
# MAIN
# ========================================

if __name__ == '__main__':
    print("\n" + "="*60)
    print("🚍 SAFERIDE - AI Women Safety Monitoring System")
    print("="*60)
    print("Starting Flask server...")
    print("Access the application at: http://localhost:5000")
    print("="*60 + "\n")

    # Run Flask app
    app.run(debug=True, host='0.0.0.0', port=5000, threaded=True)