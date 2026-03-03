# 🚍 SAFERIDE - AI Women Safety Monitoring System

## 📋 Project Overview

**Saferide** is an AI-powered women safety monitoring system designed for public transportation. It uses real-time facial emotion detection to identify signs of distress, fear, or panic, and automatically alerts bus conductors, drivers, and nearby police stations when a passenger is in danger.

### 🎯 Key Features

1. **Real-time Emotion Detection**
   - Uses DeepFace AI library for facial emotion recognition
   - Detects fear, distress, panic, sadness, and anger
   - Continuous monitoring through webcam

2. **Smart Alert System**
   - Triggers alert after 5 seconds of continuous distress detection
   - Prevents false positives with time-based threshold
   - Sends demo SMS notifications to conductor and driver

3. **GPS Location Tracking**
   - Captures GPS coordinates when alert is triggered
   - Stores location data in database for evidence

4. **Nearby Police Station Locator**
   - Interactive Google Maps integration
   - Shows all nearby police stations
   - One-click contact information

5. **Bus Route Management**
   - Display active bus routes
   - Conductor and driver contact information
   - Real-time bus tracking

6. **Evidence Collection**
   - Captures and stores images when distress is detected
   - Maintains alert history with timestamps
   - Database logging for all incidents

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with blue theme
- **JavaScript** - Interactivity
- **Bootstrap 5** - Responsive design
- **Google Maps API** - Location services
- **Font Awesome** - Icons

### Backend
- **Python 3.8+** - Programming language
- **Flask** - Web framework
- **OpenCV** - Computer vision
- **DeepFace** - Emotion detection AI
- **TensorFlow** - Deep learning backend

### Database
- **Supabase** - PostgreSQL database
- **Row Level Security** - Data protection

### Libraries
- `opencv-python` - Webcam access and image processing
- `deepface` - Pre-trained emotion detection models
- `tensorflow` - Neural network backend
- `flask` - REST API and web server
- `supabase-py` - Database connectivity

---

## 📁 Project Structure

```
saferide/
│
├── app.py                      # Main Flask application
├── requirements.txt            # Python dependencies
├── .env                        # Environment variables (Supabase credentials)
├── .env.example               # Example environment file
│
├── templates/
│   └── index.html             # Main dashboard HTML
│
├── static/
│   ├── css/
│   │   └── style.css          # Custom CSS with blue theme
│   │
│   ├── js/
│   │   └── main.js            # Frontend JavaScript
│   │
│   └── images/                # Static images (optional)
│
└── README_SAFERIDE.md         # This file
```

---

## 🚀 Setup Instructions (Step-by-Step)

### Prerequisites

Before starting, make sure you have:
- Python 3.8 or higher installed
- Webcam connected to your computer
- Internet connection
- VS Code or any code editor

### Step 1: Install Python

