import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement } from 'chart.js';
import { Pie, Line } from 'react-chartjs-2';
import api from '../services/api';
import Card from '../components/ui/Card';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement);

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function ExpenseManager() {
  const [salary, setSalary] = useState({ month: new Date().getMonth() + 1, year: new Date().getFullYear(), amount: '' });
  const [salaryRecords, setSalaryRecords] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ category_id: '', amount: '', date: new Date().toISOString().slice(0, 10), description: '' });
  const [savings, setSavings] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = () => {
    setLoading(true);
    const m = salary.month || new Date().getMonth() + 1;
    const y = salary.year || new Date().getFullYear();
    Promise.all([
      api.get('/expenses/categories'),
      api.get('/expenses/salary'),
      api.get('/expenses', { params: { month: m, year: y } }),
      api.get('/analytics/savings', { params: { month: m, year: y } }),
    ]).then(([c, s, e, a]) => {
      setCategories(c.data);
      setSalaryRecords(s.data);
      setExpenses(e.data);
      setSavings(a.data);
    }).finally(() => setLoading(false));
  };
  useEffect(() => fetchData(), [salary.month, salary.year]);

  const handleAddSalary = async (e) => {
    e.preventDefault();
    await api.post('/expenses/salary', { month: salary.month, year: salary.year, amount: salary.amount });
    fetchData();
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    await api.post('/expenses', { ...form, category_id: parseInt(form.category_id) });
    setForm({ ...form, amount: '', description: '' });
    fetchData();
  };

  const handleDeleteExpense = async (id) => {
    if (confirm('Delete this expense?')) {
      await api.delete(`/expenses/${id}`);
      fetchData();
    }
  };

  const exportCsv = () => {
    const headers = ['Date', 'Category', 'Amount', 'Description'];
    const rows = expenses.map(e => [e.date, e.ExpenseCategory?.name || '', e.amount, e.description || '']);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expenses-${salary.month}-${salary.year}.csv`;
    a.click();
  };

  const pieData = {
    labels: expenses.map(e => e.ExpenseCategory?.name).filter(Boolean),
    datasets: [{ data: expenses.map(e => parseFloat(e.amount)), backgroundColor: ['#1e3a8a','#d4af37','#334155','#64748b','#94a3b8'] }],
  };

  const lineData = {
    labels: expenses.map(e => e.date).reverse(),
    datasets: [{ label: 'Expense', data: expenses.map(e => parseFloat(e.amount)).reverse(), borderColor: '#1e3a8a', fill: false }],
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-primary mb-8">Expense Manager</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <h3 className="font-serif text-lg font-medium text-primary mb-4">Monthly Salary</h3>
          <form onSubmit={handleAddSalary} className="flex gap-4 items-end">
            <div>
              <label className="block text-sm text-slate-600 mb-1">Month</label>
              <select value={salary.month} onChange={(e) => setSalary({ ...salary, month: parseInt(e.target.value) })} className="px-4 py-2 rounded-xl border">
                {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1">Year</label>
              <input type="number" value={salary.year} onChange={(e) => setSalary({ ...salary, year: parseInt(e.target.value) })} className="px-4 py-2 rounded-xl border w-24" />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1">Amount</label>
              <input type="number" value={salary.amount} onChange={(e) => setSalary({ ...salary, amount: e.target.value })} placeholder="0" className="px-4 py-2 rounded-xl border" required />
            </div>
            <button type="submit" className="px-4 py-2 bg-primary text-white rounded-xl">Add</button>
          </form>
        </Card>
        {savings && (
          <Card>
            <h3 className="font-serif text-lg font-medium text-primary mb-2">Savings</h3>
            <p className="text-2xl font-semibold text-accent">₹{savings.savings?.toFixed(2) || 0}</p>
            <p className="text-sm text-slate-600">{savings.savingsPercentage}% of salary</p>
          </Card>
        )}
      </div>
      <Card className="mb-6">
        <h3 className="font-serif text-lg font-medium text-primary mb-4">Add Expense</h3>
        <form onSubmit={handleAddExpense} className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-sm text-slate-600 mb-1">Category</label>
            <select value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })} className="px-4 py-2 rounded-xl border" required>
              <option value="">Select</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">Amount</label>
            <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="px-4 py-2 rounded-xl border" required />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">Date</label>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="px-4 py-2 rounded-xl border" />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">Description</label>
            <input type="text" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Optional" className="px-4 py-2 rounded-xl border" />
          </div>
          <button type="submit" className="px-4 py-2 bg-primary text-white rounded-xl">Add</button>
        </form>
      </Card>
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-serif text-lg font-medium text-primary">Expenses</h3>
        <button onClick={exportCsv} className="px-4 py-2 rounded-xl border hover:bg-slate-50">Export CSV</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          {expenses.length > 0 ? <Pie data={pieData} /> : <p className="text-slate-500 text-center py-8">No expenses this month</p>}
        </Card>
        <Card>
          {expenses.length > 0 ? <Line data={lineData} /> : <p className="text-slate-500 text-center py-8">No expenses this month</p>}
        </Card>
      </div>
      <div className="mt-6 space-y-2">
        {expenses.map((e) => (
          <Card key={e.id} hover={false}>
            <div className="flex justify-between items-center">
              <span>{e.date} • {e.ExpenseCategory?.name} • ₹{e.amount}</span>
              <button onClick={() => handleDeleteExpense(e.id)} className="text-red-600 text-sm">Delete</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
