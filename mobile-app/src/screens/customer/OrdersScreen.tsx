import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { ORDER_STATUSES } from '../../utils/constants';

interface Order {
  id: string;
  items: any[];
  totalAmount: number;
  status: string;
  paymentId: string;
  createdAt: any;
  shippingAddress: any;
}

export default function OrdersScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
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
      setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() } as Order)));
      setLoading(false);
      setRefreshing(false);
    });
    return unsub;
  }, [userProfile?.uid]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Firestore onSnapshot auto-syncs, so just show the spinner briefly
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  if (loading) {
    return (
      <View style={[styles.empty, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Loading orders...</Text>
      </View>
    );
  }

  if (orders.length === 0) {
    return (
      <View style={[styles.empty, { backgroundColor: colors.background }]}>
        <Text style={styles.emptyIcon}>📦</Text>
        <Text style={[styles.emptyText, { color: colors.text }]}>No orders yet</Text>
        <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
          Your orders will appear here
        </Text>
      </View>
    );
  }

  const renderOrder = ({ item }: { item: Order }) => {
    const statusInfo = ORDER_STATUSES[item.status as keyof typeof ORDER_STATUSES] || { label: item.status, color: '#666' };
    const date = item.createdAt?.toDate?.()?.toLocaleDateString('en-IN') || 'Processing';
    return (
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.header}>
          <Text style={[styles.orderId, { color: colors.textSecondary }]}>#{item.id.slice(-8).toUpperCase()}</Text>
          <View style={[styles.badge, { backgroundColor: statusInfo.color }]}>
            <Text style={styles.badgeText}>{statusInfo.label}</Text>
          </View>
        </View>
        <Text style={[styles.date, { color: colors.textSecondary }]}>📅 {date}</Text>
        {item.items.map((i: any, idx: number) => (
          <Text key={idx} style={[styles.itemText, { color: colors.text }]}>
            {i.name} x{i.quantity} — ₹{(i.price * i.quantity).toLocaleString('en-IN')}
          </Text>
        ))}
        <View style={[styles.footer, { borderTopColor: colors.border }]}>
          <Text style={[styles.total, { color: colors.primary }]}>
            Total: ₹{item.totalAmount.toLocaleString('en-IN')}
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
            Payment: {item.paymentId?.slice(0, 16)}...
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={orders}
        keyExtractor={o => o.id}
        renderItem={renderOrder}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyIcon: { fontSize: 60, marginBottom: 12 },
  emptyText: { fontSize: 20, fontWeight: '600', marginBottom: 4 },
  emptySubtext: { fontSize: 14 },
  loadingText: { marginTop: 12, fontSize: 14 },
  card: { margin: 12, marginBottom: 0, borderRadius: 16, borderWidth: 1, padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  orderId: { fontSize: 13, fontWeight: '600' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  date: { fontSize: 12, marginBottom: 10 },
  itemText: { fontSize: 14, marginBottom: 4, paddingLeft: 4 },
  footer: { marginTop: 12, paddingTop: 12, borderTopWidth: 1 },
  total: { fontSize: 18, fontWeight: '700', marginBottom: 4 },
});
