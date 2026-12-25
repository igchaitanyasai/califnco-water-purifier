import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function Dealers() {
  const [pendingDealers, setPendingDealers] = useState<any[]>([]);
  const [approvedDealers, setApprovedDealers] = useState<any[]>([]);
  const [tab, setTab] = useState<'pending' | 'approved'>('pending');

  useEffect(() => {
    const unsubs: (() => void)[] = [];

    unsubs.push(onSnapshot(
      query(collection(db, 'users'), where('role', '==', 'dealer'), where('dealerStatus', '==', 'pending')),
      snap => setPendingDealers(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    ));

    unsubs.push(onSnapshot(
      query(collection(db, 'users'), where('role', '==', 'dealer'), where('dealerStatus', '==', 'approved')),
      snap => setApprovedDealers(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    ));

    return () => unsubs.forEach(u => u());
  }, []);

  const handleAction = async (dealerId: string, status: 'approved' | 'rejected') => {
    await updateDoc(doc(db, 'users', dealerId), { dealerStatus: status });
  };

  return (
    <div>
      <h1>Dealer Management</h1>

      <div className="tabs">
        <button className={`tab ${tab === 'pending' ? 'active' : ''}`} onClick={() => setTab('pending')}>
          Pending ({pendingDealers.length})
        </button>
        <button className={`tab ${tab === 'approved' ? 'active' : ''}`} onClick={() => setTab('approved')}>
          Approved ({approvedDealers.length})
        </button>
      </div>

      {tab === 'pending' && (
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pendingDealers.map(d => (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td>{d.email}</td>
                <td>{d.phone}</td>
                <td>
                  <button className="btn-approve" onClick={() => handleAction(d.id, 'approved')}>Approve</button>
                  <button className="btn-reject" onClick={() => handleAction(d.id, 'rejected')}>Reject</button>
                </td>
              </tr>
            ))}
            {pendingDealers.length === 0 && (
              <tr><td colSpan={4} style={{ textAlign: 'center', padding: 20, color: '#999' }}>No pending dealer requests</td></tr>
            )}
          </tbody>
        </table>
      )}

      {tab === 'approved' && (
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Referral Code</th>
            </tr>
          </thead>
          <tbody>
            {approvedDealers.map(d => (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td>{d.email}</td>
                <td>{d.phone}</td>
                <td>{d.referralCode}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
