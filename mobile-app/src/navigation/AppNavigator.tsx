import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet, Platform } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import CatalogScreen from '../screens/customer/CatalogScreen';
import ProductDetailScreen from '../screens/customer/ProductDetailScreen';
import CartScreen from '../screens/customer/CartScreen';
import CheckoutScreen from '../screens/customer/CheckoutScreen';
import OrdersScreen from '../screens/customer/OrdersScreen';
import ServiceBookingScreen from '../screens/customer/ServiceBookingScreen';
import ProfileScreen from '../screens/customer/ProfileScreen';
import DealerCatalogScreen from '../screens/dealer/DealerCatalogScreen';
import DealerOrdersScreen from '../screens/dealer/DealerOrdersScreen';
import DealerPendingScreen from '../screens/dealer/DealerPendingScreen';
import SplashScreen from '../screens/common/SplashScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TAB_ICONS: Record<string, { active: string; inactive: string }> = {
  'Home': { active: '🏠', inactive: '🏡' },
  'Cart': { active: '🛒', inactive: '🛒' },
  'Orders': { active: '📦', inactive: '📦' },
  'Service': { active: '🔧', inactive: '🔧' },
  'Profile': { active: '👤', inactive: '👤' },
  'Catalog': { active: '📋', inactive: '📋' },
  'My Orders': { active: '📦', inactive: '📦' },
};

function TabIcon({ label, focused, color }: { label: string; focused: boolean; color: string }) {
  const icons = TAB_ICONS[label] || { active: '📌', inactive: '📌' };
  return (
    <View style={tabStyles.iconWrap}>
      <Text style={[tabStyles.icon, focused && tabStyles.iconFocused]}>
        {focused ? icons.active : icons.inactive}
      </Text>
      <Text style={[tabStyles.label, { color }, focused && tabStyles.labelFocused]}>{label}</Text>
      {focused && <View style={[tabStyles.dot, { backgroundColor: color }]} />}
    </View>
  );
}

const tabStyles = StyleSheet.create({
  iconWrap: { alignItems: 'center', justifyContent: 'center', paddingTop: 4 },
  icon: { fontSize: 22 },
  iconFocused: { fontSize: 24 },
  label: { fontSize: 10, marginTop: 2, fontWeight: '500' },
  labelFocused: { fontWeight: '700' },
  dot: { width: 4, height: 4, borderRadius: 2, marginTop: 3 },
});

function CustomerTabs() {
  const { colors } = useTheme();
  const { getItemCount } = useCart();
  const count = getItemCount();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 85 : 65,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
          paddingTop: 4,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
        },
        tabBarShowLabel: false,
        tabBarIcon: ({ focused, color }) => <TabIcon label={route.name} focused={focused} color={color} />,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray,
        tabBarBadge: route.name === 'Cart' && count > 0 ? count : undefined,
        tabBarBadgeStyle: { backgroundColor: '#F44336', fontSize: 11, fontWeight: '700', minWidth: 18, height: 18, lineHeight: 18 },
      })}
    >
      <Tab.Screen name="Home" component={CatalogScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
      <Tab.Screen name="Service" component={ServiceBookingScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function DealerTabs() {
  const { colors } = useTheme();
  const { getItemCount } = useCart();
  const count = getItemCount();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 85 : 65,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
          paddingTop: 4,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
        },
        tabBarShowLabel: false,
        tabBarIcon: ({ focused, color }) => <TabIcon label={route.name} focused={focused} color={color} />,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray,
        tabBarBadge: route.name === 'Cart' && count > 0 ? count : undefined,
        tabBarBadgeStyle: { backgroundColor: '#F44336', fontSize: 11, fontWeight: '700', minWidth: 18, height: 18, lineHeight: 18 },
      })}
    >
      <Tab.Screen name="Catalog" component={DealerCatalogScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="My Orders" component={DealerOrdersScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { user, userProfile, loading } = useAuth();
  const { colors } = useTheme();

  if (loading) return <SplashScreen />;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        headerStyle: { backgroundColor: colors.primary, elevation: 0, shadowOpacity: 0 },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700', fontSize: 18 },
        cardStyle: { backgroundColor: colors.background },
      }}>
        {!user ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Create Account' }} />
          </>
        ) : userProfile?.role === 'dealer' && userProfile?.dealerStatus !== 'approved' ? (
          <Stack.Screen name="DealerPending" component={DealerPendingScreen} options={{ title: 'Dealer Status' }} />
        ) : userProfile?.role === 'dealer' ? (
          <>
            <Stack.Screen name="DealerHome" component={DealerTabs} options={{ title: 'AquaPure Dealer' }} />
            <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Product Details' }} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Checkout' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="CustomerHome" component={CustomerTabs} options={{ title: 'AquaPure Store' }} />
            <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Product Details' }} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Checkout' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
