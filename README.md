# Claudexter

Claudexter adalah game simulasi startup berbasis web menggunakan Laravel + Inertia + React.

## Fitur Utama

- Login dan register pengguna.
- Setup startup (nama, tech stack, sumber pendanaan, tingkat kesulitan).
- Dashboard simulasi mingguan dengan keputusan bisnis.
- Event dan log perkembangan startup.
- Laporan performa startup.
- Leaderboard pemain.

## Stack Teknologi

- Backend: Laravel 12 (PHP 8.2+)
- Frontend: Inertia.js + React 19 + Vite
- Styling: Tailwind CSS 4
- Database: MySQL / SQLite

## Requirement

- PHP 8.2+
- Composer
- Node.js 20+ dan npm
- Database (MySQL atau SQLite)

## Instalasi

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate
```

Atur konfigurasi database di file `.env` sesuai environment Anda.

## Menjalankan Aplikasi

Jalankan backend + frontend dalam 2 terminal:

```bash
php artisan serve
npm run dev
```

Atau jalankan mode dev gabungan:

```bash
composer run dev
```

## Testing

```bash
php artisan test
```

## Struktur Route Inti

- `/login` dan `/register` untuk autentikasi.
- `/game/setup` untuk memulai game.
- `/game/dashboard` untuk gameplay utama.
- `/game/report` untuk ringkasan performa.
- `/leaderboard` untuk papan peringkat.

## Nama Aplikasi

Nama aplikasi sudah dikonfigurasi sebagai `Claudexter` melalui:

- `.env` (`APP_NAME=Claudexter`)
- `.env.example` (`APP_NAME=Claudexter`)
- `config/app.php` (fallback `Claudexter`)
- `resources/js/app.jsx` (fallback title `Claudexter`)
