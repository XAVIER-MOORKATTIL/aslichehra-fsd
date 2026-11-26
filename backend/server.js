const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Bole toh MongoDB Atlas Phase-3 (Final Boss) ke liye ready hai!'))
  .catch((err) => console.log('Arre lafda ho gaya:', err));

const sessionSchema = new mongoose.Schema({
  candidateName: String,
  codeSubmitted: String,
  pasteCount: Number,
  keystrokesCount: Number,
  tabSwitchCount: Number,       // Naya hathiyaar: Kitni baar Supercomputer/AI dekhne gaya?
  chaosBugFixed: Boolean,
  rapidFireAnswer: String,
  verdict: String,
  createdAt: { type: Date, default: Date.now }
});

const Session = mongoose.model('Session', sessionSchema);

// 1. POST Route: Test Submit karne ke liye
app.post('/api/verify-code', async (req, res) => {
  const {
    candidateName,
    codeSubmitted,
    pasteCount,
    keystrokesCount,
    tabSwitchCount,
    chaosBugFixed,
    rapidFireAnswer
  } = req.body;

  let verdict = "Ekdum Asli Full Stack Doctor! Jadoo Ki Jhappi!";
  let reasons = [];

  if (pasteCount > 0 && keystrokesCount < 25) {
    reasons.push("Copy-Paste zyada aur khud ki mehnat kam!");
  }
  if (tabSwitchCount > 0) {
    reasons.push(`${tabSwitchCount} baar Tab Switch kiya (Supercomputer/AI dekha)!`);
  }
  if (!chaosBugFixed) {
    reasons.push("Live Monsoon ka Chaos Bug fix nahi kiya!");
  }
  if (!rapidFireAnswer || rapidFireAnswer.trim().length < 10) {
    reasons.push("15-sec Anti-Robot sawal mein bolti band ho gayi!");
  }

  if (reasons.length > 0) {
    verdict = `Pakda Gaya Mamoo! (${reasons.join(' | ')})`;
  }

  try {
    const newSession = new Session({
      candidateName,
      codeSubmitted,
      pasteCount,
      keystrokesCount,
      tabSwitchCount,
      chaosBugFixed,
      rapidFireAnswer,
      verdict
    });
    await newSession.save();
    res.status(201).json({ success: true, verdict, data: newSession });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server mein thoda load hai!" });
  }
});

// 2. GET Route: MongoDB Atlas se saara Kaccha-Chittha (History) nikalne ke liye
app.get('/api/sessions', async (req, res) => {
  try {
    const allSessions = await Session.find().sort({ createdAt: -1 }).limit(10);
    res.status(200).json({ success: true, sessions: allSessions });
  } catch (error) {
    res.status(500).json({ success: false, message: "History laane mein dikkat aayi!" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Circuit ne Phase-3 server chalu kar diya port ${process.env.PORT} pe!`);
});