import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../services/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [tempToken, setTempToken] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      setMessage(data.message || 'Check your email for OTP');
      if (data.otp) setOtp(data.otp);
      if (data.tempToken) setTempToken(data.tempToken);
    } catch (err) {
      setError(err.response?.data?.error || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/verify-otp', {
        tempToken,
        otp,
        newPassword,
        purpose: 'forgot_password',
      });
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = '/dashboard';
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Reset failed');
    } finally {
      setLoading(false);
    }
  };

  if (tempToken) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen flex items-center justify-center bg-paper p-4" style={{ background: 'linear-gradient(135deg, #f8f5f0 0%, #e8e4dc 100%)' }}>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-accent/20 p-8">
          <h1 className="font-serif text-2xl font-semibold text-primary text-center mb-6">Reset Password</h1>
          <p className="text-slate-600 text-sm text-center mb-4">Enter the OTP sent to your email and your new password.</p>
          <form onSubmit={handleReset} className="space-y-4">
            <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="OTP" className="w-full px-4 py-3 rounded-xl border border-primary/20" maxLength={6} required />
            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New Password" className="w-full px-4 py-3 rounded-xl border border-primary/20" minLength={6} required />
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button type="submit" disabled={loading} className="w-full py-3 bg-primary text-white rounded-xl font-medium">Reset Password</button>
          </form>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen flex items-center justify-center bg-paper p-4" style={{ background: 'linear-gradient(135deg, #f8f5f0 0%, #e8e4dc 100%)' }}>
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-accent/20 p-8">
        <h1 className="font-serif text-2xl font-semibold text-primary text-center mb-6">Forgot Password</h1>
        <form onSubmit={handleRequestOtp} className="space-y-4">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full px-4 py-3 rounded-xl border border-primary/20" required />
          {message && <p className="text-green-600 text-sm">{message}</p>}
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="w-full py-3 bg-primary text-white rounded-xl font-medium">Send OTP</button>
        </form>
        <p className="mt-6 text-center text-sm"><Link to="/login" className="text-primary hover:underline">Back to Login</Link></p>
      </motion.div>
    </motion.div>
  );
}
