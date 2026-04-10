# React JS Dashboard App

Mini app dashboard for testing integrasi API dengan fitur login dan CRUD.

## Snapshots

Screenshot Feature

![login](./public/screenshots/login-page.png)

![home](./public/screenshots/home-page.png)

![product](./public/screenshots/product-list.png)

![product-detail](./public/screenshots/product-detail.png)

## Fitur Utama

- **Sistem Autentikasi**
  - Login dengan username dan password
  - Session management
  - Protected routes (halaman terproteksi)

- **Manajemen Produk (CRUD)**
  -  **Create** - Tambah produk baru
  -  **Read** - Lihat daftar produk dengan search dan pagination
  -  **Update** - Edit informasi produk
  -  **Delete** - Hapus produk dengan konfirmasi

## Tech Stack

| Teknologi | Versi | 
|-----------|-------|
| **React** | 19.1.0 | 
| **Vite** | 6.3.5 |
| **React Router** | 7.5.0 |
| **Zustand** | 5.0.3 |
| **Axios** | 1.8.4 | 
| **Tailwind CSS** | 3.4.0 | 
| **Lucide React** | 0.510.0 |

## API

Aplikasi ini menggunakan **DummyJSON** sebagai API server:
- **Auth API**: `https://dummyjson.com/docs/auth`
- **Product API**: `https://dummyjson.com/docs/products`

### Login

Gunakan akun demo untuk login:

| Field | Value |
|-------|-------|
| Username | `emilys` |
| Password | `emilyspass` |

## Struktur Project

```
react-js/
├── public/                 # Static files
├── src/
│   ├── components/         # Reusable components
│   │   ├── layout/        # Layout components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Layout.jsx
│   │   ├── ui/            # UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── Search.jsx
│   │   └── common/        # Common components
│   │       ├── PrivateRoute.jsx
│   │       └── LoadingSpinner.jsx
│   ├── pages/             # Halaman aplikasi
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Home.jsx
│   │   └── Products/      # Product pages
│   │       ├── ProductList.jsx
│   │       ├── ProductDetail.jsx
│   │       └── ProductForm.jsx
│   ├── store/             # Zustand stores
│   │   ├── authStore.js   # Auth state management
│   │   └── productStore.js # Product state management
│   ├── services/          # API services
│   │   └── api.js
│   ├── utils/             # Utility functions
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Dependencies & scripts
├── tailwind.config.js     # Tailwind configuration
├── vite.config.js         # Vite configuration
└── README.md              # This file
```

## Authentication Flow

1. User masukkan username & password
2. Frontend mengirim request ke `/auth/login`
3. Server mengembalikan token dan user data
4. Token disimpan di Zustand store (dengan persist)
5. User di-redirect ke halaman Home
6. Token digunakan untuk request berikutnya
7. Logout menghapus token dan redirect ke Login
