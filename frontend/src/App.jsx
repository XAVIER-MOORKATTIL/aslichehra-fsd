import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [candidateName, setCandidateName] = useState('Xavier');
  const [code, setCode] = useState('');
  const [pasteCount, setPasteCount] = useState(0);
  const [keystrokesCount, setKeystrokesCount] = useState(0);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [alertMessage, setAlertMessage] = useState('');

  const [timeLeft, setTimeLeft] = useState(600);
  const [chaosInjected, setChaosInjected] = useState(false);

  const [quizActive, setQuizActive] = useState(false);
  const [quizTimer, setQuizTimer] = useState(15);
  const [dynamicQuestion, setDynamicQuestion] = useState('');
  const [rapidFireAnswer, setRapidFireAnswer] = useState('');

  const [verdictResult, setVerdictResult] = useState(null);
  const [history, setHistory] = useState([]);

  // MongoDB Atlas se purana record fetch karna
  const fetchHistory = async () => {
    try {
      const res = await axios.get('https://aslichehra-fsd.onrender.com/api/sessions');
      if (res.data.success) setHistory(res.data.sessions);
    } catch (err) {
      console.log('History load nahi hui:', err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // 🚨 TAB-SWITCH DETECTOR: Jaise hi Xavier AI/Supercomputer tab kholega, pakda jayega!
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitchCount((prev) => prev + 1);
        setAlertMessage('👀 PAKDA GAYA! Tune abhi browser tab badla hai! Supercomputer ya ChatGPT dekh raha tha kya?');
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // 10-Minute Live Demo Countdown
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // 15-Second Anti-Robot Timer
  useEffect(() => {
    if (!quizActive || quizTimer <= 0) return;
    const qTimer = setInterval(() => setQuizTimer((prev) => prev - 1), 1000);
    return () => clearInterval(qTimer);
  }, [quizActive, quizTimer]);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins}:${remSecs < 10 ? '0' : ''}${remSecs}`;
  };

  const handlePaste = (e) => {
    const pastedText = e.clipboardData.getData('text');
    setPasteCount((prev) => prev + 1);
    setAlertMessage(`Arre Mamoo! Tune ${pastedText.length} characters Copy-Paste kiye! MAANG expert se mangwaya kya?`);
  };

  const handleKeyDown = (e) => {
    if (e.key.length === 1) {
      setKeystrokesCount((prev) => prev + 1);
      setAlertMessage('');
    }
  };

  const triggerChaosBug = () => {
    if (chaosInjected) return;
    const bugSnippet = `\n// 🚨 CIRCUIT CHAOS BUG: Is line ko hata ke dikha bina MAANG expert ke!\nthrow new Error("MAANG_PROXY_DETECTED_404");\n`;
    setCode((prev) => prev + bugSnippet);
    setChaosInjected(true);
    setAlertMessage('⚡ LIVE MONSOON CHAOS! Circuit ne code mein bug daal diya hai! Submit se pehle isko hatao!');
  };

  const startAntiRobotQuiz = () => {
    if (!code.trim()) {
      alert('Pehle kuch code toh likh Mamoo!');
      return;
    }
    const words = code.split(/\W+/).filter((w) => w.length > 4);
    const targetWord = words[Math.floor(Math.random() * words.length)] || 'function';
    setDynamicQuestion(
      `🤖 SUPERCOMPUTER ROKO SAWAL (15 Sec): Tune apne code mein "${targetWord}" kyun use kiya hai? Apni bhasha mein 1 line mein bata!`
    );
    setQuizActive(true);
    setQuizTimer(15);
  };

  const handleSubmit = async () => {
    const isBugStillThere = code.includes('MAANG_PROXY_DETECTED_404');
    const chaosBugFixed = chaosInjected ? !isBugStillThere : true;

    try {
      const response = await axios.post('https://aslichehra-fsd.onrender.com/api/verify-code', {
        candidateName,
        codeSubmitted: code,
        pasteCount,
        keystrokesCount,
        tabSwitchCount,
        chaosBugFixed,
        rapidFireAnswer,
      });
      setVerdictResult(response.data);
      fetchHistory(); // Submit hote hi MongoDB Atlas ka live table update karo!
    } catch (error) {
      alert('Backend server check kar Mamoo! Port 5000 chalu hai kya?');
    }
  };

  return (
    <div style={{ maxWidth: '850px', margin: '25px auto', fontFamily: 'sans-serif', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: '#d97706', margin: 0 }}>🩺 AsliChehra Arena (Final Boss)</h1>
        <div style={{ background: '#111827', color: '#10b981', padding: '10px 18px', borderRadius: '8px', fontWeight: 'bold', fontSize: '18px' }}>
          ⏱️ Live Monsoon: {formatTime(timeLeft)}
        </div>
      </div>

      <p style={{ color: '#555' }}>
        Bole toh yahan MAANG expert ka Git, Humanoid Robot aur Tab-Switching sab pakda jayega!
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'center' }}>
        <div>
          <label><strong>Candidate: </strong></label>
          <input
            type="text"
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
            style={{ padding: '8px', fontSize: '15px', borderRadius: '5px', border: '1px solid #ccc' }}
          />
        </div>

        <button
          onClick={triggerChaosBug}
          style={{ background: '#dc2626', color: 'white', padding: '8px 14px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          ⚡ Inject Live Chaos Bug
        </button>
      </div>

      {/* Live Telemetry Bar */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', background: '#f3f4f6', padding: '12px', borderRadius: '8px', marginBottom: '15px' }}>
        <div>⌨️ <strong>Typing:</strong> {keystrokesCount}</div>
        <div style={{ color: pasteCount > 0 ? 'red' : 'green' }}>📋 <strong>Copy-Paste:</strong> {pasteCount}</div>
        <div style={{ color: tabSwitchCount > 0 ? 'red' : 'green' }}>👀 <strong>Tab Switches:</strong> {tabSwitchCount}</div>
        <div>
          🛠️ <strong>Chaos Status:</strong> {chaosInjected ? (code.includes('MAANG_PROXY_DETECTED_404') ? '❌ Bug Active' : '✅ Fixed!') : 'Safe'}
        </div>
      </div>

      {alertMessage && (
        <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '12px', borderRadius: '8px', marginBottom: '15px', fontWeight: 'bold' }}>
          🚨 {alertMessage}
        </div>
      )}

      <textarea
        rows="8"
        placeholder="Yahan apna Full Stack code likho Mamoo... (Tab mat badalna aur Ctrl+V mat maarna!)"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onPaste={handlePaste}
        onKeyDown={handleKeyDown}
        style={{ width: '100%', padding: '14px', fontSize: '15px', fontFamily: 'monospace', borderRadius: '8px', border: '2px solid #374151', marginBottom: '15px' }}
      />

      {!quizActive ? (
        <button
          onClick={startAntiRobotQuiz}
          style={{ background: '#2563eb', color: 'white', padding: '12px 20px', fontSize: '16px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginRight: '10px' }}
        >
          🤖 Anti-Robot Rapid Fire Shuru Karo
        </button>
      ) : (
        <div style={{ background: '#eff6ff', border: '2px solid #2563eb', padding: '15px', borderRadius: '8px', marginBottom: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', color: '#1d4ed8', marginBottom: '8px' }}>
            <span>{dynamicQuestion}</span>
            <span style={{ color: quizTimer <= 5 ? 'red' : '#1d4ed8' }}>⏳ {quizTimer}s</span>
          </div>
          <input
            type="text"
            disabled={quizTimer === 0}
            placeholder={quizTimer === 0 ? "Time Up Mamoo! Robot bhi slow pad gaya!" : "Jaldi se apni bhasha mein jawab likho..."}
            value={rapidFireAnswer}
            onChange={(e) => setRapidFireAnswer(e.target.value)}
            style={{ width: '96%', padding: '10px', fontSize: '15px', borderRadius: '6px', border: '1px solid #93c5fd' }}
          />
        </div>
      )}

      <button
        onClick={handleSubmit}
        style={{ background: '#16a34a', color: 'white', padding: '12px 24px', fontSize: '16px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        Submit & Asliyat Check Karo 🚀
      </button>

      {verdictResult && (
        <div style={{ marginTop: '20px', padding: '18px', background: '#fef3c7', border: '2px solid #f59e0b', borderRadius: '8px' }}>
          <h2 style={{ marginTop: 0 }}>📋 Munna Bhai Ka Final Verdict:</h2>
          <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{verdictResult.verdict}</p>
        </div>
      )}

      {/* MongoDB Atlas Live Kaccha-Chittha (History Table) */}
      <div style={{ marginTop: '35px' }}>
        <h3>🗄️ MongoDB Atlas Live Kaccha-Chittha (Examiner Dashboard)</h3>
        {history.length === 0 ? (
          <p style={{ color: '#6b7280' }}>Abhi tak kisi ne submit nahi kiya hai, Mamoo.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ background: '#1f2937', color: 'white', textAlign: 'left' }}>
                <th style={{ padding: '10px' }}>Candidate</th>
                <th style={{ padding: '10px' }}>Typing / Paste</th>
                <th style={{ padding: '10px' }}>Tab Switch</th>
                <th style={{ padding: '10px' }}>Munna Bhai Verdict</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr key={item._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '10px', fontWeight: 'bold' }}>{item.candidateName}</td>
                  <td style={{ padding: '10px' }}>{item.keystrokesCount} / {item.pasteCount}</td>
                  <td style={{ padding: '10px' }}>{item.tabSwitchCount || 0}</td>
                  <td style={{ padding: '10px' }}>{item.verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;