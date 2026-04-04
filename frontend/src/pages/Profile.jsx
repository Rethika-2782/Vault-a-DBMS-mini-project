import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import Card from '../components/ui/Card';

export default function Profile() {
  const [form, setForm] = useState({ full_name: '', student_id: '', college: '', cgpa: '', notes: '', profile_image: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/profile').then(({ data }) => {
      setForm({
        full_name: data.full_name || '',
        student_id: data.student_id || '',
        college: data.college || '',
        cgpa: data.cgpa ?? '',
        notes: data.notes || '',
        profile_image: data.profile_image || '',
      });
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/profile', form);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="animate-pulse">Loading...</div>;

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-primary mb-8">My Profile</h1>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Full Name</label>
              <input type="text" name="full_name" value={form.full_name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Student ID</label>
              <input type="text" name="student_id" value={form.student_id} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">College</label>
              <input type="text" name="college" value={form.college} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">CGPA (0-10)</label>
              <input type="number" name="cgpa" value={form.cgpa} onChange={handleChange} step="0.01" min="0" max="10" className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Profile Image URL</label>
              <input type="url" name="profile_image" value={form.profile_image} onChange={handleChange} placeholder="https://..." className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Notes</label>
              <textarea name="notes" value={form.notes} onChange={handleChange} rows={4} className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:border-accent" />
            </div>
            <button type="submit" disabled={saving} className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors">
              {saving ? 'Saving...' : 'Save'}
            </button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
