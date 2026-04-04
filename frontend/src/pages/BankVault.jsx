import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import Card from '../components/ui/Card';

export default function BankVault() {
  const [vaults, setVaults] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ bank_name: '', account_number: '', ifsc: '', card_number: '', pin: '', cvv: '' });
  const [loading, setLoading] = useState(true);

  const fetchVaults = () => {
    api.get('/bank-vault').then(({ data }) => setVaults(data)).finally(() => setLoading(false));
  };
  useEffect(() => fetchVaults(), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await api.put(`/bank-vault/${editing}`, form);
      setEditing(null);
    } else {
      await api.post('/bank-vault', form);
    }
    setForm({ bank_name: '', account_number: '', ifsc: '', card_number: '', pin: '', cvv: '' });
    setShowForm(false);
    fetchVaults();
  };

  const handleUpdate = (v) => {
    setEditing(v.id);
    setForm({
      bank_name: v.bank_name || '',
      account_number: v.account_number || '',
      ifsc: v.ifsc || '',
      card_number: v.card_number || '',
      pin: v.pin || '',
      cvv: v.cvv || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this vault record?')) {
      await api.delete(`/bank-vault/${id}`);
      fetchVaults();
    }
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-primary mb-8">Bank Vault</h1>
      <div className="flex justify-between items-center mb-6">
        <p className="text-slate-600">Securely store your bank details (encrypted)</p>
        <button onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ bank_name: '', account_number: '', ifsc: '', card_number: '', pin: '', cvv: '' }); }} className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90">
          {showForm ? 'Cancel' : 'Add Record'}
        </button>
      </div>
      {showForm && (
        <Card className="mb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" value={form.bank_name} onChange={(e) => setForm({ ...form, bank_name: e.target.value })} placeholder="Bank Name" className="w-full px-4 py-3 rounded-xl border border-primary/20" />
            <input type="text" value={form.account_number} onChange={(e) => setForm({ ...form, account_number: e.target.value })} placeholder="Account Number" className="w-full px-4 py-3 rounded-xl border border-primary/20" />
            <input type="text" value={form.ifsc} onChange={(e) => setForm({ ...form, ifsc: e.target.value })} placeholder="IFSC" className="w-full px-4 py-3 rounded-xl border border-primary/20" />
            <input type="text" value={form.card_number} onChange={(e) => setForm({ ...form, card_number: e.target.value })} placeholder="Card Number" className="w-full px-4 py-3 rounded-xl border border-primary/20" />
            <input type="text" value={form.pin} onChange={(e) => setForm({ ...form, pin: e.target.value })} placeholder="PIN" className="w-full px-4 py-3 rounded-xl border border-primary/20" />
            <input type="text" value={form.cvv} onChange={(e) => setForm({ ...form, cvv: e.target.value })} placeholder="CVV" className="w-full px-4 py-3 rounded-xl border border-primary/20" />
            <button type="submit" className="px-6 py-3 bg-primary text-white rounded-xl font-medium">{editing ? 'Update' : 'Save'}</button>
          </form>
        </Card>
      )}
      {loading ? <div className="animate-pulse">Loading...</div> : (
        <div className="grid gap-4">
          {vaults.map((v) => (
            <Card key={v.id}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-serif text-lg font-medium text-primary">{v.bank_name || 'Unnamed'}</h3>
                  <p className="text-slate-600 text-sm mt-1">Account: {v.account_number ? '••••' + v.account_number?.slice(-4) : '—'}</p>
                  <p className="text-slate-600 text-sm">IFSC: {v.ifsc || '—'}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleUpdate(v)} className="text-primary text-sm hover:underline">Edit</button>
                  <button onClick={() => handleDelete(v.id)} className="text-red-600 text-sm hover:underline">Delete</button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
