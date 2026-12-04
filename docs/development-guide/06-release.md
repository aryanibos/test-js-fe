# 06. Rilis

**Pembaca:** orang yang menyiapkan hasil untuk diserahkan  
**Status:** sesuai kode di repositori ini  

Tidak ada hosting dan tidak ada pipeline deploy. Hasil yang diserahkan adalah kode sumber plus folder `dist/` bila pemberi tugas memintanya.

Dari folder `Test-js-fe`:

```bash
npm run lint
npm run build
```

Vite menulis situs statis ke `dist/`. Untuk membuka hasil build di mesin lokal:

```bash
npm run preview
```

`dist/` boleh dibuat ulang kapan saja. Jangan mengedit isinya dengan tangan.
