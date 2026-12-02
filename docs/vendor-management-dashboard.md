# Vendor Management Dashboard — Documentation

A client-side **Vendor Management** SPA built with **React 19**, **Vite 8**, **TypeScript**, **Tailwind CSS v4**, **Base UI**, **react-select**, and **react-i18next**. It manages external CNC machining & manufacturing vendors, product/purchase orders, order assignments, user roles, and vendor payments.

---

## 1. Routes & Navigation

All routes are registered statically in [`src/App.tsx`](../src/App.tsx) and sidebar navigation is configured in [`src/components/layout/app-layout/sidebar/data.tsx`](../src/components/layout/app-layout/sidebar/data.tsx).

| Route | Sidebar Key | Page Component | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | — | `Navigate` → `/vendor` | Default entry redirects to Vendor Dashboard |
| `/vendor` | `vmDashboard` | `VendorDashboardPage` | Aggregate order KPIs, yield rate, vendor summary |
| `/vendor/roles` | `vmRoleManager` | `RoleManagerPage` | Manage internal/external users (`Admin`, `Manager`, `Customer`) |
| `/vendor/product-orders` | `vmProductOrders` | `ProductOrderListPage` | Create, filter, inspect, and assign product orders |
| `/vendor/vendor-list` | `vmVendorList` | `VendorListPage` | Vendor company directory with GSTIN, PAN, billing address CRUD |
| `/vendor/assign-order` | `vmAssignOrder` | `AssignOrderPage` | Assign orders to vendors, set dates, extra qty, and status |
| `/vendor/payments` | `vmPayments` | `VendorPaymentManagementPage` | Track invoices, TDS/GST, paid/partial/pending/overdue payments |
| `/signin` | — | `SignInPage` | Email & password login screen (`AuthLayout`) |
| `/signup` | — | `SignUpPage` | Account registration screen (`AuthLayout`) |

---

## 2. Module Breakdown

### 2.1 Vendor Dashboard (`/vendor`)
- **File:** [`src/pages/main/vendor/dashboard/index.tsx`](../src/pages/main/vendor/dashboard/index.tsx)
- **Data Sources:** `dummyVendorOrdersData`, `dummyVendorsData` from [`src/pages/main/erp/vendors/data.ts`](../src/pages/main/erp/vendors/data.ts)
- **Features:**
  - **Top KPI Cards (6):** Total Orders, Assigned, Unassigned, In Production, Delivered, Active Vendors.
  - **Quantity & Value Summary (4):** Total Given Qty, Completed Qty (with Yield Rate `%`), Rejected Qty (QC fail), Total Order Value (`₹`).
  - **Per-Vendor Performance Summary:** Sorted by total order amount, showing order count, total/completed/rejected quantities, and in-production count.
  - **Order Status Breakdown & Recent Orders:** Counts across `draft`, `assigned`, `in_production`, `quality_inspection`, `dispatched`, and `delivered`.

---

### 2.2 Role Manager (`/vendor/roles`)
- **File:** [`src/pages/main/vendor/role-manager/index.tsx`](../src/pages/main/vendor/role-manager/index.tsx)
- **Roles:** `Admin`, `Manager`, `Customer`
- **Features:**
  - Role filter (`All`, `Admin`, `Manager`, `Customer`).
  - User table displaying name, email, phone, role badge, department, and `active` / `inactive` status.
  - Slide-over `Sheet` form for adding and editing users (uses `ReactSelect` for Role and Status).
  - Delete confirmation `Dialog`.

---

### 2.3 Product Orders (`/vendor/product-orders`)
- **File:** [`src/pages/main/vendor/product-orders/index.tsx`](../src/pages/main/vendor/product-orders/index.tsx)
- **Features:**
  - **Filtering & Pagination:** Search by PO number, product name, SKU, vendor, or revision; filter by Year, Month, and Status; 10 items per page.
  - **Summary Stats:** Filtered total quantity, total value, and assigned count.
  - **Create Product Order (`Sheet`):** Captures PO number, revision, product name, SKU, category (`ReactSelect`), CNC material, machine required, given/extra quantity, unit price, priority (`ReactSelect`), optional vendor assignment (`ReactSelect`), dates, initial status (`ReactSelect`), and notes.
  - **View & Assign Modals:** Inspect full order specs or quickly assign/update an order's vendor and schedule.

