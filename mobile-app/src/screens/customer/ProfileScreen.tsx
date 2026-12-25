import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Share } from 'react-native';
import { showConfirm } from '../../utils/alert';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function ProfileScreen() {
  const { userProfile, logout } = useAuth();
  const { colors, isDark, toggleTheme } = useTheme();

  const handleShare = async () => {
    if (!userProfile?.referralCode) return;
    try {
      await Share.share({
        message: `Join AquaPure Water Purifier Store! Use my referral code: ${userProfile.referralCode}\nGet exciting discounts on your first purchase!`,
      });
    } catch {}
  };

  const handleLogout = () => {
    showConfirm('Logout', 'Are you sure?', logout);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{userProfile?.name?.[0]?.toUpperCase() || '?'}</Text>
        </View>
        <Text style={styles.name}>{userProfile?.name}</Text>
        <Text style={styles.email}>{userProfile?.email}</Text>
        {userProfile?.role === 'dealer' && (
          <View style={styles.dealerTag}>
            <Text style={styles.dealerTagText}>Dealer Account</Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Account Details</Text>
        <View style={[styles.infoRow, { borderColor: colors.border }]}>
          <Text style={{ color: colors.textSecondary }}>Phone</Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>{userProfile?.phone || 'Not set'}</Text>
        </View>
        <View style={[styles.infoRow, { borderColor: colors.border }]}>
          <Text style={{ color: colors.textSecondary }}>Role</Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>{userProfile?.role}</Text>
        </View>
        {userProfile?.referralCode && (
          <View style={[styles.infoRow, { borderColor: colors.border }]}>
            <Text style={{ color: colors.textSecondary }}>Referral Code</Text>
            <Text style={[styles.infoValue, { color: colors.primary }]}>{userProfile.referralCode}</Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Preferences</Text>
        <TouchableOpacity style={[styles.menuItem, { borderColor: colors.border }]} onPress={toggleTheme}>
          <Text style={{ color: colors.text, fontSize: 16 }}>{isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}</Text>
          <Text style={{ color: colors.textSecondary }}>{isDark ? 'Switch to light' : 'Switch to dark'}</Text>
        </TouchableOpacity>
      </View>

      {userProfile?.referralCode && (
        <TouchableOpacity style={[styles.referralBtn, { backgroundColor: '#FF9800' }]} onPress={handleShare}>
          <Text style={styles.referralBtnText}>🎁 Share Referral Code</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={[styles.logoutBtn, { borderColor: '#F44336' }]} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 30, alignItems: 'center', paddingTop: 50 },
  avatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontSize: 28, fontWeight: '700', color: '#fff' },
  name: { fontSize: 22, fontWeight: '700', color: '#fff' },
  email: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  dealerTag: { backgroundColor: '#FF9800', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, marginTop: 8 },
  dealerTagText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  section: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1 },
  infoValue: { fontWeight: '600' },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, borderWidth: 1 },
  referralBtn: { marginHorizontal: 16, borderRadius: 12, padding: 16, alignItems: 'center' },
  referralBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  logoutBtn: { margin: 16, borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 2 },
  logoutText: { color: '#F44336', fontSize: 16, fontWeight: '700' },
});
