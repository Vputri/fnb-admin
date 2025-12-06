# Product Requirements Document (PRD) - Admin Dashboard

## 1. Informasi Dasar
| Item | Deskripsi |
| :--- | :--- |
| **Produk** | FnB Merchant Dashboard (Backoffice) |
| **Platform** | Web Desktop / Tablet (Responsive) |
| **Tech Stack** | Next.js / React, Tailwind CSS |
| **Fokus Utama** | Manajemen Data, Real-time Order Notification, Reporting |

## 2. User Target (Merchant)
1.  **Kasir/Server**: Menerima order masuk, update status pesanan.
2.  **Kitchen/Barista**: Melihat antrian pesanan (jika dashboard dipakai di dapur).
3.  **Owner/Manager**: Mengatur menu, harga, stok, dan melihat laporan omzet.

## 3. Fitur Utama & Spesifikasi

### 3.1. Authentication & Role Management
*   **Login**: Email/Password secure login.
*   **Roles**: Super Admin (Owner), Staff (Kasir/Kitchen).

### 3.2. Order Management (POS Lite)
*   **Real-time Incoming Order**: Notifikasi suara/popup saat order baru masuk dari Customer App.
*   **Kanban/List View**: Status pesanan: New -> Preparation -> Ready -> Completed/Served.
*   **Action**: Accept Order, Reject (jika stok habis), Print Struk (Bluetooth/USB Thermal Printer).

### 3.3. Menu Management (CMS)
*   **CRUD Menu**: Tambah produk baru, upload foto, set harga & varian.
*   **Stock Control**: Toggle "Available" / "Sold Out" yang langsung update di Customer App (real-time).
*   **Category Management**: Atur urutan kategori menu.

### 3.4. Table & QR Management
*   **Table Layout**: Daftar meja yang tersedia.
*   **Generate QR**: Sistem otomatis membuat QR Code unik untuk setiap meja (dicetak & ditempel).

### 3.5. Reporting & Analytics
*   **Sales Summary**: Total penjualan hari ini, minggu ini, bulan ini.
*   **Best Seller**: Top 10 menu paling laku.
*   **Traffic Logs**: Jam-jam paling ramai.

## 4. Requirement Teknis
*   **Real-time**: Menggunakan WebSocket / Polling / Server-Sent Events (SSE) agar order masuk tanpa refresh page.
*   **Reliability**: Data harus akurat, tidak boleh ada order yang hilang (missing order).
