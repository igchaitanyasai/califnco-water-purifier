import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function DealerPendingScreen() {
  const { userProfile, logout, refreshProfile } = useAuth();
  const { colors } = useTheme();

  const status = userProfile?.dealerStatus || 'pending';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={{ fontSize: 60, marginBottom: 20 }}>
        {status === 'pending' ? '⏳' : '❌'}
      </Text>
      <Text style={[styles.title, { color: colors.text }]}>
        {status === 'pending' ? 'Approval Pending' : 'Application Rejected'}
      </Text>
      <Text style={[styles.desc, { color: colors.textSecondary }]}>
        {status === 'pending'
          ? 'Your dealer account is under review. The admin will approve your application shortly.'
          : 'Unfortunately your dealer application was not approved. Please contact support for more information.'}
      </Text>

      <TouchableOpacity style={[styles.btn, { backgroundColor: colors.primary }]} onPress={refreshProfile}>
        <Text style={styles.btnText}>Check Status</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.logoutBtn, { borderColor: '#F44336' }]} onPress={logout}>
        <Text style={{ color: '#F44336', fontWeight: '600' }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  desc: { fontSize: 16, textAlign: 'center', lineHeight: 24, marginBottom: 30, maxWidth: 300 },
  btn: { borderRadius: 12, paddingHorizontal: 40, paddingVertical: 14 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  logoutBtn: { marginTop: 20, borderWidth: 2, borderRadius: 12, paddingHorizontal: 40, paddingVertical: 14 },
});
