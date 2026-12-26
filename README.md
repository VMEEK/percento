# Percento

[![Live Demo](https://shields.io)](https://percento-fgm-2026.web.app)

**Live App:** [https://percento-fgm-2026.web.app](https://percento-fgm-2026.web.app)

**Percento** is an offline-first mobile and progressive web application built with Angular, Ionic, and Capacitor to automate monthly church and Sunday School (Children's Ministry) offering percentage allocations, cash rounding, history tracking, and WhatsApp reporting.

---

## Overview

Calculating monthly offering percentages across multiple ministry levels and resolving awkward decimal or non-coin FCFA figures (e.g., `1,207 Frs` or `2,304.75 Frs`) manually is repetitive and prone to rounding inconsistencies. **Percento** automates the math in one click while working 100% offline.

### Key Features
- **Dual Ministry Calculators:**
  - **Children's Ministry (Sunday School):** Dynamic Sunday entry rows for the selected month and year with instant percentage distribution.
  - **Main Church:** Dedicated percentage breakdown for Pastors, Church Treasurers, and local church finance teams.
- **Smart FCFA Cash Rounding:** Rounds awkward fractional amounts cleanly to practical cash denominations (`25 Frs` steps) with configurable rounding modes.
- **Bilingual Support (English & Français):** Instant switching between English and French across all screens, dates, recipient labels, number formats, and shared reports.
- **Persistent Monthly History:** Saves calculations locally on the device (`@capacitor/preferences`) with filtering, expandable breakdowns, and one-tap **WhatsApp** report sharing (`@capacitor/share`).
- **Offline-Ready & Cross-Platform:**
  - **Android App:** Native Capacitor Android build (`Percento.apk`) with Over-the-Air (OTA) live updates (`@capgo/capacitor-updater`).
  - **iOS & Web PWA:** Installable Progressive Web App (`@angular/pwa`) hosted on Firebase Hosting with full offline Service Worker caching.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Angular (Standalone Components & Signals) |
| **UI Toolkit** | Ionic Framework (`@ionic/angular`) |
| **Native Runtime** | Capacitor (Android) |
| **Offline & PWA** | Angular Service Worker (`@angular/pwa`), Firebase Hosting |
| **OTA Updates** | `@capgo/capacitor-updater` (Self-hosted via Firebase) |
| **Storage & Native APIs** | `@capacitor/preferences`, `@capacitor/share`, `@capacitor/splash-screen` |

---

## Project Structure

    percento/
    ├── android/                  # Native Android Capacitor project
    ├── assets/                   # Source app icon & splash screen assets
    ├── public/                   # PWA manifest, icons, and OTA version.json
    ├── src/
    │   ├── app/
    │   │   ├── interfaces/       # TypeScript interfaces and data models
    │   │   ├── pages/            # Feature views (Children's Ministry, Main Church, History, Settings)
    │   │   ├── services/         # Language, Settings, History, and OTA Update services
    │   │   ├── tabs/             # Bottom tab bar navigation shell and routes
    │   │   └── utils/            # Percentage calculation, rounding, and date helpers
    │   ├── index.html            # PWA & iOS Safari meta tags
    │   └── styles.css            # Global styles and Ionic overrides
    ├── angular.json              # Build, PWA service worker, and production config
    └── capacitor.config.ts       # Capacitor app ID, plugins, and splash settings

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) & **npm**
- **Java JDK 21** & **Android SDK / Platform Tools** (for building the Android APK)
- **Firebase CLI** (`npm install -g firebase-tools`) for PWA and OTA hosting

### Installation

    git clone https://github.com/VMEEK/percento.git
    cd percento
    npm install

### Run Locally in Browser

    npm start

Open `http://localhost:4200` in your browser.

---

## Testing

**Percento** uses **Vitest** and Angular's `TestBed` to verify calculation accuracy and component initialization.

### Run the Test Suite

    ng test

### What Is Tested
- **Percentage Allocation Rules:** Verifies exact distribution across both **Children's Ministry** (`30% / 20% / 15% / 35%`) and **Main Church** (`10% / 10% / 2% / 1% / 1% / 76%`) schedules.
- **25 Frs Cash Rounding Modes:** Validates both *Favor Local Church* (rounding remittances down) and *Favor Remittance* (rounding remittances up) on fractional and non-coin amounts (`1,207 Frs`, `2,304.75 Frs`).
- **Balance Conservation:** Guarantees that the sum of all rounded `netCash` payouts always equals 100% of the collected offering total.
- **Component & Routing Specs:** Verifies standalone component creation, required signal inputs, and Ionic tab routing.

---

## Building & Deployment

### 1. Build Production Web Bundle

    npm run build

Outputs the production bundle (with `sourceMap: false` and `ngsw-worker.js`) to `dist/percento/browser`.

### 2. Build Android APK

    npm run build
    npx cap sync android
    cd android
    ./gradlew assembleDebug

The compiled APK is generated at:

    android/app/build/outputs/apk/debug/app-debug.apk

### 3. Deploy PWA & Publish OTA Live Updates
To update both the **iOS/Web PWA** and push an **Over-the-Air update** to existing Android APK users:
1. Bump `CURRENT_VERSION` in `src/app/services/update.service.ts` and `"version"` in `public/version.json`.
2. Run the release script:

    npm run release:ota

---

## Author

**Mr Venadelle Awanka** — *Software Engineer*
