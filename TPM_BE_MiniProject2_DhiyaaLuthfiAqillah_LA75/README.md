# ☕ Jurnal Seduh — Back End (Client-Server)

**Mini Project 2 – Back End (TPM)** · PT Kreativa Inovasi

Aplikasi pencatat resep dan hasil seduhan kopi yang dikembangkan dari prototype Week 1 menjadi arsitektur **Client-Server** penuh menggunakan **Express.js**, **MySQL**, dan **Prisma ORM**, lengkap dengan integrasi frontend `fetch()` + `async/await` serta koleksi pengujian API Postman.

## Skema Database & Relasi (1-to-Many)

- **`Method` (`methods`)** — Tabel master metode seduh (`V60`, `French Press`, `Aeropress`, `Moka Pot`, `Kalita Wave`, `Tubruk`, `Cold Brew`, `Espresso`).
- **`Brew` (`brews`)** — Tabel catatan seduhan kopi yang memiliki foreign key `methodId` merujuk ke `Method.id` (**1 Method memiliki banyak Brew**).

## Cara Menjalankan Proyek

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Konfigurasi Environment (`.env`)**
   Pastikan MySQL sudah berjalan, lalu sesuaikan `DATABASE_URL` pada file `.env` (lihat `.env.example` sebagai referensi):
   ```env
   PORT=3000
   NODE_ENV=development
   DATABASE_URL="mysql://root:@localhost:3306/jurnal_seduh_db"
   CORS_ORIGIN="*"
   ```

3. **Migrasi Database & Generate Prisma Client**
   ```bash
   npx prisma migrate dev --name init
   ```

4. **Jalankan Seeder (8 Metode & 20 Data Dummy Seduhan)**
   ```bash
   npx prisma db seed
   ```

5. **Jalankan Server Express**
   ```bash
   npm run dev
   # atau
   npm start
   ```
   Buka `http://localhost:3000` di browser untuk mengakses aplikasi Jurnal Seduh, atau akses REST API di `http://localhost:3000/api`.

## Daftar Endpoint REST API

### Health Check
- `GET /api/health` — Cek status server.

### Methods (`/api/methods`)
- `GET /api/methods` — Ambil semua metode seduh (tambahkan `?includeBrews=true` untuk menyertakan relasi seduhan).
- `GET /api/methods/:id` — Ambil detail metode beserta daftar seduhannya.
- `POST /api/methods` — Tambah metode seduh baru (`201 Created`).
- `PUT / PATCH /api/methods/:id` — Perbarui metode seduh (`200 OK`).
- `DELETE /api/methods/:id` — Hapus metode seduh (`204 No Content`).

### Brews (`/api/brews`)
- `GET /api/brews` — Ambil semua catatan seduhan beserta relasi `method` (mendukung `?search=`, `?sort=terbaru|rating|nama`, `?methodId=`).
- `GET /api/brews/:id` — Ambil detail catatan seduhan berdasarkan ID.
- `POST /api/brews` — Simpan catatan seduhan baru (`201 Created`).
- `PUT / PATCH /api/brews/:id` — Perbarui catatan seduhan (`200 OK`).
- `DELETE /api/brews/:id` — Hapus catatan seduhan (`204 No Content`).

## Pengujian API (Postman)

Import file `postman_collection.json` ke Postman untuk menguji seluruh skenario positif dan negatif (`200 OK`, `201 Created`, `204 No Content`, `400 Bad Request`, `404 Not Found`).

## Author

- **Nama**: Dhiyaa Luthfi Aqillah
- **Kelas**: LA75
