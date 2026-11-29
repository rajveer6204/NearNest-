# 🏡 NearNest Web & Mobile Ecosystem

> **Need It. Get It Nearby.**  
> Hyperlocal Neighborhood Shopping Marketplace connecting residents with independent local shops within a **5 KM radius**.

---

## 🌐 Live Website

**Visit NearNest Website:** https://nearnest-website.vercel.app/

Explore the NearNest web experience and discover the project.

## 🔗 How the Website and Mobile APK are Connected

Both the **NearNest Android Application** (`mobile-app/NearNest--main`) and this **NearNest Web Portal** share the **identical Google Firebase backend** (`nearnest-e14be`):

```
                     ┌───────────────────────────────────┐
                     │         Google Firebase           │
                     │      Project: nearnest-e14be      │
                     └─────────────────┬─────────────────┘
                                       │
                ┌──────────────────────┴──────────────────────┐
                ▼                                             ▼
  ┌───────────────────────────┐                 ┌───────────────────────────┐
  │     Android Mobile App    │                 │      NearNest Web App     │
  │    (Kotlin / Compose)     │                 │   (React / TypeScript)    │
  │                           │                 │                           │
  │ • Real-time order alerts  │                 │ • Customer discovery      │
  │ • GPS 5 KM radius filter  │ ◄─ REAL-TIME ─► │ • Seller control portal   │
  │ • Seller shop management  │    DATABASE     │ • Admin approval portal   │
  │ • google-services.json    │      SYNC       │ • Shared Firebase SDK     │
  └───────────────────────────┘                 └───────────────────────────┘
```

### Shared Firestore Collections

| Collection | Description | Shared Across Web & APK |
|---|---|:---:|
| `users` | Customer profiles (UID, name, phone, address, role) | ✅ Yes |
| `sellers` | Seller registration & verification status (`PENDING` / `APPROVED`) | ✅ Yes |
| `shops` | Verified shops (Shop ID, owner UID, categories, coordinates, open/closed) | ✅ Yes |
| `products` | Product listings (pricing, unit, stock quantity, availability) | ✅ Yes |
| `orders` | Customer orders & status transitions (`PENDING` ➔ `CONFIRMED` ➔ `PREPARING` ➔ `READY` ➔ `DELIVERED`) | ✅ Yes |
| `sellerApplications` | Seller onboarding reviews & approval IDs (`NN-TEST-XXXX`) | ✅ Yes |

---

## 🌟 Key Features of the NearNest Web Application

1. **Customer Discovery & Ordering**:
   - Automatic GPS location detection or manual sector selection.
   - Strict **5 KM radius** filtering using the Haversine formula (matching the Android app).
   - Category filtering (Grocery, Bakery & Dairy, Fruits & Veggies, Stationery, Pharmacy, etc.).
   - Full shopping cart with persistent storage, item steppers, and free neighborhood delivery calculations.
   - Interactive checkout supporting **Cash on Delivery (COD)** and **UPI**.
   - Real-time order tracking with animated progress bars.

2. **Seller Portal (`/seller`)**:
   - Store control: Toggle **Store Open / Store Closed** in real-time.
   - Live incoming order queue with one-click status transitions.
   - Inventory manager: Add new products, update prices, adjust stock, and toggle product availability.
   - Real-time revenue and active order metrics.

3. **Admin Control Center (`/admin`)**:
   - Review pending seller applications (Approve / Reject with reason).
   - Manage approved shops and verify addresses.
   - User account status manager (Active / Suspended).
   - **One-Click Firebase Seeder**: Instantly populate the Cloud Firestore database with real sample shops and products so both the Web portal and the Android APK have immediate test data!

4. **Android APK Download Page (`/download-app`)**:
   - Dedicated landing page with direct APK download button.
   - QR code for scanning on mobile phones.
   - Step-by-step installation instructions for Android devices.

---

## 🚀 Running the Web Application

### Prerequisites
- Node.js (v18+ or v22+)
- npm

### 1. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build for Production
```bash
npm run build
```

---

## 📱 Building the Android APK

The source code for the Android APK is located in:
`mobile-app/NearNest--main/`

To build the APK:
1. Open the `mobile-app/NearNest--main` folder in **Android Studio**.
2. Or build from command line:
   ```bash
   cd mobile-app/NearNest--main
   ./gradlew assembleDebug
   ```
3. The generated APK will be at:
   `mobile-app/NearNest--main/app/build/outputs/apk/debug/app-debug.apk`
