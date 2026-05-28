# SIMS PPOB - REST API (Nutech Integrasi Technical Test)

REST API ini merupakan implementasi sistem **SIMS PPOB (Payment Point Online Bank)** menggunakan **Node.js**, **Express.js**, dan **PostgreSQL** berdasarkan spesifikasi Kontrak API (Swagger) dari Nutech Integrasi.

API ini menyediakan fitur:

* Registrasi User
* Login Authentication JWT
* Cek Saldo
* Top Up Saldo
* Transaksi PPOB
* Informasi Layanan

---

# 🚀 Menjalankan Project

## 1. Clone Repository

```bash
git clone <URL_REPOSITORY_ANDA>
```

Masuk ke folder project:

```bash
cd nutech-rest-api
```

---

# 📦 Install Dependency (node_modules)

Project ini menggunakan Node.js dan npm.

Jalankan perintah berikut untuk menginstall seluruh dependency:

```bash
npm install
```

Setelah berhasil, folder berikut akan otomatis dibuat:

```bash
node_modules/
```

---

# ⚙️ Setup Database PostgreSQL

Pastikan PostgreSQL sudah terinstall di komputer.

## Membuat Database

Masuk ke PostgreSQL:

```bash
sudo -u postgres psql
```

Buat database:

```sql
CREATE DATABASE nutech_take_home_test;
```

Keluar dari PostgreSQL:

```sql
\q
```

---

# 🗄️ Import Database SQL

Import file SQL yang sudah disediakan:

```bash
psql -U postgres -d nutech_take_home_test -f src/databases/nutech_take_home_test.sql
```

---

# 🔐 Setup Environment Variable

Buat file baru bernama:

```bash
.env
```

Isi dengan konfigurasi berikut:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=nutech_take_home_test

JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

---

# ▶️ Menjalankan Project

Jalankan server development:

```bash
npm run dev
```

Jika berhasil maka akan muncul:

```bash
{
status: 0,
message: "API Running Successfully"
}
```

---

# 🌐 Base URL API

```bash
http://localhost:3000
```

---

# 📘 Swagger Documentation

Untuk melihat dokumentasi API:

```bash
http://localhost:3000/api/v1/docs/
```

Swagger digunakan untuk testing endpoint secara langsung.

---

# 🔑 Authentication JWT

Beberapa endpoint menggunakan JWT Token.

Gunakan header berikut:

```http
Authorization: Bearer TOKEN_ANDA
```

---

# 📌 Modul API

## 1. Membership Module

### Register

```http
POST /api/registration
```

### Login

```http
POST /api/login
```

---

## 2. Information Module

### Get Services

```http
GET /services
```

---

## 3. Transaction Module

### Get Balance

```http
GET /balance
```

### Top Up Saldo

```http
POST /topup
```

### Transaction PPOB

```http
POST /transaction
```

---

# 🧪 Testing API Menggunakan Postman

Download Postman:

https://www.postman.com/downloads/

---

## Contoh Register

### Endpoint

```http
POST http://localhost:3000/api/registration
```

### Body JSON

```json
{
  "status": 0,
  "message": "Registrasi berhasil silahkan login",
  "data": {
    "id": 1,
    "first_name": "Sigit",
    "last_name": "Jarkasih",
    "email": "sigitjarkasih01@gmail.com",
    "profile_image": "/uploads/profile/default.png",
    "created_at": "2026-05-27T10:00:00.000Z"
  }
}
```

---

## Contoh Login

### Endpoint

```http
POST http://localhost:3000/api/login
```

### Body JSON

```json
{
  "status": 0,
  "message": "Login sukses",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
  }
}
```

---

# 📁 Struktur Repository

```text
.
├── src/
│   ├── config/         # Konfigurasi database
│   ├── controllers/    # Logic request & response
│   ├── databases/      # File database SQL
│   ├── docs/           # Swagger documentation
│   ├── middlewares/    # Middleware JWT & Upload
│   ├── routes/         # Routing endpoint API
│   ├── uploads/        # Folder upload image
│   ├── utils/          # Helper / utility
│   └── app.js          # Main application Express
│
├── .env                # Environment variable
├── package.json        # Dependency project
├── README.md
```

---

# 🛠️ Tech Stack

* Node.js
* Express.js
* PostgreSQL
* JWT Authentication
* Swagger Documentation

---

# 🔒 Security

Project ini menggunakan:

* JWT Authentication
* Prepared Statement Query
* Input Validation
* SQL Injection Prevention

---

# 👨‍💻 Author

Developed by:

**Sigit Jarkasih**

---

# ✅ Notes

Project ini dibuat untuk memenuhi Technical Test Backend Programmer dari Nutech Integrasi dengan implementasi:

✅ REST API
✅ PostgreSQL
✅ JWT Authentication
✅ Raw Query
✅ Swagger Documentation
✅ Error Handling
✅ Authentication Middleware