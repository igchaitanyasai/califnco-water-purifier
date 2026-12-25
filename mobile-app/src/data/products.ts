export interface Product {
  id: string;
  name: string;
  category: 'purifier' | 'dispenser' | 'pump' | 'filter' | 'spare';
  description: string;
  price: number;
  dealerPrice: number;
  imageUrl: string;
  stock: number;
  rating: number;
  specifications: Record<string, string>;
}

export const products: Product[] = [
  // === PURIFIERS (15) ===
  {
    id: 'p1', name: 'AquaPure RO+UV 7L', category: 'purifier',
    description: 'Advanced 7-stage RO+UV water purifier with mineral cartridge. Ideal for home use with TDS up to 2000 ppm.',
    price: 12999, dealerPrice: 9500,
    imageUrl: 'https://images.unsplash.com/photo-1624958723474-2a6f2e34e51c?w=400',
    stock: 50, rating: 4.5,
    specifications: { 'Capacity': '7 Litres', 'Technology': 'RO+UV+UF', 'TDS Range': 'Up to 2000 ppm', 'Warranty': '1 Year' }
  },
  {
    id: 'p2', name: 'CrystalClear RO 10L', category: 'purifier',
    description: 'High-capacity 10L RO purifier with copper infusion technology and smart LED indicator.',
    price: 15999, dealerPrice: 11500,
    imageUrl: 'https://images.unsplash.com/photo-1585687433824-3ef5b22dcf36?w=400',
    stock: 35, rating: 4.7,
    specifications: { 'Capacity': '10 Litres', 'Technology': 'RO+UV+Copper', 'TDS Range': 'Up to 2500 ppm', 'Warranty': '2 Years' }
  },
  {
    id: 'p3', name: 'PureFlow UV 5L', category: 'purifier',
    description: 'Compact UV water purifier for municipal water. No water wastage, energy efficient.',
    price: 6999, dealerPrice: 5200,
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400',
    stock: 80, rating: 4.2,
    specifications: { 'Capacity': '5 Litres', 'Technology': 'UV+UF', 'TDS Range': 'Up to 500 ppm', 'Warranty': '1 Year' }
  },
  {
    id: 'p4', name: 'AquaGuard Pro 8L', category: 'purifier',
    description: 'Premium 8-stage purification with alkaline boost and mineral guard technology.',
    price: 18999, dealerPrice: 14000,
    imageUrl: 'https://images.unsplash.com/photo-1564419320461-6262a359068e?w=400',
    stock: 25, rating: 4.8,
    specifications: { 'Capacity': '8 Litres', 'Technology': 'RO+UV+Alkaline', 'TDS Range': 'Up to 3000 ppm', 'Warranty': '2 Years' }
  },
  {
    id: 'p5', name: 'SlimLine Wall-Mount RO 6L', category: 'purifier',
    description: 'Space-saving wall-mounted RO purifier with sleek design and auto-flush system.',
    price: 10999, dealerPrice: 8000,
    imageUrl: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400',
    stock: 45, rating: 4.3,
    specifications: { 'Capacity': '6 Litres', 'Technology': 'RO+UV', 'Mount': 'Wall Mount', 'Warranty': '1 Year' }
  },
  {
    id: 'p6', name: 'EcoSmart Gravity Purifier 12L', category: 'purifier',
    description: 'Non-electric gravity-based purifier with activated carbon and UF membrane.',
    price: 3499, dealerPrice: 2500,
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    stock: 100, rating: 4.0,
    specifications: { 'Capacity': '12 Litres', 'Technology': 'Gravity UF', 'Electric': 'No', 'Warranty': '6 Months' }
  },
  {
    id: 'p7', name: 'TankPure Under-Sink RO 8L', category: 'purifier',
    description: 'Under-sink installation RO with dedicated faucet. Clean kitchen aesthetics.',
    price: 14999, dealerPrice: 11000,
    imageUrl: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400',
    stock: 30, rating: 4.6,
    specifications: { 'Capacity': '8 Litres', 'Technology': 'RO+UV+TDS Controller', 'Mount': 'Under Sink', 'Warranty': '2 Years' }
  },
  {
    id: 'p8', name: 'AquaElite Smart RO 9L', category: 'purifier',
    description: 'IoT-enabled purifier with app control, filter life alerts, and water quality display.',
    price: 22999, dealerPrice: 17000,
    imageUrl: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400',
    stock: 15, rating: 4.9,
    specifications: { 'Capacity': '9 Litres', 'Technology': 'RO+UV+IoT', 'Smart': 'App Enabled', 'Warranty': '3 Years' }
  },
  {
    id: 'p9', name: 'MiniPure Countertop RO 4L', category: 'purifier',
    description: 'Portable countertop RO purifier. Perfect for small apartments and offices.',
    price: 8999, dealerPrice: 6500,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-626e9590b81b?w=400',
    stock: 60, rating: 4.1,
    specifications: { 'Capacity': '4 Litres', 'Technology': 'RO+UF', 'Portable': 'Yes', 'Warranty': '1 Year' }
  },
  {
    id: 'p10', name: 'IndustrialPure Commercial RO 25L', category: 'purifier',
    description: 'Commercial-grade RO system for offices, restaurants, and small businesses.',
    price: 35999, dealerPrice: 27000,
    imageUrl: 'https://images.unsplash.com/photo-1562016600-ece13e8ba570?w=400',
    stock: 10, rating: 4.7,
    specifications: { 'Capacity': '25 Litres', 'Technology': 'RO+UV+Commercial', 'Flow Rate': '15 L/hr', 'Warranty': '2 Years' }
  },
  {
    id: 'p11', name: 'FreshDrop Alkaline RO 7L', category: 'purifier',
    description: 'Alkaline RO water purifier that maintains pH 8.5+ for healthier drinking water.',
    price: 16499, dealerPrice: 12000,
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    stock: 40, rating: 4.4,
    specifications: { 'Capacity': '7 Litres', 'Technology': 'RO+Alkaline', 'pH Level': '8.5+', 'Warranty': '1 Year' }
  },
  {
    id: 'p12', name: 'HydroMax Stainless Steel RO 8L', category: 'purifier',
    description: 'Premium stainless steel body RO purifier with 8-stage purification and mineral retention.',
    price: 19999, dealerPrice: 15000,
    imageUrl: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400',
    stock: 20, rating: 4.6,
    specifications: { 'Capacity': '8 Litres', 'Body': 'Stainless Steel', 'Technology': 'RO+UV+Mineral', 'Warranty': '2 Years' }
  },
  {
    id: 'p13', name: 'AquaBaby Child-Safe UV 5L', category: 'purifier',
    description: 'Child-safe UV purifier with child lock, cool-touch body, and BPA-free tank.',
    price: 7999, dealerPrice: 5800,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-626e9590b81b?w=400',
    stock: 55, rating: 4.3,
    specifications: { 'Capacity': '5 Litres', 'Technology': 'UV+UF', 'Child Lock': 'Yes', 'Warranty': '1 Year' }
  },
  {
    id: 'p14', name: 'TravelPure Portable RO 3L', category: 'purifier',
    description: 'Lightweight portable RO purifier for travel. USB-rechargeable with carry bag.',
    price: 5999, dealerPrice: 4200,
    imageUrl: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400',
    stock: 70, rating: 4.0,
    specifications: { 'Capacity': '3 Litres', 'Technology': 'RO', 'Portable': 'USB Rechargeable', 'Warranty': '6 Months' }
  },
  {
    id: 'p15', name: 'WholeHouse RO System 50L/hr', category: 'purifier',
    description: 'Whole-house water purification system with high flow rate for all taps.',
    price: 49999, dealerPrice: 38000,
    imageUrl: 'https://images.unsplash.com/photo-1562016600-ece13e8ba570?w=400',
    stock: 5, rating: 4.8,
    specifications: { 'Flow Rate': '50 L/hr', 'Technology': 'RO+UV+Sediment', 'Installation': 'Main Line', 'Warranty': '3 Years' }
  },

  // === DISPENSERS (8) ===
  {
    id: 'd1', name: 'CoolDrop Hot & Cold Dispenser', category: 'dispenser',
    description: 'Floor-standing hot and cold water dispenser with bottom-loading bottle design.',
    price: 8999, dealerPrice: 6500,
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    stock: 40, rating: 4.3,
    specifications: { 'Type': 'Hot & Cold', 'Loading': 'Bottom Load', 'Cooling': 'Compressor', 'Warranty': '1 Year' }
  },
  {
    id: 'd2', name: 'OfficePro Countertop Dispenser', category: 'dispenser',
    description: 'Compact countertop water dispenser with instant heating and child safety lock.',
    price: 5499, dealerPrice: 3800,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-626e9590b81b?w=400',
    stock: 60, rating: 4.1,
    specifications: { 'Type': 'Hot & Normal', 'Mount': 'Countertop', 'Child Lock': 'Yes', 'Warranty': '1 Year' }
  },
  {
    id: 'd3', name: 'AquaChill 3-Tap Dispenser', category: 'dispenser',
    description: 'Three-tap water dispenser: hot, cold, and normal. Stainless steel tank.',
    price: 11999, dealerPrice: 8500,
    imageUrl: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400',
    stock: 25, rating: 4.5,
    specifications: { 'Taps': '3 (Hot/Cold/Normal)', 'Tank': 'Stainless Steel', 'Cooling': 'Compressor', 'Warranty': '2 Years' }
  },
  {
    id: 'd4', name: 'MiniCool Desktop Cooler', category: 'dispenser',
    description: 'Mini desktop water cooler with Peltier cooling. USB powered, great for personal use.',
    price: 2999, dealerPrice: 2000,
    imageUrl: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400',
    stock: 90, rating: 3.9,
    specifications: { 'Type': 'Cold Only', 'Power': 'USB', 'Capacity': '2.5 Litres', 'Warranty': '6 Months' }
  },
  {
    id: 'd5', name: 'SmartDispense Touchless Dispenser', category: 'dispenser',
    description: 'Touchless infrared sensor water dispenser. Hygienic and modern design.',
    price: 7499, dealerPrice: 5500,
    imageUrl: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400',
    stock: 35, rating: 4.4,
    specifications: { 'Type': 'Touchless', 'Sensor': 'Infrared', 'Temperature': 'Normal & Cold', 'Warranty': '1 Year' }
  },
  {
    id: 'd6', name: 'GreenLeaf Ceramic Dispenser 8L', category: 'dispenser',
    description: 'Eco-friendly ceramic water dispenser with natural mineral stone filter.',
    price: 1999, dealerPrice: 1400,
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    stock: 75, rating: 4.0,
    specifications: { 'Capacity': '8 Litres', 'Material': 'Ceramic', 'Filter': 'Mineral Stone', 'Electric': 'No' }
  },
  {
    id: 'd7', name: 'ProChill Commercial Dispenser 50L', category: 'dispenser',
    description: 'High-capacity commercial water dispenser for offices and public spaces.',
    price: 24999, dealerPrice: 18000,
    imageUrl: 'https://images.unsplash.com/photo-1562016600-ece13e8ba570?w=400',
    stock: 8, rating: 4.6,
    specifications: { 'Capacity': '50 Litres', 'Type': 'Hot & Cold', 'Usage': 'Commercial', 'Warranty': '2 Years' }
  },
  {
    id: 'd8', name: 'AquaFresh Bottle-Top Dispenser', category: 'dispenser',
    description: 'Simple push-button dispenser that fits on standard 20L water bottles.',
    price: 499, dealerPrice: 300,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-626e9590b81b?w=400',
    stock: 200, rating: 3.8,
    specifications: { 'Type': 'Manual', 'Fits': '20L Bottles', 'Material': 'BPA-Free Plastic', 'Electric': 'No' }
  },

  // === PUMPS (8) ===
  {
    id: 'pm1', name: 'BoostPump 0.5 HP Pressure Booster', category: 'pump',
    description: 'Automatic pressure booster pump for low-pressure areas. Self-priming.',
    price: 3499, dealerPrice: 2500,
    imageUrl: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400',
    stock: 45, rating: 4.2,
    specifications: { 'Power': '0.5 HP', 'Type': 'Pressure Booster', 'Self-Priming': 'Yes', 'Warranty': '1 Year' }
  },
  {
    id: 'pm2', name: 'SubPump 1HP Submersible', category: 'pump',
    description: '1 HP submersible pump for bore wells up to 150 feet depth.',
    price: 7999, dealerPrice: 5800,
    imageUrl: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400',
    stock: 30, rating: 4.5,
    specifications: { 'Power': '1 HP', 'Type': 'Submersible', 'Max Depth': '150 feet', 'Warranty': '2 Years' }
  },
  {
    id: 'pm3', name: 'SolarPump DC Solar Water Pump', category: 'pump',
    description: 'Solar-powered DC water pump for rural and off-grid applications.',
    price: 12999, dealerPrice: 9500,
    imageUrl: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400',
    stock: 20, rating: 4.3,
    specifications: { 'Power': 'Solar DC', 'Flow Rate': '30 L/min', 'Head': '30 meters', 'Warranty': '2 Years' }
  },
  {
    id: 'pm4', name: 'JetPump 1HP Jet Self-Priming', category: 'pump',
    description: 'High-performance jet pump for overhead tank filling from ground level.',
    price: 5999, dealerPrice: 4200,
    imageUrl: 'https://images.unsplash.com/photo-1562016600-ece13e8ba570?w=400',
    stock: 35, rating: 4.4,
    specifications: { 'Power': '1 HP', 'Type': 'Jet Pump', 'Max Head': '40 meters', 'Warranty': '1 Year' }
  },
  {
    id: 'pm5', name: 'MiniPump RO Booster Pump', category: 'pump',
    description: 'Replacement booster pump for RO water purifiers. Universal fit.',
    price: 899, dealerPrice: 550,
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    stock: 100, rating: 4.1,
    specifications: { 'Voltage': '24V DC', 'Type': 'RO Booster', 'Flow': '1.5 L/min', 'Warranty': '6 Months' }
  },
  {
    id: 'pm6', name: 'CircuPump Hot Water Circulator', category: 'pump',
    description: 'Hot water recirculation pump for instant hot water at every tap.',
    price: 4499, dealerPrice: 3200,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-626e9590b81b?w=400',
    stock: 25, rating: 4.3,
    specifications: { 'Power': '100W', 'Type': 'Circulator', 'Connection': '3/4 inch', 'Warranty': '1 Year' }
  },
  {
    id: 'pm7', name: 'AgroPump 2HP Centrifugal', category: 'pump',
    description: 'Heavy-duty centrifugal pump for agriculture and irrigation applications.',
    price: 9999, dealerPrice: 7500,
    imageUrl: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400',
    stock: 15, rating: 4.6,
    specifications: { 'Power': '2 HP', 'Type': 'Centrifugal', 'Flow Rate': '100 L/min', 'Warranty': '2 Years' }
  },
  {
    id: 'pm8', name: 'USB Rechargeable Water Pump', category: 'pump',
    description: 'Portable USB rechargeable water pump for 20L bottles. Touch button operation.',
    price: 599, dealerPrice: 350,
    imageUrl: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400',
    stock: 150, rating: 4.0,
    specifications: { 'Power': 'USB Rechargeable', 'Battery': '1200 mAh', 'Flow': '0.8 L/min', 'Warranty': '3 Months' }
  },

  // === FILTERS (10) ===
  {
    id: 'f1', name: 'SedimentPro 10" Pre-Filter', category: 'filter',
    description: '10-inch sediment pre-filter cartridge. Removes sand, rust, and particles.',
    price: 299, dealerPrice: 180,
    imageUrl: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400',
    stock: 300, rating: 4.3,
    specifications: { 'Size': '10 inch', 'Micron': '5 micron', 'Life': '3-6 months', 'Type': 'Sediment' }
  },
  {
    id: 'f2', name: 'CarbonMax Activated Carbon Block', category: 'filter',
    description: 'Activated carbon block filter for chlorine, taste, and odor removal.',
    price: 449, dealerPrice: 280,
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    stock: 250, rating: 4.4,
    specifications: { 'Size': '10 inch', 'Type': 'Carbon Block', 'Life': '6-12 months', 'Removes': 'Chlorine, Odor' }
  },
  {
    id: 'f3', name: 'UF Hollow Fiber Membrane', category: 'filter',
    description: 'Ultra-filtration hollow fiber membrane for bacteria and cyst removal.',
    price: 799, dealerPrice: 500,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-626e9590b81b?w=400',
    stock: 180, rating: 4.5,
    specifications: { 'Pore Size': '0.01 micron', 'Type': 'UF Membrane', 'Life': '12-18 months', 'Flow': '1.5 L/min' }
  },
  {
    id: 'f4', name: 'RO Membrane 75 GPD', category: 'filter',
    description: 'Replacement RO membrane 75 GPD. Compatible with most home RO systems.',
    price: 1299, dealerPrice: 850,
    imageUrl: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400',
    stock: 120, rating: 4.6,
    specifications: { 'Capacity': '75 GPD', 'Type': 'RO Membrane', 'Life': '12-24 months', 'TDS Rejection': '95%+' }
  },
  {
    id: 'f5', name: 'RO Membrane 100 GPD', category: 'filter',
    description: 'High-flow 100 GPD RO membrane for faster purification.',
    price: 1599, dealerPrice: 1050,
    imageUrl: 'https://images.unsplash.com/photo-1562016600-ece13e8ba570?w=400',
    stock: 90, rating: 4.7,
    specifications: { 'Capacity': '100 GPD', 'Type': 'RO Membrane', 'Life': '12-24 months', 'TDS Rejection': '97%+' }
  },
  {
    id: 'f6', name: 'Mineral Cartridge Post-Filter', category: 'filter',
    description: 'Adds essential minerals back to RO purified water for better taste and health.',
    price: 599, dealerPrice: 380,
    imageUrl: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400',
    stock: 200, rating: 4.2,
    specifications: { 'Type': 'Mineral Post-Filter', 'Minerals': 'Ca, Mg, K', 'Life': '6-12 months', 'pH': '7.5-8.5' }
  },
  {
    id: 'f7', name: 'Alkaline Filter Cartridge', category: 'filter',
    description: 'Alkaline filter that raises water pH to 8.5+ and adds antioxidants.',
    price: 899, dealerPrice: 600,
    imageUrl: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400',
    stock: 150, rating: 4.3,
    specifications: { 'Type': 'Alkaline', 'pH Output': '8.5-9.5', 'Life': '6-12 months', 'ORP': '-200 to -400 mV' }
  },
  {
    id: 'f8', name: 'Whole House Sediment Filter 20"', category: 'filter',
    description: '20-inch jumbo sediment filter for whole house water filtration systems.',
    price: 699, dealerPrice: 450,
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    stock: 80, rating: 4.4,
    specifications: { 'Size': '20 inch', 'Micron': '5 micron', 'Flow': '10 L/min', 'Life': '3-6 months' }
  },
  {
    id: 'f9', name: 'Inline Carbon Post-Filter', category: 'filter',
    description: 'Inline granular activated carbon filter for final polishing of purified water.',
    price: 349, dealerPrice: 220,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-626e9590b81b?w=400',
    stock: 220, rating: 4.1,
    specifications: { 'Type': 'GAC Inline', 'Connection': '1/4 inch', 'Life': '6-12 months', 'Size': '10 inch' }
  },
  {
    id: 'f10', name: 'UV Lamp 11W Replacement', category: 'filter',
    description: '11W UV lamp for water purifiers. Compatible with most UV and RO+UV systems.',
    price: 499, dealerPrice: 320,
    imageUrl: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400',
    stock: 160, rating: 4.3,
    specifications: { 'Wattage': '11W', 'Type': 'UV-C Lamp', 'Life': '8000 hours', 'Wavelength': '254 nm' }
  },

  // === SPARE PARTS (12) ===
  {
    id: 's1', name: 'RO Membrane Housing', category: 'spare',
    description: 'Universal RO membrane housing for 1812/2012 membranes. Food-grade plastic.',
    price: 349, dealerPrice: 200,
    imageUrl: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400',
    stock: 200, rating: 4.2,
    specifications: { 'Size': '1812/2012', 'Material': 'Food-Grade Plastic', 'Connection': '1/4 inch', 'Warranty': '3 Months' }
  },
  {
    id: 's2', name: 'Solenoid Valve 24V', category: 'spare',
    description: 'Replacement solenoid valve for RO systems. Auto shut-off when tank is full.',
    price: 249, dealerPrice: 150,
    imageUrl: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400',
    stock: 180, rating: 4.1,
    specifications: { 'Voltage': '24V DC', 'Type': 'Normally Closed', 'Connection': '1/4 inch', 'Warranty': '3 Months' }
  },
  {
    id: 's3', name: 'Float Valve Assembly', category: 'spare',
    description: 'Float valve for automatic water level control in purifier storage tanks.',
    price: 149, dealerPrice: 80,
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    stock: 300, rating: 4.0,
    specifications: { 'Type': 'Float Valve', 'Material': 'SS + Plastic', 'Connection': '1/4 inch', 'Warranty': '3 Months' }
  },
  {
    id: 's4', name: 'SMPS Adapter 24V 2.5A', category: 'spare',
    description: 'Universal SMPS power adapter for RO water purifiers. 24V DC output.',
    price: 399, dealerPrice: 250,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-626e9590b81b?w=400',
    stock: 150, rating: 4.3,
    specifications: { 'Input': '100-240V AC', 'Output': '24V DC 2.5A', 'Type': 'SMPS', 'Warranty': '6 Months' }
  },
  {
    id: 's5', name: 'RO Tap / Faucet Chrome', category: 'spare',
    description: 'Chrome-plated RO tap with ceramic disc valve. Fits standard 1/4" tubing.',
    price: 199, dealerPrice: 110,
    imageUrl: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400',
    stock: 250, rating: 4.4,
    specifications: { 'Material': 'Brass Chrome', 'Connection': '1/4 inch', 'Type': 'Ceramic Disc', 'Warranty': '6 Months' }
  },
  {
    id: 's6', name: '1/4" Tubing 10m Roll', category: 'spare',
    description: 'Food-grade 1/4 inch PE tubing for RO water purifiers. 10 meter roll.',
    price: 149, dealerPrice: 80,
    imageUrl: 'https://images.unsplash.com/photo-1562016600-ece13e8ba570?w=400',
    stock: 400, rating: 4.0,
    specifications: { 'Size': '1/4 inch', 'Length': '10 meters', 'Material': 'PE Food Grade', 'Color': 'White' }
  },
  {
    id: 's7', name: 'Filter Housing 10" (Set of 3)', category: 'spare',
    description: 'Set of 3 standard 10-inch filter housings with wrench and bracket.',
    price: 599, dealerPrice: 380,
    imageUrl: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400',
    stock: 120, rating: 4.3,
    specifications: { 'Size': '10 inch Standard', 'Quantity': '3 Housings', 'Includes': 'Wrench + Bracket', 'Warranty': '6 Months' }
  },
  {
    id: 's8', name: 'TDS Meter Digital', category: 'spare',
    description: 'Digital TDS meter for testing water quality. Measures 0-9999 ppm.',
    price: 199, dealerPrice: 110,
    imageUrl: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400',
    stock: 300, rating: 4.2,
    specifications: { 'Range': '0-9999 ppm', 'Battery': 'LR44 (included)', 'Accuracy': '+/- 2%', 'Display': 'LCD' }
  },
  {
    id: 's9', name: 'Push-Fit Connector Set (10 pcs)', category: 'spare',
    description: 'Assorted push-fit quick connectors for 1/4" RO tubing. Elbow, tee, straight.',
    price: 249, dealerPrice: 140,
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    stock: 350, rating: 4.1,
    specifications: { 'Quantity': '10 pieces', 'Types': 'Elbow/Tee/Straight/Y', 'Size': '1/4 inch', 'Material': 'POM' }
  },
  {
    id: 's10', name: 'Drain Clamp Saddle Valve', category: 'spare',
    description: 'Self-piercing drain clamp for RO waste water connection to drain pipe.',
    price: 99, dealerPrice: 50,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-626e9590b81b?w=400',
    stock: 400, rating: 3.9,
    specifications: { 'Type': 'Self-Piercing', 'Fits': '1.5" Drain Pipe', 'Connection': '1/4 inch', 'Material': 'ABS Plastic' }
  },
  {
    id: 's11', name: 'UV Quartz Sleeve', category: 'spare',
    description: 'Replacement quartz sleeve for UV water purifiers. Protects UV lamp from water.',
    price: 299, dealerPrice: 180,
    imageUrl: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400',
    stock: 130, rating: 4.2,
    specifications: { 'Material': 'Quartz Glass', 'Length': '290mm', 'Diameter': '23mm', 'Fits': 'Most UV Systems' }
  },
  {
    id: 's12', name: 'Complete RO Service Kit', category: 'spare',
    description: 'All-in-one service kit: 3 filters, membrane, all O-rings, Teflon tape, and manual.',
    price: 1999, dealerPrice: 1300,
    imageUrl: 'https://images.unsplash.com/photo-1562016600-ece13e8ba570?w=400',
    stock: 60, rating: 4.7,
    specifications: { 'Includes': 'Sediment+Carbon+UF+RO Membrane', 'Extras': 'O-rings, Teflon, Manual', 'Life': '12 months', 'Warranty': 'N/A' }
  },
];

export const seedProducts = async () => {
  const { collection, doc, setDoc } = await import('firebase/firestore');
  const { db } = await import('../services/firebase');

  for (const product of products) {
    await setDoc(doc(db, 'products', product.id), product);
  }
  console.log('Seeded', products.length, 'products');
};
