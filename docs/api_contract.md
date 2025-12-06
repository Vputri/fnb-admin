# API Contract - FnB Microsite

Document Version: 1.0
Date: 2025-12-06

## Overview
This document defines the API endpoints required by the FnB Microsite frontend to communicate with the backend/CMS.

**Base URL**: `https://api.example-fnb-brand.com/v1` (Production)

**Content-Type**: `application/json`

---

## 1. General Configuration

### Get Store Configuration
Fetch global settings, branding, and social links.

*   **Endpoint**: `GET /config`
*   **Response**: `200 OK`

```json
{
  "data": {
    "store_name": "Kopi Senja Utama",
    "logo_url": "https://cdn.example.com/logo.webp",
    "theme": {
      "primary_color": "#FF5733",
      "secondary_color": "#1A1A1A",
      "font_family": "Inter, sans-serif"
    },
    "social_media": [
      {
        "platform": "instagram",
        "url": "https://instagram.com/kopisenja",
        "handle": "@kopisenja"
      },
      {
        "platform": "tiktok",
        "url": "https://tiktok.com/@kopisenja",
        "handle": "@kopisenja"
      },
      {
        "platform": "whatsapp",
        "url": "https://wa.me/628123456789",
        "label": "Chat Admin"
      }
    ]
  }
}
```

---

## 2. Landing Page Content

### Get Hero Banners
Fetch sliders or hero images for the homepage.

*   **Endpoint**: `GET /content/hero`
*   **Response**: `200 OK`

```json
{
  "data": [
    {
      "id": 1,
      "image_url": "https://cdn.example.com/banner1.webp",
      "mobile_image_url": "https://cdn.example.com/banner1-mobile.webp",
      "headline": "Rasa Baru, Semangat Baru",
      "subheadline": "Cobain menu season summer kami!",
      "cta_text": "Lihat Menu",
      "cta_link": "/menu"
    }
  ]
}
```

---

## 3. Menus

### Get All Menus
Fetch grouped menu items. This response can be heavy, so it might be cached by the frontend.

*   **Endpoint**: `GET /menus`
*   **Query Params**:
    *   `outlet_id` (optional): Filter menu availability by outlet.
*   **Response**: `200 OK`

```json
{
  "data": [
    {
      "id": "cat-001",
      "name": "Signature Coffee",
      "display_order": 1,
      "items": [
        {
          "id": "item-101",
          "name": "Kopi Gula Aren",
          "description": "Espresso dengan susu fresh milk dan gula aren asli.",
          "price": 25000,
          "original_price": 30000,
          "image_url": "https://cdn.example.com/kopi-aren.webp",
          "is_available": true,
          "is_sold_out": false,
          "tags": ["bestseller", "sweet"],
          "variants": [
            { "name": "Hot", "price_adjustment": 0 },
            { "name": "Ice", "price_adjustment": 2000 }
          ]
        }
      ]
    },
    {
      "id": "cat-002",
      "name": "Pastry",
      "display_order": 2,
      "items": []
    }
  ]
}
```

---

## 4. Locations

### Get Outlets
Fetch list of physical store locations.

*   **Endpoint**: `GET /outlets`
*   **Response**: `200 OK`

```json
{
  "data": [
    {
      "id": "outlet-01",
      "name": "Cabang Jakarta Selatan",
      "address": "Jl. Senipati No. 10, Kebayoran Baru",
      "city": "Jakarta",
      "coordinates": {
        "lat": -6.225013,
        "lng": 106.809314
      },
      "maps_url": "https://goo.gl/maps/example",
      "phone": "+6221773822",
      "opening_hours": "08:00 - 22:00",
      "is_open_now": true,
      "facilities": ["Wifi", "Outdoor", "Parking"]
    }
  ]
}
```

---

## 5. Promotions

### Get Active Promotions
Fetch list of active marketing campaigns.

*   **Endpoint**: `GET /promotions`
*   **Response**: `200 OK`

```json
{
  "data": [
    {
      "id": "promo-55",
      "title": "Buy 1 Get 1 Free",
      "description": "Beli Kopi varian apa saja, gratis Iced Tea.",
      "banner_url": "https://cdn.example.com/promo-b1g1.webp",
      "promo_code": "HEMAT55",
      "start_at": "2025-12-01T00:00:00Z",
      "end_at": "2025-12-31T23:59:59Z",
      "terms": [
        "Hanya berlaku dine-in",
        "Tidak bisa digabung promo lain"
      ]
    }
  ]
}
```

---

## 6. Integrations & Order

## 6. Ordering & Payment

### Get Ordering Configuration
Check if the outlet supports dine-in ordering and get necessary configuration.

*   **Endpoint**: `GET /outlets/{id}/order-config`
*   **Response**: `200 OK`

```json
{
  "data": {
    "enable_dine_in": true,
    "enable_direct_order": true,
    "whatsapp_order": "https://wa.me/62812...?text=Halo%20mau%20pesan",
    "table_qr_prefix": "https://app.example.com/order?table=",
    "payment_methods": ["qris", "cash", "ewallet"]
  }
}
```

---

## Error Handling

Standard HTTP Error Codes:
*   `400 Bad Request`: Validation error.
*   `401 Unauthorized`: API Key missing or invalid.
*   `404 Not Found`: Resource not found.
*   `500 Internal Server Error`: Server issue.

**Error Response Format:**
```json
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "Outlet with ID 'outlet-99' not found.",
    "trace_id": "req-12345xyz"
  }
}
```
