# Nuxt CRUD App

Aplikasi CRUD sederhana menggunakan Nuxt 3. Ada fitur untuk manage items, specification groups, work orders, dan checklists.

## Cara Menjalankan

### 1. Install Dependencies
```bash
npm install
```

### 2. Jalankan Development Server
```bash
npm run dev
```

Aplikasi akan jalan di `http://localhost:3000`

### 3. Build untuk Production
```bash
npm run build
npm run preview
```

## Struktur Project

- `pages/` - Halaman aplikasi (index, items, specification, work-order, checklist)
- `components/` - Vue components (ItemForm, ItemList, Sidebar)
- `server/api/` - API endpoints
- `server/utils/` - Helper functions (jsonStore.js untuk baca tulis file)
- `data/` - File JSON untuk simpan data (items, specifications, work-orders, checklists)

## Feature

### 1. Item Manager (`/items`)
- Create, edit, delete items
- Input fields: name, description, category, price

### 2. Specification Groups (`/specification`)
- Manage specification groups
- Input: name, vessel, group no, sort order

### 3. Work Order Master (`/work-order`)
- Create dan manage work orders
- Input: order id, description, status, priority, due date

### 4. Checklist (`/checklist`)
- Buat checklist dengan items
- Toggle completion status per item
- Track progress

### 5. Dashboard (`/`)
- Overview dari semua data
- Summary stats
- Quick view untuk quotes, jobs, specs, dan work orders
- Charts (pie chart dan bar chart)

## API Endpoints

### Items
- `GET /api/items` - Get semua items
- `POST /api/items` - Create item baru
- `PUT /api/items/[id]` - Update item
- `DELETE /api/items/[id]` - Delete item

### Specifications
- `GET /api/specifications` - Get semua specs
- `POST /api/specifications` - Create spec
- `PUT /api/specifications/[id]` - Update spec
- `DELETE /api/specifications/[id]` - Delete spec

### Work Orders
- `GET /api/work-orders` - Get semua work orders
- `POST /api/work-orders` - Create work order
- `PUT /api/work-orders/[id]` - Update work order
- `DELETE /api/work-orders/[id]` - Delete work order

### Checklists
- `GET /api/checklists` - Get semua checklists
- `POST /api/checklists` - Create checklist
- `PUT /api/checklists/[id]` - Update checklist
- `DELETE /api/checklists/[id]` - Delete checklist

## Data Storage

Data disimpan di folder `data/` menggunakan file JSON:
- `items.json` - Item data
- `specifications.json` - Specification groups
- `work-orders.json` - Work orders
- `checklists.json` - Checklists

File akan diupdate otomatis saat ada perubahan data.

## Notes

- Aplikasi menggunakan server-side file storage, jadi data bertahan antar session
- Semua CRUD operations sudah lengkap dan berfungsi
- Dashboard menampilkan data real-time dari API
