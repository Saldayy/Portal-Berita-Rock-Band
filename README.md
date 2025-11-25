# Vortexa Rock Platform

Platform rock dengan fitur community, berita, konser, dan top 100 lagu rock.

## Tech Stack

- **Frontend**: React + Vite, Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MySQL

## Fitur

- 📰 Berita seputar band rock dunia
- 🎵 Top 100 lagu rock terbaik
- 🎤 Informasi konser dan tour rock
- 👥 Community untuk diskusi rock
- 🔐 Authentication (Login/Register)

## Instalasi

### 1. Install Dependencies

```bash
npm run install:all
```

### 2. Setup Database (MySQL)

1. **Install MySQL** (jika belum terinstall)
   - Download dari [mysql.com](https://dev.mysql.com/downloads/mysql/)
   - Atau gunakan XAMPP/WAMP yang sudah include MySQL

2. **Buat database**:
   ```sql
   CREATE DATABASE vortexa CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

3. **Import schema**:
   - Buka MySQL client (phpMyAdmin, MySQL Workbench, atau command line)
   - Import file `database/schema.sql` ke database `vortexa`

4. **Buat file `.env`** di folder `backend`:

```env
PORT=8000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=vortexa
JWT_SECRET=your_secret_key_here_change_in_production
```

### 3. Jalankan Aplikasi

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

Aplikasi akan berjalan di:
- Frontend: http://localhost:7000
- Backend: http://localhost:8000

## Struktur Proyek

```
vortexa/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── App.jsx
│   └── package.json
├── backend/           # Node.js + Express backend
│   ├── server.js
│   └── package.json
├── database/          # SQL schema
│   ├── schema.sql     # MySQL schema
│   └── supabase_schema.sql  # Supabase/PostgreSQL schema (legacy)
└── package.json
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Registrasi user
- `POST /api/auth/login` - Login user

### News
- `GET /api/news` - Daftar berita
- `GET /api/news/:id` - Detail berita

### Tours
- `GET /api/tours` - Daftar konser
- `GET /api/tours/:id` - Detail konser

### Top Songs
- `GET /api/top-songs` - Daftar lagu top 100
- `GET /api/top-songs/:id` - Detail lagu

### Community
- `GET /api/community/posts` - Daftar post
- `GET /api/community/posts/:id` - Detail post
- `POST /api/community/posts` - Buat post (auth required)
- `POST /api/community/posts/:id/comments` - Tambah komentar (auth required)

### Reviews
- `GET /api/reviews` - Daftar reviews (query: type, featured)
- `GET /api/reviews/:id` - Detail review

### Features
- `GET /api/features` - Daftar features (query: type, featured)
- `GET /api/features/:id` - Detail feature

## Catatan

- Pastikan MySQL server sudah berjalan dan database sudah dibuat
- Import schema dari `database/schema.sql` ke database MySQL
- Sesuaikan konfigurasi database di file `.env` (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME)
- Untuk production, ganti `JWT_SECRET` dengan secret key yang kuat
- Default admin credentials:
  - Email: `admin@vortexa.com`
  - Password: `admin123`

