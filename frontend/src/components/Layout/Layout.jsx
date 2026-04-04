import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/profile', label: 'My Profile', icon: '👤' },
  { path: '/diary', label: 'Diary', icon: '📔' },
  { path: '/bank-vault', label: 'Bank Vault', icon: '🏦' },
  { path: '/expenses', label: 'Expense Manager', icon: '💰' },
  { path: '/contacts', label: 'Contacts', icon: '📇' },
  { path: '/analytics', label: 'Analytics', icon: '📈' },
  { path: '/security', label: 'Security Center', icon: '🔒' },
];

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-paper flex">
      <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-primary/10 shadow-lg flex flex-col">
        <div className="p-6 border-b border-primary/10">
          <h1 className="font-serif text-xl font-semibold text-primary">Vaultéa</h1>
          <p className="text-xs text-slate-500 mt-1">Personal Information Management</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-primary/10 text-primary font-medium shadow-md'
                    : 'text-slate-600 hover:bg-accent/10 hover:text-primary hover:scale-[1.02]'
                }`
              }
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-primary/10">
          <p className="text-sm text-slate-600 truncate px-2">{user?.email}</p>
          <button
            onClick={handleLogout}
            className="mt-2 w-full px-4 py-2 text-sm rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
