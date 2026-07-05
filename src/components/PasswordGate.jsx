import React, { useState, useEffect } from 'react';
import './PasswordGate.css';

const PasswordGate = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const CORRECT_PASSWORD = 'liamchen';

  useEffect(() => {
    // Check if already authenticated in this session
    const auth = sessionStorage.getItem('liamch_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      sessionStorage.setItem('liamch_auth', 'true');
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('密碼錯誤，請重新輸入。');
      setPassword('');
    }
  };

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="password-gate">
      <div className="password-gate-bg"></div>
      <div className="password-gate-content">
        <h1 className="gate-title">Liam.CH</h1>
        <p className="gate-subtitle">一期一會 攝影集</p>
        <p className="gate-instruction">請輸入通行密碼以瀏覽作品</p>
        
        <form onSubmit={handleSubmit} className="password-form">
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="password-input"
            autoFocus
          />
          <button type="submit" className="password-btn">進入 (Enter)</button>
        </form>
        {error && <p className="gate-error">{error}</p>}
      </div>
    </div>
  );
};

export default PasswordGate;
