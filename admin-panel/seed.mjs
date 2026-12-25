import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc } from 'firebase/firestore';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCZJpfRE3CnFBm2RsCOGrGVJoWVtDvXnbQ",
  authDomain: "aquapure-califnco-c0d55.firebaseapp.com",
  projectId: "aquapure-califnco-c0d55",
  storageBucket: "aquapure-califnco-c0d55.firebasestorage.app",
  messagingSenderId: "343333945962",
  appId: "1:343333945962:web:2ea093c59f8127eb198013"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const products = [
  { id: 'p1', name: 'AquaPure RO+UV 7L', category: 'purifier', description: 'Advanced 7-stage RO+UV water purifier with mineral cartridge', price: 12999, dealerPrice: 9999, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 25, rating: 4.5, specifications: { capacity: '7 Liters', purification: 'RO+UV+UF+TDS', warranty: '1 Year' }},
  { id: 'p2', name: 'CrystalClear RO 10L', category: 'purifier', description: 'High-capacity 10L RO purifier with copper infusion', price: 15999, dealerPrice: 12499, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 18, rating: 4.7, specifications: { capacity: '10 Liters', purification: 'RO+UV+Copper', warranty: '2 Years' }},
  { id: 'p3', name: 'PureFlow UV 5L', category: 'purifier', description: 'Compact UV water purifier for municipal water', price: 6999, dealerPrice: 5499, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 40, rating: 4.2, specifications: { capacity: '5 Liters', purification: 'UV+UF', warranty: '1 Year' }},
  { id: 'p4', name: 'AquaGuard Pro 8L', category: 'purifier', description: 'Premium 8-stage purification with alkaline boost', price: 18999, dealerPrice: 14999, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 12, rating: 4.8, specifications: { capacity: '8 Liters', purification: 'RO+UV+Alkaline', warranty: '2 Years' }},
  { id: 'p5', name: 'SlimLine Wall-Mount RO 6L', category: 'purifier', description: 'Space-saving wall-mounted RO with auto-flush', price: 10999, dealerPrice: 8499, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 30, rating: 4.3, specifications: { capacity: '6 Liters', purification: 'RO+UV', warranty: '1 Year' }},
  { id: 'p6', name: 'EcoSmart Gravity 12L', category: 'purifier', description: 'Non-electric gravity-based purifier with UF membrane', price: 3499, dealerPrice: 2699, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 50, rating: 4.0, specifications: { capacity: '12 Liters', purification: 'UF+Gravity', warranty: '6 Months' }},
  { id: 'p7', name: 'TankPure Under-Sink RO 8L', category: 'purifier', description: 'Under-sink RO with dedicated faucet', price: 14999, dealerPrice: 11999, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 15, rating: 4.6, specifications: { capacity: '8 Liters', purification: 'RO+UV+UF', warranty: '2 Years' }},
  { id: 'p8', name: 'AquaElite Smart RO 9L', category: 'purifier', description: 'IoT-enabled purifier with app control', price: 22999, dealerPrice: 18499, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 8, rating: 4.9, specifications: { capacity: '9 Liters', purification: 'RO+UV+IoT', warranty: '3 Years' }},
  { id: 'p9', name: 'MiniPure Countertop RO 4L', category: 'purifier', description: 'Portable countertop RO for small spaces', price: 8999, dealerPrice: 6999, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 35, rating: 4.1, specifications: { capacity: '4 Liters', purification: 'RO+UV', warranty: '1 Year' }},
  { id: 'p10', name: 'IndustrialPure Commercial RO 25L', category: 'purifier', description: 'Commercial-grade RO for offices', price: 35999, dealerPrice: 28999, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 5, rating: 4.7, specifications: { capacity: '25 Liters', purification: 'RO+UV+UF', warranty: '3 Years' }},
  { id: 'p11', name: 'FreshDrop Alkaline RO 7L', category: 'purifier', description: 'Alkaline RO maintaining pH 8.5+', price: 16499, dealerPrice: 12999, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 20, rating: 4.5, specifications: { capacity: '7 Liters', purification: 'RO+Alkaline', warranty: '2 Years' }},
  { id: 'p12', name: 'HydroMax SS RO 8L', category: 'purifier', description: 'Stainless steel body RO with mineral retention', price: 19999, dealerPrice: 15999, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 10, rating: 4.8, specifications: { capacity: '8 Liters', purification: 'RO+UV+Mineral', warranty: '2 Years' }},
  { id: 'p13', name: 'AquaSafe Kids Purifier 5L', category: 'purifier', description: 'Child-safe purifier with mineral enhancer', price: 9499, dealerPrice: 7499, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 22, rating: 4.3, specifications: { capacity: '5 Liters', purification: 'RO+UV+Mineral', warranty: '1 Year' }},
  { id: 'p14', name: 'ProPure Office 15L', category: 'purifier', description: 'Medium office RO purifier with hot & cold', price: 24999, dealerPrice: 19999, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 7, rating: 4.6, specifications: { capacity: '15 Liters', purification: 'RO+UV+Hot+Cold', warranty: '2 Years' }},
  { id: 'p15', name: 'VitaPure Mineral RO 6L', category: 'purifier', description: 'Mineral-rich RO with vitamin infusion', price: 13999, dealerPrice: 10999, imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262f5152057?w=400', stock: 28, rating: 4.4, specifications: { capacity: '6 Liters', purification: 'RO+Mineral+Vitamin', warranty: '1 Year' }},
  { id: 'd1', name: 'CoolDrop Hot & Cold Dispenser', category: 'dispenser', description: 'Floor-standing hot and cold water dispenser', price: 8999, dealerPrice: 6999, imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400', stock: 20, rating: 4.3, specifications: { type: 'Floor Standing', temperature: 'Hot & Cold', loading: 'Bottom Loading' }},
  { id: 'd2', name: 'OfficePro Countertop Dispenser', category: 'dispenser', description: 'Compact countertop water dispenser', price: 5499, dealerPrice: 4299, imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400', stock: 30, rating: 4.1, specifications: { type: 'Countertop', temperature: 'Normal & Hot', loading: 'Top Loading' }},
  { id: 'd3', name: 'AquaChill 3-Tap Dispenser', category: 'dispenser', description: 'Three-tap dispenser with stainless tank', price: 11999, dealerPrice: 9499, imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400', stock: 12, rating: 4.5, specifications: { type: 'Floor Standing', temperature: 'Hot, Cold, Normal', loading: 'Bottom Loading' }},
  { id: 'd4', name: 'TinyDrop Mini Dispenser', category: 'dispenser', description: 'USB-powered mini water dispenser', price: 1299, dealerPrice: 999, imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400', stock: 100, rating: 3.9, specifications: { type: 'Portable', power: 'USB Rechargeable', capacity: '5L Bottle' }},
  { id: 'd5', name: 'SmartDispense Touchless', category: 'dispenser', description: 'Touchless infrared sensor dispenser', price: 7499, dealerPrice: 5999, imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400', stock: 15, rating: 4.4, specifications: { type: 'Countertop', sensor: 'Infrared', temperature: 'Cold & Normal' }},
  { id: 'd6', name: 'FamilyFlow Floor Dispenser', category: 'dispenser', description: 'Family-size floor dispenser with child lock', price: 6999, dealerPrice: 5499, imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400', stock: 18, rating: 4.2, specifications: { type: 'Floor Standing', safety: 'Child Lock', loading: 'Top Loading' }},
  { id: 'd7', name: 'ProChill Commercial 50L', category: 'dispenser', description: 'High-capacity commercial dispenser', price: 24999, dealerPrice: 19999, imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400', stock: 4, rating: 4.7, specifications: { type: 'Commercial', capacity: '50L Tank', temperature: 'Hot, Cold, Normal' }},
  { id: 'd8', name: 'AquaBar Instant Hot Dispenser', category: 'dispenser', description: 'Instant hot water dispenser for beverages', price: 4999, dealerPrice: 3999, imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400', stock: 25, rating: 4.0, specifications: { type: 'Countertop', heating: 'Instant 3-Second', capacity: '2.5L' }},
  { id: 'pm1', name: 'BoostPump 0.5 HP', category: 'pump', description: 'Automatic pressure booster pump', price: 3499, dealerPrice: 2699, imageUrl: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400', stock: 40, rating: 4.2, specifications: { power: '0.5 HP', type: 'Booster', flow: '30 LPM' }},
  { id: 'pm2', name: 'SubPump 1HP Submersible', category: 'pump', description: '1 HP submersible pump for bore wells', price: 7999, dealerPrice: 6299, imageUrl: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400', stock: 15, rating: 4.5, specifications: { power: '1 HP', type: 'Submersible', depth: '150 feet' }},
  { id: 'pm3', name: 'SolarPump DC Water Pump', category: 'pump', description: 'Solar-powered DC water pump', price: 12999, dealerPrice: 10499, imageUrl: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400', stock: 8, rating: 4.6, specifications: { power: 'Solar DC', type: 'Surface', flow: '20 LPM' }},
  { id: 'pm4', name: 'JetPump Self-Priming 1HP', category: 'pump', description: 'Self-priming jet pump for overhead tanks', price: 5999, dealerPrice: 4699, imageUrl: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400', stock: 20, rating: 4.3, specifications: { power: '1 HP', type: 'Jet Pump', head: '40 meters' }},
  { id: 'pm5', name: 'MiniPump RO Booster', category: 'pump', description: 'Replacement booster pump for RO systems', price: 899, dealerPrice: 649, imageUrl: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400', stock: 60, rating: 4.1, specifications: { type: 'RO Booster', pressure: '100 PSI', voltage: '24V DC' }},
  { id: 'pm6', name: 'MultiStage 2HP Pump', category: 'pump', description: 'Multi-stage centrifugal pump for buildings', price: 15999, dealerPrice: 12999, imageUrl: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400', stock: 6, rating: 4.7, specifications: { power: '2 HP', stages: '5-Stage', head: '60 meters' }},
  { id: 'pm7', name: 'AgroPump 2HP Centrifugal', category: 'pump', description: 'Heavy-duty pump for agriculture', price: 9999, dealerPrice: 7999, imageUrl: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400', stock: 10, rating: 4.4, specifications: { power: '2 HP', type: 'Centrifugal', flow: '100 LPM' }},
  { id: 'pm8', name: 'SmartPump IoT Booster', category: 'pump', description: 'Smart IoT-enabled pressure booster', price: 6499, dealerPrice: 4999, imageUrl: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400', stock: 12, rating: 4.5, specifications: { power: '0.75 HP', type: 'Smart Booster', connectivity: 'WiFi' }},
  { id: 'f1', name: 'SedimentPro 10" Pre-Filter', category: 'filter', description: '10-inch sediment pre-filter cartridge', price: 299, dealerPrice: 199, imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400', stock: 200, rating: 4.0, specifications: { size: '10 inch', micron: '5 Micron', life: '3 Months' }},
  { id: 'f2', name: 'CarbonBlock GAC Filter', category: 'filter', description: 'Granular activated carbon filter', price: 499, dealerPrice: 349, imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400', stock: 150, rating: 4.2, specifications: { type: 'GAC', size: '10 inch', life: '6 Months' }},
  { id: 'f3', name: 'UF Hollow Fiber Membrane', category: 'filter', description: 'Ultra-filtration membrane for bacteria removal', price: 799, dealerPrice: 599, imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400', stock: 80, rating: 4.4, specifications: { type: 'UF Membrane', pore: '0.01 Micron', life: '12 Months' }},
  { id: 'f4', name: 'RO Membrane 75 GPD', category: 'filter', description: 'Replacement RO membrane for home systems', price: 1299, dealerPrice: 899, imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400', stock: 100, rating: 4.5, specifications: { type: 'RO Membrane', capacity: '75 GPD', life: '12-18 Months' }},
  { id: 'f5', name: 'RO Membrane 100 GPD', category: 'filter', description: 'High-flow 100 GPD RO membrane', price: 1599, dealerPrice: 1099, imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400', stock: 70, rating: 4.6, specifications: { type: 'RO Membrane', capacity: '100 GPD', life: '18 Months' }},
  { id: 'f6', name: 'Post Carbon Inline Filter', category: 'filter', description: 'Post-carbon taste enhancer inline filter', price: 399, dealerPrice: 279, imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400', stock: 120, rating: 4.1, specifications: { type: 'Post Carbon', connection: 'Quick Connect', life: '6 Months' }},
  { id: 'f7', name: 'Alkaline Filter Cartridge', category: 'filter', description: 'Alkaline filter raising pH to 8.5+', price: 899, dealerPrice: 649, imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400', stock: 90, rating: 4.3, specifications: { type: 'Alkaline', pH: '8.5-9.5', life: '6 Months' }},
  { id: 'f8', name: 'Mineral Cartridge Filter', category: 'filter', description: 'Adds essential minerals back to RO water', price: 599, dealerPrice: 429, imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400', stock: 110, rating: 4.2, specifications: { type: 'Mineral', minerals: 'Ca, Mg, K', life: '6 Months' }},
  { id: 'f9', name: 'CTO Carbon Block Filter', category: 'filter', description: 'Carbon block filter for chlorine & odor', price: 349, dealerPrice: 249, imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400', stock: 160, rating: 4.0, specifications: { type: 'CTO', size: '10 inch', life: '4 Months' }},
  { id: 'f10', name: 'Anti-Scalant Filter', category: 'filter', description: 'Prevents scale build-up on RO membrane', price: 449, dealerPrice: 319, imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400', stock: 85, rating: 4.1, specifications: { type: 'Anti-Scalant', protection: 'Scale Prevention', life: '6 Months' }},
  { id: 's1', name: 'Float Valve Assembly', category: 'spare', description: 'Auto shut-off float valve for tank', price: 149, dealerPrice: 99, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 200, rating: 4.0, specifications: { material: 'Food Grade', compatibility: 'Universal' }},
  { id: 's2', name: 'Solenoid Valve 24V', category: 'spare', description: 'Inlet solenoid valve for RO systems', price: 299, dealerPrice: 199, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 150, rating: 4.2, specifications: { voltage: '24V DC', type: 'Normally Closed', connection: '1/4 inch' }},
  { id: 's3', name: 'UV Lamp 11W', category: 'spare', description: '11W UV lamp for UV purifier chamber', price: 499, dealerPrice: 349, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 100, rating: 4.3, specifications: { wattage: '11W', type: 'UV-C', life: '8000 Hours' }},
  { id: 's4', name: 'SMPS Adapter 24V 2.5A', category: 'spare', description: 'Universal power adapter for RO', price: 399, dealerPrice: 279, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 120, rating: 4.1, specifications: { output: '24V 2.5A', input: '100-240V AC', connector: 'DC Jack' }},
  { id: 's5', name: 'RO Tap Chrome Faucet', category: 'spare', description: 'Chrome-plated RO tap with ceramic disc', price: 199, dealerPrice: 139, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 180, rating: 4.0, specifications: { material: 'Chrome Brass', valve: 'Ceramic Disc', connection: '1/4 inch' }},
  { id: 's6', name: 'Tubing Kit 1/4" (10m)', category: 'spare', description: 'Food-grade PE tubing for RO connections', price: 199, dealerPrice: 139, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 200, rating: 4.1, specifications: { size: '1/4 inch OD', length: '10 meters', material: 'Food Grade PE' }},
  { id: 's7', name: 'Filter Housing 10"', category: 'spare', description: 'Standard 10" filter housing', price: 349, dealerPrice: 249, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 90, rating: 4.2, specifications: { size: '10 inch', material: 'PP', connection: '1/4 inch' }},
  { id: 's8', name: 'TDS Meter Digital', category: 'spare', description: 'Digital TDS meter 0-9999 ppm', price: 199, dealerPrice: 129, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 250, rating: 4.4, specifications: { range: '0-9999 ppm', accuracy: '±2%', power: 'Battery' }},
  { id: 's9', name: 'Pressure Gauge 0-150 PSI', category: 'spare', description: 'Inline pressure gauge for RO systems', price: 249, dealerPrice: 169, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 70, rating: 4.0, specifications: { range: '0-150 PSI', connection: '1/4 inch', display: 'Analog' }},
  { id: 's10', name: 'Quick Connect Fittings (Pack of 10)', category: 'spare', description: 'Push-fit connectors for 1/4" tubing', price: 149, dealerPrice: 99, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 300, rating: 4.3, specifications: { size: '1/4 inch', quantity: '10 pieces', type: 'Push-Fit' }},
  { id: 's11', name: 'Non-Return Valve 1/4"', category: 'spare', description: 'Check valve to prevent backflow', price: 99, dealerPrice: 69, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 200, rating: 4.0, specifications: { size: '1/4 inch', material: 'PP', pressure: '0-100 PSI' }},
  { id: 's12', name: 'Complete RO Service Kit', category: 'spare', description: 'All-in-one service kit with 3 filters + membrane', price: 1999, dealerPrice: 1399, imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400', stock: 50, rating: 4.6, specifications: { includes: 'Sediment, Carbon, RO Membrane', compatibility: 'Universal', life: '12 Months' }},
];

async function seed() {
  console.log('Seeding products...');
  for (const p of products) {
    const { id, ...data } = p;
    await setDoc(doc(db, 'products', id), { ...data, createdAt: new Date() });
    console.log(`  Added: ${p.name}`);
  }
  console.log(`\nDone! ${products.length} products seeded.`);

  console.log('\nCreating admin user...');
  try {
    const cred = await createUserWithEmailAndPassword(auth, 'admin@aquapure.com', 'Admin@123');
    await setDoc(doc(db, 'users', cred.user.uid), {
      name: 'Admin',
      email: 'admin@aquapure.com',
      phone: '9999999999',
      role: 'admin',
      createdAt: new Date()
    });
    console.log('Admin user created: admin@aquapure.com / Admin@123');
  } catch (e) {
    console.log('Admin user may already exist:', e.message);
  }

  process.exit(0);
}

seed();
