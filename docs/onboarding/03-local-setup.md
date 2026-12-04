# 03. Setup lokal

**Pembaca:** kontributor baru  
**Status:** sesuai kode di repositori ini  

Ganti `<url-repositori>` dengan alamat Git dari pemberi tugas.

```bash
git clone <url-repositori>
cd Test-js-fe
npm install
npm run dev
```

Server pengembangan Vite menyala di http://localhost:5173. Judul halaman di tab adalah 精品商店.

Perintah dari folder yang sama:

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` menulis hasil ke `dist/`. `npm run preview` menyajikan isi `dist/` secara lokal. Langkah serah build ada di [rilis](../development-guide/06-release.md).
