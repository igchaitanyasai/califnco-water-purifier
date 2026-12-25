# AquaPure - E-Commerce Water Purifier App

Califnco Software Developer Round 1 Technical Assignment

## Tech Stack

| Component | Technology |
|---|---|
| Mobile App | React Native + Expo (TypeScript) |
| Admin Panel | React + Vite (TypeScript) |
| Database | Firebase Firestore |
| Auth | Firebase Authentication |
| Payments | Razorpay Test Mode |
| Maps | OpenStreetMap / Leaflet |
| Push Notifications | Firebase Cloud Messaging |
| Email | EmailJS |
| AI Automation | n8n (Docker) |
| AI Image Gen | Hugging Face (Stable Diffusion XL) |
| AI Captions | Groq (Llama 3.3 70B) |
| Instagram | Meta Graph API |
| WhatsApp Status | WAHA (Docker) |

## Features

### Mobile App (Customer)
- 53+ product catalog across 5 categories (purifiers, dispensers, pumps, filters, spares)
- Product search and category filtering
- Product detail with image zoom/lightbox
- Shopping cart with quantity management
- Checkout with address form and Razorpay test payment
- Real-time order tracking
- Service booking (installation, repair, maintenance)
- Push notifications
- Dark mode toggle
- Referral system with share

### Mobile App (Dealer)
- Wholesale pricing with savings % display
- Bulk ordering
- Order history with stats dashboard
- Approval workflow (pending until admin approves)

### Admin Panel (Vercel)
- Real-time dashboard with order count, revenue, pending dealers, service requests
- Order management with status updates (placed → confirmed → shipped → delivered)
- Dealer approval/rejection
- Service desk with ticket management
- Real-time Firestore sync (orders appear without refresh)

### AI Automation
- Daily Instagram post at 10 AM IST via n8n
- AI-generated product image (Hugging Face Stable Diffusion XL)
- AI-generated caption with hashtags (Groq Llama 3.3)
- Product data from Google Sheets
- Cloudinary image hosting
- WhatsApp Status posting via WAHA (bonus)

## Setup

### Prerequisites
- Node.js 18+
- Docker Desktop
- Expo CLI (`npm install -g expo-cli`)
- Firebase project

### 1. Firebase Setup
1. Create project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication → Email/Password
3. Create Firestore database (test mode)
4. Register Web app → copy config to `admin-panel/src/services/firebase.ts`
5. Register Android app → copy config to `mobile-app/src/services/firebase.ts`
6. Create admin user: register via app, then set `role: "admin"` in Firestore users collection

### 2. Mobile App
```bash
cd mobile-app
npm install
npx expo start
```

### 3. Admin Panel
```bash
cd admin-panel
npm install
npm run dev
```
Deploy to Vercel:
```bash
npm install -g vercel
cd admin-panel
vercel
```

### 4. AI Automation
```bash
cd automation
docker-compose up -d
```
Open n8n at http://localhost:5678, import `workflows/daily-instagram-post.json`, and configure credentials.

### 5. Build APK
```bash
cd mobile-app
npx eas build --platform android --profile preview
```

## Project Structure
```
califnco-water-purifier/
├── mobile-app/          # Expo React Native
├── admin-panel/         # React Vite (Vercel)
├── automation/          # n8n + WAHA Docker
└── README.md
```

## Author
Chaitanya Sai Bora
