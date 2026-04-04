import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ email: '', password: '', fullName: '', studentId: '', college: '', cgpa: '', notes: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center bg-paper p-4"
      style={{ background: 'linear-gradient(135deg, #f8f5f0 0%, #e8e4dc 100%)' }}
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-accent/20 p-8"
      >
        <h1 className="font-serif text-2xl font-semibold text-primary text-center mb-6">Create Account</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent focus:ring-2 focus:ring-accent/20" required />
          <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password" className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent focus:ring-2 focus:ring-accent/20" required minLength={6} />
          <input type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent focus:ring-2 focus:ring-accent/20" />
          <input type="text" name="studentId" value={form.studentId} onChange={handleChange} placeholder="Student ID" className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent focus:ring-2 focus:ring-accent/20" />
          <input type="text" name="college" value={form.college} onChange={handleChange} placeholder="College" className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent focus:ring-2 focus:ring-accent/20" />
          <input type="number" name="cgpa" value={form.cgpa} onChange={handleChange} placeholder="CGPA (0-10)" step="0.01" min="0" max="10" className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent focus:ring-2 focus:ring-accent/20" />
          <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notes" rows={2} className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent focus:ring-2 focus:ring-accent/20" />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="w-full py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors disabled:opacity-50">
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm">
          <Link to="/login" className="text-primary hover:underline">Already have an account? Sign in</Link>
        </p>
      </motion.div>
    </motion.div>
  );
}
