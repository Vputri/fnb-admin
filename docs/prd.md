# Product Requirements Document (PRD) - Aplikasi Microsite FnB

## 1. Informasi Dasar Produk

| Item | Deskripsi |
| :--- | :--- |
| **Nama Produk** | Microsite Bisnis FnB (Brand/Lokasi Tunggal & Multi-Outlet) |
| **Versi Dokumen** | 1.1 (Expanded) |
| **Tanggal Pembuatan** | 6 Desember 2025 |
| **Pemilik Produk (PO)** | [Nama Anda/Tim Produk] |
| **Target Rilis** | Q1/Q2 [Tahun Berikutnya] |

## 2. Tujuan dan Sasaran (Goals and Objectives) 🎯

Tujuan utama dari microsite ini adalah untuk menjadi hub digital tunggal (central hub) bagi pelanggan, menyediakan akses mudah ke informasi penting, menu, promosi, dan saluran pemesanan, dengan fokus pada kecepatan dan pengalaman mobile.

| Kategori | Tujuan | Metrik Sukses (KPI) |
| :--- | :--- | :--- |
| **Bisnis** | Meningkatkan konversi pemesanan langsung (direct order) dan mengurangi ketergantungan pada platform pihak ketiga untuk penemuan info dasar. | Peningkatan 15% dalam jumlah transaksi direct order vs. bulan sebelumnya. |
| **Pengalaman Pengguna (UX)** | Memastikan kemudahan akses informasi menu dan lokasi dalam < 3 klik. | Tingkat Bounce Rate di bawah 35%; Average Session Duration > 1.5 menit (indikasi membaca menu). |
| **Pemasaran** | Memperluas database pelanggan untuk pemasaran ulang (retargeting). | Peningkatan 20% dalam pendaftaran newsletter atau program loyalitas. |

## 3. Audiens Target & User Stories

### Audiens
*   **Foodie Explorer**: Mencari tempat baru yang viral atau menarik secara visual.
*   **Loyal Customer**: Ingin cek menu terbaru atau promo sebelum berkunjung.
*   **Dine-in Customer**: Ingin memesan makanan langsung dari meja (Dine-in) tanpa antri di kasir.

### User Stories
1.  **Sebagai calon pelanggan**, saya ingin melihat foto menu yang menggugah selera agar saya tertarik untuk memesan.
2.  **Sebagai pelanggan yang lapar**, saya ingin segera menemukan tombol "Pesan Online" tanpa harus scroll terlalu jauh.
3.  **Sebagai pengunjung fisik**, saya ingin melihat lokasi di peta dan mendapatkan petunjuk arah (Google Maps link) dengan satu klik.
4.  **Sebagai pelanggan hemat**, saya ingin melihat daftar promo yang sedang berlaku hari ini.

## 4. Spesifikasi Fitur Detail (Detailed Scope)

### 4.1. Halaman Beranda (Landing Page & Navigation)
**Komponen:**
*   **Hero Section**: Slider/Carousel gambar full-width atau Video pendek loop. Overlay teks headline (contoh: "Rasakan Kelezatan Autentik") + CTA Utama ("Lihat Menu").
*   **Quick Info Bar**: Sticky di bagian atas/bawah mobile berisi Status Buka/Tutup, dan Link Lokasi.
*   **Highlight Categories**: Ikon cepat ke kategori menu utama (misal: "Kopi", "Makanan Berat", "Dessert").
*   **Story/About Us**: Ringkasan singkat tentang brand (maksimal 1 paragraf) dengan foto owner/chef atau suasana outlet.

### 4.2. Menu Digital Interaktif (Menu Page)
**Struktur Data Menu:**
*   **Kategori**: (e.g., Signature Coffee, Main Course).
*   **Item**: Nama, Deskripsi, Harga, Harga Coret (jika diskon), Tag (Best Seller, Pedas, Vegan).
*   **Visual**: Foto High-Res (WebP format), bisa diklik untuk zoom (lightbox).
*   **Search & Filter**: Pencarian nama menu dan filter berdasarkan kategori.

### 4.3. Lokasi & Store Locator
**Fitur:**
*   **Single Outlet**: Embed Google Maps, Alamat teks lengkap, Tombol "Get Directions" (deeplink ke App Maps).
*   **Multi Outlet**: Dropdown pilih kota/area. List outlet terdekat (bisa request geolocation browser).
*   **Jam Operasional**: Tampilan dinamis "Buka Sekarang" / "Tutup, Buka jam 09.00".

### 4.4. Promosi & Penawaran
**Fitur:**
*   **Promo Cards**: List promo aktif dengan S&K singkat, Periode berlaku, dan Kode Promo (jika ada).
*   **Copy Code**: Fitur satu klik 'Copy' untuk kode promo.

### 4.5. Integrasi Pemesanan (Direct Order & Dine-in)
**Mekanisme:**
*   **QR Order / Dine-in**: Pelanggan di lokasi dapat memindai QR Code di meja atau memilih opsi "Makan di Tempat" untuk memesan langsung.
*   **Floating Action Button (FAB)**: Tombol melayang di pojok kanan bawah "Pesan Sekarang" yang mengarahkan ke sistem pemesanan internal (Keranjang Belanja) atau WhatsApp.
*   **Input Nomor Meja**: Jika memilih Dine-in, sistem akan meminta input nomor meja.
*   **Metode Pembayaran**: Mendukung pembayaran digital (QRIS, E-Wallet) untuk mempercepat transaksi.

## 5. Model Data (Logical Schema)

Untuk mendukung pengembangan API, berikut adalah entitas data yang dibutuhkan:

**1. StoreConfig**
*   `name`: String
*   `logo_url`: String
*   `primary_color`: Hex Code
*   `social_links`: Array of { platforms, url }

**2. MenuCategory**
*   `id`: UUID
*   `name`: String
*   `display_order`: Integer

**3. MenuItem**
*   `id`: UUID
*   `category_id`: UUID
*   `name`: String
*   `description`: Text
*   `price`: Decimal
*   `original_price`: Decimal (optional)
*   `image_url`: String
*   `is_available`: Boolean
*   `tags`: Array [String] (e.g. 'new', 'bestseller')

**4. Outlet**
*   `name`: String
*   `address`: Text
*   `coordinates`: { lat, lng }
*   `maps_url`: String
*   `opening_hours`: JSON (Sen-Min)

**5. Promotion**
*   `title`: String
*   `image_url`: String
*   `description`: Text
*   `valid_until`: DateTime
*   `promo_code`: String

## 6. Persyaratan Teknis & Non-Functional

| Aspek | Detail Spesifikasi |
| :--- | :--- |
| **Frontend Framework** | React.js (Vite) atau Next.js (SSG/ISR recommended). Menggunakan Tailwind CSS untuk styling. |
| **CMS/Backend** | Headless CMS (Strapi/Contentful) atau Custom Larvel/Node.js API. |
| **Image Optimization** | Semua gambar wajib format WebP, dikompresi, dan *lazy-loaded*. |
| **PWA (Progressive Web App)** | Opsional tapi disarankan: Manifest.json untuk "Add to Homescreen". |
| **Analytics** | Event tracking pada: Klik tombol "Pesan", Klik "Get Directions", View "Menu Details". |

## 7. Kriteria Desain (UI/UX)
*   **Mobile First**: Desain diutamakan untuk layar 360-420px width.
*   **Thumb Zone**: Area interaktif penting berada di jangkauan ibu jari (bagian bawah layar).
*   **Dark Mode Support**: Otomatis mengikuti preferensi sistem pengguna.