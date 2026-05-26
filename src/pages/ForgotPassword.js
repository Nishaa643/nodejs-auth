import { useState } from 'react';
import { Link } from 'react-router-dom';

const API = 'http://localhost:5000/api/auth';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleForgot = async () => {
    setAlert(null);
    setLoading(true);

    const res = await fetch(`${API}/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    setLoading(false);

    setAlert({
      type: res.ok ? 'success' : 'error',
      message: data.message,
    });
  };

  return (
    <div className="card">
      <div className="logo">
        <h1>Forgot password?</h1>
        <p>We'll send you a reset link</p>
      </div>

      {alert && <div className={`alert ${alert.type}`}>{alert.message}</div>}

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleForgot()}
        />
      </div>

      <button className="btn btn-red" onClick={handleForgot} disabled={loading}>
        {loading ? 'Sending...' : 'Send Reset Link'}
      </button>

      <div className="links">
        <Link to="/">Back to sign in</Link>
      </div>
    </div>
  );
}

export default ForgotPassword;