import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet, Image, useWindowDimensions, ActivityIndicator } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { CATEGORIES } from '../../utils/constants';
import { products as localProducts, Product } from '../../data/products';

export default function DealerCatalogScreen({ navigation }: any) {
  const [products, setProducts] = useState<Product[]>(localProducts);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const { colors } = useTheme();
  const { addToCart } = useCart();
  const { width } = useWindowDimensions();
  const cardWidth = (width - 48) / 2;

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const snap = await getDocs(collection(db, 'products'));
        if (!snap.empty && mounted) setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
      } catch {}
      if (mounted) setLoading(false);
    };
    load();
    return () => { mounted = false; };
  }, []);

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return products.filter(p => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      if (!matchCat) return false;
      if (!s) return true;
      return p.name.toLowerCase().includes(s);
    });
  }, [products, selectedCategory, search]);

  const handleAddToCart = useCallback((product: Product) => {
    addToCart(product);
  }, [addToCart]);

  const renderProduct = useCallback(({ item }: { item: Product }) => {
    const savings = Math.round(((item.price - item.dealerPrice) / item.price) * 100);
    return (
      <TouchableOpacity
        style={[styles.card, { width: cardWidth, backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={() => navigation.navigate('ProductDetail', { product: item })}
        activeOpacity={0.7}
      >
        <Image source={{ uri: item.imageUrl }} style={[styles.image, { height: cardWidth * 0.7 }]} />
        <View style={styles.savingsBadge}>
          <Text style={styles.savingsText}>Save {savings}%</Text>
        </View>
        <View style={styles.cardContent}>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>{item.name}</Text>
          <Text style={[styles.dealerPrice, { color: '#FF9800' }]}>₹{item.dealerPrice.toLocaleString('en-IN')}</Text>
          <Text style={[styles.mrp, { color: colors.gray }]}>MRP: ₹{item.price.toLocaleString('en-IN')}</Text>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => handleAddToCart(item)}
            activeOpacity={0.7}
          >
            <Text style={styles.addBtnText}>Add to Bulk Order</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  }, [cardWidth, colors, navigation, handleAddToCart]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.banner, { backgroundColor: '#FFF3E0' }]}>
        <Text style={{ color: '#E65100', fontWeight: '700', fontSize: 15 }}>🏪  Dealer Wholesale Prices</Text>
      </View>

      <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Search products..."
          placeholderTextColor={colors.gray}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        horizontal
        data={CATEGORIES}
        keyExtractor={c => c.id}
        showsHorizontalScrollIndicator={false}
        style={{ maxHeight: 48, marginBottom: 8 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.catChip, { borderColor: colors.border }, selectedCategory === item.id && { backgroundColor: '#FF9800', borderColor: '#FF9800' }]}
            onPress={() => setSelectedCategory(item.id)}
          >
            <Text style={[styles.catText, { color: colors.textSecondary }, selectedCategory === item.id && { color: '#fff' }]}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      {loading ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color="#FF9800" />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={p => p.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={renderProduct}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
          initialNumToRender={8}
          maxToRenderPerBatch={6}
          windowSize={5}
          removeClippedSubviews={true}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  banner: { padding: 12, borderRadius: 10, marginBottom: 12, alignItems: 'center' },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, paddingVertical: 12, fontSize: 16 },
  catChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, marginRight: 8 },
  catText: { fontSize: 13, fontWeight: '600' },
  card: { borderRadius: 16, borderWidth: 1, marginBottom: 12, overflow: 'hidden' },
  image: { width: '100%', resizeMode: 'cover' },
  savingsBadge: { position: 'absolute', top: 8, right: 8, backgroundColor: '#F44336', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  savingsText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  cardContent: { padding: 10 },
  name: { fontSize: 13, fontWeight: '600', marginBottom: 4, minHeight: 34 },
  dealerPrice: { fontSize: 17, fontWeight: '800' },
  mrp: { textDecorationLine: 'line-through', fontSize: 12, marginBottom: 8 },
  addBtn: { backgroundColor: '#FF9800', borderRadius: 10, paddingVertical: 9, alignItems: 'center' },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  loadingWrap: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
