# 🚀 Quick Start Guide - Saferide

## For Absolute Beginners

### Step 1: Install Python
1. Go to https://www.python.org/downloads/
2. Download Python 3.8 or higher
3. **IMPORTANT:** Check "Add Python to PATH" during installation
4. Click Install

### Step 2: Open VS Code
1. Download VS Code from https://code.visualstudio.com/
2. Install it
3. Open VS Code
4. Click File → Open Folder
5. Select the saferide project folder

### Step 3: Open Terminal in VS Code
1. In VS Code, click Terminal → New Terminal (or press Ctrl + `)
2. You should see a command line at the bottom

### Step 4: Create Virtual Environment
Type these commands one by one in the terminal:

```bash
python -m venv venv
```

Wait for it to complete, then:

**Windows:**
```bash
venv\Scripts\activate
```

**Mac/Linux:**
```bash
source venv/bin/activate
```

You should see `(venv)` at the start of your terminal line.

### Step 5: Install Required Packages
This will take 5-10 minutes. Copy and paste this command:

```bash
pip install -r requirements.txt
```

Wait patiently. It will download:
- Flask (web framework)
- OpenCV (camera access)
- DeepFace (AI emotion detection)
- TensorFlow (deep learning)
- Supabase (database)
- And more...

### Step 6: Run the Application
Simply type:

```bash
python app.py
```

You should see:
```
🚍 SAFERIDE - AI Women Safety Monitoring System
Starting Flask server...
Access the application at: http://localhost:5000
```

### Step 7: Open in Browser
1. Open Google Chrome or any browser
2. Type in the address bar: `localhost:5000`
3. Press Enter
4. Allow webcam access when asked
5. You're ready! 🎉

---

## Quick Commands Reference

### Every time you want to run the app:

1. Open VS Code
2. Open Terminal (Ctrl + `)
3. Activate virtual environment:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`
4. Run: `python app.py`
5. Open browser: `localhost:5000`

### To stop the application:
Press `Ctrl + C` in the terminal

---

## Troubleshooting

### "python is not recognized"
- You didn't check "Add Python to PATH" during installation
- Reinstall Python with this option checked

### "No module named 'flask'" or similar errors
- Make sure virtual environment is activated (you should see `(venv)`)
- Run: `pip install -r requirements.txt` again

### Webcam not working
- Close Zoom, Teams, or other apps using the webcam
- Refresh the browser page
- Check webcam privacy settings in Windows/Mac

### Port already in use
- Another app is using port 5000
- Close other Python programs
- Or change port in app.py (last line): `port=5001`

### Page won't load
- Make sure Flask is running (check terminal)
- Try `http://127.0.0.1:5000` instead
- Clear browser cache

---

## Common Mistakes to Avoid

1. ❌ Forgetting to activate virtual environment
   - ✅ Always run activation command first

2. ❌ Running without installing packages
   - ✅ Run `pip install -r requirements.txt` first

3. ❌ Not allowing webcam access
   - ✅ Click "Allow" when browser asks

4. ❌ Closing terminal while app is running
   - ✅ Keep terminal open, open new terminal if needed

5. ❌ Not having internet connection
   - ✅ DeepFace downloads AI models on first run (needs internet)

---

## Testing the System

### Test 1: Emotion Detection
- Look at webcam
- Smile → Should show "HAPPY"
- Make scared face → Should show "FEAR"

### Test 2: Alert System
- Make a scared/sad face continuously
- Hold for 5 seconds
- Alert should trigger
- Check terminal for SMS message

### Test 3: Bus Selection
- Change bus from dropdown
- Should see "Bus changed to BUS002"

### Test 4: Police Stations
- Scroll down to map section
- Should see red markers for police stations
- Click marker to see info

---

## File Structure (What Each File Does)

```
📁 saferide/
├── 📄 app.py                    ← Main program (emotion detection + Flask)
├── 📄 requirements.txt          ← List of packages to install
├── 📄 .env                      ← Database credentials (already set up)
├── 📄 README_SAFERIDE.md       ← Full documentation
├── 📄 QUICK_START.md           ← This file
│
├── 📁 templates/
│   └── 📄 index.html           ← Dashboard webpage
│
└── 📁 static/
    ├── 📁 css/
    │   └── 📄 style.css        ← Blue theme styling
    └── 📁 js/
        └── 📄 main.js          ← Interactive features
```

---

## What Happens When You Run the App?

1. **Flask starts** → Web server runs on port 5000
2. **Opens webcam** → Starts capturing video
3. **Loads AI model** → DeepFace prepares for emotion detection
4. **Connects to database** → Supabase connection established
5. **Serves dashboard** → You can access via browser
6. **Continuous monitoring** → Analyzes emotions every second
7. **Triggers alerts** → When distress detected for 5 seconds

---

## Need Help?

1. Read error messages carefully
2. Check the README_SAFERIDE.md file
3. Make sure all steps were followed in order
4. Restart everything (close terminal, reopen, run again)
5. Google the specific error message

---

## Before Your Presentation

### 1 Day Before:
- [ ] Test run the entire app
- [ ] Practice triggering alerts
- [ ] Prepare talking points
- [ ] Take screenshots/screen recording as backup

### 1 Hour Before:
- [ ] Charge laptop fully
- [ ] Test webcam
- [ ] Run app and verify everything works
- [ ] Have backup plan (video recording) ready

### 5 Minutes Before:
- [ ] Close unnecessary apps
- [ ] Run `python app.py`
- [ ] Open browser to `localhost:5000`
- [ ] Verify webcam is working
- [ ] Take a deep breath 😊

---

## Success Tips

✅ **Keep it simple** - Don't over-complicate your explanation
✅ **Show, don't tell** - Live demo is powerful
✅ **Have backup** - Screen recording in case of technical issues
✅ **Practice** - Run through your demo 5+ times
✅ **Be confident** - You built something amazing!

---

🎉 **You're all set! Good luck with your hackathon!** 🎉
