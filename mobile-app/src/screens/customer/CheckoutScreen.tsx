import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { showAlert } from '../../utils/alert';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { RAZORPAY_KEY } from '../../utils/constants';

export default function CheckoutScreen({ navigation }: any) {
  const { items, getTotal, clearCart } = useCart();
  const { userProfile } = useAuth();
  const { colors } = useTheme();
  const isDealer = userProfile?.role === 'dealer';
  const total = getTotal(isDealer);

  const [address, setAddress] = useState({
    line1: '', line2: '', city: '', state: '', pincode: '',
  });
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!address.line1 || !address.city || !address.pincode) {
      showAlert('Error', 'Please fill in the required address fields');
      return;
    }
    setLoading(true);

    try {
      const paymentId = `pay_test_${Date.now()}`;

      const orderData = {
        userId: userProfile?.uid,
        userName: userProfile?.name,
        userEmail: userProfile?.email,
        userRole: userProfile?.role,
        items: items.map(i => ({
          id: i.id, name: i.name, quantity: i.quantity,
          price: isDealer ? i.dealerPrice : i.price,
          imageUrl: i.imageUrl,
        })),
        totalAmount: total,
        status: 'placed',
        shippingAddress: address,
        paymentId,
        paymentStatus: 'success',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'orders'), orderData);

      // Create notification
      await addDoc(collection(db, 'notifications'), {
        userId: userProfile?.uid,
        title: 'Order Placed Successfully!',
        body: `Your order of ₹${total.toLocaleString('en-IN')} has been placed.`,
        type: 'order',
        read: false,
        createdAt: serverTimestamp(),
      });

      clearCart();
      showAlert(
        'Order Placed!',
        `Payment of ₹${total.toLocaleString('en-IN')} successful.\nPayment ID: ${paymentId}`,
        () => navigation.popToTop()
      );
    } catch (err: any) {
      showAlert('Error', err.message || 'Failed to place order');
    }
    setLoading(false);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.section, { color: colors.text }]}>Delivery Address</Text>

      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
        placeholder="Address Line 1 *"
        placeholderTextColor={colors.gray}
        value={address.line1}
        onChangeText={v => setAddress(p => ({ ...p, line1: v }))}
      />
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
        placeholder="Address Line 2"
        placeholderTextColor={colors.gray}
        value={address.line2}
        onChangeText={v => setAddress(p => ({ ...p, line2: v }))}
      />
      <View style={styles.row}>
        <TextInput
          style={[styles.input, styles.halfInput, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
          placeholder="City *"
          placeholderTextColor={colors.gray}
          value={address.city}
          onChangeText={v => setAddress(p => ({ ...p, city: v }))}
        />
        <TextInput
          style={[styles.input, styles.halfInput, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
          placeholder="State"
          placeholderTextColor={colors.gray}
          value={address.state}
          onChangeText={v => setAddress(p => ({ ...p, state: v }))}
        />
      </View>
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border, width: '48%' }]}
        placeholder="Pincode *"
        placeholderTextColor={colors.gray}
        value={address.pincode}
        onChangeText={v => setAddress(p => ({ ...p, pincode: v }))}
        keyboardType="number-pad"
      />

      <Text style={[styles.section, { color: colors.text }]}>Order Summary</Text>

      {items.map(item => (
        <View key={item.id} style={[styles.orderItem, { borderColor: colors.border }]}>
          <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={1}>{item.name}</Text>
          <Text style={{ color: colors.textSecondary }}>x{item.quantity}</Text>
          <Text style={[styles.itemPrice, { color: colors.text }]}>
            ₹{((isDealer ? item.dealerPrice : item.price) * item.quantity).toLocaleString('en-IN')}
          </Text>
        </View>
      ))}

      <View style={[styles.totalRow, { borderColor: colors.border }]}>
        <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
        <Text style={[styles.totalPrice, { color: colors.primary }]}>₹{total.toLocaleString('en-IN')}</Text>
      </View>

      <TouchableOpacity
        style={[styles.payBtn, { backgroundColor: '#2196F3', opacity: loading ? 0.7 : 1 }]}
        onPress={handlePayment}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.payBtnText}>
            {`Pay ₹${total.toLocaleString('en-IN')} (Razorpay Test)`}
          </Text>
        )}
      </TouchableOpacity>

      <Text style={[styles.testNote, { color: colors.textSecondary }]}>
        Test Mode: Use Razorpay test card 4111 1111 1111 1111
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  section: { fontSize: 20, fontWeight: '700', marginBottom: 16, marginTop: 8 },
  input: { borderWidth: 1, borderRadius: 12, padding: 14, fontSize: 16, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  halfInput: { width: '48%' },
  orderItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1 },
  itemName: { flex: 1, fontSize: 14, marginRight: 8 },
  itemPrice: { fontSize: 14, fontWeight: '600' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 16, borderTopWidth: 2, marginTop: 8 },
  totalLabel: { fontSize: 18, fontWeight: '700' },
  totalPrice: { fontSize: 24, fontWeight: '800' },
  payBtn: { borderRadius: 14, padding: 18, alignItems: 'center', marginTop: 20 },
  payBtnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  testNote: { textAlign: 'center', marginTop: 12, marginBottom: 30, fontSize: 13 },
});
