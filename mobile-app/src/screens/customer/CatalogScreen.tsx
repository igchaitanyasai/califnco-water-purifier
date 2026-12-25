import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet, Image, useWindowDimensions, ActivityIndicator } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { CATEGORIES } from '../../utils/constants';
import { products as localProducts, Product } from '../../data/products';

export default function CatalogScreen({ navigation }: any) {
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
    const loadProducts = async () => {
      try {
        const snap = await getDocs(collection(db, 'products'));
        if (!snap.empty && mounted) {
          setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
        }
      } catch {
        // Use local data as fallback
      }
      if (mounted) setLoading(false);
    };
    loadProducts();
    return () => { mounted = false; };
  }, []);

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return products.filter(p => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      if (!matchCat) return false;
      if (!s) return true;
      return p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s);
    });
  }, [products, selectedCategory, search]);

  const handleAddToCart = useCallback((product: Product) => {
    addToCart(product);
  }, [addToCart]);

  const renderProduct = useCallback(({ item }: { item: Product }) => (
    <TouchableOpacity
      style={[styles.card, { width: cardWidth, backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={() => navigation.navigate('ProductDetail', { product: item })}
      activeOpacity={0.7}
    >
      <Image source={{ uri: item.imageUrl }} style={[styles.image, { height: cardWidth * 0.75 }]} />
      <View style={styles.cardContent}>
        <Text style={[styles.productName, { color: colors.text }]} numberOfLines={2}>{item.name}</Text>
        <View style={styles.ratingRow}>
          <Text style={styles.ratingStars}>{'★'.repeat(Math.floor(item.rating))}</Text>
          <Text style={[styles.ratingNum, { color: colors.textSecondary }]}>{item.rating}</Text>
        </View>
        <Text style={[styles.price, { color: colors.primary }]}>₹{item.price.toLocaleString('en-IN')}</Text>
        <TouchableOpacity
          style={[styles.addBtn, { backgroundColor: colors.primary }]}
          onPress={() => handleAddToCart(item)}
        >
          <Text style={styles.addBtnText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  ), [cardWidth, colors, navigation, handleAddToCart]);

  const renderCategory = useCallback(({ item }: { item: typeof CATEGORIES[0] }) => (
    <TouchableOpacity
      style={[
        styles.catChip,
        { borderColor: colors.border },
        selectedCategory === item.id && { backgroundColor: colors.primary, borderColor: colors.primary },
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Text style={styles.catIcon}>{item.icon}</Text>
      <Text style={[styles.catText, { color: colors.textSecondary }, selectedCategory === item.id && { color: '#fff' }]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  ), [colors, selectedCategory]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.searchWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Search products..."
          placeholderTextColor={colors.gray}
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={[styles.clearBtn, { color: colors.gray }]}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        horizontal
        data={CATEGORIES}
        keyExtractor={c => c.id}
        showsHorizontalScrollIndicator={false}
        style={styles.catList}
        contentContainerStyle={styles.catListContent}
        renderItem={renderCategory}
      />

      <Text style={[styles.resultCount, { color: colors.textSecondary }]}>
        {loading ? 'Loading...' : `${filtered.length} products`}
      </Text>

      {loading ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={p => p.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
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
  clearBtn: { fontSize: 18, padding: 4 },
  catList: { maxHeight: 48, marginBottom: 8 },
  catListContent: { paddingRight: 12 },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  catIcon: { fontSize: 15, marginRight: 4 },
  catText: { fontSize: 13, fontWeight: '600' },
  resultCount: { fontSize: 13, marginBottom: 8, marginLeft: 4 },
  row: { justifyContent: 'space-between' },
  card: { borderRadius: 16, borderWidth: 1, marginBottom: 12, overflow: 'hidden' },
  image: { width: '100%', resizeMode: 'cover' },
  cardContent: { padding: 10 },
  productName: { fontSize: 14, fontWeight: '600', marginBottom: 4, minHeight: 36 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  ratingStars: { fontSize: 12, color: '#FFC107' },
  ratingNum: { fontSize: 12, marginLeft: 4 },
  price: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  addBtn: { borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  loadingWrap: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
