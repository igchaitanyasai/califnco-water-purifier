import { useState, useEffect } from 'react';
import { collection, onSnapshot, doc, updateDoc, query, orderBy } from 'firebase/firestore';
import { db } from '../services/firebase';

const STATUSES = ['pending', 'assigned', 'completed'];

export default function ServiceDesk() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const q = query(collection(db, 'serviceBookings'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, snap => {
      setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await updateDoc(doc(db, 'serviceBookings', id), { status });
  };

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);

  return (
    <div>
      <h1>Service Desk ({bookings.length})</h1>

      <div className="toolbar">
        <select value={filter} onChange={e => setFilter(e.target.value)} className="filter-select">
          <option value="all">All</option>
          {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Phone</th>
            <th>Product</th>
            <th>Issue</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(b => (
            <tr key={b.id}>
              <td>{b.userName}</td>
              <td>{b.userPhone}</td>
              <td>{b.productName}</td>
              <td>{b.issueType}</td>
              <td>{b.description || '-'}</td>
              <td><span className={`badge ${b.status}`}>{b.status}</span></td>
              <td>
                <select
                  value={b.status}
                  onChange={e => updateStatus(b.id, e.target.value)}
                  className="status-select"
                >
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr><td colSpan={7} style={{ textAlign: 'center', padding: 20, color: '#999' }}>No service requests</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
