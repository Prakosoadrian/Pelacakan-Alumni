# 📊 Dashboard Tracking Alumni

Aplikasi sederhana berbasis **HTML, CSS, dan JavaScript** untuk melakukan tracking data alumni.
Project ini memiliki fitur **login, tambah data alumni, pencarian, dan logout**.

---

## 🚀 Fitur Utama

* 🔐 Login sederhana (localStorage)
* ➕ Tambah data alumni
* 🔍 Pencarian alumni berdasarkan nama
* 📋 Menampilkan data alumni dalam tabel
* 🚪 Logout system
* 🔒 Proteksi halaman dashboard

---

## 🛠️ Teknologi yang Digunakan

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* REST API (Node.js di `http://localhost:3000`)

---

## 📁 Struktur Folder

```
project-folder/
│
├── login.html        # Halaman login
├── index.html        # Dashboard utama
└── README.md         # Dokumentasi project
```

---

## ⚙️ Cara Menjalankan

### 1. Jalankan Backend API

Pastikan backend kamu sudah berjalan di:

```
http://localhost:3000
```

Endpoint yang digunakan:

* `GET /alumni` → ambil data
* `POST /alumni` → tambah data

---

### 2. Jalankan Frontend

* Buka file `login.html` di browser
* Login menggunakan:

```
Username: admin
Password: 123
```

---

### 3. Gunakan Aplikasi

* Tambah data alumni
* Cari alumni
* Klik logout untuk keluar

---

## 🔐 Sistem Login

Login menggunakan **localStorage**:

```javascript
localStorage.setItem("isLogin", "true");
```

Proteksi halaman:

```javascript
if (!localStorage.getItem("isLogin")) {
  window.location.href = "login.html";
}
```

Logout:

```javascript
localStorage.removeItem("isLogin");
```

---

## ⚠️ Catatan Penting

Project ini masih bersifat **basic (frontend only)**:

* ❌ Tidak menggunakan autentikasi backend
* ❌ Tidak aman untuk production
* ❌ Data login masih hardcoded

---

## 🔥 Pengembangan Selanjutnya

Untuk membuat sistem lebih profesional, kamu bisa menambahkan:

* ✅ Backend Authentication (Node.js + Express)
* ✅ JWT Token
* ✅ Database (MySQL / Oracle)
* ✅ Role Management (Admin / User)
* ✅ UI Framework (React / Vue)

---

## 👨‍💻 Author

**Vinito Adrian Prakoso**
Mahasiswa Informatika Engineering

---

## 💡 Tujuan Project

Project ini dibuat untuk:

* Pembelajaran dasar CRUD + API
* Simulasi tracking alumni kampus
* Latihan integrasi frontend dan backend

---

## 📌 License

Free to use for learning purposes 🚀
