import React, { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('⏳ Logging in...');

    try {
      console.log('🔹 Sending login request...');
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log('📦 Response:', data);

      if (res.status === 200) {
        setMessage('✅ Login successful!');
      } else {
        setMessage(`❌ ${data.message || 'Login failed'}`);
      }
    } catch (error) {
      console.error('🚫 Cannot connect to backend:', error);
      setMessage('🚫 Cannot connect to server (port 5000). Is it running?');
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-box">
        <h2>Sign In</h2>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div className="remember">
          <input type="checkbox" id="remember" />
          <label htmlFor="remember">Remember password</label>
        </div>
        <button type="submit">Login</button>
        {message && <p className="message">{message}</p>}
        <p>
          Need an account? <a href="#">Register here</a>
        </p>
      </form>
      <button className="back-button" onClick={() => window.history.back()}>
        Back
      </button>
    </div>
  );
}

export default App;
