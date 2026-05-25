# VGMS — Visitor & Gate Pass Management System

## 🌟 Overview

The **Visitor & Gate Pass Management System (VGMS)** is a comprehensive, enterprise-grade digital ecosystem designed to modernize campus security and administrative workflows. In many institutions, visitor logs and student leave requests are still handled via manual paper registers—a process that is slow, prone to errors, and impossible to track in real-time.

VGMS replaces these outdated methods with a high-performance, real-time platform that handles everything from **encrypted QR-based entry** to **multi-level approval hierarchies** for student hostel management.

---

## 🚀 Tech Stack

### 🎨 Frontend: The User Experience
Built with **Next.js 14**, leveraging the **App Router** for optimized performance.
- **Styling:** Tailwind CSS & Shadcn/UI for a professional, responsive interface.
- **State Management:** Zustand for lightweight session and notification handling.
- **Data Visualization:** Recharts for real-time analytics dashboards.
- **Tables:** TanStack Table for powerful, searchable data grids.

### ⚙️ Backend: The Engine
Powered by **NestJS**, ensuring a modular and scalable architecture.
- **Database Layer:** Drizzle ORM providing type-safe access to **Neon (PostgreSQL)**.
- **Security:** 
  - **JWT (JSON Web Tokens):** Secure authentication and Role-Based Access Control (RBAC).
  - **AES-256-CBC Encryption:** For tamper-proof QR code generation.
  - **Bcrypt:** Industry-standard password hashing.
- **Documentation:** Swagger (OpenAPI) for interactive API testing.

---

## ✨ Key Features

- **🔐 Advanced RBAC:** Granular access control for 9 distinct user roles.
- **🎫 Smart Gate Pass:** Encrypted QR code generation for secure entry and exit.
- **🏠 Hostel Workflow:** Multi-level approval system (Warden → HOD → Principal).
- **⏱️ Live Tracking:** Real-time monitoring of active visitors on campus.
- **🔔 Instant Notifications:** Role-specific alerts for approvals and security events.
- **📜 Audit Logs:** Complete transparency with detailed logging of all system actions.
- **📊 Analytics Dashboard:** Visual data representation for branch and campus statistics.

---

## 👥 The 9-Role Ecosystem

| Role | Primary Responsibility | Key Permissions |
| :--- | :--- | :--- |
| **Super Admin** | System Governance | Manage Branches, Global Audit Logs, Reports |
| **Branch Admin** | Branch Operations | User Management, Branch-specific Stats |
| **Receptionist** | Visitor Intake | Register Visitors, Issue Gate Passes |
| **Watchman** | Access Control | Scan QR Codes, Verify Entry/Exit |
| **Student** | Personal Requests | Apply for Night-out Passes, View History |
| **Warden** | Level 1 Approval | Review Student Requests & Initial Verification |
| **HOD** | Level 2 Approval | Academic Compliance Review |
| **Principal** | Final Approval | Ultimate Authority for Safety & High-level Requests |
| **Security Head** | Security Oversight | Monitor Live Counts & Investigate Alerts |

---

## 🔄 Core Workflows

### 1. The Visitor Journey
1. **Registration:** Receptionist enters visitor details and captures purpose.
2. **QR Generation:** System generates a unique, AES-256 encrypted QR code.
3. **Verification:** Watchman scans the QR code at the gate; `check_in_time` is logged.
4. **Checkout:** A final scan logs the `check_out_time`, moving the visitor to history.

### 2. The Student "Night-Out" Request
1. **Application:** Student submits a request with reasons and dates.
2. **Chain of Command:** Request flows through Warden → HOD → Principal for approval.
3. **Notification:** Student receives real-time updates at every approval stage.
4. **Execution:** Once fully approved, a digital Gate Pass is issued for gate exit.

---

## 📂 Project Structure

