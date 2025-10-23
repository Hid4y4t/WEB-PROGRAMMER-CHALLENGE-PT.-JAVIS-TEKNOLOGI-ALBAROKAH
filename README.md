# WEB-PROGRAMMER-CHALLENGE-PT.-JAVIS-TEKNOLOGI-ALBAROKAH


Project Javis Albarokah
Cara Menjalankan Project
1. Clone Repository
git clone https://github.com/username/project-login.git
cd project-login
2. Jalankan Backend
cd backend
npm install
nodemon index
Backend akan berjalan pada http://localhost:5000
3. Jalankan Frontend
cd ../frontend
npm install
npm start
Frontend akan berjalan pada http://localhost:3000


Tech Stack
 Frontend
-  React.js (Create React App)
- Axios – komunikasi API
- Bulma– styling UI
- React Router DOM – navigasi antar halaman

 Backend
- Node.js & Express.js – REST API server
- JWT (jsonwebtoken) – autentikasi token
- bcrypt – hashing password
- MySQL – database
- Sequelize ORM – pengelolaan database
- CORS & dotenv – konfigurasi environment

=================================================================================

Arsitektur Aplikasi

Aplikasi ini dibangun dengan pendekatan Client–Server Architecture, di mana frontend dan backend berjalan pada server terpisah.

 1. Frontend (Client)
- Menjalankan React.js di `http://localhost:3000`
- Mengirim permintaan HTTP ke backend (API) menggunakan Axios
- Mengelola routing halaman menggunakan React Router
- Menampilkan data yang diterima dari backend

 2. Backend (Server API)
- Menjalankan Express.js di `http://localhost:5000`
- Menyediakan endpoint REST API untuk login, register, refresh token, dan data pengguna
- Melakukan komunikasi dengan database MySQL menggunakan Sequelize
- Menggunakan JWT untuk autentikasi dan otorisasi

 3. Database (MySQL)
- Menyimpan data user, token
- Dikelola melalui model ORM Sequelize dari backend

