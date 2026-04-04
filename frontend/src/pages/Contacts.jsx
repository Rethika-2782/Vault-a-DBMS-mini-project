import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import Card from '../components/ui/Card';

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', relationship: '', is_emergency: false });
  const [loading, setLoading] = useState(true);

  const fetchContacts = () => {
    api.get('/contacts').then(({ data }) => setContacts(data)).finally(() => setLoading(false));
  };
  useEffect(() => fetchContacts(), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await api.put(`/contacts/${editing}`, form);
      setEditing(null);
    } else {
      await api.post('/contacts', form);
    }
    setForm({ name: '', phone: '', email: '', relationship: '', is_emergency: false });
    setShowForm(false);
    fetchContacts();
  };

  const handleUpdate = (c) => {
    setEditing(c.id);
    setForm({ name: c.name, phone: c.phone || '', email: c.email || '', relationship: c.relationship || '', is_emergency: c.is_emergency || false });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this contact?')) {
      await api.delete(`/contacts/${id}`);
      fetchContacts();
    }
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-primary mb-8">Contacts</h1>
      <div className="flex justify-between items-center mb-6">
        <p className="text-slate-600">Trusted contacts</p>
        <button onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ name: '', phone: '', email: '', relationship: '', is_emergency: false }); }} className="px-6 py-3 bg-primary text-white rounded-xl font-medium">
          {showForm ? 'Cancel' : 'Add Contact'}
        </button>
      </div>
      {showForm && (
        <Card className="mb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full px-4 py-3 rounded-xl border border-primary/20" required />
            <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="w-full px-4 py-3 rounded-xl border border-primary/20" />
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full px-4 py-3 rounded-xl border border-primary/20" />
            <input type="text" value={form.relationship} onChange={(e) => setForm({ ...form, relationship: e.target.value })} placeholder="Relationship" className="w-full px-4 py-3 rounded-xl border border-primary/20" />
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={form.is_emergency} onChange={(e) => setForm({ ...form, is_emergency: e.target.checked })} />
              Emergency contact
            </label>
            <button type="submit" className="px-6 py-3 bg-primary text-white rounded-xl font-medium">{editing ? 'Update' : 'Save'}</button>
          </form>
        </Card>
      )}
      {loading ? <div className="animate-pulse">Loading...</div> : (
        <div className="grid gap-4">
          {contacts.map((c) => (
            <Card key={c.id}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-serif text-lg font-medium text-primary">{c.name} {c.is_emergency && <span className="text-accent text-sm">(Emergency)</span>}</h3>
                  <p className="text-slate-600 text-sm">{c.phone}</p>
                  <p className="text-slate-600 text-sm">{c.email}</p>
                  <p className="text-slate-500 text-sm">{c.relationship}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleUpdate(c)} className="text-primary text-sm hover:underline">Edit</button>
                  <button onClick={() => handleDelete(c.id)} className="text-red-600 text-sm hover:underline">Delete</button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
