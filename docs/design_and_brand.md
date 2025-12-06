# Identitas Brand & Panduan Desain (Design Guidelines)

## 1. Identitas Produk

### Usulan Nama: **"Servvo"**
*   **Asal Kata**: *Serve* (Melayani) + *Bravo/Vivo* (Semangat/Hidup).
*   **Filosofi**: Memberikan layanan yang cepat, hidup, dan memuaskan.
*   **Tagline**: *Serve Better, Taste Greater.*

### Logo Concept
*   **Simbol**: Tudung Saji (Cloche) yang membentuk senyuman atau centang (Checkmark).
*   **Makna**: Makanan tersaji (Service), Pelanggan senang (Smile), Order terkonfirmasi (Check).
*   **Gaya Visual**: Minimalis, Modern, Rounded Geometric.

## 2. Strategi Visual (Design System)

Agar Customer App dan Admin Dashboard terasa satu kesatuan (match) namun tetap fungsional sesuai tujuannya:

### A. Palet Warna (Color Palette)
Kita menggunakan **"Warm & Professional"** theme.

| Role | Warna Utama | Hex Code | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Primary** | **Terracotta Orange** | `#E07A5F` | **Customer App Dominant** (Button, Highlights). Warna nafsu makan & energi. |
| **Secondary** | **Deep Charcoal** | `#3D405B` | **Admin Dashboard Dominant** (Sidebar, Header). Warna fokus & profesional. |
| **Accent** | **Sage Green** | `#81B29A` | Indikator Sukses, Status "Ready", Harga Promo. |
| **Neutral** | **Oat/Warm White** | `#F4F1DE` | Background Customer App (kesan natural/organik). |
| **Neutral** | **White/Gray** | `#FFFFFF` | Background Admin (kesan bersih/data). |

### B. Tipografi (Typography)
Hanya gunakan SATU keluarga font untuk konsistensi di kedua platform.
*   **Font Family**: **`Plus Jakarta Sans`** atau **`Inter`**.
    *   Karakter: Modern, tinggi tingkat keterbacaan (readability), geometric tapi humanis.
*   **Scaling**:
    *   **Headings**: Bold / ExtraBold (Customer App pakai ukuran lebih masif/besar).
    *   **Customer Body**: Ukuran regular (16px) untuk kenyamanan baca menu.
    *   **Admin Body**: Ukuran slightly compact (14px) untuk memuat banyak data tabel.

### C. Bentuk & Komponen (Shape Language)
Gunakan prinsip **"Soft Industrial"**.
*   **Border Radius**: Konsisten `rounded-xl` (12px) atau `rounded-2xl` (16px) untuk Cards, Buttons, dan Modals. Hindari sudut tajam (`rounded-none`) agar terasa ramah.
*   **Shadows**:
    *   **Customer**: *Soft diffuse shadow* (kesan mengambang/elegan).
    *   **Admin**: *Crisp/No shadow*, gunakan border tipis (1px) untuk separasi data yang jelas.

### D. Ikonografi (Iconography)
Gunakan satu library ikon: **Lucide React** atau **Heroicons (Outline)**.
*   Konsistensi ketebalan garis (stroke width) 1.5px atau 2px.

## 3. Implementasi pada Platform

### Customer App (The "Stage")
*   **Vibe**: Gallery, Magazine, Immersive.
*   **Layout**: Full-width images, whitespace lega, sedikit garis pembatas.
*   **Interaksi**: Transisi halus (Framer Motion), button besar (Thumb-friendly).

### Admin Dashboard (The "Control Room")
*   **Vibe**: Cockpit, Spreadsheet, Clean.
*   **Layout**: Sidebar navigation, Data Tables padat informasi, Card ringkasan (Metrics).
*   **Interaksi**: Respons instan, notifikasi *snappy*, keyboard shortcuts.
