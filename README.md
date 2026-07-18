# 🌏 ShipFlow — Shipment Tracking Platform

> Premium enterprise-grade China-to-India Import & Shipment Management Platform with real-time 3D tracking.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)
![Three.js](https://img.shields.io/badge/Three.js-3D-black?logo=three.js)
![Dexie.js](https://img.shields.io/badge/Dexie.js-IndexedDB-orange)
![License](https://img.shields.io/badge/License-Private-red)

---

## ✨ Features

- **3D Live Tracking** — Interactive globe with React Three Fiber showing animated shipment routes from China to India
- **16-Stage Shipment Lifecycle** — Complete tracking from Order Created → Delivered with GPS coordinates
- **10 User Roles** — Super Admin, Admin, China Supplier, China Warehouse, Shipping Agent, Customs, India Warehouse, Sales, Delivery, Customer
- **Role-Based Dashboards** — Personalized dashboards per role with relevant KPIs
- **Glassmorphism UI** — Premium design system with dark/light mode support
- **Analytics Dashboard** — Revenue trends, shipping methods, supplier performance radar, customer revenue charts
- **Document Center** — Manage invoices, BOL, customs docs, QC reports
- **Support Tickets** — Customer issue tracking with threaded messages
- **Notification Center** — Multi-type notifications with read/unread management
- **Audit Logs** — Complete system activity trail for security & compliance
- **Comprehensive Seed Data** — 12 users, 6 customers, 8 products, 6 shipments, 60+ tracking updates

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open `http://localhost:3000` and login with any demo user from the login screen.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite 6 |
| 3D Graphics | Three.js + React Three Fiber + Drei |
| Database | Dexie.js (IndexedDB) |
| Charts | Recharts |
| Icons | Lucide React |
| Routing | React Router v7 |
| Styling | Vanilla CSS with CSS Variables (Glassmorphism) |
| Animations | CSS Animations + Framer Motion |
| Date | date-fns |
| Toasts | React Hot Toast |
| PDF | jsPDF + html2canvas |
| Export | xlsx |

---

## 📂 Project Structure

```
src/
├── components/
│   ├── layout/          # MainLayout, Sidebar, Header
│   └── ui/              # StatCard, Badge, Modal, DataTable, Skeleton
├── config/              # constants, roles, menu
├── context/             # Auth, Theme, App contexts
├── database/            # Dexie.js schema + seed data
└── pages/
    ├── analytics/       # Analytics dashboard with charts
    ├── audit/           # Audit log viewer
    ├── auth/            # Login page
    ├── customers/       # Customer management
    ├── dashboard/       # Role-based dashboards
    ├── documents/       # Document center
    ├── notifications/   # Notification center
    ├── orders/          # Order management
    ├── products/        # Product catalog
    ├── reports/         # Business reports
    ├── settings/        # Platform settings
    ├── shipments/       # Shipment list + 3D tracking
    ├── suppliers/       # Supplier management
    ├── support/         # Support tickets
    ├── users/           # User management
    └── warehouses/      # Warehouse operations
```

---

## 👥 Demo Users

| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@shipflow.com | admin123 |
| Admin | ops@shipflow.com | admin123 |
| Customer | rajesh@techimports.in | cust123 |
| Sales | priya@shipflow.com | sales123 |

*All demo credentials are available on the login screen.*

---

## 📄 License

Private — VistaraTech © 2026
