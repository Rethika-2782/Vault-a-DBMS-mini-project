import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import Card from '../components/ui/Card';

const cards = [
  { path: '/profile', label: 'My Profile', icon: '👤', color: 'from-primary/20 to-primary/5' },
  { path: '/diary', label: 'Diary', icon: '📔', color: 'from-accent/20 to-accent/5' },
  { path: '/bank-vault', label: 'Bank Vault', icon: '🏦', color: 'from-primary/20 to-primary/5' },
  { path: '/expenses', label: 'Expense Manager', icon: '💰', color: 'from-accent/20 to-accent/5' },
  { path: '/contacts', label: 'Contacts', icon: '📇', color: 'from-primary/20 to-primary/5' },
  { path: '/analytics', label: 'Analytics', icon: '📈', color: 'from-accent/20 to-accent/5' },
  { path: '/security', label: 'Security Center', icon: '🔒', color: 'from-primary/20 to-primary/5' },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/analytics/dashboard-stats').then(({ data }) => {
      setStats(data);
    }).catch(() => setStats({})).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-primary mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <Link key={card.path} to={card.path}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className={`bg-gradient-to-br ${card.color} hover:border-accent/30 transition-all duration-300`}>
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{card.icon}</span>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-primary">{card.label}</h3>
                    {loading ? (
                      <p className="text-slate-500 text-sm">Loading...</p>
                    ) : stats && (
                      <p className="text-slate-600 text-sm">
                        {card.path === '/profile' && (stats.profileCount ? 'Profile set' : 'Set up')}
                        {card.path === '/diary' && `${stats.diaryCount || 0} entries`}
                        {card.path === '/bank-vault' && `${stats.bankVaultCount || 0} records`}
                        {card.path === '/expenses' && `${stats.expenseCount || 0} expenses`}
                        {card.path === '/contacts' && `${stats.contactCount || 0} contacts`}
                        {card.path === '/analytics' && 'View insights'}
                        {card.path === '/security' && 'Manage security'}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
