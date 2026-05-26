import { useState } from 'react';
import { Link } from 'react-router-dom';

const API = 'http://localhost:5000/api/auth';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setAlert(null);
    setLoading(true);

    const res = await fetch(`${API}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    setLoading(false);

    if (res.ok) {
      setAlert({ type: 'success', message: data.message });
    } else {
      setAlert({ type: 'error', message: data.message });
    }
  };

  return (
    <div className="card">
      <div className="logo">
        <h1>Create account</h1>
        <p>Join us today</p>
      </div>

      {alert && <div className={`alert ${alert.type}`}>{alert.message}</div>}

      <div className="form-group">
        <label>Name</label>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleRegister()}
        />
      </div>

      <button className="btn" onClick={handleRegister} disabled={loading}>
        {loading ? 'Creating account...' : 'Create Account'}
      </button>

      <div className="links">
        Already have an account? <Link to="/">Sign in</Link>
      </div>
    </div>
  );
}

export default Register;