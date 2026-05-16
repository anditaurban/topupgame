# Product Requirements Document (PRD) - Aslam Store

## 1. Project Overview
**Aslam Store** adalah platform e-commerce yang mengkhususkan diri dalam penjualan produk digital, terutama top-up game populer (Mobile Legends, Free Fire, PUBG Mobile, Genshin Impact, dll). Website ini dirancang dengan estetika modern yang terinspirasi dari **Roblox**, memberikan kesan playful, premium, dan user-friendly bagi gamer.

## 2. Target Audience
- Gamers (Gen Z & Alpha).
- Pengguna yang mencari transaksi top-up cepat dan aman.
- Komunitas pemain game mobile dan PC.

## 3. Design Language (Roblox Aesthetic)
- **Colors**: Dark mode base (#1B1D1E) dengan aksen warna cerah (Roblox Blue, Green, Red).
- **Typography**: Sans-serif yang bersih dan tebal (seperti Gotham atau Inter).
- **UI Elements**: Card dengan corner radius sedang (8px - 12px), efek glassmorphism tipis, dan tombol yang memiliki kedalaman (3D look-ish).
- **Transitions**: Animasi hover yang halus dan responsif.

## 4. Key Features

### A. Homepage (Landing Page)
- **Hero Banner**: Slider promo/event terbaru.
- **Flash Sale Section**: Produk dengan diskon terbatas.
- **Game Categories**: Grid list game populer dengan ikon/gambar menarik.
- **Search Bar**: Pencarian cepat nama game.
- **Testimonial/Trust Signals**: Menampilkan jumlah transaksi sukses.

### B. Product Detail & Order Flow
- **Input Field**: Form untuk memasukkan User ID, Server ID, atau Zone ID sesuai game.
- **Nominal Selection**: Grid pilihan jumlah item (Diamond, UC, Gold) dengan harga.
- **Payment Method**: Integrasi mockup untuk e-wallet (Dana, OVO, QRIS), Virtual Account, dan Retail (Alfamart/Indomaret).
- **Validation**: Pengecekan User ID (jika memungkinkan via API eksternal di masa depan).

### C. Order Status & Tracking
- **Search Order**: Fitur untuk melacak status pesanan menggunakan Invoice ID.
- **Transaction History**: Riwayat transaksi (Local Storage/Session).

### D. User Experience (UX)
- **Responsive Design**: Optimal di Mobile, Tablet, dan Desktop.
- **WhatsApp Integration**: Tombol CS melayang (Floating Button) untuk bantuan cepat.
- **Dark Mode**: Default theme yang nyaman di mata.

## 5. Technical Stack
- **Structure**: HTML5 Semantic.
- **Styling**: Tailwind CSS (Play CDN) dengan kustomisasi config.
- **Interactivity**: Vanilla JavaScript (ES6+).
- **Icons**: Lucide Icons atau FontAwesome.
- **Font**: Google Fonts (Outfit / Inter).

## 6. Project Structure
```text
aslam-store/
├── assets/             # Gambar, Ikon, Logo
│   ├── images/
│   └── icons/
├── css/                # Custom CSS tambahan
│   └── style.css
├── js/                 # Logika Frontend
│   ├── main.js
│   └── products.js
├── prd.md              # Dokumentasi Produk
└── index.html          # Halaman Utama
```

## 7. Roadmap
- **Phase 1**: Slicing UI (Homepage & Product Detail).
- **Phase 2**: Integrasi data produk (JSON).
- **Phase 3**: Logika checkout dan kalkulasi harga.
- **Phase 4**: Fitur pelacakan pesanan.
