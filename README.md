# SIMS PPOB - REST API (Nutech Integrasi Technical Test)

# RUN PROJECT 
 - npm run dev

---

Project ini merupakan implementasi REST API untuk sistem **SIMS PPOB (Payment Point Online Bank)** berdasarkan spesifikasi Kontrak API (Swagger) yang diberikan. API ini mengelola modul Registrasi, Login, Cek Saldo, Top Up, hingga Transaksi layanan pembayaran (Pulsa, Voucher Game, dll).

---

## Fitur & Modul API
* **Modul Membership:** Registrasi Akun dan Login (Authentication via JWT Token).
* **Modul Information:** Mengambil data Banner dan Layanan PPOB yang tersedia.
* **Modul Transaction:** Cek Saldo/Balance, Top Up Saldo, dan Pembuatan Transaksi Pembayaran.

---

## Tech Stack & Persyaratan Kriteria
Sesuai dengan ketentuan yang diberikan dalam dokumen pengujian, berikut adalah detail pemenuhan kriteria teknis pada project ini:

1. **Framework:** Node.js dengan **Express.js**.
2. **Database:** PostgreSQL
3. **Database Design:** Struktur tabel dan relasi dirancang untuk menangani integritas saldo secara presisi saat terjadi *Top Up* (penambahan) maupun *Transaksi* (pengurangan). File DDL (*Data Definition Language*) disertakan di dalam repository ini.
4. **Raw Query:** Seluruh operasi database wajib diimplementasikan menggunakan **Raw Query** dengan **Prepared Statements** guna mencegah celah keamanan *SQL Injection*.
5. **Error Handling:** Validasi input yang ketat pada setiap request body dan response handling yang sesuai dengan format standarisasi pada Kontrak API.

---

## Struktur Repository
```text
.
├── config/             # Konfigurasi database dan environment
├── controllers/        # Logic penanganan request & response handler
├── db/                 # File DDL / Skema Database (.sql)
│   └── ddl.sql         # Struktur rancangan database aplikasi
├── middlewares/        # Autentikasi JWT & validasi input
├── routes/             # Definisi endpoint routing aplikasi
├── app.js              # Entry point aplikasi Express.js
├── package.json        # Dependensi project