### Backend (`/backend`)
```text
src/
├── auth/           # JWT, Guards, and Strategies
├── users/          # User Management & RBAC
├── visitors/       # Visitor Registration Logic
├── gate-pass/      # QR Encryption & Scanning
├── hostel/         # Approval Workflows
├── notifications/  # Event-driven Alerts
├── database/       # Drizzle Schema & Neon Config
└── main.ts         # Application Entry Point

frontend
app/
├── (auth)/         # Login & Authentication Pages
├── (dashboard)/    # Role-specific Dashboard Layouts
├── components/     # Reusable UI & Shared Widgets
├── hooks/          # Custom React Hooks (useAuth, etc.)
├── lib/            # API Client & Utility Functions
└── types/          # TypeScript Definitions

Lite
06:45
Markdown
# VGMS — Visitor & Gate Pass Management System

## 🌟 Overview

The **Visitor & Gate Pass Management System (VGMS)** is a comprehensive, enterprise-grade digital ecosystem designed to modernize campus security and administrative workflows. In many institutions, visitor logs and student leave requests are still handled via manual paper registers—a process that is slow, prone to errors, and impossible to track in real-time.

VGMS replaces these outdated methods with a high-performance, real-time platform that handles everything from **encrypted QR-based entry** to **multi-level approval hierarchies** for student hostel management.

---

## 🚀 Tech Stack

### 🎨 Frontend: The User Experience
Built with **Next.js 14**, leveraging the **App Router** for optimized performance.
- **Styling:** Tailwind CSS & Shadcn/UI for a professional, responsive interface.
- **State Management:** Zustand for lightweight session and notification handling.
- **Data Visualization:** Recharts for real-time analytics dashboards.
- **Tables:** TanStack Table for powerful, searchable data grids.

### ⚙️ Backend: The Engine
Powered by **NestJS**, ensuring a modular and scalable architecture.
- **Database Layer:** Drizzle ORM providing type-safe access to **Neon (PostgreSQL)**.
- **Security:** 
  - **JWT (JSON Web Tokens):** Secure authentication and Role-Based Access Control (RBAC).
  - **AES-256-CBC Encryption:** For tamper-proof QR code generation.
  - **Bcrypt:** Industry-standard password hashing.
- **Documentation:** Swagger (OpenAPI) for interactive API testing.

---

## ✨ Key Features

- **🔐 Advanced RBAC:** Granular access control for 9 distinct user roles.
- **🎫 Smart Gate Pass:** Encrypted QR code generation for secure entry and exit.
- **🏠 Hostel Workflow:** Multi-level approval system (Warden → HOD → Principal).
- **⏱️ Live Tracking:** Real-time monitoring of active visitors on campus.
- **🔔 Instant Notifications:** Role-specific alerts for approvals and security events.
- **📜 Audit Logs:** Complete transparency with detailed logging of all system actions.
- **📊 Analytics Dashboard:** Visual data representation for branch and campus statistics.

---

## 👥 The 9-Role Ecosystem

| Role | Primary Responsibility | Key Permissions |
| :--- | :--- | :--- |
| **Super Admin** | System Governance | Manage Branches, Global Audit Logs, Reports |
| **Branch Admin** | Branch Operations | User Management, Branch-specific Stats |
| **Receptionist** | Visitor Intake | Register Visitors, Issue Gate Passes |
| **Watchman** | Access Control | Scan QR Codes, Verify Entry/Exit |
| **Student** | Personal Requests | Apply for Night-out Passes, View History |
| **Warden** | Level 1 Approval | Review Student Requests & Initial Verification |
| **HOD** | Level 2 Approval | Academic Compliance Review |
| **Principal** | Final Approval | Ultimate Authority for Safety & High-level Requests |
| **Security Head** | Security Oversight | Monitor Live Counts & Investigate Alerts |

---

## 🔄 Core Workflows

### 1. The Visitor Journey
1. **Registration:** Receptionist enters visitor details and captures purpose.
2. **QR Generation:** System generates a unique, AES-256 encrypted QR code.
3. **Verification:** Watchman scans the QR code at the gate; `check_in_time` is logged.
4. **Checkout:** A final scan logs the `check_out_time`, moving the visitor to history.

### 2. The Student "Night-Out" Request
1. **Application:** Student submits a request with reasons and dates.
2. **Chain of Command:** Request flows through Warden → HOD → Principal for approval.
3. **Notification:** Student receives real-time updates at every approval stage.
4. **Execution:** Once fully approved, a digital Gate Pass is issued for gate exit.

---

## 📂 Project Structure

### Backend (`/backend`)
```text
src/
├── auth/           # JWT, Guards, and Strategies
├── users/          # User Management & RBAC
├── visitors/       # Visitor Registration Logic
├── gate-pass/      # QR Encryption & Scanning
├── hostel/         # Approval Workflows
├── notifications/  # Event-driven Alerts
├── database/       # Drizzle Schema & Neon Config
└── main.ts         # Application Entry Point
Frontend (/frontend)
text
app/
├── (auth)/         # Login & Authentication Pages
├── (dashboard)/    # Role-specific Dashboard Layouts
├── components/     # Reusable UI & Shared Widgets
├── hooks/          # Custom React Hooks (useAuth, etc.)
├── lib/            # API Client & Utility Functions
└── types/          # TypeScript Definitions

🛠️ Installation & Setup
1. Prerequisites
Node.js (v18+)
npm / pnpm
Neon PostgreSQL Account

Lite
06:45
Markdown
# VGMS — Visitor & Gate Pass Management System

## 🌟 Overview

The **Visitor & Gate Pass Management System (VGMS)** is a comprehensive, enterprise-grade digital ecosystem designed to modernize campus security and administrative workflows. In many institutions, visitor logs and student leave requests are still handled via manual paper registers—a process that is slow, prone to errors, and impossible to track in real-time.

