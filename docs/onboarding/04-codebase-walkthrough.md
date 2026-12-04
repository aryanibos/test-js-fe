# 04. Peta kode

**Pembaca:** kontributor baru  
**Status:** sesuai kode di repositori ini  

Baca berurutan: `src/main.jsx`, `src/App.jsx`, lalu `src/context/CartProvider.jsx`.

```text
src/
  main.jsx                 memasang CartProvider di luar App
  App.jsx                  pencarian, dialog, toast, dan buka-tutup drawer
  components/              satu file untuk satu bagian UI
  context/cart-context.js  objek context
  context/CartProvider.jsx reducer keranjang dan angka total
  data/products.js         delapan produk
  hooks/                   useCart, useProducts, useToast, useDebouncedValue
  styles/global.css        variabel dan layout
  utils/money.js           format NT$
```

`App` menyimpan hal yang hanya hidup di layar: kata pencarian, drawer terbuka, dialog yang sedang tampil, dan status checkout. Isi keranjang tidak disimpan di `App`. Itu milik reducer.

Komponen di bawah `CartProvider` membaca keranjang lewat `useCart`. Hook itu melempar error jika dipakai di luar provider.
