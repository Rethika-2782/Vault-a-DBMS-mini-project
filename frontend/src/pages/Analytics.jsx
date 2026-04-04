import { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement } from 'chart.js';
import { Pie, Line } from 'react-chartjs-2';
import api from '../services/api';
import Card from '../components/ui/Card';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement);

export default function Analytics() {
  const [trends, setTrends] = useState([]);
  const [moodDist, setMoodDist] = useState([]);
  const [savings, setSavings] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/analytics/expense-trends'),
      api.get('/analytics/mood-distribution'),
      api.get('/analytics/savings'),
      api.get('/analytics/login-activity'),
    ]).then(([t, m, s, l]) => {
      setTrends(t.data);
      setMoodDist(m.data);
      setSavings(s.data);
      setSessions(l.data);
    }).finally(() => setLoading(false));
  }, []);

  const trendData = {
    labels: trends.map(t => `${t.month}/${t.year}`),
    datasets: [{ label: 'Expense', data: trends.map(t => parseFloat(t.total)), borderColor: '#1e3a8a', fill: true, backgroundColor: 'rgba(30,58,138,0.1)' }],
  };

  const moodData = {
    labels: moodDist.map(m => m.mood),
    datasets: [{ data: moodDist.map(m => m.count), backgroundColor: ['#1e3a8a','#d4af37','#334155','#64748b','#94a3b8'] }],
  };

  if (loading) return <div className="animate-pulse">Loading...</div>;

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-primary mb-8">Analytics</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <h3 className="font-serif text-lg font-medium text-primary mb-4">Monthly Savings</h3>
          <p className="text-3xl font-semibold text-accent">₹{savings?.savings?.toFixed(2) || 0}</p>
          <p className="text-slate-600 text-sm">Salary: ₹{savings?.salary || 0} • Expenses: ₹{savings?.expenses || 0}</p>
          <p className="text-slate-600 text-sm mt-1">Savings: {savings?.savingsPercentage || 0}%</p>
        </Card>
        <Card>
          <h3 className="font-serif text-lg font-medium text-primary mb-4">Login Activity</h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {sessions.slice(0, 5).map((s) => (
              <div key={s.id} className="text-sm text-slate-600">
                {new Date(s.login_at).toLocaleString()} • {s.ip_address || '—'}
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-serif text-lg font-medium text-primary mb-4">Expense Trends</h3>
          {trends.length > 0 ? <Line data={trendData} /> : <p className="text-slate-500 py-8 text-center">No data</p>}
        </Card>
        <Card>
          <h3 className="font-serif text-lg font-medium text-primary mb-4">Mood Distribution</h3>
          {moodDist.length > 0 ? <Pie data={moodData} /> : <p className="text-slate-500 py-8 text-center">No diary entries with mood</p>}
        </Card>
      </div>
    </div>
  );
}
