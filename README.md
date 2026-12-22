# Pokedex REST Client

Aplikasi **REST Client sederhana** berbasis PHP Native, CSS, dan Vanilla JavaScript untuk menampilkan informasi Pokémon melalui Open Public API dari [PokéAPI](https://pokeapi.co/).

Aplikasi ini memungkinkan pengguna melihat daftar Pokémon, mencari Pokémon, dan melihat informasi detail setiap Pokémon.

---

## Fitur Aplikasi

1. **Daftar Pokémon** — Menampilkan daftar Pokémon beserta gambar, nama, dan nomor ID.
2. **Pencarian Pokémon** — Mencari Pokémon berdasarkan nama.
3. **Detail Pokémon** — Menampilkan informasi jenis, tinggi, berat, dan kemampuan Pokémon.
4. **Penanganan Data Tidak Ditemukan** — Menampilkan pesan apabila Pokémon yang dicari tidak tersedia.

## Teknologi yang Digunakan

- PHP Native
- HTML
- CSS
- Vanilla JavaScript
- PokéAPI (Open Public API)
- Node.js untuk menjalankan pengujian otomatis
- GitHub Actions untuk otomatisasi pengujian

## Pembagian Tugas

1. **Riska Oktavia** — Implementasi daftar dan pencarian Pokémon, detail Pokémon, serta pengujian aplikasi dan API.
2. **Agvita** — Implementasi konfigurasi GitHub Actions.

## Cara Menjalankan Aplikasi

1. Letakkan folder proyek di dalam direktori `htdocs` pada XAMPP.
2. Jalankan Apache melalui XAMPP.
3. Buka browser dan akses alamat berikut:

```text
http://localhost/pokedex-rest-client/
```

## Cara Menjalankan Pengujian

Pastikan Node.js dan PHP sudah terinstal.

**1. Pengujian aplikasi dan struktur file**

```bash
node tests/test.js
```

**2. Pengujian koneksi dan respons API**

```bash
node tests/test-api.js
```

Pengujian mencakup pemeriksaan file aplikasi, sintaks PHP dan JavaScript, koneksi API, kode respons HTTP, format JSON, serta struktur data Pokémon.

## GitHub Actions

GitHub Actions digunakan untuk menjalankan pengujian otomatis ketika terjadi push pada branch yang ditentukan atau Pull Request menuju branch `main`.

Konfigurasi workflow akan disimpan pada direktori:

```text
.github/workflows/
```

