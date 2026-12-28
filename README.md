# Table Flow API
Projek ini dibuat karena permasalahan yang ada di rumah makan atau cafe. Setiap pelanggan ingin memesan menu, pelanggan perlu ke kasir terlebih dahulu, memilih menu yang diinginkan dan membayarnya. Bagaimana kalau antriannya panjang? Bukan hanya pelanggan yang kesusahan, melainkan juga karyawan rumah makan/cafe yang bertugas sebagai kasir yang perlu melayani pelanggan yaitu mencatat pesanan dan pembayaran pelanggan.

Dengan Table-Flow, pelanggan sekarang tidak perlu lagi pergi ke kasir untuk memesan menu. Pelanggan bisa langsung memesan dan membayar menu dari meja tempat mereka duduk untuk memesan. Selain itu, kasir dapat memantau pesanan secara realtime.

Fitur Utama:
- Pantau pesanan secara realtime untuk kasir.
- Pantau status pesanan secara realtime untuk pelanggan.
- Pesan dan Bayar melalui aplikasi.

Saat saya mengembangkan API ini, saya memiliki problem yang dimana saya hanya memahami RESTful API. Saya bingung bagaimana supaya pesanan ini dapat terpantau secara realtime. Satu-satunya cara yang terpikir kan oleh saya saat itu adalah melakukan hit ke endpoint pesanan setiap beberapa detik. Akan tetapi cara ini menurut saya tidak efisien meskipun jumlah user nantinya hanya sedikit (hanya 1, yaitu kasir). Jadi saya bertanya ke AI (Claude), bagaimana yah mengatasi ini? Claude memperkenalkan saya "Server-Sent Event (SSE)", sehingga sekarang pesanan dapat di pantau secara realtime berkat SSE.

## Tech Stack
### Back-End
- Node.js (javascript)
- Expressjs
- Postgresql
- Payment gateway: Midtrans

### Front-end: Angular

## Cara Menjalankan Projek

### 1. Menjalankan Backend

Masuk ke folder `be`, lalu ikuti langkah-langkah berikut:

1. Copy file `be/.env.example` menjadi `be/.env`, lalu sesuaikan seluruh isi variabelnya (`PORT`, `PGHOST`, `PGUSER`, `PGDATABASE`, `PGPASSWORD`, `PGPORT`, `ACCESS_TOKEN_KEY`, `REFRESH_TOKEN_KEY`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `MIDTRANS_SERVER_KEY`):
   ```bash
   cd be
   cp .env.example .env
   ```
2. Jalankan container PostgreSQL dan Backend:
   ```bash
   docker compose --env-file .env up
   ```
3. Jalankan migrasi database utama:
   ```bash
   docker compose exec be npm run migrate up
   ```
4. Jalankan migrasi database test:
   ```bash
   docker compose exec be npm run migrate:test up
   ```
5. Jalankan seeder admin & kategori menu untuk inisialisasi data awal:
   ```bash
   docker compose exec be npm run seed
   ```

### 2. Menjalankan Frontend (Angular)

Setelah backend berjalan, buka terminal baru dari root projek lalu jalankan:

1. Masuk ke folder `fe`:
   ```bash
   cd fe
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Jalankan aplikasi frontend (masing-masing di terminal terpisah):
   ```bash
   npm run start:customer
   npm run start:cashier
   npm run start:admin
   ```
   Untuk build production frontend:
   ```bash
   npm run build:customer
   npm run build:cashier
   npm run build:admin
   ```

Aplikasi dapat diakses di:
- **Customer**: `http://localhost:4200`
- **Cashier**: `http://localhost:4201`
- **Admin**: `http://localhost:4202`
- **Backend API**: `http://localhost:3000`

## Screenshoot
- Manajemen Menu
![alt text](images/menu-management.png)
- Pantau Orderan Realtime
![alt text](images/order.png)
- Daftar Menu
![alt text](images/menu.png)
- Pembayaran Pesanan
![alt text](images/pembayaran.png)