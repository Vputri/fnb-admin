# Product Requirements Document (PRD) - Customer Front-end

## 1. Informasi Dasar
| Item | Deskripsi |
| :--- | :--- |
| **Produk** | FnB Customer Microsite (Client Facing) |
| **Platform** | Web Mobile (PWA Ready) |
| **Tech Stack** | Next.js (Optimization), Tailwind CSS (Aesthetics) |
| **Fokus Utama** | Kecepatan Load, Estetika Visual (Appetizing), Kemudahan Order (UX) |

## 2. User User (Pelanggan)
1.  **Walk-in Customer**: Scan QR di meja -> Lihat Menu -> Pesan & Bayar -> Tunggu Makanan.
2.  **Online Customer**: Buka Link dari Bio IG/WA -> Lihat Menu -> Pesan Delivery/Pickup (via WA).

## 3. Fitur Utama & Spesifikasi

### 3.1. Landing & Brand Experience
*   **Hero Visual**: Video/Image full screen yang menggugah selera.
*   **Sticky Navigation**: Tombol "Menu" & "Cart" yang selalu mudah dijangkau (Thumb friendly).
*   **Outlet Selector**: Jika brand punya banyak cabang, deteksi lokasi user otomatis.

### 3.2. Digital Menu (Catalog)
*   **Grid/List View**: Tampilan menu dengan foto besar (high-res WebP).
*   **Smart Search**: Cari "Kopi", "Pedas", "Promo".
*   **Product Detail**: Modal popup cepat untuk lihat detail, pilih varian (Hot/Ice), dan add-ons (Extra Shot).

### 3.3. Ordering System (Dine-in & Direct)
*   **QR Scanner Context**: Jika link dibuka dari scan QR Meja (e.g. `?table=12`), otomatis set mode "Dine-in".
*   **Cart Management**: Tambah/Kurang item, tambah catatan ("Jangan pakai daun bawang").
*   **Checkout Flow**: Form simpel (Nama, No WA) -> Pilih Pembayaran -> Konfirmasi.

### 3.4. Order Status Tracking
*   **Real-time Status**: Halaman khusus untuk cek status: "Menunggu Konfirmasi" -> "Diproses" -> "Diantar".

## 4. Requirement Teknis (Non-Functional)
*   **Performance**: LCP (Largest Contentful Paint) < 2.5s.
*   **SEO**: Implementasi Schema.org untuk 'Restaurant' dan 'Menu'.
*   **Design System**: Menggunakan warna brand yang konsisten, animasi mikro (framer-motion) saat add-to-cart.
