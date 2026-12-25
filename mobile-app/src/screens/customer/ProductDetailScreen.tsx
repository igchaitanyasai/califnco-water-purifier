import React, { useState, useCallback } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, useWindowDimensions, Modal } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function ProductDetailScreen({ route, navigation }: any) {
  const { product } = route.params;
  const { colors } = useTheme();
  const { addToCart } = useCart();
  const { userProfile } = useAuth();
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const { width } = useWindowDimensions();

  const isDealer = userProfile?.role === 'dealer';
  const displayPrice = isDealer ? product.dealerPrice : product.price;
  const savings = isDealer ? Math.round(((product.price - product.dealerPrice) / product.price) * 100) : 0;

  const handleAddToCart = useCallback(() => {
    addToCart(product);
    navigation.goBack();
  }, [addToCart, product, navigation]);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <TouchableOpacity onPress={() => setImageModalVisible(true)} activeOpacity={0.9}>
        <Image source={{ uri: product.imageUrl }} style={[styles.image, { width, height: width * 0.75 }]} />
        <View style={styles.zoomHint}>
          <Text style={styles.zoomText}>🔍 Tap to zoom</Text>
        </View>
      </TouchableOpacity>

      <Modal visible={imageModalVisible} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setImageModalVisible(false)}
          activeOpacity={1}
        >
          <Image source={{ uri: product.imageUrl }} style={[styles.modalImage, { width: width * 0.95, height: width * 0.95 }]} resizeMode="contain" />
          <Text style={styles.closeHint}>Tap anywhere to close</Text>
        </TouchableOpacity>
      </Modal>

      <View style={[styles.content, { backgroundColor: colors.card }]}>
        <Text style={[styles.name, { color: colors.text }]}>{product.name}</Text>
        <View style={styles.ratingRow}>
          <Text style={styles.stars}>{'★'.repeat(Math.floor(product.rating))}</Text>
          <Text style={[styles.ratingText, { color: colors.textSecondary }]}>{product.rating} / 5</Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: colors.primary }]}>₹{displayPrice.toLocaleString('en-IN')}</Text>
          {isDealer && (
            <View style={styles.dealerBadge}>
              <Text style={styles.dealerBadgeText}>Save {savings}%</Text>
            </View>
          )}
        </View>
        {isDealer && (
          <Text style={[styles.mrp, { color: colors.gray }]}>MRP: ₹{product.price.toLocaleString('en-IN')}</Text>
        )}

        <Text style={[styles.desc, { color: colors.textSecondary }]}>{product.description}</Text>

        <View style={[styles.stockRow, { backgroundColor: product.stock > 20 ? '#E8F5E9' : '#FFF3E0', borderRadius: 8, padding: 10 }]}>
          <Text style={{ color: product.stock > 20 ? '#2E7D32' : '#E65100', fontWeight: '600', fontSize: 14 }}>
            {product.stock > 20 ? '✓ In Stock' : `⚠ Only ${product.stock} left — order soon!`}
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Specifications</Text>
        {Object.entries(product.specifications).map(([key, value]) => (
          <View key={key} style={[styles.specRow, { borderColor: colors.border }]}>
            <Text style={[styles.specKey, { color: colors.textSecondary }]}>{key}</Text>
            <Text style={[styles.specValue, { color: colors.text }]}>{value as string}</Text>
          </View>
        ))}

        <TouchableOpacity
          style={[styles.addBtn, { backgroundColor: colors.primary }]}
          onPress={handleAddToCart}
          activeOpacity={0.8}
        >
          <Text style={styles.addBtnText}>🛒  Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { resizeMode: 'cover' },
  zoomHint: { position: 'absolute', bottom: 12, right: 12, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  zoomText: { color: '#fff', fontSize: 12 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', justifyContent: 'center', alignItems: 'center' },
  modalImage: {},
  closeHint: { color: '#aaa', marginTop: 20, fontSize: 14 },
  content: { borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -20, padding: 20, paddingBottom: 40 },
  name: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  stars: { fontSize: 16, color: '#FFC107' },
  ratingText: { marginLeft: 8, fontSize: 14 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4, gap: 10 },
  price: { fontSize: 28, fontWeight: '800' },
  dealerBadge: { backgroundColor: '#FF9800', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  dealerBadgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  mrp: { textDecorationLine: 'line-through', fontSize: 16, marginBottom: 16 },
  desc: { fontSize: 15, lineHeight: 23, marginBottom: 16 },
  stockRow: { marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  specRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1 },
  specKey: { fontSize: 14 },
  specValue: { fontSize: 14, fontWeight: '600', maxWidth: '55%', textAlign: 'right' },
  addBtn: { borderRadius: 14, padding: 16, alignItems: 'center', marginTop: 24 },
  addBtnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
