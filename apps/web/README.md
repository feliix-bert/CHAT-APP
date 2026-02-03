# 💬 CHAT-APP — Web Client

Frontend web application untuk **CHAT-APP**, sebuah aplikasi chatting realtime berbasis web yang modern, responsif, dan scalable.

Folder ini berisi kode **client-side (web)** yang bertanggung jawab atas tampilan UI/UX dan interaksi pengguna dengan backend chat server.

---

## ✨ Fitur Utama

- 💬 Realtime chat
- 🧑‍🤝‍🧑 Antar pengguna / room chat
- 🎨 UI modern & responsif
- ⚡ Fast rendering & smooth interaction
- 🧩 Struktur kode modular dan mudah dikembangkan

> Catatan: Fitur dapat berkembang sesuai implementasi backend dan roadmap project.

---

## 🛠️ Tech Stack

Teknologi utama yang digunakan pada aplikasi web ini:

- **React 18** (Functional Components)
- **Vite** (Build tool)
- **Tailwind CSS** (Styling)
- **Framer Motion** (UI animation)
- **WebSocket / API** (Realtime communication)
- **Node.js** (Environment)

---

## 📁 Struktur Folder

Struktur umum folder `apps/web`:

apps/web/
├── public/ # Asset statis
├── src/
│ ├── components/ # Reusable UI components
│ ├── pages/ # Halaman aplikasi
│ ├── hooks/ # Custom React hooks
│ ├── services/ # API / WebSocket logic
│ ├── styles/ # Global & utility styles
│ └── main.jsx
├── .env.example
├── index.html
├── package.json
└── README.md


---

## 🚀 Getting Started

Ikuti langkah berikut untuk menjalankan aplikasi secara lokal.

### 1️⃣ Clone Repository

```bash
git clone https://github.com/feliix-bert/CHAT-APP.git
2️⃣ Masuk ke Folder Web
cd CHAT-APP/apps/web
3️⃣ Install Dependencies
npm install
atau

yarn install
4️⃣ Setup Environment Variable
Salin file .env.example menjadi .env lalu sesuaikan nilainya:

cp .env.example .env
5️⃣ Jalankan Development Server
npm run dev
Akses aplikasi di browser:

http://localhost:5173
📦 Available Scripts
Command	Deskripsi
npm run dev	Menjalankan aplikasi di mode development
npm run build	Build aplikasi untuk production
npm run preview	Preview hasil build
🔗 Keterkaitan Backend
Aplikasi web ini membutuhkan backend/server agar fitur realtime chat dapat berjalan dengan optimal.

Pastikan backend:

Aktif

Endpoint & WebSocket sesuai konfigurasi .env

🤝 Kontribusi
Kontribusi sangat terbuka 🚀

Langkah singkat:

Fork repository

Buat branch baru

Commit perubahan

Buat Pull Request

📄 Lisensi
Project ini menggunakan lisensi yang sama dengan repository utama CHAT-APP.

👤 Author
Felix
Mahasiswa Informatika • Fullstack Enthusiast
GitHub: https://github.com/feliix-bert
