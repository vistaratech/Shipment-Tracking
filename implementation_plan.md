# 🌏 ShipFlow — China-to-India Import & Shipment Management Platform

> A premium enterprise-grade SaaS logistics platform for managing cross-border imports from China to India, with Apple-quality 3D tracking, multi-role dashboards, and real-time shipment visibility.

**Project Location**: `c:\Users\yoges\Desktop\Shipment Tracking`
**Separate Product** — Not related to the SM Mobiles ERP.

---

## Table of Contents

1. [Business Requirements Document (BRD)](#1-business-requirements-document)
2. [Product Requirements Document (PRD)](#2-product-requirements-document)
3. [System Design Document (SDD)](#3-system-design-document)
4. [Database Design](#4-database-design)
5. [API Documentation](#5-api-documentation)
6. [UI/UX Specification](#6-uiux-specification)
7. [User Flows](#7-user-flows)
8. [Folder Structure](#8-folder-structure)
9. [Development Roadmap & Sprints](#9-development-roadmap--sprints)
10. [Feature Checklist](#10-feature-checklist)
11. [Verification Plan](#11-verification-plan)

---

# 1. Business Requirements Document

## 1.1 Business Overview

ShipFlow enables Indian businesses to import products from China through a managed platform. The company acts as an intermediary — procuring goods from Chinese suppliers, managing quality inspection, warehousing, international shipping, customs clearance, and last-mile delivery to Indian customers.

## 1.2 Business Objectives

| # | Objective | KPI |
|---|-----------|-----|
| 1 | Centralize all import operations | 100% digital workflow |
| 2 | Real-time shipment visibility for all stakeholders | < 5 min update latency |
| 3 | Reduce delivery delays | < 10% delayed shipments |
| 4 | Multi-role collaboration across China & India teams | 10 distinct role dashboards |
| 5 | Document management & compliance | 100% audit trail |
| 6 | Customer self-service portal | 80% reduction in status inquiry calls |
| 7 | AI-powered ETA predictions | > 90% accuracy |

## 1.3 Stakeholders

| Stakeholder | Interest |
|-------------|----------|
| Business Owner (Super Admin) | Full visibility, revenue, profitability |
| Operations Manager (Admin) | Workflow management, team coordination |
| China Suppliers | Order confirmations, payment tracking |
| China Warehouse Staff | Inventory receipt, quality checks, packing |
| Shipping Agents | Container booking, port coordination |
| Customs Team | Documentation, clearance tracking |
| India Warehouse Staff | Inbound inventory, dispatch coordination |
| Sales Team | Customer orders, quotes, relationship mgmt |
| Delivery Team | Last-mile delivery, proof of delivery |
| Customers | Order tracking, documents, payments |

## 1.4 Revenue Model

- Import service margin (% of product cost)
- Shipping & logistics fee
- Customs clearance service fee
- Warehousing charges
- Express delivery premium

---

# 2. Product Requirements Document

## 2.1 User Roles & Permissions Matrix

### Role Definitions

| Role | Code | Scope |
|------|------|-------|
| Super Admin | `SUPER_ADMIN` | Everything — platform configuration, billing, all data |
| Admin | `ADMIN` | Operations management, all shipments, all users except Super Admin |
| China Supplier | `CN_SUPPLIER` | Own orders, confirmations, invoices |
| China Warehouse Staff | `CN_WAREHOUSE` | Inbound goods, QC, packing, outbound |
| Shipping Agent | `SHIPPING_AGENT` | Container assignments, port ops, transit tracking |
| Customs Team | `CUSTOMS` | Customs documents, clearance status |
| India Warehouse Staff | `IN_WAREHOUSE` | Inbound containers, inventory, dispatch |
| Sales Team | `SALES` | Customer management, order creation, quotes |
| Delivery Team | `DELIVERY` | Delivery assignments, POD, route mgmt |
| Customer | `CUSTOMER` | Own orders, tracking, documents, payments |

### Permission Matrix (CRUD per Module)

| Module | SuperAdmin | Admin | CN_Supplier | CN_Warehouse | ShippingAgent | Customs | IN_Warehouse | Sales | Delivery | Customer |
|--------|-----------|-------|-------------|-------------|--------------|---------|-------------|-------|----------|----------|
| Dashboard | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own |
| Orders | CRUD | CRUD | R own | R assigned | R assigned | R assigned | R assigned | CRU | R assigned | CR own |
| Shipments | CRUD | CRUD | R own | RU assigned | RU assigned | RU assigned | RU assigned | R | RU assigned | R own |
| Tracking Updates | CRUD | CRUD | CU own stage | CU own stage | CU own stage | CU own stage | CU own stage | R | CU own stage | R own |
| Products | CRUD | CRUD | RU own | R | — | — | R | CRU | — | R own |
| Customers | CRUD | CRUD | — | — | — | — | — | CRUD | R assigned | R own |
| Suppliers | CRUD | CRUD | R own | R | — | — | — | R | — | — |
| Documents | CRUD | CRUD | CRU own | CRU assigned | CRU assigned | CRU assigned | CRU assigned | CRU | CRU assigned | R own |
| Invoices | CRUD | CRUD | R own | — | — | — | — | CRU | — | R own |
| Users | CRUD | CRU | — | — | — | — | — | — | — | — |
| Reports | Full | Full | Own | Own | Own | Own | Own | Team | Own | Own |
| Analytics | Full | Full | — | — | — | — | — | Limited | — | — |
| Settings | Full | Limited | Profile | Profile | Profile | Profile | Profile | Profile | Profile | Profile |
| Audit Logs | Full | Read | — | — | — | — | — | — | — | — |
| Notifications | Full | Full | Own | Own | Own | Own | Own | Own | Own | Own |

## 2.2 Shipment Lifecycle — 16 Stages

```
┌──────────────────────────────────────────────────────────────────┐
│  ORDER_CREATED → SUPPLIER_CONFIRMED → PRODUCT_PURCHASED →       │
│  QUALITY_INSPECTION → PACKED → WAREHOUSE_RECEIVED →             │
│  CONTAINER_ASSIGNED → PORT_REACHED → CUSTOMS_CLEARANCE_CN →     │
│  SHIP_DEPARTED → IN_TRANSIT → INDIAN_PORT_ARRIVAL →             │
│  CUSTOMS_CLEARED_IN → WAREHOUSE_ARRIVAL_IN →                    │
│  OUT_FOR_DELIVERY → DELIVERED                                    │
└──────────────────────────────────────────────────────────────────┘
```

### Stage Detail Specification

| # | Stage | Responsible Role | Required Data | Documents | Notifications |
|---|-------|-----------------|---------------|-----------|---------------|
| 1 | Order Created | Sales / Customer | Order details, products, qty, customer info | Proforma Invoice | Customer: email+in-app |
| 2 | Supplier Confirmed | CN_Supplier | Confirmation date, expected production time | Supplier Confirmation | Admin, Sales, Customer |
| 3 | Product Purchased | Admin | Purchase order, payment proof, unit costs | Purchase Order, Payment Receipt | Supplier, Sales |
| 4 | Quality Inspection | CN_Warehouse | QC report, pass/fail, images, defect notes | QC Report, QC Images | Admin, Sales, Customer |
| 5 | Packed | CN_Warehouse | Package dimensions, weight, packing images | Packing List | Admin, Shipping Agent |
| 6 | Warehouse Received | CN_Warehouse | Receipt confirmation, storage location | Warehouse Receipt | Admin, Shipping Agent |
| 7 | Container Assigned | Shipping Agent | Container #, seal #, vessel name, booking # | Bill of Lading (draft) | Admin, Customs |
| 8 | Port Reached | Shipping Agent | Port name, arrival time, GPS | Port Receipt | Admin, Customs |
| 9 | Customs Clearance (CN) | Customs | Export declaration, clearance status | Export Declaration | Admin, Shipping Agent |
| 10 | Ship Departed | Shipping Agent | Departure time, vessel, route, ETA | Bill of Lading (final) | Admin, Customer |
| 11 | In Transit | Shipping Agent | GPS updates, vessel tracking, ETA updates | Transit Report | Customer (daily) |
| 12 | Indian Port Arrival | Shipping Agent | Arrival time, port, berth | Arrival Notice | Admin, Customs, IN_Warehouse |
| 13 | Customs Cleared (IN) | Customs | Import duty, GST, clearance docs | BOE, Duty Receipt, GST docs | Admin, IN_Warehouse |
| 14 | Warehouse Arrival (IN) | IN_Warehouse | Receipt confirmation, inventory update | GRN (Goods Receipt Note) | Admin, Sales, Delivery |
| 15 | Out for Delivery | Delivery | Driver assigned, vehicle, route, ETA | Delivery Challan | Customer, Sales |
| 16 | Delivered | Delivery | POD signature, images, delivery time | POD, Delivery Receipt | Customer, Admin, Sales |

### Per-Stage Data Model

Every tracking update captures:
- `timestamp` — Date + time of the update
- `gps_lat`, `gps_lng` — GPS coordinates
- `status` — Stage enum value
- `sub_status` — Optional granular status (e.g., "Awaiting inspection", "Inspection passed")
- `responsible_staff_id` — Who updated
- `images[]` — Photo evidence array
- `documents[]` — Attached documents array
- `notes` — Free text notes
- `is_customer_visible` — Whether customer can see this update
- `notification_sent` — Boolean + channels used

## 2.3 Module Specifications

### 2.3.1 Customer Portal

| Feature | Description |
|---------|-------------|
| Order History | Paginated list with search, filters by status/date |
| Live Tracking | Interactive 3D globe with animated shipment path |
| Timeline | Vertical timeline with stage icons, dates, notes |
| Documents | View/download invoices, BOL, customs docs, images |
| Invoice Download | PDF generation with company branding |
| Payment History | Payment records, amounts, methods, receipts |
| Notifications | In-app notification center with read/unread |
| Support Chat | Real-time chat with sales team |
| Raise Issue | Ticket system for complaints/queries |
| Profile | Personal info, password change, notification prefs |

### 2.3.2 Admin Panel

| Feature | Description |
|---------|-------------|
| Customer Management | CRUD, search, filters, bulk actions, customer timeline |
| Supplier Management | CRUD, performance scores, order history |
| Product Management | Catalog, categories, pricing, images, stock levels |
| Shipment Management | Create, assign, update stages, bulk operations |
| Warehouse Management | CN + IN warehouses, zones, capacity, inventory |
| Employee Management | All staff, roles, assignments, performance |
| User Roles | Role CRUD, permission matrix editor |
| Reports | Generate, schedule, export (PDF/Excel/CSV) |
| Analytics | Interactive dashboards with drill-down |
| Notification Center | Manage templates, channels, history |
| Audit Logs | Complete action history with filters |
| Settings | Company info, branding, integrations, configs |

### 2.3.3 Analytics Dashboard

| Widget | Data Source | Visualization |
|--------|------------|---------------|
| Active Shipments | Shipments with status != DELIVERED | Animated counter + sparkline |
| Delayed Shipments | Shipments past ETA | Counter with warning color |
| Monthly Imports | Shipments grouped by month | Area chart |
| Revenue | Invoice totals by period | Line chart |
| Profit | Revenue - costs by period | Bar chart |
| Pending Deliveries | Shipments at IN_WAREHOUSE or OUT_FOR_DELIVERY | Counter |
| Customer Growth | New customers by month | Line chart |
| Supplier Performance | On-time rate, defect rate | Radar chart |
| Top Products | By quantity imported | Horizontal bar |
| Shipment Health | Stage distribution | Donut chart |
| Route Performance | Avg transit time by route | Heat map |
| Cost Breakdown | By category (shipping, customs, etc.) | Treemap |

### 2.3.4 Document Management

| Document Type | Generated By | Stage | Format |
|---------------|-------------|-------|--------|
| Proforma Invoice | Sales | Order Created | PDF |
| Purchase Order | Admin | Product Purchased | PDF |
| QC Report | CN_Warehouse | Quality Inspection | PDF + Images |
| Packing List | CN_Warehouse | Packed | PDF |
| Bill of Lading | Shipping Agent | Container Assigned | PDF |
| Export Declaration | Customs | Customs Clearance CN | PDF |
| Bill of Entry | Customs | Customs Cleared IN | PDF |
| GST Documents | Customs | Customs Cleared IN | PDF |
| GRN | IN_Warehouse | Warehouse Arrival | PDF |
| Delivery Challan | Delivery | Out for Delivery | PDF |
| Proof of Delivery | Delivery | Delivered | PDF + Images |
| Commercial Invoice | Admin | Any | PDF |

Features: PDF preview, download, version history, digital signatures, template management.

### 2.3.5 Notification System

| Channel | Use Case | Technology |
|---------|----------|------------|
| Email | All stage updates, documents, reports | Nodemailer / SendGrid |
| SMS | Critical updates (delays, delivery) | Twilio |
| WhatsApp | Customer tracking updates | WhatsApp Business API |
| Push Notification | Real-time alerts | Web Push API |
| In-App | All notifications with read/unread | WebSocket |

Notification Rules Engine:
- Configurable per role, per stage
- Quiet hours support
- Escalation chains
- Template management with variables
- Delivery tracking (sent, delivered, read)

---

# 3. System Design Document

## 3.1 Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                                  │
│  ┌───────────┐  ┌────────────┐  ┌──────────────┐  ┌─────────────┐ │
│  │ Next.js   │  │ React Three│  │ PWA Service  │  │ Responsive  │ │
│  │ App Router│  │ Fiber (3D) │  │ Worker       │  │ Design      │ │
│  └─────┬─────┘  └─────┬──────┘  └──────┬───────┘  └──────┬──────┘ │
└────────┼───────────────┼────────────────┼─────────────────┼────────┘
         │               │                │                 │
         └───────────────┴────────┬───────┴─────────────────┘
                                  │
┌─────────────────────────────────┼───────────────────────────────────┐
│                        API GATEWAY                                   │
│                    (Next.js API Routes)                               │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌────────────────────┐ │
│  │ Auth     │  │ Rate      │  │ Request  │  │ Response           │ │
│  │ Middleware│  │ Limiting  │  │ Validation│  │ Transformation    │ │
│  └──────────┘  └───────────┘  └──────────┘  └────────────────────┘ │
└─────────────────────────────────┼───────────────────────────────────┘
                                  │
┌─────────────────────────────────┼───────────────────────────────────┐
│                      SERVICE LAYER                                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│  │ Auth     │ │ Shipment │ │ Order    │ │ Document │ │ Notif    │ │
│  │ Service  │ │ Service  │ │ Service  │ │ Service  │ │ Service  │ │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘ │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│  │ User     │ │ Warehouse│ │ Customer │ │ Analytics│ │ AI/ML    │ │
│  │ Service  │ │ Service  │ │ Service  │ │ Service  │ │ Service  │ │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘ │
└─────────────────────────────────┼───────────────────────────────────┘
                                  │
┌─────────────────────────────────┼───────────────────────────────────┐
│                      DATA LAYER                                      │
│  ┌──────────────┐  ┌───────────────┐  ┌────────────────────────┐   │
│  │ Dexie.js     │  │ File Storage  │  │ Local Cache            │   │
│  │ (IndexedDB)  │  │ (IndexedDB    │  │ (React Query /         │   │
│  │ — All tables │  │  Blob Store)  │  │  SWR)                  │   │
│  └──────────────┘  └───────────────┘  └────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

> [!IMPORTANT]
> **Architecture Decision**: Since this is a frontend-first delivery (like the existing SM Mobiles ERP), we will use **Vite + React + Dexie.js (IndexedDB)** as the data layer — fully client-side with seed data. This matches the user's existing tech stack pattern and allows immediate deployment without a backend server. The architecture is designed so it can be swapped to a real PostgreSQL + Node.js backend later.

## 3.2 Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Framework** | Vite + React 19 | Matches existing stack, fast HMR |
| **Language** | JavaScript (JSX) | Consistent with SM Mobiles project |
| **Routing** | React Router v7 | Client-side routing |
| **State** | React Context + Hooks | Lightweight, no Redux needed |
| **Database** | Dexie.js (IndexedDB) | Client-side, production-seedable |
| **3D Graphics** | Three.js + React Three Fiber | 3D globe, ship/truck animations |
| **Charts** | Recharts | Already in use, excellent React integration |
| **Icons** | Lucide React | Already in use, 1000+ icons |
| **PDF** | jsPDF + html2canvas | Document generation |
| **Animations** | CSS Animations + Framer Motion | Premium transitions |
| **Toasts** | React Hot Toast | Consistent with existing stack |
| **Date** | date-fns | Already in use |
| **Styling** | Vanilla CSS with CSS Variables | Dark/Light themes, glassmorphism |
| **Export** | xlsx | Excel export |

## 3.3 Security Architecture

| Feature | Implementation |
|---------|---------------|
| Authentication | Email/password with bcrypt-hashed passwords in IndexedDB |
| Session Management | LocalStorage token with role data |
| Role-Based Access | Permission matrix checked at route + component level |
| Route Guards | `<ProtectedRoute>` with role verification |
| Input Validation | Client-side validation on all forms |
| XSS Prevention | React's built-in escaping |
| Audit Logging | All CRUD operations logged with user, timestamp, action |
| 2FA | TOTP-based (simulated for demo) |
| Password Policy | Min 8 chars, uppercase, lowercase, number, special |

---

# 4. Database Design

## 4.1 Entity Relationship Overview

```mermaid
erDiagram
    USERS ||--o{ AUDIT_LOGS : creates
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ TRACKING_UPDATES : creates
    USERS ||--o{ MESSAGES : sends
    
    CUSTOMERS ||--o{ ORDERS : places
    CUSTOMERS ||--o{ SUPPORT_TICKETS : raises
    CUSTOMERS ||--o{ PAYMENTS : makes
    
    SUPPLIERS ||--o{ ORDERS : fulfills
    SUPPLIERS ||--o{ PRODUCTS : supplies
    
    ORDERS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--|| SHIPMENTS : has
    ORDERS ||--o{ DOCUMENTS : has
    ORDERS ||--o{ PAYMENTS : receives
    
    PRODUCTS ||--o{ ORDER_ITEMS : included_in
    
    SHIPMENTS ||--o{ TRACKING_UPDATES : has
    SHIPMENTS ||--o{ DOCUMENTS : has
    SHIPMENTS ||--o{ SHIPMENT_ROUTES : follows
    
    WAREHOUSES ||--o{ INVENTORY : stores
    WAREHOUSES ||--o{ TRACKING_UPDATES : location
    
    CONTAINERS ||--o{ SHIPMENTS : carries
```

## 4.2 Complete Table Definitions

### `users`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| email | STRING | UNIQUE, NOT NULL, indexed |
| password | STRING | NOT NULL (hashed) |
| name | STRING | NOT NULL |
| phone | STRING | |
| role | ENUM | NOT NULL, indexed |
| avatar | STRING | URL/base64 |
| status | ENUM(active,inactive,suspended) | DEFAULT 'active', indexed |
| department | STRING | |
| employee_id | STRING | |
| last_login | DATETIME | |
| two_factor_enabled | BOOLEAN | DEFAULT false |
| notification_preferences | JSON | |
| created_at | DATETIME | NOT NULL |
| updated_at | DATETIME | |

### `customers`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| user_id | INTEGER | FK → users.id, UNIQUE |
| company_name | STRING | NOT NULL |
| contact_person | STRING | NOT NULL |
| email | STRING | NOT NULL, indexed |
| phone | STRING | NOT NULL |
| whatsapp | STRING | |
| gstin | STRING | |
| pan | STRING | |
| billing_address | JSON | |
| shipping_address | JSON | |
| city | STRING | indexed |
| state | STRING | indexed |
| pincode | STRING | |
| country | STRING | DEFAULT 'India' |
| credit_limit | DECIMAL | DEFAULT 0 |
| outstanding_balance | DECIMAL | DEFAULT 0 |
| customer_type | ENUM(regular,premium,enterprise) | DEFAULT 'regular' |
| status | ENUM(active,inactive) | DEFAULT 'active', indexed |
| notes | TEXT | |
| created_at | DATETIME | NOT NULL |
| updated_at | DATETIME | |

### `suppliers`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| user_id | INTEGER | FK → users.id, nullable |
| company_name | STRING | NOT NULL |
| contact_person | STRING | |
| email | STRING | indexed |
| phone | STRING | |
| wechat_id | STRING | |
| address | JSON | |
| city | STRING | |
| province | STRING | |
| country | STRING | DEFAULT 'China' |
| product_categories | JSON | Array of categories |
| payment_terms | STRING | |
| bank_details | JSON | |
| rating | DECIMAL(2,1) | DEFAULT 0 |
| on_time_rate | DECIMAL(5,2) | DEFAULT 0 |
| defect_rate | DECIMAL(5,2) | DEFAULT 0 |
| total_orders | INTEGER | DEFAULT 0 |
| status | ENUM(active,inactive,blacklisted) | DEFAULT 'active', indexed |
| created_at | DATETIME | NOT NULL |
| updated_at | DATETIME | |

### `products`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| name | STRING | NOT NULL |
| name_cn | STRING | Chinese name |
| sku | STRING | UNIQUE, indexed |
| category | STRING | indexed |
| sub_category | STRING | |
| description | TEXT | |
| specifications | JSON | |
| supplier_id | INTEGER | FK → suppliers.id, indexed |
| unit_price_cny | DECIMAL(12,2) | |
| unit_price_inr | DECIMAL(12,2) | |
| moq | INTEGER | Minimum Order Quantity |
| weight_kg | DECIMAL(8,3) | |
| dimensions | JSON | {l, w, h in cm} |
| hs_code | STRING | Harmonized System code |
| gst_rate | DECIMAL(4,2) | |
| images | JSON | Array of image URLs |
| status | ENUM(active,inactive,discontinued) | DEFAULT 'active', indexed |
| created_at | DATETIME | NOT NULL |
| updated_at | DATETIME | |

### `orders`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| order_number | STRING | UNIQUE, NOT NULL, indexed |
| customer_id | INTEGER | FK → customers.id, NOT NULL, indexed |
| supplier_id | INTEGER | FK → suppliers.id, indexed |
| sales_person_id | INTEGER | FK → users.id |
| order_date | DATETIME | NOT NULL |
| expected_delivery | DATETIME | |
| status | ENUM | indexed |
| priority | ENUM(low,normal,high,urgent) | DEFAULT 'normal' |
| subtotal_cny | DECIMAL(14,2) | |
| subtotal_inr | DECIMAL(14,2) | |
| shipping_cost | DECIMAL(12,2) | |
| customs_duty | DECIMAL(12,2) | |
| gst_amount | DECIMAL(12,2) | |
| total_amount | DECIMAL(14,2) | |
| currency | STRING | DEFAULT 'INR' |
| exchange_rate | DECIMAL(10,4) | CNY to INR |
| payment_status | ENUM(unpaid,partial,paid) | DEFAULT 'unpaid' |
| payment_terms | STRING | |
| shipping_method | ENUM(sea,air,rail,road) | DEFAULT 'sea' |
| special_instructions | TEXT | |
| internal_notes | TEXT | |
| created_at | DATETIME | NOT NULL |
| updated_at | DATETIME | |

### `order_items`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| order_id | INTEGER | FK → orders.id, NOT NULL, indexed |
| product_id | INTEGER | FK → products.id, NOT NULL |
| product_name | STRING | Snapshot at order time |
| quantity | INTEGER | NOT NULL |
| unit_price_cny | DECIMAL(12,2) | |
| unit_price_inr | DECIMAL(12,2) | |
| total_cny | DECIMAL(14,2) | |
| total_inr | DECIMAL(14,2) | |
| hs_code | STRING | |
| gst_rate | DECIMAL(4,2) | |
| notes | TEXT | |

### `shipments`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| shipment_number | STRING | UNIQUE, NOT NULL, indexed |
| order_id | INTEGER | FK → orders.id, NOT NULL, indexed |
| customer_id | INTEGER | FK → customers.id, indexed |
| current_status | ENUM(16 stages) | NOT NULL, indexed |
| shipping_method | ENUM(sea,air,rail,road) | NOT NULL |
| container_id | INTEGER | FK → containers.id, nullable |
| origin_warehouse_id | INTEGER | FK → warehouses.id |
| destination_warehouse_id | INTEGER | FK → warehouses.id |
| origin_port | STRING | |
| destination_port | STRING | |
| vessel_name | STRING | |
| voyage_number | STRING | |
| booking_number | STRING | |
| bill_of_lading_number | STRING | |
| total_weight_kg | DECIMAL(10,2) | |
| total_volume_cbm | DECIMAL(10,3) | |
| total_packages | INTEGER | |
| estimated_departure | DATETIME | |
| actual_departure | DATETIME | |
| estimated_arrival | DATETIME | |
| actual_arrival | DATETIME | |
| estimated_delivery | DATETIME | |
| actual_delivery | DATETIME | |
| current_lat | DECIMAL(10,7) | GPS |
| current_lng | DECIMAL(10,7) | GPS |
| health_status | ENUM(on_track,at_risk,delayed,critical) | DEFAULT 'on_track' |
| delay_reason | TEXT | |
| delay_days | INTEGER | DEFAULT 0 |
| insurance_value | DECIMAL(14,2) | |
| declared_value | DECIMAL(14,2) | |
| assigned_staff | JSON | {stage → user_id} map |
| created_at | DATETIME | NOT NULL |
| updated_at | DATETIME | |

### `tracking_updates`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| shipment_id | INTEGER | FK → shipments.id, NOT NULL, indexed |
| status | ENUM(16 stages) | NOT NULL |
| sub_status | STRING | |
| timestamp | DATETIME | NOT NULL |
| gps_lat | DECIMAL(10,7) | |
| gps_lng | DECIMAL(10,7) | |
| location_name | STRING | |
| updated_by | INTEGER | FK → users.id, NOT NULL |
| images | JSON | Array of image URLs/base64 |
| documents | JSON | Array of doc references |
| notes | TEXT | |
| is_customer_visible | BOOLEAN | DEFAULT true |
| notification_sent | BOOLEAN | DEFAULT false |
| notification_channels | JSON | |
| created_at | DATETIME | NOT NULL |

### `containers`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| container_number | STRING | UNIQUE, NOT NULL, indexed |
| container_type | ENUM(20ft,40ft,40ft_hc,reefer) | |
| seal_number | STRING | |
| max_weight_kg | DECIMAL(10,2) | |
| max_volume_cbm | DECIMAL(10,3) | |
| current_weight_kg | DECIMAL(10,2) | DEFAULT 0 |
| current_volume_cbm | DECIMAL(10,3) | DEFAULT 0 |
| status | ENUM(available,loading,in_transit,at_port,unloading,empty) | indexed |
| vessel_name | STRING | |
| current_location | STRING | |
| created_at | DATETIME | NOT NULL |

### `warehouses`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| name | STRING | NOT NULL |
| code | STRING | UNIQUE |
| type | ENUM(china,india) | NOT NULL, indexed |
| address | JSON | |
| city | STRING | |
| country | STRING | |
| gps_lat | DECIMAL(10,7) | |
| gps_lng | DECIMAL(10,7) | |
| capacity_sqm | DECIMAL(10,2) | |
| used_sqm | DECIMAL(10,2) | DEFAULT 0 |
| manager_id | INTEGER | FK → users.id |
| contact_phone | STRING | |
| status | ENUM(active,inactive) | DEFAULT 'active' |
| created_at | DATETIME | NOT NULL |

### `inventory`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| warehouse_id | INTEGER | FK → warehouses.id, indexed |
| product_id | INTEGER | FK → products.id, indexed |
| shipment_id | INTEGER | FK → shipments.id, nullable |
| quantity | INTEGER | NOT NULL |
| zone | STRING | Storage zone |
| rack | STRING | |
| status | ENUM(received,qc_pending,qc_passed,qc_failed,packed,dispatched) | |
| received_at | DATETIME | |
| dispatched_at | DATETIME | |

### `documents`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| order_id | INTEGER | FK → orders.id, indexed |
| shipment_id | INTEGER | FK → shipments.id, nullable, indexed |
| type | ENUM(invoice,packing_list,bol,customs,gst,qc_report,...) | indexed |
| title | STRING | NOT NULL |
| file_name | STRING | |
| file_data | TEXT | Base64 encoded or generated |
| file_size | INTEGER | |
| mime_type | STRING | |
| version | INTEGER | DEFAULT 1 |
| uploaded_by | INTEGER | FK → users.id |
| is_customer_visible | BOOLEAN | DEFAULT true |
| status | ENUM(draft,final,superseded) | DEFAULT 'draft' |
| created_at | DATETIME | NOT NULL |
| updated_at | DATETIME | |

### `payments`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| order_id | INTEGER | FK → orders.id, indexed |
| customer_id | INTEGER | FK → customers.id, indexed |
| amount | DECIMAL(14,2) | NOT NULL |
| currency | STRING | DEFAULT 'INR' |
| payment_method | ENUM(bank_transfer,upi,credit_card,cash,lc) | |
| payment_date | DATETIME | |
| reference_number | STRING | |
| status | ENUM(pending,completed,failed,refunded) | indexed |
| notes | TEXT | |
| receipt_url | TEXT | |
| created_at | DATETIME | NOT NULL |

### `notifications`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| user_id | INTEGER | FK → users.id, NOT NULL, indexed |
| type | ENUM(shipment_update,order_update,document,payment,system,alert) | |
| title | STRING | NOT NULL |
| message | TEXT | NOT NULL |
| link | STRING | Deep link to relevant page |
| icon | STRING | |
| priority | ENUM(low,normal,high,urgent) | DEFAULT 'normal' |
| channels | JSON | ['email','sms','whatsapp','push','in_app'] |
| is_read | BOOLEAN | DEFAULT false, indexed |
| read_at | DATETIME | |
| created_at | DATETIME | NOT NULL |

### `support_tickets`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| ticket_number | STRING | UNIQUE, indexed |
| customer_id | INTEGER | FK → customers.id, indexed |
| order_id | INTEGER | FK → orders.id, nullable |
| shipment_id | INTEGER | FK → shipments.id, nullable |
| subject | STRING | NOT NULL |
| description | TEXT | |
| category | ENUM(delay,damage,document,payment,quality,other) | |
| priority | ENUM(low,normal,high,urgent) | DEFAULT 'normal' |
| status | ENUM(open,in_progress,waiting,resolved,closed) | DEFAULT 'open', indexed |
| assigned_to | INTEGER | FK → users.id, nullable |
| resolved_at | DATETIME | |
| created_at | DATETIME | NOT NULL |
| updated_at | DATETIME | |

### `messages`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| ticket_id | INTEGER | FK → support_tickets.id, nullable, indexed |
| sender_id | INTEGER | FK → users.id, NOT NULL |
| receiver_id | INTEGER | FK → users.id |
| message | TEXT | NOT NULL |
| attachments | JSON | |
| is_read | BOOLEAN | DEFAULT false |
| created_at | DATETIME | NOT NULL |

### `audit_logs`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| user_id | INTEGER | FK → users.id, NOT NULL, indexed |
| action | ENUM(create,update,delete,login,logout,export,view) | NOT NULL |
| entity | STRING | NOT NULL (e.g., 'shipment', 'order') |
| entity_id | INTEGER | |
| changes | JSON | {field: {old, new}} |
| ip_address | STRING | |
| user_agent | STRING | |
| created_at | DATETIME | NOT NULL, indexed |

### `settings`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| key | STRING | UNIQUE, indexed |
| value | JSON | |
| category | STRING | |
| updated_by | INTEGER | FK → users.id |
| updated_at | DATETIME | |

### `shipment_routes`
| Column | Type | Constraints |
|--------|------|------------|
| id | AUTO_INCREMENT | PK |
| shipment_id | INTEGER | FK → shipments.id, indexed |
| sequence | INTEGER | Route point order |
| location_name | STRING | |
| location_type | ENUM(warehouse,port,customs,transit,delivery) | |
| gps_lat | DECIMAL(10,7) | |
| gps_lng | DECIMAL(10,7) | |
| estimated_arrival | DATETIME | |
| actual_arrival | DATETIME | |
| status | ENUM(pending,arrived,departed,skipped) | DEFAULT 'pending' |

### Dexie.js Schema (IndexedDB Implementation)

```javascript
db.version(1).stores({
  users: '++id, email, role, status',
  customers: '++id, user_id, company_name, email, status, city',
  suppliers: '++id, user_id, company_name, email, status',
  products: '++id, sku, name, category, supplier_id, status',
  orders: '++id, order_number, customer_id, supplier_id, status, payment_status, created_at',
  orderItems: '++id, order_id, product_id',
  shipments: '++id, shipment_number, order_id, customer_id, current_status, shipping_method, health_status, created_at',
  trackingUpdates: '++id, shipment_id, status, timestamp, updated_by',
  containers: '++id, container_number, status',
  warehouses: '++id, code, type, status',
  inventory: '++id, warehouse_id, product_id, shipment_id, status',
  documents: '++id, order_id, shipment_id, type, status',
  payments: '++id, order_id, customer_id, status',
  notifications: '++id, user_id, type, is_read, created_at',
  supportTickets: '++id, ticket_number, customer_id, status',
  messages: '++id, ticket_id, sender_id, receiver_id',
  auditLogs: '++id, user_id, action, entity, created_at',
  settings: '++id, &key, category',
  shipmentRoutes: '++id, shipment_id, sequence',
});
```

---

# 5. API Documentation

> Since this is a client-side application using Dexie.js, "APIs" are implemented as **service modules** (JavaScript functions) that interact with IndexedDB. This mirrors the REST API pattern for future migration.

## 5.1 Service Module Map

### Auth Service (`/services/authService.js`)
| Function | Params | Returns | Description |
|----------|--------|---------|-------------|
| `login(email, password)` | string, string | User object | Authenticate user |
| `logout()` | — | void | Clear session |
| `register(userData)` | object | User object | Create new user |
| `updateProfile(id, data)` | int, object | User object | Update profile |
| `changePassword(id, old, new)` | int, string, string | boolean | Password change |
| `verifyTwoFactor(userId, code)` | int, string | boolean | 2FA verification |

### Order Service (`/services/orderService.js`)
| Function | Params | Returns | Description |
|----------|--------|---------|-------------|
| `createOrder(orderData)` | object | Order | Create new import order |
| `getOrders(filters)` | object | Order[] | List with filters, pagination |
| `getOrderById(id)` | int | Order + items | Full order details |
| `updateOrder(id, data)` | int, object | Order | Update order |
| `deleteOrder(id)` | int | void | Soft delete |
| `getOrdersByCustomer(customerId)` | int | Order[] | Customer's orders |
| `getOrderStats()` | — | object | Aggregate statistics |

### Shipment Service (`/services/shipmentService.js`)
| Function | Params | Returns | Description |
|----------|--------|---------|-------------|
| `createShipment(data)` | object | Shipment | Create shipment for order |
| `getShipments(filters)` | object | Shipment[] | List with filters |
| `getShipmentById(id)` | int | Shipment + updates | Full tracking history |
| `updateShipmentStatus(id, updateData)` | int, object | TrackingUpdate | Add stage update |
| `getShipmentsByCustomer(customerId)` | int | Shipment[] | Customer's shipments |
| `getShipmentRoute(id)` | int | RoutePoint[] | Route waypoints |
| `getShipmentStats()` | — | object | Dashboard stats |
| `getActiveShipments()` | — | Shipment[] | Non-delivered shipments |
| `getDelayedShipments()` | — | Shipment[] | Past-ETA shipments |
| `predictETA(shipmentId)` | int | DateTime | AI-based ETA prediction |

### Customer Service (`/services/customerService.js`)
| Function | Params | Returns | Description |
|----------|--------|---------|-------------|
| `createCustomer(data)` | object | Customer | Add customer |
| `getCustomers(filters)` | object | Customer[] | List with search/filter |
| `getCustomerById(id)` | int | Customer | Full customer profile |
| `updateCustomer(id, data)` | int, object | Customer | Update customer |
| `getCustomerDashboard(id)` | int | object | Stats + recent activity |

### Document Service (`/services/documentService.js`)
| Function | Params | Returns | Description |
|----------|--------|---------|-------------|
| `uploadDocument(data)` | object | Document | Store document |
| `getDocuments(filters)` | object | Document[] | List by order/shipment |
| `generateInvoicePDF(orderId)` | int | Blob | Generate PDF invoice |
| `generateBOL(shipmentId)` | int | Blob | Generate Bill of Lading |
| `getDocumentVersions(docId)` | int | Document[] | Version history |

### Notification Service (`/services/notificationService.js`)
| Function | Params | Returns | Description |
|----------|--------|---------|-------------|
| `createNotification(data)` | object | Notification | Send notification |
| `getNotifications(userId)` | int | Notification[] | User's notifications |
| `markAsRead(id)` | int | void | Mark notification read |
| `markAllRead(userId)` | int | void | Mark all as read |
| `getUnreadCount(userId)` | int | number | Unread count |
| `sendBulkNotification(data)` | object | void | Notify multiple users |

### Analytics Service (`/services/analyticsService.js`)
| Function | Params | Returns | Description |
|----------|--------|---------|-------------|
| `getDashboardStats()` | — | object | All KPI values |
| `getShipmentAnalytics(dateRange)` | object | object | Shipment metrics |
| `getRevenueAnalytics(dateRange)` | object | object | Financial metrics |
| `getSupplierPerformance()` | — | object[] | Supplier scores |
| `getCustomerGrowth(dateRange)` | object | object[] | Growth trend |
| `getRoutePerformance()` | — | object[] | Route metrics |

---

# 6. UI/UX Specification

## 6.1 Design System

### Color Palette

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `--bg-primary` | `#FAFBFC` | `#0A0B0E` | Page background |
| `--bg-card` | `rgba(255,255,255,0.7)` | `rgba(22,24,35,0.7)` | Glassmorphism cards |
| `--bg-card-solid` | `#FFFFFF` | `#161823` | Opaque cards |
| `--bg-sidebar` | `rgba(255,255,255,0.85)` | `rgba(14,15,22,0.9)` | Sidebar glass |
| `--accent-primary` | `#4F63F4` | `#6C7BF7` | Primary blue |
| `--accent-success` | `#10B981` | `#34D399` | Success green |
| `--accent-warning` | `#F59E0B` | `#FBBF24` | Warning amber |
| `--accent-danger` | `#EF4444` | `#F87171` | Error red |
| `--accent-info` | `#06B6D4` | `#22D3EE` | Info cyan |
| `--accent-purple` | `#8B5CF6` | `#A78BFA` | Purple accent |
| `--text-primary` | `#111827` | `#F9FAFB` | Primary text |
| `--text-secondary` | `#6B7280` | `#9CA3AF` | Secondary text |
| `--border-color` | `rgba(0,0,0,0.08)` | `rgba(255,255,255,0.08)` | Borders |
| `--glass-blur` | `20px` | `20px` | Backdrop blur |
| `--glass-bg` | `rgba(255,255,255,0.6)` | `rgba(255,255,255,0.05)` | Glass background |

### Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 (Page Title) | Inter | 28px | 700 |
| H2 (Section Title) | Inter | 22px | 600 |
| H3 (Card Title) | Inter | 16px | 600 |
| Body | Inter | 14px | 400 |
| Small | Inter | 12px | 400 |
| Caption | Inter | 11px | 500 |
| Monospace | JetBrains Mono | 13px | 400 |

### Glassmorphism

```css
.glass-card {
  background: var(--glass-bg);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  border: 1px solid var(--border-color);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
}
```

### Animations

| Animation | Duration | Easing | Trigger |
|-----------|----------|--------|---------|
| Page enter | 400ms | ease-out | Route change |
| Card hover | 200ms | ease | Mouse enter |
| Card appear | 600ms | spring | Mount (staggered) |
| Stat counter | 1200ms | ease-out | Mount |
| Globe rotate | continuous | linear | Always |
| Ship move | 3000ms | ease-in-out | Status change |
| Progress bar | 800ms | ease-out | Mount/update |
| Notification slide | 300ms | ease-out | New notification |
| Modal overlay | 200ms | ease | Open/close |
| Skeleton pulse | 1500ms | ease-in-out | Loading |

## 6.2 Page Specifications

### Page 1: Login Page
- Full-screen split layout
- Left: Animated 3D globe with floating logistics icons
- Right: Glass card login form
- Email + password fields with floating labels
- "Remember me" checkbox
- Role-based redirect after login
- Animated background gradient

### Page 2: Super Admin Dashboard
- Welcome banner with animated gradient
- 4 primary KPI cards (Active Shipments, Revenue, Delayed, Customers)
- 8 secondary stat cards in smaller grid
- Live world map showing all active shipments
- Revenue chart (line, 6 months)
- Shipment status distribution (donut chart)
- Recent shipments table (5 rows)
- Team activity feed
- Notifications panel

### Page 3: Customer Dashboard
- Welcome card with customer name & company
- 3 KPI cards (Active Orders, In Transit, Delivered)
- Active shipment cards with progress bars
- Recent orders table
- Quick actions (Track, Documents, Support)
- Notification feed

### Page 4: Shipment Tracking (The Premium Experience)
- **Full-page 3D globe** using React Three Fiber
  - Earth texture with night lights
  - Animated route arc from China to India
  - 3D ship/airplane model moving along route
  - Port markers with glow effects
  - Warehouse markers with info tooltips
- **Side panel** with shipment details
  - Shipment number, status badge
  - Customer info
  - ETA with countdown timer
  - Health indicator (green/amber/red)
- **Vertical timeline** below globe
  - 16 stages with icons
  - Completed stages: filled, with date/time
  - Current stage: animated pulse
  - Future stages: dimmed
  - Each stage expandable: images, docs, notes
- **Stage detail modal**
  - GPS map embed
  - Uploaded images gallery
  - Document links
  - Staff who updated
  - Timestamps

### Page 5: Shipment Management (Admin)
- Tabbed view: All | In Transit | Delayed | Delivered
- Data table with sorting, search, filters
- Bulk actions (update status, assign staff)
- Create shipment wizard (multi-step form)
- Quick status update dropdown per row
- Color-coded health badges
- Export to Excel/CSV

### Page 6: Order Management
- Order list with search/filter/sort/pagination
- Create order form (multi-step)
  - Step 1: Select customer
  - Step 2: Add products (from catalog or custom)
  - Step 3: Shipping details
  - Step 4: Review & confirm
- Order detail view with tabs (Items, Shipment, Documents, Payments, Timeline)
- Quick actions per order

### Page 7: Customer Management
- Customer list with search, filters
- Customer detail view
  - Profile tab
  - Orders tab
  - Shipments tab
  - Payments tab
  - Documents tab
  - Support tickets tab
- Add/edit customer form
- Import customers (CSV)

### Page 8: Supplier Management
- Supplier list with performance badges
- Supplier detail view
  - Profile, Products, Orders, Performance metrics
- Performance radar chart
- Add/edit supplier form

### Page 9: Warehouse Management
- Split view: China warehouses | India warehouses
- Warehouse detail view
  - Capacity utilization (animated gauge)
  - Current inventory
  - Recent inbound/outbound
  - Staff assignments
- Warehouse floor map (visual layout)

### Page 10: Analytics Dashboard
- 12 interactive widget cards
- Date range picker
- Drill-down on click
- Animated counters on load
- Export full report

### Page 11: Document Center
- Grid/list toggle view
- Filter by type, order, shipment, date
- Document preview (PDF in-app)
- Download individual/bulk
- Upload with drag & drop
- Version history per document

### Page 12: Notification Center
- Tab view: All | Unread | Shipment | Orders | System
- Mark as read (individual/all)
- Click to navigate to source
- Notification preferences settings

### Page 13: Settings
- Company profile
- Branding (logo upload)
- User management
- Role & permission editor
- Notification templates
- Currency & exchange rate config
- Integration settings (future)

### Page 14: Audit Logs
- Searchable, filterable log table
- User, action, entity, timestamp columns
- JSON diff viewer for changes
- Export functionality

### Page 15: Support Tickets
- Kanban board view (Open | In Progress | Waiting | Resolved)
- List view alternative
- Ticket detail with chat-style messages
- Status transitions

### Per-Role Dashboard Views

| Role | Dashboard Components |
|------|---------------------|
| CN_Supplier | Pending confirmations, Active orders, Payment status |
| CN_Warehouse | Incoming goods, QC queue, Packing queue, Capacity |
| Shipping Agent | Container utilization, Port schedule, Transit tracking |
| Customs | Pending clearances, Document requirements, Fee calculator |
| IN_Warehouse | Incoming containers, Storage capacity, Dispatch queue |
| Sales | Customer pipeline, Order value, Targets vs Actual |
| Delivery | Today's deliveries, Route map, Delivery success rate |

---

# 7. User Flows

## 7.1 End-to-End Order Flow

```
Customer places order → Sales creates order → Admin confirms →
Supplier contacted → Supplier confirms → Payment made →
Products manufactured → QC at CN warehouse → Packed →
Shipping agent assigns container → Port loading →
China customs clearance → Ship departs → In transit →
Indian port arrival → India customs clearance →
India warehouse receipt → Delivery assigned →
Out for delivery → Delivered with POD
```

## 7.2 Shipment Tracking Update Flow

```
Staff logs in → Opens assigned shipment → Clicks "Update Status" →
Selects next stage → Fills timestamp, location, GPS →
Uploads images/documents → Adds notes → Submits →
System validates → Updates shipment status → Generates notification →
Sends to customer (in-app + email/WhatsApp) → Updates 3D map position →
Logs in audit trail
```

## 7.3 Customer Self-Service Flow

```
Customer logs in → Dashboard shows active shipments →
Clicks shipment → 3D globe loads with animated route →
Views timeline with all updates → Clicks stage for detail →
Sees images, documents, notes → Downloads invoice →
Views payment history → Raises support ticket if issue →
Gets real-time notification when status changes
```

---

# 8. Folder Structure

```
Shipment Tracking/
├── index.html
├── package.json
├── vite.config.js
├── tsconfig.json
├── public/
│   ├── logo.svg
│   ├── favicon.ico
│   └── textures/                    # 3D globe textures
│       ├── earth_day.jpg
│       ├── earth_night.jpg
│       ├── earth_bump.jpg
│       └── earth_clouds.png
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css                    # Full design system + themes
│   │
│   ├── config/
│   │   ├── constants.js             # App constants, shipment stages
│   │   ├── roles.js                 # Roles, permissions matrix
│   │   ├── menu.js                  # Navigation menu config
│   │   └── routes.js                # Route definitions
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── AppContext.jsx
│   │
│   ├── database/
│   │   ├── db.js                    # Dexie schema definition
│   │   └── seed.js                  # Comprehensive demo data
│   │
│   ├── services/
│   │   ├── authService.js
│   │   ├── orderService.js
│   │   ├── shipmentService.js
│   │   ├── customerService.js
│   │   ├── supplierService.js
│   │   ├── productService.js
│   │   ├── warehouseService.js
│   │   ├── documentService.js
│   │   ├── notificationService.js
│   │   ├── analyticsService.js
│   │   ├── auditService.js
│   │   └── supportService.js
│   │
│   ├── hooks/
│   │   ├── useShipments.js
│   │   ├── useOrders.js
│   │   ├── useNotifications.js
│   │   ├── useAnalytics.js
│   │   └── useDebounce.js
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── MainLayout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   └── MobileNav.jsx
│   │   ├── ui/
│   │   │   ├── StatCard.jsx
│   │   │   ├── GlassCard.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── DataTable.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── SearchInput.jsx
│   │   │   ├── DateRangePicker.jsx
│   │   │   ├── FileUpload.jsx
│   │   │   ├── Skeleton.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   ├── Timeline.jsx
│   │   │   ├── KanbanBoard.jsx
│   │   │   ├── CountUp.jsx
│   │   │   └── Tabs.jsx
│   │   ├── tracking/
│   │   │   ├── Globe3D.jsx          # React Three Fiber globe
│   │   │   ├── ShipModel.jsx        # 3D ship on route
│   │   │   ├── RouteArc.jsx         # Animated route line
│   │   │   ├── PortMarker.jsx       # Port glow marker
│   │   │   ├── WarehouseMarker.jsx  # Warehouse 3D marker
│   │   │   ├── TrackingTimeline.jsx # Vertical stage timeline
│   │   │   ├── ShipmentCard.jsx     # Shipment summary card
│   │   │   ├── StageDetail.jsx      # Stage expansion panel
│   │   │   └── ETAWidget.jsx        # ETA countdown + prediction
│   │   ├── charts/
│   │   │   ├── RevenueChart.jsx
│   │   │   ├── ShipmentDonut.jsx
│   │   │   ├── GrowthLine.jsx
│   │   │   ├── PerformanceRadar.jsx
│   │   │   └── CapacityGauge.jsx
│   │   └── forms/
│   │       ├── OrderForm.jsx
│   │       ├── ShipmentForm.jsx
│   │       ├── CustomerForm.jsx
│   │       ├── SupplierForm.jsx
│   │       ├── TrackingUpdateForm.jsx
│   │       └── DocumentUploadForm.jsx
│   │
│   └── pages/
│       ├── auth/
│       │   └── Login.jsx
│       ├── dashboard/
│       │   ├── SuperAdminDashboard.jsx
│       │   ├── AdminDashboard.jsx
│       │   ├── CustomerDashboard.jsx
│       │   ├── SupplierDashboard.jsx
│       │   ├── WarehouseDashboard.jsx
│       │   ├── ShippingDashboard.jsx
│       │   ├── CustomsDashboard.jsx
│       │   ├── SalesDashboard.jsx
│       │   ├── DeliveryDashboard.jsx
│       │   └── DashboardRouter.jsx   # Routes to correct dashboard by role
│       ├── shipments/
│       │   ├── ShipmentList.jsx
│       │   ├── ShipmentDetail.jsx
│       │   └── ShipmentTracking.jsx  # The premium 3D tracking page
│       ├── orders/
│       │   ├── OrderList.jsx
│       │   └── OrderDetail.jsx
│       ├── customers/
│       │   ├── CustomerList.jsx
│       │   └── CustomerDetail.jsx
│       ├── suppliers/
│       │   ├── SupplierList.jsx
│       │   └── SupplierDetail.jsx
│       ├── products/
│       │   └── ProductList.jsx
│       ├── warehouses/
│       │   ├── WarehouseList.jsx
│       │   └── WarehouseDetail.jsx
│       ├── documents/
│       │   └── DocumentCenter.jsx
│       ├── analytics/
│       │   └── AnalyticsDashboard.jsx
│       ├── notifications/
│       │   └── NotificationCenter.jsx
│       ├── support/
│       │   ├── TicketList.jsx
│       │   └── TicketDetail.jsx
│       ├── settings/
│       │   └── SettingsPage.jsx
│       └── admin/
│           ├── UserManagement.jsx
│           ├── RoleEditor.jsx
│           └── AuditLogs.jsx
```

---

# 9. Development Roadmap & Sprints

## Phase 1 — Foundation (Sprint 1-2) 🏗️

> **Goal**: Project scaffold, design system, database, authentication, layout

| # | Task | Files | Priority |
|---|------|-------|----------|
| 1 | Initialize Vite + React project | package.json, vite.config.js, index.html | P0 |
| 2 | Complete CSS Design System | index.css (3000+ lines) | P0 |
| 3 | Database schema (Dexie.js) | db.js | P0 |
| 4 | Seed data (comprehensive demo) | seed.js (~2000 lines) | P0 |
| 5 | Auth context + login page | AuthContext, Login.jsx | P0 |
| 6 | Theme context (dark/light) | ThemeContext | P0 |
| 7 | Role & permission system | roles.js, constants.js | P0 |
| 8 | Layout: Sidebar, Header, Main | MainLayout, Sidebar, Header | P0 |
| 9 | Menu configuration | menu.js | P0 |
| 10 | Core UI components | GlassCard, Badge, Button, Modal, DataTable | P0 |
| 11 | Route configuration | App.jsx, routes.js | P0 |

## Phase 2 — Core Modules (Sprint 3-4) 📦

> **Goal**: Order management, customer/supplier/product CRUD, service layer

| # | Task | Files | Priority |
|---|------|-------|----------|
| 12 | Service layer — all services | /services/*.js | P0 |
| 13 | Order management (list, create, detail) | OrderList, OrderDetail, OrderForm | P0 |
| 14 | Customer management | CustomerList, CustomerDetail, CustomerForm | P0 |
| 15 | Supplier management | SupplierList, SupplierDetail, SupplierForm | P0 |
| 16 | Product management | ProductList | P1 |
| 17 | Warehouse management | WarehouseList, WarehouseDetail | P1 |
| 18 | Document management | DocumentCenter | P1 |

## Phase 3 — Shipment Tracking (Sprint 5-6) 🌍

> **Goal**: The premium 3D tracking experience — the crown jewel

| # | Task | Files | Priority |
|---|------|-------|----------|
| 19 | Shipment list & management | ShipmentList, ShipmentForm | P0 |
| 20 | Shipment detail page | ShipmentDetail | P0 |
| 21 | 3D Globe component (React Three Fiber) | Globe3D.jsx | P0 |
| 22 | Animated route arcs | RouteArc.jsx | P0 |
| 23 | 3D ship/truck models | ShipModel.jsx | P0 |
| 24 | Port & warehouse markers | PortMarker, WarehouseMarker | P0 |
| 25 | Tracking timeline component | TrackingTimeline.jsx | P0 |
| 26 | Stage detail expansion | StageDetail.jsx | P0 |
| 27 | ETA prediction widget | ETAWidget.jsx | P1 |
| 28 | Tracking update form | TrackingUpdateForm.jsx | P0 |
| 29 | Full tracking page assembly | ShipmentTracking.jsx | P0 |

## Phase 4 — Dashboards & Analytics (Sprint 7-8) 📊

> **Goal**: Role-specific dashboards with premium animated widgets

| # | Task | Files | Priority |
|---|------|-------|----------|
| 30 | Super Admin Dashboard | SuperAdminDashboard.jsx | P0 |
| 31 | Admin Dashboard | AdminDashboard.jsx | P0 |
| 32 | Customer Dashboard | CustomerDashboard.jsx | P0 |
| 33 | Supplier Dashboard | SupplierDashboard.jsx | P1 |
| 34 | Warehouse Dashboard | WarehouseDashboard.jsx | P1 |
| 35 | Shipping Agent Dashboard | ShippingDashboard.jsx | P1 |
| 36 | Customs Dashboard | CustomsDashboard.jsx | P1 |
| 37 | Sales Dashboard | SalesDashboard.jsx | P1 |
| 38 | Delivery Dashboard | DeliveryDashboard.jsx | P1 |
| 39 | Dashboard Router | DashboardRouter.jsx | P0 |
| 40 | Analytics Dashboard | AnalyticsDashboard.jsx | P0 |
| 41 | Chart components | /charts/*.jsx | P0 |

## Phase 5 — Communications & Polish (Sprint 9-10) 🔔

> **Goal**: Notifications, support, audit logs, settings, polish

| # | Task | Files | Priority |
|---|------|-------|----------|
| 42 | Notification center | NotificationCenter.jsx | P0 |
| 43 | Support ticket system | TicketList, TicketDetail | P1 |
| 44 | Audit logs viewer | AuditLogs.jsx | P1 |
| 45 | User management | UserManagement.jsx | P1 |
| 46 | Settings page | SettingsPage.jsx | P1 |
| 47 | PDF generation (invoices, BOL) | documentService.js | P1 |
| 48 | Export functionality | Excel/CSV export | P1 |
| 49 | Final responsive polish | All pages | P0 |
| 50 | Performance optimization | Lazy loading, memoization | P0 |

---

# 10. Feature Checklist

## Core Features
- [ ] Multi-role authentication (10 roles)
- [ ] Role-based route guards
- [ ] Permission-based UI rendering
- [ ] Dark mode / Light mode toggle
- [ ] Responsive design (Desktop / Tablet / Mobile)
- [ ] Glassmorphism design system
- [ ] Smooth page transitions
- [ ] Loading skeletons
- [ ] Toast notifications

## Order Management
- [ ] Create import order (multi-step form)
- [ ] Order list with search/filter/sort/pagination
- [ ] Order detail view with tabs
- [ ] Order status workflow
- [ ] Link order to shipment

## Shipment Tracking
- [ ] 16-stage shipment lifecycle
- [ ] 3D interactive globe with React Three Fiber
- [ ] Animated route arc (China → India)
- [ ] 3D ship/airplane model moving along route
- [ ] Port markers with glow effects
- [ ] Warehouse markers
- [ ] Vertical timeline with all stages
- [ ] Stage detail expansion (images, docs, notes)
- [ ] GPS location per update
- [ ] ETA prediction & countdown
- [ ] Delay detection & warning
- [ ] Color-coded health status
- [ ] Real-time progress bar
- [ ] Customer-visible tracking

## Customer Portal
- [ ] Customer-specific dashboard
- [ ] Order history
- [ ] Live shipment tracking
- [ ] Document viewer/download
- [ ] Payment history
- [ ] Support ticket system
- [ ] In-app notifications

## Admin Panel
- [ ] Full customer CRUD
- [ ] Full supplier CRUD
- [ ] Product catalog management
- [ ] Shipment management & status updates
- [ ] Warehouse management
- [ ] User management
- [ ] Role & permission management
- [ ] Audit log viewer
- [ ] System settings

## Documents
- [ ] PDF invoice generation
- [ ] Bill of Lading generation
- [ ] Document upload (images, PDFs)
- [ ] Document preview
- [ ] Version history
- [ ] Download individual/bulk

## Analytics
- [ ] Active shipments counter
- [ ] Delayed shipments alert
- [ ] Monthly import trends
- [ ] Revenue charts
- [ ] Profit analysis
- [ ] Customer growth
- [ ] Supplier performance
- [ ] Top products
- [ ] Shipment health distribution

## Notifications
- [ ] In-app notification center
- [ ] Read/unread management
- [ ] Notification on every stage update
- [ ] Notification preferences
- [ ] Notification history

## 3D & Design
- [ ] 3D Earth globe with textures
- [ ] Night-side city lights
- [ ] Smooth globe rotation
- [ ] Click-to-zoom on shipment
- [ ] Floating glass cards
- [ ] Animated stat counters
- [ ] Hover micro-interactions
- [ ] Gradient backgrounds
- [ ] Premium shadows and depth

---

# 11. Verification Plan

## Automated Testing

```bash
# Build verification
npm run build

# Type checking (if TypeScript added)
npx tsc --noEmit

# Lint
npx eslint src/
```

## Manual Verification

| # | Test Case | Expected Result |
|---|-----------|----------------|
| 1 | Login as each of 10 roles | Correct dashboard loads per role |
| 2 | Navigate all menu items | All pages render without error |
| 3 | Create an order | Order appears in list, generates shipment |
| 4 | Update shipment through all 16 stages | Timeline updates, globe animates |
| 5 | View tracking as customer | 3D globe, timeline, documents visible |
| 6 | Toggle dark/light mode | All pages render correctly in both |
| 7 | Resize to mobile | Responsive layout, sidebar collapses |
| 8 | Open notification center | Shows relevant notifications |
| 9 | View analytics dashboard | All charts render with data |
| 10 | Download a document PDF | PDF generates and downloads |
| 11 | Search/filter on all list pages | Results update correctly |
| 12 | Audit log captures actions | All CRUD operations logged |
| 13 | 3D globe performance | 60fps, lazy-loaded textures |
| 14 | Page transitions | Smooth, no layout shift |

---

## Open Questions

> [!IMPORTANT]
> **Q1: Branding** — What should the platform be called? I've used "ShipFlow" as a working name. Should I use a different name, or is "ShipFlow" acceptable?

> [!IMPORTANT]
> **Q2: Demo Data Scale** — How many demo entities should the seed data include? My plan:
> - 8 customers, 6 suppliers, 30 products, 15 orders, 15 shipments (at various stages), 50+ tracking updates, 40+ documents, 100+ notifications, 200+ audit logs.
> Is this sufficient for a convincing demo?

> [!IMPORTANT]
> **Q3: 3D Globe Implementation** — React Three Fiber with procedural earth is lightweight and fast. Alternatively, I can use a 2D animated map (Leaflet/Mapbox-style) if 3D performance is a concern. Which do you prefer?

> [!IMPORTANT]
> **Q4: Scope Confirmation** — This is a massive platform (~50+ files, ~25,000+ lines of code). Shall I build it incrementally (Foundation first, then modules one-by-one as you approve each phase), or attempt the full build in one go?

---

## Proposed Changes Summary

### New Project — `c:\Users\yoges\Desktop\Shipment Tracking\`

| Component | Files | Lines (est.) |
|-----------|-------|-------------|
| Project Config | package.json, vite.config.js, index.html | ~80 |
| CSS Design System | index.css | ~3,500 |
| Database + Seed | db.js, seed.js | ~2,500 |
| Config | constants.js, roles.js, menu.js, routes.js | ~500 |
| Contexts | AuthContext, ThemeContext, AppContext | ~250 |
| Services (12) | /services/*.js | ~2,000 |
| Hooks (5) | /hooks/*.js | ~200 |
| Layout Components (4) | /layout/*.jsx | ~600 |
| UI Components (16) | /ui/*.jsx | ~2,000 |
| Tracking Components (9) | /tracking/*.jsx | ~2,500 |
| Chart Components (5) | /charts/*.jsx | ~500 |
| Form Components (6) | /forms/*.jsx | ~1,500 |
| Pages (25+) | /pages/**/*.jsx | ~8,000 |
| **TOTAL** | **~80 files** | **~24,000 lines** |
