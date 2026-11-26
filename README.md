# 🩺 AsliChehra — Anti-Proxy & Live Full Stack Verification Arena

> *"Bole toh yahan koi MAANG expert ka Git ya Humanoid Robot ka gyaan nahi chalega. Khud likho, dil se likho!"*

## 🎯 Problem Statement
In modern technical evaluations, candidates often rely on AI copy-pasting, proxy Git commits from external experts, or live prompting during demos without understanding a single line of code. **AsliChehra** is a real-time MERN Stack verification arena designed to ensure authentic coding, live debugging capability, and genuine conceptual clarity.

## 🚀 Key Features
- **Keystroke vs. Copy-Paste Telemetry:** Tracks authentic typing keystrokes versus clipboard paste events in real time.
- **Browser Tab-Switch Detector:** Uses the Page Visibility API to instantly flag candidates switching tabs to consult external tools or AI prompts.
- **10-Minute "Live Monsoon" Countdown:** Simulates high-pressure live demo environments.
- **Live Chaos Bug Injection:** Injects runtime errors mid-session to test real-time debugging skills without external help.
- **15-Second Anti-Robot Rapid Fire:** Dynamically extracts keywords/variables from the candidate's own code and demands a 15-second human explanation.
- **MongoDB Atlas Examiner Dashboard:** Persists session telemetry and displays a live audit trail of candidate authenticity.

## 🛠️ Tech Stack
- **Frontend:** React.js (Vite), Axios, Page Visibility API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose ODM)

## ⚙️ How to Run Locally
1. Clone the repository and navigate to the project root.
2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   # Create a .env file with PORT=5000 and MONGO_URI=your_mongodb_atlas_uri
   node server.js

## Frontend Setup:

Bash
cd frontend
npm install
npm run dev