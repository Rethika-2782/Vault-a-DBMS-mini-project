import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/ui/Card';

export default function SecurityCenter() {
  const [twoFa, setTwoFa] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      api.get('/security/2fa'),
      api.get('/security/sessions'),
    ]).then(([a, b]) => {
      setTwoFa(a.data.twoFaEnabled);
      setSessions(b.data);
    }).finally(() => setLoading(false));
  }, []);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (passwordForm.new !== passwordForm.confirm) {
      setError('Passwords do not match');
      return;
    }
    try {
      await api.post('/security/change-password', { currentPassword: passwordForm.current, newPassword: passwordForm.new });
      setMessage('Password updated');
      setPasswordForm({ current: '', new: '', confirm: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed');
    }
  };

  const handleToggle2FA = async (enable) => {
    try {
      if (enable) {
        await api.post('/security/2fa/enable');
        setTwoFa(true);
      } else {
        await api.post('/security/2fa/disable');
        setTwoFa(false);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed');
    }
  };

  const handleLogoutAll = async () => {
    if (confirm('Log out from all devices?')) {
      await api.post('/security/logout-all');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  if (loading) return <div className="animate-pulse">Loading...</div>;

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-primary mb-8">Security Center</h1>
      <div className="grid gap-6">
        <Card>
          <h3 className="font-serif text-lg font-medium text-primary mb-4">Change Password</h3>
          <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
            <input type="password" value={passwordForm.current} onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })} placeholder="Current password" className="w-full px-4 py-3 rounded-xl border" required />
            <input type="password" value={passwordForm.new} onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })} placeholder="New password" className="w-full px-4 py-3 rounded-xl border" required minLength={6} />
            <input type="password" value={passwordForm.confirm} onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })} placeholder="Confirm new password" className="w-full px-4 py-3 rounded-xl border" required />
            {error && <p className="text-red-600 text-sm">{error}</p>}
            {message && <p className="text-green-600 text-sm">{message}</p>}
            <button type="submit" className="px-6 py-3 bg-primary text-white rounded-xl font-medium">Update Password</button>
          </form>
        </Card>
        <Card>
          <h3 className="font-serif text-lg font-medium text-primary mb-4">Two-Factor Authentication</h3>
          <p className="text-slate-600 mb-4">Status: {twoFa ? 'Enabled' : 'Disabled'}</p>
          <button onClick={() => handleToggle2FA(!twoFa)} className={`px-6 py-3 rounded-xl font-medium ${twoFa ? 'bg-slate-200 text-slate-700' : 'bg-primary text-white'}`}>
            {twoFa ? 'Disable 2FA' : 'Enable 2FA'}
          </button>
        </Card>
        <Card>
          <h3 className="font-serif text-lg font-medium text-primary mb-4">Login Sessions</h3>
          <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
            {sessions.map((s) => (
              <div key={s.id} className="text-sm text-slate-600">
                {new Date(s.login_at).toLocaleString()} • {s.ip_address || '—'}
              </div>
            ))}
          </div>
          <button onClick={handleLogoutAll} className="px-6 py-3 bg-red-100 text-red-700 rounded-xl font-medium hover:bg-red-200">Logout from all devices</button>
        </Card>
      </div>
    </div>
  );
}