VGMS replaces these outdated methods with a high-performance, real-time platform that handles everything from **encrypted QR-based entry** to **multi-level approval hierarchies** for student hostel management.

---

## 🚀 Tech Stack

### 🎨 Frontend: The User Experience
Built with **Next.js 14**, leveraging the **App Router** for optimized performance.
- **Styling:** Tailwind CSS & Shadcn/UI for a professional, responsive interface.
- **State Management:** Zustand for lightweight session and notification handling.
- **Data Visualization:** Recharts for real-time analytics dashboards.
- **Tables:** TanStack Table for powerful, searchable data grids.

### ⚙️ Backend: The Engine
Powered by **NestJS**, ensuring a modular and scalable architecture.
- **Database Layer:** Drizzle ORM providing type-safe access to **Neon (PostgreSQL)**.
- **Security:** 
  - **JWT (JSON Web Tokens):** Secure authentication and Role-Based Access Control (RBAC).
  - **AES-256-CBC Encryption:** For tamper-proof QR code generation.
  - **Bcrypt:** Industry-standard password hashing.
- **Documentation:** Swagger (OpenAPI) for interactive API testing.

---

## ✨ Key Features

- **🔐 Advanced RBAC:** Granular access control for 9 distinct user roles.
- **🎫 Smart Gate Pass:** Encrypted QR code generation for secure entry and exit.
- **🏠 Hostel Workflow:** Multi-level approval system (Warden → HOD → Principal).
- **⏱️ Live Tracking:** Real-time monitoring of active visitors on campus.
- **🔔 Instant Notifications:** Role-specific alerts for approvals and security events.
- **📜 Audit Logs:** Complete transparency with detailed logging of all system actions.
- **📊 Analytics Dashboard:** Visual data representation for branch and campus statistics.

---

## 👥 The 9-Role Ecosystem

| Role | Primary Responsibility | Key Permissions |
| :--- | :--- | :--- |
| **Super Admin** | System Governance | Manage Branches, Global Audit Logs, Reports |
| **Branch Admin** | Branch Operations | User Management, Branch-specific Stats |
| **Receptionist** | Visitor Intake | Register Visitors, Issue Gate Passes |
| **Watchman** | Access Control | Scan QR Codes, Verify Entry/Exit |
| **Student** | Personal Requests | Apply for Night-out Passes, View History |
| **Warden** | Level 1 Approval | Review Student Requests & Initial Verification |
| **HOD** | Level 2 Approval | Academic Compliance Review |
| **Principal** | Final Approval | Ultimate Authority for Safety & High-level Requests |
| **Security Head** | Security Oversight | Monitor Live Counts & Investigate Alerts |

---

## 🔄 Core Workflows

### 1. The Visitor Journey
1. **Registration:** Receptionist enters visitor details and captures purpose.
2. **QR Generation:** System generates a unique, AES-256 encrypted QR code.
3. **Verification:** Watchman scans the QR code at the gate; `check_in_time` is logged.
4. **Checkout:** A final scan logs the `check_out_time`, moving the visitor to history.

### 2. The Student "Night-Out" Request
1. **Application:** Student submits a request with reasons and dates.
2. **Chain of Command:** Request flows through Warden → HOD → Principal for approval.
3. **Notification:** Student receives real-time updates at every approval stage.
4. **Execution:** Once fully approved, a digital Gate Pass is issued for gate exit.

---

## 📂 Project Structure

### Backend (`/backend`)
```text
src/
├── auth/           # JWT, Guards, and Strategies
├── users/          # User Management & RBAC
├── visitors/       # Visitor Registration Logic
├── gate-pass/      # QR Encryption & Scanning
├── hostel/         # Approval Workflows
├── notifications/  # Event-driven Alerts
├── database/       # Drizzle Schema & Neon Config
└── main.ts         # Application Entry Point
Frontend (/frontend)
text
app/
├── (auth)/         # Login & Authentication Pages
├── (dashboard)/    # Role-specific Dashboard Layouts
├── components/     # Reusable UI & Shared Widgets
├── hooks/          # Custom React Hooks (useAuth, etc.)
├── lib/            # API Client & Utility Functions
└── types/          # TypeScript Definitions

🛠️ Installation & Setup
1. Prerequisites
Node.js (v18+)
npm / pnpm
Neon PostgreSQL Account

2. Backend Setup
Navigate to /backend and create a .env file:
DATABASE_URL=your_neon_db_url
JWT_SECRET=your_jwt_secret
QR_SECRET_KEY=32_byte_hex_key
FRONTEND_URL=http://localhost:3000

then run:
npm install
npx drizzle-kit push:pg
npm run start:dev

3. Frontend Setup
Navigate to /frontend and create a .env.local file:
NEXT_PUBLIC_API_URL=http://localhost:3001/api

then run:
npm install
npm run dev

VGMS — Securing campuses, one scan at a time.

