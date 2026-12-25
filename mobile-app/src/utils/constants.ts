export const COLORS = {
  primary: '#2196F3',
  primaryDark: '#1565C0',
  primaryLight: '#BBDEFB',
  secondary: '#FF9800',
  success: '#4CAF50',
  danger: '#F44336',
  warning: '#FFC107',
  info: '#00BCD4',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#9E9E9E',
  grayLight: '#F5F5F5',
  grayDark: '#616161',
  background: '#FAFAFA',
  card: '#FFFFFF',
  text: '#212121',
  textSecondary: '#757575',
  border: '#E0E0E0',
  overlay: 'rgba(0,0,0,0.5)',
};

export const DARK_COLORS = {
  ...COLORS,
  primary: '#64B5F6',
  primaryDark: '#1E88E5',
  background: '#121212',
  card: '#1E1E1E',
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  border: '#333333',
  grayLight: '#2C2C2C',
  white: '#1E1E1E',
  black: '#FFFFFF',
};

export const CATEGORIES = [
  { id: 'all', name: 'All', icon: '🏠' },
  { id: 'purifier', name: 'Purifiers', icon: '💧' },
  { id: 'dispenser', name: 'Dispensers', icon: '🚰' },
  { id: 'pump', name: 'Pumps', icon: '⚡' },
  { id: 'filter', name: 'Filters', icon: '🔄' },
  { id: 'spare', name: 'Spares', icon: '🔧' },
];

export const ORDER_STATUSES = {
  placed: { label: 'Placed', color: '#2196F3' },
  confirmed: { label: 'Confirmed', color: '#FF9800' },
  shipped: { label: 'Shipped', color: '#9C27B0' },
  delivered: { label: 'Delivered', color: '#4CAF50' },
  cancelled: { label: 'Cancelled', color: '#F44336' },
};

export const RAZORPAY_KEY = 'rzp_test_YOUR_KEY_HERE';

export const EMAILJS_CONFIG = {
  serviceId: 'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID',
  publicKey: 'YOUR_PUBLIC_KEY',
};
