import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>💧</Text>
      <Text style={styles.title}>AquaPure</Text>
      <Text style={styles.subtitle}>Water Purifier Store</Text>
      <ActivityIndicator size="large" color="#fff" style={styles.spinner} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2196F3',
  },
  logo: { fontSize: 72, marginBottom: 8 },
  title: { fontSize: 36, fontWeight: '800', color: '#fff', marginTop: 10 },
  subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.8)', marginTop: 6 },
  spinner: { marginTop: 40 },
});
