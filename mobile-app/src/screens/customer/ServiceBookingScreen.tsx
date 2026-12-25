import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, FlatList } from 'react-native';
import { showAlert } from '../../utils/alert';
import { collection, addDoc, query, where, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const ISSUE_TYPES = ['Installation', 'Repair', 'Maintenance', 'Filter Replacement', 'Other'];

export default function ServiceBookingScreen() {
  const [productName, setProductName] = useState('');
  const [issueType, setIssueType] = useState('');
  const [description, setDescription] = useState('');
  const [bookings, setBookings] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const { userProfile } = useAuth();
  const { colors } = useTheme();

  useEffect(() => {
    if (!userProfile?.uid) return;
    const q = query(
      collection(db, 'serviceBookings'),
      where('userId', '==', userProfile.uid),
      orderBy('createdAt', 'desc')
    );
    const unsub = onSnapshot(q, snap => {
      setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, [userProfile?.uid]);

  const handleSubmit = async () => {
    if (!productName || !issueType) {
      showAlert('Error', 'Please fill product name and issue type');
      return;
    }
    try {
      await addDoc(collection(db, 'serviceBookings'), {
        userId: userProfile?.uid,
        userName: userProfile?.name,
        userPhone: userProfile?.phone,
        productName,
        issueType,
        description,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      showAlert('Success', 'Service booking submitted!');
      setProductName('');
      setIssueType('');
      setDescription('');
      setShowForm(false);
    } catch (err: any) {
      showAlert('Error', err.message);
    }
  };

  const statusColor = (s: string) => s === 'pending' ? '#FF9800' : s === 'assigned' ? '#2196F3' : '#4CAF50';

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <TouchableOpacity
        style={[styles.newBtn, { backgroundColor: colors.primary }]}
        onPress={() => setShowForm(!showForm)}
      >
        <Text style={styles.newBtnText}>{showForm ? '✕ Cancel' : '+ New Service Request'}</Text>
      </TouchableOpacity>

      {showForm && (
        <View style={[styles.form, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <TextInput
            style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
            placeholder="Product Name (e.g. AquaPure RO 7L)"
            placeholderTextColor={colors.gray}
            value={productName}
            onChangeText={setProductName}
          />

          <Text style={[styles.label, { color: colors.text }]}>Issue Type</Text>
          <View style={styles.chipRow}>
            {ISSUE_TYPES.map(t => (
              <TouchableOpacity
                key={t}
                style={[styles.chip, issueType === t && { backgroundColor: colors.primary }]}
                onPress={() => setIssueType(t)}
              >
                <Text style={[styles.chipText, issueType === t && { color: '#fff' }]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={[styles.input, styles.textArea, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
            placeholder="Describe the issue (optional)"
            placeholderTextColor={colors.gray}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
          />

          <TouchableOpacity style={[styles.submitBtn, { backgroundColor: colors.primary }]} onPress={handleSubmit}>
            <Text style={styles.submitText}>Submit Request</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={[styles.section, { color: colors.text }]}>Your Service Requests</Text>
      {bookings.length === 0 ? (
        <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 20 }}>No service requests yet</Text>
      ) : bookings.map(b => (
        <View key={b.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.cardHeader}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>{b.productName}</Text>
            <View style={[styles.badge, { backgroundColor: statusColor(b.status) }]}>
              <Text style={styles.badgeText}>{b.status}</Text>
            </View>
          </View>
          <Text style={{ color: colors.textSecondary }}>{b.issueType}</Text>
          {b.description ? <Text style={{ color: colors.textSecondary, marginTop: 4 }}>{b.description}</Text> : null}
          <Text style={{ color: colors.gray, fontSize: 12, marginTop: 8 }}>
            {b.createdAt?.toDate?.()?.toLocaleDateString('en-IN') || 'Just now'}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  newBtn: { borderRadius: 12, padding: 14, alignItems: 'center', marginBottom: 16 },
  newBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  form: { borderRadius: 12, borderWidth: 1, padding: 16, marginBottom: 20 },
  label: { fontSize: 15, fontWeight: '600', marginBottom: 8, marginTop: 8 },
  input: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 15, marginBottom: 8 },
  textArea: { height: 80, textAlignVertical: 'top' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#ccc' },
  chipText: { fontSize: 13, fontWeight: '600', color: '#666' },
  submitBtn: { borderRadius: 10, padding: 14, alignItems: 'center', marginTop: 8 },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  section: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  card: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 10 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  cardTitle: { fontSize: 16, fontWeight: '600', flex: 1 },
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
});
