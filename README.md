# AquaPure - E-Commerce Water Purifier App

**Califnco Software Developer (Fresher) — Round 1 Technical Assignment**

A full-stack e-commerce platform for water purifiers with three user roles (Customer, Dealer, Admin), real-time order sync, AI-powered social media automation, and WhatsApp Status integration.

## Live Links

- **Admin Panel:** [califnco-water-purifier-three.vercel.app](https://califnco-water-purifier-three.vercel.app)
- **GitHub Repo:** [github.com/igchaitanyasai/califnco-water-purifier](https://github.com/igchaitanyasai/califnco-water-purifier)

## Tech Stack

| Component | Technology |
|---|---|
| Mobile App | React Native + Expo SDK 58 (TypeScript) |
| Admin Panel | React + Vite (TypeScript) |
| Database | Firebase Firestore (real-time sync) |
| Authentication | Firebase Auth (Email/Password) |
| Payments | Razorpay Test Mode |
| AI Automation | n8n (Docker, self-hosted) |
| AI Image Generation | Hugging Face Inference API (Stable Diffusion XL) |
| AI Caption Generation | Groq API (Llama 3.3 70B) |
| Instagram Posting | Meta Graph API |
| WhatsApp Status | WAHA (Docker) |
| Image Hosting | Cloudinary |
| Deployment | Vercel (Admin Panel), EAS Build (APK) |

## Features

### Mobile App — Customer Role
- Browse 53+ products across 5 categories (RO purifiers, UV purifiers, water dispensers, pumps, filters, spare parts)
- Product search and category filtering
- Product detail view with specifications
- Shopping cart with quantity management
- Checkout with address form
- Real-time order tracking with status updates
- Service booking (installation, repair, maintenance)
- Dark mode toggle with persistence
- Profile management

### Mobile App — Dealer Role
- Wholesale pricing with savings percentage display
- Bulk ordering capability
- Order history with stats
- Approval workflow (pending until admin approves)

### Admin Panel (Web — Deployed on Vercel)
- Real-time dashboard: order count, revenue, pending dealers, active service requests
- Order management: view, update status (placed → confirmed → shipped → delivered → cancelled)
- Dealer management: approve/reject dealer registrations
- Service desk: view and manage service bookings
- Real-time Firestore sync — orders appear instantly without page refresh

### AI Automation (n8n + Docker)
- Automated daily Instagram post at 10 AM IST
- AI-generated product images using Stable Diffusion XL (Hugging Face)
- AI-generated captions with hashtags using Llama 3.3 70B (Groq)
- Product data sourced from CSV sheet (30 products for 30 days)
- Image hosting via Cloudinary for public URLs
- Complete n8n workflow with 7 nodes:
  1. Schedule Trigger (daily cron)
  2. Generate Caption (Groq API)
  3. Generate Image (HuggingFace API)
  4. Upload to Cloudinary
  5. Create Instagram Media Container (Meta Graph API)
  6. Publish to Instagram
  7. Post WhatsApp Status (WAHA)

### Bonus Features
- **WhatsApp Status via WAHA** (+10 pts) — automated posting via Docker container
- **App Polish** (+5 pts) — dark mode, smooth navigation, clean UI

## Project Structure

```
califnco-water-purifier/
├── mobile-app/              # React Native + Expo (TypeScript)
│   ├── src/
│   │   ├── screens/         # Auth, Customer, Dealer, Common screens
│   │   ├── components/      # Reusable UI components
│   │   ├── navigation/      # Stack + Tab navigators
│   │   ├── services/        # Firebase configuration
│   │   ├── context/         # Auth, Cart, Theme contexts
│   │   ├── data/            # Product seed data (53 items)
│   │   └── utils/           # Constants, helpers
│   ├── App.tsx              # Root component
│   ├── app.json             # Expo config
│   └── eas.json             # EAS Build config
├── admin-panel/             # React + Vite (TypeScript)
│   ├── src/
│   │   ├── pages/           # Dashboard, Orders, Dealers, ServiceDesk
│   │   ├── components/      # Tables, Modals, Layout
│   │   └── services/        # Firebase config
│   └── vite.config.ts
├── automation/              # AI Automation
│   ├── docker-compose.yml   # n8n + WAHA containers
│   ├── workflows/           # n8n workflow JSON
│   └── product-sheet.csv    # 30 products for daily posts
├── firebase.json            # Firebase config
├── firestore.rules          # Security rules
├── firestore.indexes.json   # Composite indexes
└── README.md
```

## Setup & Installation

### Prerequisites
- Node.js 18+
- Docker Desktop
- Firebase project
- Expo account (for EAS Build)

### 1. Firebase Setup
1. Create project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication → Email/Password provider
3. Create Firestore database
4. Copy Firebase config to `mobile-app/src/services/firebase.ts` and `admin-panel/src/services/firebase.ts`
5. Create an admin user: register via app, then set `role: "admin"` in the Firestore `users` collection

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
cd admin-panel
npx vercel
```

### 4. AI Automation (n8n + WAHA)
```bash
cd automation
docker-compose up -d
```
- Open n8n at `http://localhost:5678`
- Import the workflow from `workflows/daily-instagram-post.json`
- Create HTTP Header Auth credentials for Groq and HuggingFace
- Configure Meta Graph API tokens for Instagram posting
- Scan WhatsApp QR code via WAHA API for Status posting

### 5. Build APK
```bash
cd mobile-app
npx eas build --platform android --profile preview
```

## Firestore Data Model

| Collection | Fields |
|---|---|
| `users` | uid, name, email, phone, role (customer/dealer/admin), dealerStatus, address, createdAt |
| `products` | name, category, description, price, dealerPrice, imageUrl, stock, rating, specifications |
| `orders` | userId, userName, items[], totalAmount, status, shippingAddress, paymentId, createdAt |
| `serviceBookings` | userId, productId, productName, issueType, description, preferredDate, status, createdAt |

## Author

**Chaitanya Sai Bora**
