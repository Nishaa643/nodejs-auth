import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const API = 'http://localhost:5000/api/auth';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const token = localStorage.getItem('access_token');
    const res = await fetch(`${API}/me`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });

    if (res.ok) {
      const data = await res.json();
      setUser(data);
    } else {
      // Token expired — try to refresh
      const refreshed = await refreshToken();
      if (refreshed) {
        fetchUser();
      } else {
        logout();
      }
    }
  };

  const refreshToken = async () => {
    const refresh_token = localStorage.getItem('refresh_token');
    if (!refresh_token) return false;

    const res = await fetch(`${API}/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token }),
    });

    if (res.ok) {
      const data = await res.json();
      localStorage.setItem('access_token', data.access_token);
      return true;
    }
    return false;
  };

  const logout = async () => {
    const token = localStorage.getItem('access_token');
    await fetch(`${API}/logout`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
    });
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/');
  };

  if (!user) {
    return (
      <div className="card">
        <p style={{ textAlign: 'center', color: '#888' }}>Loading...</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <button
          className="btn btn-outline"
          style={{ width: 'auto', padding: '8px 16px' }}
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {alert && <div className={`alert ${alert.type}`}>{alert.message}</div>}

      <div className="profile-card">
        <p>Name: <span>{user.name}</span></p>
        <p>Email: <span>{user.email}</span></p>
        <p>Status: <span className="badge">✓ Verified</span></p>
        <p>Member since: <span>{new Date(user.created_at).toLocaleDateString()}</span></p>
      </div>

      <p style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>
        Access Token (expires in 15 min):
      </p>
      <div className="token-box">
        {localStorage.getItem('access_token')}
      </div>
    </div>
  );
}

export default Dashboard;