# Full API Contract (Backend Documentation)

**Version**: 2.0 (Full System)
**Base URL**: `https://api.example-fnb.com/v1`

---

## A. AUthentication Module

### 1. Admin Login
*   **POST** `/auth/login`
*   **Body**: `{ "email": "admin@fnb.com", "password": "***" }`
*   **Response**: `{ "token": "jwt_access_token", "user": { "role": "admin" } }`

---

## B. Public / Customer Module (No Auth / Guest Session)

### 1. Get Config & Brand Info
*   **GET** `/public/store-config`
*   **Desc**: Mendapatkan warna tema, logo, sosmed.

### 2. Get Menu List
*   **GET** `/public/menus`
*   **Query**: `?outlet_id=uuid`
*   **Desc**: List kategori dan menu aktif. Menu 'sold out' tetap muncul tapi disable.

### 3. Create Order
*   **POST** `/public/orders`
*   **Body**:
    ```json
    {
      "outlet_id": "uuid",
      "table_number": "12",
      "customer_name": "Budi",
      "items": [
        { "menu_id": "uuid", "qty": 1, "note": "Less sugar", "variant_id": "v1" }
      ],
      "payment_method": "cash" // or 'qris'
    }
    ```
*   **Response**: `{ "order_id": "ORD-2025-001", "payment_url": "..." }`

### 4. Track Order Status
*   **GET** `/public/orders/{order_id}`
*   **Response**: `{ "status": "COOKING", "estimated_time": "10 mins" }`

---

## C. Admin / Merchant Module (Protected: Bearer Token)

### 1. Dashboard Summary
*   **GET** `/admin/dashboard/stats`
*   **Desc**: Total omzet hari ini, jumlah order aktif.

### 2. Order Management
*   **GET** `/admin/orders`
    *   **Query**: `?status=PENDING` (Polling endpoint for new orders)
*   **POST** `/admin/orders/{id}/update-status`
    *   **Body**: `{ "status": "COOKING" }` (Updates user tracking page)

### 3. Menu Management (CMS)
*   **POST** `/admin/menus` (Add new menu)
*   **PUT** `/admin/menus/{id}` (Update price/stock)
*   **PATCH** `/admin/menus/{id}/stock`
    *   **Body**: `{ "is_available": false }` (Quick sold-out toggle)

### 4. QR Code Generator
*   **POST** `/admin/tables/generate-qr`
    *   **Body**: `{ "table_no": "15" }`
    *   **Response**: `{ "qr_image_url": "..." }`

---

## D. Webhooks (Payment Gateway)
*   **POST** `/webhooks/payment`
*   **Desc**: Menerima callback dari Midtrans/Xendit untuk update status pembayaran order menjadi 'PAID'.

---

## E. Data Models (Shared)

### Enum: OrderStatus
*   `PENDING`: Menunggu konfirmasi kasir.
*   `CONFIRMED`: Diterima kasir/pembayaran sukses.
*   `PREPARING`: Sedang dimasak.
*   `READY`: Siap disajikan/diantar ke meja.
*   `COMPLETED`: Selesai.
*   `CANCELLED`: Dibatalkan.
