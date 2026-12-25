import React, { useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function CartScreen({ navigation }: any) {
  const { items, updateQuantity, removeFromCart, getTotal, clearCart } = useCart();
  const { userProfile } = useAuth();
  const { colors } = useTheme();
  const isDealer = userProfile?.role === 'dealer';
  const total = getTotal(isDealer);

  const renderItem = useCallback(({ item }: any) => {
    const price = isDealer ? item.dealerPrice : item.price;
    return (
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Image source={{ uri: item.imageUrl }} style={styles.img} />
        <View style={styles.info}>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>{item.name}</Text>
          <Text style={[styles.price, { color: colors.primary }]}>₹{price.toLocaleString('en-IN')}</Text>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={[styles.qtyBtn, { borderColor: colors.border, backgroundColor: colors.background }]}
              onPress={() => updateQuantity(item.id, item.quantity - 1)}
            >
              <Text style={[styles.qtyBtnText, { color: colors.text }]}>−</Text>
            </TouchableOpacity>
            <Text style={[styles.qty, { color: colors.text }]}>{item.quantity}</Text>
            <TouchableOpacity
              style={[styles.qtyBtn, { borderColor: colors.border, backgroundColor: colors.background }]}
              onPress={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <Text style={[styles.qtyBtnText, { color: colors.text }]}>+</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.removeBtn}>
              <Text style={styles.removeBtnText}>Remove</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }, [isDealer, colors, updateQuantity, removeFromCart]);

  if (items.length === 0) {
    return (
      <View style={[styles.empty, { backgroundColor: colors.background }]}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={[styles.emptyText, { color: colors.text }]}>Your cart is empty</Text>
        <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>Add some products to get started</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={items}
        keyExtractor={i => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 12 }}
        showsVerticalScrollIndicator={false}
      />

      <View style={[styles.footer, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.totalRow}>
          <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>
            Total ({items.reduce((s, i) => s + i.quantity, 0)} items)
          </Text>
          <Text style={[styles.totalPrice, { color: colors.primary }]}>₹{total.toLocaleString('en-IN')}</Text>
        </View>
        <TouchableOpacity
          style={[styles.checkoutBtn, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate('Checkout')}
          activeOpacity={0.8}
        >
          <Text style={styles.checkoutText}>Proceed to Checkout →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyIcon: { fontSize: 60, marginBottom: 16 },
  emptyText: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  emptySubtext: { fontSize: 14 },
  card: { flexDirection: 'row', margin: 12, marginBottom: 0, borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  img: { width: 110, height: 110, resizeMode: 'cover' },
  info: { flex: 1, padding: 12 },
  name: { fontSize: 15, fontWeight: '600', marginBottom: 4 },
  price: { fontSize: 17, fontWeight: '700', marginBottom: 10 },
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { width: 34, height: 34, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { fontSize: 18, fontWeight: '600' },
  qty: { fontSize: 16, fontWeight: '700', marginHorizontal: 16 },
  removeBtn: { marginLeft: 'auto' },
  removeBtnText: { color: '#F44336', fontSize: 13, fontWeight: '600' },
  footer: { padding: 16, borderTopWidth: 1 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  totalLabel: { fontSize: 16 },
  totalPrice: { fontSize: 24, fontWeight: '800' },
  checkoutBtn: { borderRadius: 14, padding: 16, alignItems: 'center' },
  checkoutText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