---

### 2.4 Vendor List (`/vendor/vendor-list`)
- **File:** [`src/pages/main/vendor/vendor-list/index.tsx`](../src/pages/main/vendor/vendor-list/index.tsx)
- **Features:**
  - **Summary KPIs (3):** Total Vendors, Active, Inactive.
  - **Vendor Directory Table:** Company name & code, owner/contact person, phone & email, GSTIN & PAN, billing address, payment terms, status, and actions (`View`, `Edit`, `Delete`).
  - **Add / Edit Vendor (`Sheet`):** Company info (name, GSTIN, PAN, payment terms via `ReactSelect`, category/specialization), owner/contact details, and billing address.
  - **View Vendor Drawer (`Sheet`):** Displays primary contact, tax/registration details, credit terms, rating, and registered billing address.
  - **Delete Confirmation (`Dialog`):** Confirms removal from local state.

---

### 2.5 Assign Order (`/vendor/assign-order`)
- **File:** [`src/pages/main/vendor/assign-order/index.tsx`](../src/pages/main/vendor/assign-order/index.tsx)
- **Features:**
  - **KPIs:** Total orders, assigned, unassigned, total extra buffer quantity, and total value.
  - **Filters:** Search query, vendor filter, status filter, and year filter (10 items per page).
  - **Create / Edit Assignment (`Sheet`):** Select an order and vendor (`ReactSelect`), set given date, target delivery due date, extra buffer quantity, workflow status (`draft` → `assigned` → `in_production` → `quality_inspection` → `dispatched` → `delivered`), and notes.
  - **View & Delete:** Inspect assignment details in a `Sheet` or remove via `Dialog`.

---

### 2.6 Payment Management (`/vendor/payments`)
- **File:** [`src/pages/main/vendor/payment-management/index.tsx`](../src/pages/main/vendor/payment-management/index.tsx)
- **Payment Statuses:** `paid`, `partial`, `pending`, `overdue`
- **Payment Modes:** `NEFT / RTGS`, `Cheque`, `Wire Transfer`, `UPI Business`, `Letter of Credit`
- **Features:**
  - Tracks payment reference, PO number, vendor, invoice number/date/due date, total/paid/balance amounts, TDS deducted, GST amount, and transaction reference.
  - Full CRUD drawers (`Sheet`) and confirmation dialogs (`Dialog`) with `ReactSelect` dropdowns.

---

## 3. Shared UI & Technical Notes

- **Dropdowns (`ReactSelect`):** [`src/components/ui/react-select.tsx`](../src/components/ui/react-select.tsx) wraps `react-select` with Tailwind v4 dark/light styling, `menuPortalTarget={document.body}`, and high `zIndex` (`999999`) so dropdowns work cleanly inside `Sheet` and `Dialog` drawers (which use `modal={false}` in [`sheet.tsx`](../src/components/ui/sheet.tsx) and [`dialog.tsx`](../src/components/ui/dialog.tsx)).
- **Authentication UI:** [`src/pages/others/auth/layout.tsx`](../src/pages/others/auth/layout.tsx) renders the **Vendor Management** branded auth layout, and [`src/pages/others/auth/sign-in/index.tsx`](../src/pages/others/auth/sign-in/index.tsx) provides email/password sign-in without social login buttons.
- **i18n Locales:** Translation files live in `src/messages/en.json`, `src/messages/es.json`, and `src/messages/de.json`.

---

## 4. Development Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server (`http://localhost:5173`) |
| `npm run build` | Type-check (`tsc -b`) and build production bundle (`vite build`) |
| `npm run lint` | Run Oxlint and ESLint across the repository |
| `npm run format` | Format code with Prettier |
