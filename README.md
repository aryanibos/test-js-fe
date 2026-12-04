# 精品商店

Halaman etalase produk dengan keranjang belanja. Proyek ini menyelesaikan Frontend Architecture Test: halaman HTML tunggal dipindah ke React, layout diperbaiki, dan lima perilaku keranjang dilengkapi.

Teks antarmuka tetap bahasa Mandarin Tradisional, sama seperti halaman sumber. Nama file, komponen, dan fungsi memakai bahasa Inggris.

## Stack

- React 19, dengan hooks dan Context
- Vite 8
- CSS global di `src/styles/global.css`
- State keranjang lewat `useReducer` di dalam `CartProvider`

Tidak ada backend dan tidak ada library state tambahan. Delapan produk ada di `src/data/products.js`. Checkout adalah simulasi.

## Menjalankan

Butuh Node.js `^20.19.0` atau `>=22.12.0`, plus npm.

```bash
npm install
npm run dev
```

Buka http://localhost:5173

Perintah lain:

```bash
npm run lint
npm run build
npm run preview
```

## Struktur

```text
Test-js-fe/
  index.html              # entry HTML Vite
  package.json
  vite.config.js
  README.md
  docs/
    architecture.md       # arsitektur untuk klien
    GLOSSARY.md           # istilah domain dan UI
  public/
    favicon.svg
  src/
    main.jsx              # mount React dan CartProvider
    App.jsx               # menyusun halaman dan alur dialog
    components/           # satu file per bagian UI
    context/              # CartProvider dan objek context
    data/products.js
    hooks/                # useCart, useProducts, useToast, useDebouncedValue
    styles/global.css
    utils/money.js
```

## Dokumentasi

- [Arsitektur](docs/architecture.md) menjelaskan stack, alur data, dan pemetaan lima fitur tes.
- [Glosarium](docs/GLOSSARY.md) mendefinisikan istilah yang dipakai di kode dan di antarmuka.
