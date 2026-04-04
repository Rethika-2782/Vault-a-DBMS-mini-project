import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

export default function OtpVerify() {
  const [searchParams] = useSearchParams();
  const tempToken = searchParams.get('token') || localStorage.getItem('tempToken');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { verifyOtp } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!tempToken) {
      setError('Invalid or expired link. Please request a new OTP.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await verifyOtp(tempToken, otp);
      localStorage.removeItem('tempToken');
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.response?.data?.error || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen flex items-center justify-center bg-paper p-4" style={{ background: 'linear-gradient(135deg, #f8f5f0 0%, #e8e4dc 100%)' }}>
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-accent/20 p-8">
        <h1 className="font-serif text-2xl font-semibold text-primary text-center mb-6">Verify OTP</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="6-digit OTP" className="w-full px-4 py-3 rounded-xl border border-primary/20" maxLength={6} required />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="w-full py-3 bg-primary text-white rounded-xl font-medium">Verify</button>
        </form>
        <p className="mt-6 text-center text-sm"><Link to="/login" className="text-primary hover:underline">Back to Login</Link></p>
      </motion.div>
    </motion.div>
  );
}
