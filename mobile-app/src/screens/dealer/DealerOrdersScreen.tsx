import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { ORDER_STATUSES } from '../../utils/constants';

export default function DealerOrdersScreen() {
  const [orders, setOrders] = useState<any[]>([]);
  const { userProfile } = useAuth();
  const { colors } = useTheme();

  useEffect(() => {
    if (!userProfile?.uid) return;
    const q = query(
      collection(db, 'orders'),
      where('userId', '==', userProfile.uid),
      orderBy('createdAt', 'desc')
    );
    const unsub = onSnapshot(q, snap => {
      setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, [userProfile?.uid]);

  if (orders.length === 0) {
    return (
      <View style={[styles.empty, { backgroundColor: colors.background }]}>
        <Text style={{ fontSize: 60 }}>📦</Text>
        <Text style={[styles.emptyText, { color: colors.text }]}>No bulk orders yet</Text>
        <Text style={{ color: colors.textSecondary }}>Start ordering at wholesale prices</Text>
      </View>
    );
  }

  const totalSpent = orders.reduce((s, o) => s + (o.totalAmount || 0), 0);
  const totalItems = orders.reduce((s, o) => s + (o.items?.length || 0), 0);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.stats, { backgroundColor: '#FFF3E0' }]}>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{orders.length}</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{totalItems}</Text>
          <Text style={styles.statLabel}>Items</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNum}>₹{(totalSpent / 1000).toFixed(1)}K</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
      </View>

      <FlatList
        data={orders}
        keyExtractor={o => o.id}
        renderItem={({ item }) => {
          const statusInfo = ORDER_STATUSES[item.status as keyof typeof ORDER_STATUSES] || { label: item.status, color: '#666' };
          return (
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.header}>
                <Text style={[styles.orderId, { color: colors.textSecondary }]}>#{item.id.slice(-8).toUpperCase()}</Text>
                <View style={[styles.badge, { backgroundColor: statusInfo.color }]}>
                  <Text style={styles.badgeText}>{statusInfo.label}</Text>
                </View>
              </View>
              {item.items?.map((i: any, idx: number) => (
                <Text key={idx} style={{ color: colors.text, marginTop: 2 }}>
                  {i.name} x{i.quantity}
                </Text>
              ))}
              <Text style={[styles.total, { color: '#FF9800' }]}>
                ₹{item.totalAmount?.toLocaleString('en-IN')}
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 20, fontWeight: '600', marginTop: 12, marginBottom: 4 },
  stats: { flexDirection: 'row', justifyContent: 'space-around', padding: 16, margin: 12, borderRadius: 12 },
  stat: { alignItems: 'center' },
  statNum: { fontSize: 20, fontWeight: '800', color: '#E65100' },
  statLabel: { fontSize: 12, color: '#E65100', marginTop: 2 },
  card: { margin: 12, marginBottom: 0, borderRadius: 12, borderWidth: 1, padding: 14 },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  orderId: { fontSize: 13, fontWeight: '600' },
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  total: { fontSize: 18, fontWeight: '700', marginTop: 10 },
});
