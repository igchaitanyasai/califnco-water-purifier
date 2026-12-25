import type { ReactNode } from 'react';
import { useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './services/firebase';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Dealers from './pages/Dealers';
import ServiceDesk from './pages/ServiceDesk';
import './App.css';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activePage, setActivePage] = useState('dashboard');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (u) {
        const userDoc = await getDoc(doc(db, 'users', u.uid));
        if (userDoc.exists() && userDoc.data().role === 'admin') {
          setUser(u);
        } else {
          setUser(null);
          setLoginError('Access denied. Admin accounts only.');
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setLoginError(err.message);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  if (!user) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h1>💧 AquaPure Admin</h1>
          <p>Water Purifier Store Management</p>
          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Admin Email" value={email} onChange={e => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
            {loginError && <div className="error">{loginError}</div>}
            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    );
  }

  const pages: Record<string, ReactNode> = {
    dashboard: <Dashboard />,
    orders: <Orders />,
    dealers: <Dealers />,
    service: <ServiceDesk />,
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>💧 AquaPure</h2>
          <span>Admin Panel</span>
        </div>
        <nav>
          {[
            { id: 'dashboard', label: '📊 Dashboard' },
            { id: 'orders', label: '📦 Orders' },
            { id: 'dealers', label: '🏪 Dealers' },
            { id: 'service', label: '🔧 Service Desk' },
          ].map(item => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <button className="logout-btn" onClick={() => auth.signOut()}>Logout</button>
      </aside>
      <main className="main-content">
        {pages[activePage]}
      </main>
    </div>
  );
}

export default App;
