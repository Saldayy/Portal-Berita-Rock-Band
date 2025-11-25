# Vortexa Backend API

Backend API untuk Vortexa Rock Platform menggunakan Node.js dan Express.js.

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database (via mysql2)
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables

## Instalasi

1. Install dependencies:
```bash
npm install
```

2. Setup MySQL:
   - Install MySQL server (atau gunakan XAMPP/WAMP)
   - Buat database: `CREATE DATABASE vortexa CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
   - Import schema dari `../database/schema.sql` ke database MySQL

3. Buat file `.env`:
```env
PORT=8000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=vortexa
JWT_SECRET=your_secret_key_here_change_in_production
```

## Menjalankan Server

### Development Mode (dengan auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

Server akan berjalan di `http://localhost:8000`

## API Endpoints

### Health Check
- `GET /api/health` - Cek status server

### Authentication
- `POST /api/auth/register` - Registrasi user baru
- `POST /api/auth/login` - Login user

### News
- `GET /api/news` - Daftar berita (query: category, limit)
- `GET /api/news/:id` - Detail berita
- `GET /api/news/fetch` - Fetch berita terbaru dari News API tentang band rock dan simpan ke database

### Tours
- `GET /api/tours` - Daftar konser/tour
- `GET /api/tours/:id` - Detail konser/tour

### Top Songs
- `GET /api/top-songs` - Daftar top 100 lagu (query: limit)
- `GET /api/top-songs/:id` - Detail lagu

### Reviews
- `GET /api/reviews` - Daftar reviews (query: type, featured)
- `GET /api/reviews/:id` - Detail review

### Features
- `GET /api/features` - Daftar features (query: type, featured)
- `GET /api/features/:id` - Detail feature

### Community
- `GET /api/community/posts` - Daftar post (query: category)
- `GET /api/community/posts/:id` - Detail post dengan komentar
- `POST /api/community/posts` - Buat post baru (auth required)
- `POST /api/community/posts/:id/comments` - Tambah komentar (auth required)

## Struktur File

```
backend/
├── server.js          # Main server file
├── package.json       # Dependencies
├── .env.example      # Environment variables template
├── .gitignore        # Git ignore file
└── README.md         # Dokumentasi
```

## Fitur

- ✅ RESTful API
- ✅ JWT Authentication
- ✅ Password hashing dengan bcrypt
- ✅ Input validation
- ✅ Error handling
- ✅ CORS enabled
- ✅ Supabase connection
- ✅ Auto-increment views
- ✅ Query filtering

## Contoh Request

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "full_name": "John Doe"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get News dengan Filter
```bash
GET /api/news?category=Album&limit=10
```

### Create Post (dengan token)
```bash
POST /api/community/posts
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My Post Title",
  "content": "This is the content of my post",
  "category": "Discussion"
}
```

## Catatan

- Pastikan Supabase project sudah dibuat dan schema sudah diimport
- Dapatkan SUPABASE_URL dan SUPABASE_ANON_KEY dari Supabase dashboard
- Untuk production, ganti `JWT_SECRET` dengan secret key yang kuat
- Password minimal 6 karakter
- Semua error akan di-log ke console untuk debugging