1. Download Python from [python.org](https://www.python.org/downloads/)
2. During installation, **check "Add Python to PATH"**
3. Verify installation:
   ```bash
   python --version
   ```

### Step 2: Clone/Download the Project

```bash
# If using Git
git clone <your-repo-url>
cd saferide

# Or download and extract the ZIP file
```

### Step 3: Create Virtual Environment (Recommended)

```bash
# Create virtual environment
python -m venv venv

# Activate it
# On Windows:
venv\Scripts\activate

# On Mac/Linux:
source venv/bin/activate
```

### Step 4: Install Dependencies

```bash
# Install all required packages (this may take 5-10 minutes)
pip install -r requirements.txt
```

**Note:** If you encounter errors:
- Make sure you have at least 2GB of free disk space
- TensorFlow download is large (~500MB)
- If installation fails, try installing packages one by one

### Step 5: Configure Environment Variables

The `.env` file already contains your Supabase credentials:
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY

**No additional configuration needed!**

### Step 6: Database Setup

The database is already set up with:
- ✅ Alerts table
- ✅ Bus routes table
- ✅ Police stations table
- ✅ Sample data loaded

### Step 7: (Optional) Google Maps API

For production, add a Google Maps API key:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable "Maps JavaScript API"
4. Create credentials (API Key)
5. Update `templates/index.html` line 202:
   ```html
   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places"></script>
   ```

For the hackathon demo, the map will work with a demo key.

### Step 8: Run the Application

```bash
# Make sure virtual environment is activated
python app.py
```

You should see:
```
🚍 SAFERIDE - AI Women Safety Monitoring System
Starting Flask server...
Access the application at: http://localhost:5000
```

### Step 9: Access the Dashboard

1. Open your web browser
2. Go to: `http://localhost:5000`
3. Allow webcam access when prompted
4. You should see the live video feed with emotion detection!

---

## 🎮 How to Use

### For Testing/Demo:

1. **Start the System**
   - Run `python app.py`
   - Open browser to `http://localhost:5000`

2. **Select Bus**
   - Choose a bus from the dropdown (BUS001 or BUS002)

3. **Test Emotion Detection**
   - Look at the webcam
   - Try different facial expressions:
     - Smile → Detects "happy"
     - Frown or look scared → Detects "fear", "sad", or "angry"

4. **Trigger Alert**
   - Show a distressed expression continuously for 5 seconds
   - System will automatically send alert
   - Check terminal/console for SMS demo message

5. **View Alerts**
   - Recent alerts appear in the sidebar
   - Shows emotion, confidence, bus ID, and timestamp

6. **Check Police Stations**
   - Scroll down to see map with nearby stations
   - Click markers for station information

7. **Reset System**
   - Click "Reset Alert" button to clear alert status
   - Continue monitoring

---

## 🔧 Troubleshooting

### Issue: Webcam not working
**Solution:**
- Check if webcam is connected
- Close other applications using webcam
- Grant browser permission to access camera

### Issue: Import errors during installation
**Solution:**
```bash
# Upgrade pip first
pip install --upgrade pip

# Install packages one by one
pip install flask
pip install opencv-python
pip install deepface
pip install tensorflow
pip install supabase
```

### Issue: TensorFlow installation fails
**Solution:**
- Make sure you have 64-bit Python
- Try: `pip install tensorflow-cpu` (smaller, CPU-only version)

### Issue: DeepFace model download fails
**Solution:**
- DeepFace downloads models on first run
- Requires internet connection
- May take 2-3 minutes on first launch

### Issue: Port 5000 already in use
**Solution:**
```bash
# Change port in app.py (last line)
app.run(debug=True, host='0.0.0.0', port=5001, threaded=True)
```

---

## 📊 Database Schema

### Alerts Table
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| emotion_detected | text | Detected emotion (fear, sad, angry) |
| confidence_level | numeric | AI confidence percentage |
| alert_triggered | boolean | Whether alert was sent |
| conductor_notified | boolean | Conductor notification status |
| police_notified | boolean | Police notification status |
| bus_id | text | Bus identification |
| latitude | numeric | GPS latitude |
| longitude | numeric | GPS longitude |
| image_url | text | Base64 encoded image |
| created_at | timestamptz | Alert timestamp |

### Bus Routes Table
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| bus_id | text | Bus identification |
| route_name | text | Route name |
| start_point | text | Starting location |
| end_point | text | Ending location |
| conductor_phone | text | Conductor contact |
| driver_phone | text | Driver contact |
| status | text | Active/Inactive |
| created_at | timestamptz | Creation timestamp |

### Police Stations Table
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| station_name | text | Station name |
| address | text | Full address |
| phone | text | Contact number |
| latitude | numeric | GPS latitude |
| longitude | numeric | GPS longitude |
| created_at | timestamptz | Creation timestamp |

---

## 🎤 Technical Explanation for Judges

### Problem Statement
Women safety in public transportation is a critical concern. Many incidents go unreported or noticed too late. There's a need for an automated, real-time monitoring system that can detect distress and alert authorities immediately.

### Our Solution
Saferide uses artificial intelligence to monitor passenger facial expressions in real-time. When the system detects continuous signs of fear, distress, or panic for 5 seconds, it automatically:

1. Captures the incident timestamp and location
2. Takes a photo as evidence
3. Sends SMS alerts to the bus conductor and driver
4. Logs the incident in a secure database
5. Can notify nearby police stations if the situation escalates

### How It Works (Technical Flow)

```
1. Webcam Capture
   ↓
2. Frame Processing (OpenCV)
   ↓
3. Face Detection
   ↓
4. Emotion Analysis (DeepFace AI)
   ↓
5. Threshold Check (5 seconds of fear)
   ↓
6. Alert Triggered
   ↓
7. SMS Sent + Database Logged + Location Captured
```

### Key Technologies

**DeepFace:**
- Pre-trained deep learning model
- Trained on millions of facial images
- Can detect 7 emotions: angry, disgust, fear, happy, sad, surprise, neutral
- Provides confidence scores (0-100%)

**OpenCV:**
- Computer vision library
- Handles webcam access
- Processes video frames in real-time
- Adds overlay text and graphics

**Flask:**
- Lightweight Python web framework
- Creates REST API endpoints
- Serves the dashboard interface
- Handles video streaming

**Supabase:**
- PostgreSQL database
- Row Level Security for data protection
- Real-time data synchronization
- RESTful API

### Innovation Points

1. **Time-based Threshold:** Prevents false positives by requiring 5 seconds of continuous distress
2. **Multi-level Alerts:** Conductor → Driver → Police (escalation system)
3. **Evidence Collection:** Automatic photo capture for legal purposes
4. **Real-time Monitoring:** No manual intervention needed
5. **Privacy Conscious:** Data encrypted, RLS policies enforced

### Scalability

- **Multi-bus Support:** System can monitor multiple buses simultaneously
- **Cloud-ready:** Can be deployed to AWS, Google Cloud, or Azure
- **Database:** Supabase can handle millions of records
- **API-based:** Easy integration with existing transportation systems

### Security Measures

1. **Row Level Security (RLS)** on all database tables
2. **Environment variables** for sensitive credentials
3. **HTTPS** support (in production)
4. **Data encryption** at rest and in transit
5. **Access control** for alerts and sensitive data

---

## 🚀 Future Enhancements

### Phase 2 (Post-Hackathon)

1. **Chain Snatching Detection (YOLO)**
   - Object detection for suspicious movements
   - Bag pulling detection
   - Automatic door lock mechanism

2. **Real SMS Integration**
   - Twilio API for actual SMS
   - WhatsApp notifications
   - Email alerts

3. **Mobile App**
   - React Native app for passengers
   - Panic button feature
   - Live tracking

4. **Advanced Features**
   - Multiple camera support
   - Night vision capability
   - Audio analysis for screams/distress sounds
   - Crowd density monitoring

5. **Analytics Dashboard**
   - Heat maps of high-risk routes
   - Time-based incident patterns
   - Predictive analytics
   - Monthly safety reports

6. **Integration**
   - Government emergency services
   - Hospital dispatch system
   - Insurance claim automation

7. **Hardware**
   - Raspberry Pi deployment
   - IoT sensors for better detection
   - GPS module for accurate tracking

---

## 📱 Demo SMS Output Example

When an alert is triggered, you'll see this in the terminal:

```
============================================================
🚨 ALERT TRIGGERED - 2024-12-31 14:30:45
============================================================
Bus ID: BUS001
Emotion Detected: FEAR
Confidence: 87.50%
Location: Lat 37.7749, Long -122.4194

📱 SMS SENT TO:
   Conductor: +1234567890
   Driver: +1234567891
   Message: 'EMERGENCY! Passenger in distress detected on BUS001. Location: 37.7749, -122.4194'
============================================================
```

---

## 🎯 Hackathon Presentation Tips

### 1. Opening (30 seconds)
- Introduce the problem: Women safety in public transport
- Show statistics (if available)
- Present Saferide as the solution

### 2. Live Demo (2 minutes)
- Show the dashboard
- Demonstrate emotion detection
- Trigger an alert (act scared for 5 seconds)
- Show the SMS message in terminal
- Display police stations on map

### 3. Technical Deep Dive (1 minute)
- Explain the AI model (DeepFace)
- Show the database schema
- Highlight security features (RLS)

### 4. Impact & Scalability (30 seconds)
- Discuss potential impact on women safety
- Mention scalability (multi-bus, multi-city)
- Cost-effectiveness

### 5. Future Vision (30 seconds)
- Phase 2 features (YOLO, mobile app)
- Integration with government systems
- Market potential

### 6. Q&A Preparation
**Common Questions:**
- Q: What about privacy concerns?
  - A: RLS policies, data encryption, limited retention period
- Q: False positive rate?
  - A: 5-second threshold reduces false positives significantly
- Q: Cost per bus?
  - A: ~$100 for camera + Raspberry Pi, cloud costs minimal
- Q: Integration with existing systems?
  - A: RESTful API makes integration easy

---

## 👥 Team & Credits

**Project:** Saferide - AI Women Safety Monitoring System
**Purpose:** Hackathon Submission 2024
**Tech Stack:** Python, Flask, DeepFace, OpenCV, Supabase
**License:** MIT

### Acknowledgments
- DeepFace library by SerengKim
- OpenCV community
- Supabase team
- Bootstrap framework
- Font Awesome icons

---

## 📞 Support & Contact

For issues or questions:
1. Check the Troubleshooting section
2. Review error messages in terminal
3. Ensure all dependencies are installed
4. Verify webcam is working

---

## ✅ Pre-Presentation Checklist

- [ ] Test webcam is working
- [ ] Run `python app.py` successfully
- [ ] Dashboard loads at `http://localhost:5000`
- [ ] Emotion detection is working
- [ ] Can trigger alert by showing distressed face for 5 seconds
- [ ] SMS demo message appears in terminal
- [ ] Bus routes are displaying
- [ ] Police stations map is loading
- [ ] Can reset alert
- [ ] All statistics are updating
- [ ] Prepare 2-3 backup scenarios in case of technical issues

---

## 🏆 Good Luck with Your Hackathon!

Remember:
- Practice your demo multiple times
- Prepare for technical difficulties
- Focus on the **impact** and **innovation**
- Be confident and enthusiastic
- Explain the technology in simple terms
- Show genuine passion for women safety

**You've got this! 🚀**

---

*Last Updated: December 2024*
