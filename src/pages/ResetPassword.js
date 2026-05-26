import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';

const API = 'http://localhost:5000/api/auth';

function ResetPassword() {
  const [password, setPassword] = useState('');
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get('token');
  const email = searchParams.get('email');

  const handleReset = async () => {
    setAlert(null);
    setLoading(true);

    const res = await fetch(`${API}/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, email, new_password: password }),
    });
    const data = await res.json();
    setLoading(false);

    if (res.ok) {
      setAlert({ type: 'success', message: data.message + ' Redirecting to login...' });
      setTimeout(() => navigate('/'), 2000);
    } else {
      setAlert({ type: 'error', message: data.message });
    }
  };

  if (!token || !email) {
    return (
      <div className="card">
        <div className="logo">
          <h1>Invalid link</h1>
          <p>This reset link is invalid or expired.</p>
        </div>
        <div className="links">
          <Link to="/forgot-password">Request a new one</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="logo">
        <h1>Reset password</h1>
        <p>Enter your new password</p>
      </div>

      {alert && <div className={`alert ${alert.type}`}>{alert.message}</div>}

      <div className="form-group">
        <label>New Password</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleReset()}
        />
      </div>

      <button className="btn btn-red" onClick={handleReset} disabled={loading}>
        {loading ? 'Resetting...' : 'Reset Password'}
      </button>

      <div className="links">
        <Link to="/">Back to sign in</Link>
      </div>
    </div>
  );
}

export default ResetPassword;