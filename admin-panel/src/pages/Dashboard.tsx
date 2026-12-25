import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function Dashboard() {
  const [stats, setStats] = useState({ orders: 0, revenue: 0, pendingDealers: 0, serviceRequests: 0 });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    const unsubs: (() => void)[] = [];

    unsubs.push(onSnapshot(collection(db, 'orders'), snap => {
      const orders = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      const revenue = orders.reduce((s: number, o: any) => s + (o.totalAmount || 0), 0);
      setStats(prev => ({ ...prev, orders: orders.length, revenue }));
      setRecentOrders(orders.slice(0, 5));
    }));

    unsubs.push(onSnapshot(
      query(collection(db, 'users'), where('role', '==', 'dealer'), where('dealerStatus', '==', 'pending')),
      snap => setStats(prev => ({ ...prev, pendingDealers: snap.size }))
    ));

    unsubs.push(onSnapshot(
      query(collection(db, 'serviceBookings'), where('status', '==', 'pending')),
      snap => setStats(prev => ({ ...prev, serviceRequests: snap.size }))
    ));

    return () => unsubs.forEach(u => u());
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card blue">
          <h3>{stats.orders}</h3>
          <p>Total Orders</p>
        </div>
        <div className="stat-card green">
          <h3>₹{(stats.revenue / 1000).toFixed(1)}K</h3>
          <p>Revenue</p>
        </div>
        <div className="stat-card orange">
          <h3>{stats.pendingDealers}</h3>
          <p>Pending Dealers</p>
        </div>
        <div className="stat-card red">
          <h3>{stats.serviceRequests}</h3>
          <p>Service Requests</p>
        </div>
      </div>

      <h2>Recent Orders</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {recentOrders.map((o: any) => (
            <tr key={o.id}>
              <td>#{o.id.slice(-8).toUpperCase()}</td>
              <td>{o.userName || 'N/A'}</td>
              <td>₹{o.totalAmount?.toLocaleString('en-IN')}</td>
              <td><span className={`badge ${o.status}`}>{o.status}</span></td>
            </tr>
          ))}
          {recentOrders.length === 0 && (
            <tr><td colSpan={4} style={{ textAlign: 'center', padding: 20, color: '#999' }}>No orders yet</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
