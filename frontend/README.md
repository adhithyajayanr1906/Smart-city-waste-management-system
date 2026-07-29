# Smart Waste Management System — Frontend

QR-Based Smart Waste Bin Monitoring and Complaint Management System (React frontend).

## 1. How to Run

```bash
cd frontend
npm install
npm run dev
```

Open the printed local URL (e.g. `http://localhost:5173`).

Build for production:
```bash
npm run build
npm run preview
```

`npm run dev` and `npm run build` have both been verified to complete with no errors and no browser console errors.

## 2. Folder Structure

```
frontend/
├── public/
├── src/
│   ├── assets/{images,logo}/
│   ├── components/
│   │   ├── AdminSidebar.jsx
│   │   ├── AdminLayout.jsx      (extra glue component, see note below)
│   │   ├── Header.jsx
│   │   ├── StatCard.jsx
│   │   ├── BinTable.jsx
│   │   ├── ReportTable.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ConfirmModal.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ReportBin.jsx
│   │   ├── ReportSuccess.jsx
│   │   ├── NotFound.jsx
│   │   └── admin/
│   │       ├── AdminLogin.jsx
│   │       ├── AdminDashboard.jsx
│   │       ├── ManageBins.jsx
│   │       └── ManageReports.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── binService.js
│   │   ├── reportService.js
│   │   └── adminService.js
│   ├── data/mockData.js
│   ├── styles/{global,public,admin,responsive}.css
│   ├── utils/dateFormatter.js
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

**Note on `AdminLayout.jsx`:** this one file was not in the original spec's component list but was added because section 10 asks for a "reusable admin layout" (sidebar + collapsible mobile menu + content wrapper). Without it, the topbar/sidebar-toggle markup would have to be duplicated in Dashboard, Manage Bins, and Manage Reports. `AdminSidebar.jsx` itself is unchanged from the spec.

## 3. NPM Packages Installed

- `react`, `react-dom` — UI library
- `react-router-dom` — routing (`useParams`, `useNavigate`, `NavLink`, etc.)
- `axios` — HTTP client (used inside `services/`, ready for Spring Boot)
- `vite`, `@vitejs/plugin-react` — build tooling (dev dependencies)

No Redux, no TypeScript, no Next.js, no UI frameworks — matches the requested scope.

## 4. Routing

| Route | Page | Access |
|---|---|---|
| `/` | Home | Public |
| `/report/:locationCode` | ReportBin | Public (QR entry point) |
| `/report-success` | ReportSuccess | Public |
| `/admin/login` | AdminLogin | Public |
| `/admin/dashboard` | AdminDashboard | Admin (mock session required) |
| `/admin/bins` | ManageBins | Admin (mock session required) |
| `/admin/reports` | ManageReports | Admin (mock session required) |
| `*` | NotFound | Any invalid path |

`locationCode` is read with `useParams()` in `ReportBin.jsx` and looked up against `mockLocations` (e.g. `LIBRARY` → "College Library"). Admin routes are wrapped in a small `RequireAdminAuth` guard inside `App.jsx` that checks `isAdminLoggedIn()` from `adminService.js` and redirects to `/admin/login` if there's no session.

## 5. Mock Data (`src/data/mockData.js`)

Contains, purely for frontend development:
- `mockLocations` — locationCode → location name map (LIBRARY, CANTEEN, CSE-BLOCK, MAIN-BLOCK, HOSTEL)
- `mockBins` — 10 sample bins spread across the 5 locations
- `mockReports` — 5 sample submitted reports
- `mockDashboardStats` — static dashboard numbers
- `problemTypeOptions` — dropdown options for the report form
- `MOCK_ADMIN_CREDENTIALS` — temporary admin login (see below)

This file will simply stop being imported once every service function is swapped for a real Axios call.

## 6. Service Layer

- **`api.js`** — one shared Axios instance (`baseURL: http://localhost:8080/api`), with interceptor placeholders for auth tokens.
- **`binService.js`** — `getAllBins`, `getBinsByLocation`, `addBin`, `updateBin`, `deleteBin`, `markBinCleaned`, `markBinReplaced`.
- **`reportService.js`** — `createReport`, `getAllReports`, `updateReportStatus`.
- **`adminService.js`** — `loginAdmin`, `isAdminLoggedIn`, `getDashboardStats`, `logoutAdmin`.

Every function currently reads/writes an in-memory copy of the mock data (with a short artificial delay so loading states are visible), and every function has the **exact future Axios call commented directly underneath it**. Pages never import `mockData.js` for reads/writes of bins or reports — only the service files do (Report location-name lookup on the QR page is the one small exception, since there's no dedicated "location service" in the spec).

## 7. How Spring Boot Will Replace Mock Services

For each function in `binService.js`, `reportService.js`, and `adminService.js`:
1. Delete the mock in-memory logic.
2. Uncomment the corresponding `api.get/post/put/delete(...)` line.
3. Nothing in any page/component needs to change, because pages only ever call the service function name, never the data shape logic directly.

Expected flow: **React Page → Service Function → `api.js` → Axios → Spring Boot REST API → MongoDB.**

## 8. Temporary Mock Admin Login (for testing only)

```
Username: admin
Password: admin123
```

This lives in `mockData.js` and is used by `adminService.js`. Replace with a real Spring Boot `/api/admin/login` call when the backend is ready (a comment marks exactly where in `adminService.js`).

## 9. Manual Test Checklist

- `/report/LIBRARY` → shows "College Library" info card ✅
- Submit report with empty bin number → inline validation error, no alert() ✅
- Fill bin number + "Overflowing Bin" → submits → `/report-success` ✅
- `/admin/login` with `admin` / `admin123` → redirects to dashboard ✅
- Manage Bins shows all 10 mock bins ✅
- "Mark Cleaned" updates the displayed timestamp ✅
- "Mark Replaced" updates the displayed date ✅
- Manage Reports shows all 5 mock reports, filter tabs work ✅
- "Mark Resolved" flips a pending report's badge to Resolved ✅
- Resize to a mobile width → sidebar collapses into a "☰ Menu" topbar, report form stays full-width and tappable ✅
- Invalid route (e.g. `/xyz`) → 404 page ✅
