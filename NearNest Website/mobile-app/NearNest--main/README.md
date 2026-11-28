Completely redesign and rewrite the existing README.md file of my Android project NearNest.

I want a modern, premium, visually attractive and professional GitHub README. It should look like a real startup-level Android project README, not a basic college project description.

IMPORTANT:
- Only modify README.md.
- Do not change Kotlin files.
- Do not change Gradle files.
- Do not change AndroidManifest.xml.
- Do not modify any other file.
- Replace the entire existing README.md.
- Use clean GitHub Markdown.
- Make it visually impressive but not excessively long.
- Do not falsely claim unfinished features are completed.

Use the following README content:

---

<div align="center">

# 🏡 NearNest

### Need It. Get It Nearby.

**Your neighborhood. Your shops. Your convenience.**

A neighborhood marketplace designed to connect people with nearby independent shops within a 5 KM radius.

<br/>

![Platform](https://img.shields.io/badge/Platform-Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)
![Language](https://img.shields.io/badge/Language-Kotlin-7F52FF?style=for-the-badge&logo=kotlin&logoColor=white)
![UI](https://img.shields.io/badge/UI-Jetpack%20Compose-4285F4?style=for-the-badge&logo=jetpackcompose&logoColor=white)
![Backend](https://img.shields.io/badge/Backend-Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Status](https://img.shields.io/badge/Status-In%20Development-orange?style=for-the-badge)

</div>

---

## 🌟 What is NearNest?

NearNest is a local shopping marketplace that brings neighborhood shops closer to customers through a single Android application.

Instead of searching across multiple platforms or depending entirely on large retailers, NearNest is designed to help people discover nearby independent shops, explore products and access everyday essentials from their neighborhood.

NearNest aims to empower local shop owners by giving them a digital platform to manage their shops, products, inventory and customer orders.

<blockquote>
<strong>Small shops. Nearby convenience. A connected neighborhood.</strong>
</blockquote>

---

## 💡 The Idea

Many local shops offer everyday essentials but lack a simple digital platform to showcase their products and reach nearby customers.

NearNest aims to bridge this gap.

| <div align="center">🛍️</div> | <div align="center">📍</div> | <div align="center">🏪</div> |
|---|---|---|
| **Discover** | **Explore Nearby** | **Support Local** |
| Browse products and categories | Find shops within a 5 KM radius | Help neighborhood businesses grow |

---

## 👥 Designed for Three Roles

### 🛒 Customer

Discover local shops and access neighborhood essentials.

- Browse nearby shops.
- Explore categories and products.
- Search for products.
- View shop and product details.
- Add items to a cart.
- Checkout.
- Manage orders.
- Manage profile and addresses.

### 🏪 Seller

Bring local businesses into the digital marketplace.

- Seller registration.
- Shop registration.
- Seller approval workflow.
- Manage shop details.
- Add and update products.
- Manage stock and inventory.
- Manage customer orders.
- View dashboard and sales information.

### 🛡️ Admin

Manage and maintain the marketplace.

- Seller application review.
- Approve or reject sellers.
- Manage users.
- Manage shops.
- Review marketplace operations.
- Administrative management.

---

## ✨ Features & Development Modules

| Module | Description |
|---|---|
| Authentication | Customer and Seller registration and login |
| Nearby Discovery | Find nearby local shops |
| Location | Shop discovery designed around a 5 KM radius |
| Categories | Browse different types of local businesses |
| Product Discovery | Search and explore products |
| Shop Details | Explore local shop profiles |
| Product Details | Product information and pricing UI |
| Cart | Shopping cart functionality |
| Checkout | Order checkout workflow |
| Customer Orders | Customer order history |
| Seller Dashboard | Seller management interface |
| Inventory | Product and stock management |
| Seller Orders | Seller order workflow |
| Admin | Seller and marketplace administration |
| Notifications | Firebase notification integration |
| Security | Backend authorization and access control |

<sub>Features may be under development, integrated partially or awaiting verification.</sub>

---

## 🧭 How NearNest is Designed to Work

```mermaid
flowchart TD
    A[Open NearNest] --> B[Customer or Seller]
    B --> C[Authentication]
    C --> D{User Role}
    D -->|Customer| E[Discover Nearby Shops]
    E --> F[Browse Products]
    F --> G[Cart and Checkout]
    G --> H[Order Management]
    D -->|Seller| I[Seller Dashboard]
    I --> J[Manage Shop and Products]
    J --> K[Inventory and Orders]
    D -->|Admin| L[Admin Dashboard]
    L --> M[Seller and Marketplace Management]
```

---

## 📍 Nearby Shopping

NearNest is designed around local discovery.

The goal is to help customers find independent shops within a **5 KM radius** and explore nearby products and everyday essentials.

### Planned Categories

- 🛒 Grocery
- 🍎 Fruits & Vegetables
- 🥛 Dairy & Bakery
- 🥤 Food & Beverages
- 📚 Stationery & Books
- 🔧 Hardware & Tools
- 📱 Electronics
- 👕 Clothing
- 💄 Beauty
- 🏠 Home & Kitchen
- 💊 Pharmacy
- 🏪 Other Local Shops

---

## ⚙️ Technology Stack

<div align="center">

| Technology | Role |
|---|---|
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" width="22"/> Kotlin | Primary Android language |
| Android Studio | Development environment |
| Jetpack Compose | Modern UI framework |
| Material 3 | Design system |
| Navigation Compose | Navigation |
| MVVM | Architecture |
| ViewModel | UI state and lifecycle management |
| StateFlow | Reactive state |
| Coroutines | Asynchronous programming |
| Firebase Authentication | Authentication |
| Cloud Firestore | Cloud database |
| Firebase Storage | Storage |
| Firebase Cloud Messaging | Notifications |
| Firebase Cloud Functions | Server-side operations |
| Firebase Security Rules | Access control |

</div>

<sub>Firebase integrations are being implemented and verified progressively.</sub>

---

## 🏗️ Architecture Overview

NearNest is being developed using a modular approach with Kotlin, Jetpack Compose and MVVM architecture.

```mermaid
flowchart LR
    A[Jetpack Compose UI] --> B[ViewModel]
    B --> C[Repository Layer]
    C --> D[Firebase Services]

    D --> E[Authentication]
    D --> F[Cloud Firestore]
    D --> G[Storage]
    D --> H[Cloud Functions]
    D --> I[Cloud Messaging]
```

### Architecture Goals

- Separation of UI and data logic.
- Maintainable application structure.
- Reactive UI state.
- Scalable backend integration.
- Secure data access.
- Reusable components.
- Future Android and Web integration.

---

## 🔐 Security Principles

Security is an important part of the NearNest development process.

The planned security approach includes:

- Authentication-based access.
- Customer data protection.
- Seller ownership verification.
- Seller approval controls.
- Secure admin authorization.
- Firestore Security Rules.
- Server-side order validation.
- Price and stock validation.
- Secure order status management.
- Protected backend operations.

<sub>These security principles represent the design goals. Security implementation and verification are ongoing.</sub>

---

## 📊 Project Progress

NearNest development is being completed incrementally.

| Phase | Development Area | Status |
|---|---|---|
| 01 | Android Project Setup | Completed |
| 02 | Splash Screen | Developed |
| 03 | Customer & Seller Selection | Developed |
| 04 | Login UI | Developed |
| 05 | Customer Registration UI | Developed |
| 06 | Seller Registration UI | Developed |
| 07 | Customer Home UI | Developed |
| 08 | Nearby Shops UI | Developed |
| 09 | Categories & Search UI | Developed |
| 10 | Shop Details UI | Developed |
| 11 | Product Details UI | Developed |
| 12 | Cart UI | Developed / Review |
| 13 | Checkout UI | Developed / Review |
| 14 | Customer Orders & Profile | Developed / Review |
| 15 | Seller Dashboard | Developed / Review |
| 16 | Seller Products & Inventory | Developed / Review |
| 17 | Seller Order Management | Developed / Review |
| 18 | Seller Profile & Approval | Developed / Review |
| 19 | Admin UI | Developed / Review |
| 20 | UI Review & Polish | Review |
| 21 | Backend Architecture | Completed / Planned Verification |
| 22 | Firebase Setup | Configured / Verify |
| 23 | Authentication | Integration / Verify |
| 24 | Firestore Foundation | Integration / Verify |
| 25 | Location Integration | Integration / Verify |
| 26 | Products & Inventory | Integration / Verify |
| 27 | Order Integration | Integration / Verify |
| 28 | Notifications | Integration / Verify |
| 29 | Security & Testing | Pending Verification |
| 30 | APK Build & Installation | Pending Verification |

<sub>Development labels are indicative and will be updated after actual implementation and testing.</sub>

---

## 🚀 Roadmap

- [x] Android project foundation.
- [x] Initial UI development roadmap.
- [x] Firebase project creation.
- [ ] Verify authentication integration.
- [ ] Verify Firestore integration.
- [ ] Complete location integration.
- [ ] Complete product and inventory integration.
- [ ] Complete order backend integration.
- [ ] Complete notification integration.
- [ ] Security audit.
- [ ] Integration testing.
- [ ] Debug APK generation.
- [ ] Real-device testing.
- [ ] Future website development.

---

## 📱 Android Application

NearNest is being developed as a native Android application.

| Property | Value |
|---|---|
| Application | NearNest |
| Package Name | `com.nearnest.app` |
| Platform | Android |
| Language | Kotlin |
| UI | Jetpack Compose |
| Architecture | MVVM |
| Backend | Firebase |

---

## 📦 Installation

The application is currently under development.

### Development Setup

1. Install Android Studio.
2. Clone or download the repository.
3. Open the project in Android Studio.
4. Wait for Gradle sync.
5. Configure Firebase if required.
6. Run the application on an Android emulator or physical device.

<sub>Installation instructions may change as the project evolves. The repository may not yet contain a production-ready APK.</sub>

---

## 🔮 Future Vision

NearNest aims to evolve into a connected neighborhood marketplace.

Future possibilities include:

- More local businesses.
- Improved location-based discovery.
- Secure real-time order processing.
- Real-time inventory updates.
- Push notifications.
- Better seller tools.
- Improved marketplace search.
- Android APK distribution.
- Future web application.
- Scalable backend architecture.

---

## 👨‍💻 Development

NearNest is developed through a progressive, phase-based development process.

The project focuses on:

- Modern Android development.
- Beginner-friendly implementation.
- Clean UI.
- Maintainable code.
- Backend integration.
- Security.
- Testing.
- Future scalability.

---

## 📌 Disclaimer

NearNest is an actively developing project.

The features and modules described in this README represent the application's design, roadmap and development work. Not every feature is guaranteed to be implemented, fully connected or verified at this stage.

---

<div align="center">

### 🏡 NearNest

**Need It. Get It Nearby.**

*Supporting local shops, one neighborhood at a time.*

</div>

---

Now save the above content as the complete README.md.

Do not modify any other file.

After updating, confirm completion and stop.

