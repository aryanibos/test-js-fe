# Arsitektur

**Pembaca:** klien dan peninjau tes  
**Status:** sesuai kode di repositori ini  

Aplikasi ini adalah etalase 精品商店. Pengguna melihat produk, mencari nama, menambah ke keranjang, mengubah kuantitas, menghapus lewat dialog, dan menyelesaikan checkout simulasi.

## Keputusan teknis

React dipilih karena kriteria tes menilai pemisahan komponen, hooks, dan state management. Vite hanya bertugas menjalankan dan membangun aplikasi. Tidak ada router karena hanya ada satu halaman. Tidak ada server karena data produk statis dan checkout tidak mengirim pembayaran.

State keranjang hidup di `CartProvider` (`src/context/CartProvider.jsx`) dengan `useReducer`. Objek context-nya terpisah di `src/context/cart-context.js`. Satu reducer menjaga aturan kuantitas di satu tempat: tambah, ubah jumlah, hapus, dan kosongkan. Komponen membaca keranjang lewat hook `useCart`, bukan lewat variabel global.

## Peta folder

| Folder | Isi |
| --- | --- |
| `src/components` | Header, pencarian, kartu produk, drawer keranjang, dialog, toast |
| `src/context` | Reducer dan provider keranjang |
| `src/hooks` | Akses state dan perilaku yang dipakai ulang |
| `src/data` | Daftar produk |
| `src/styles` | Variabel warna, layout, dan komponen |
| `src/utils` | Format mata uang NT$ |
| `docs` | Arsitektur, glosarium, onboarding, dan panduan pengembangan |

`src/main.jsx` memasang `CartProvider` di luar `App`, jadi setiap komponen di bawahnya boleh memanggil `useCart`.

## Alur data

```mermaid
flowchart TD
  products[src/data/products.js] --> useProducts
  useProducts --> App
  App --> ProductGrid
  App --> SearchBar
  CartProvider --> useCart
  useCart --> App
  App --> CartDrawer
  App --> ConfirmDialog
  App --> ToastStack
  ProductGrid -->|tambah| CartProvider
  CartDrawer -->|kuantitas atau hapus| App
  App -->|aksi| CartProvider
```

`App` memegang UI yang bersifat sementara: teks pencarian, drawer terbuka atau tertutup, dialog yang sedang tampil, dan status checkout. Isi keranjang tidak disimpan di `App`. Itu milik reducer.

Pencarian memfilter daftar yang sudah dimuat. Kata kunci di-debounce 250 ms lewat `useDebouncedValue`, lalu dibandingkan ke `product.name` tanpa memedulikan huruf besar atau kecil.

## State keranjang

Satu item keranjang menyimpan `id`, `name`, `price`, `tone`, dan `quantity`. `quantity` selalu angka bulat minimal 1 selama item masih ada.

`useCart` menurunkan dua angka dari daftar item:

- `totalQuantity` adalah jumlah seluruh `quantity`.
- `totalPrice` adalah jumlah `price * quantity`.

Badge di header dan kalimat「共 N 件」di drawer memakai `totalQuantity` yang sama. Menambah barang yang sudah ada menaikkan kuantitas baris itu, bukan membuat baris baru.

## Hooks

| Hook | Peran |
| --- | --- |
| `useCart` | Membaca keranjang dan mengirim aksi. Melempar error jika dipakai di luar `CartProvider`. |
| `useProducts` | Meniru jeda muat 500 ms, lalu mengisi daftar produk. |
| `useDebouncedValue` | Menunda kata pencarian supaya grid tidak dihitung ulang di setiap ketukan. |
| `useToast` | Menyimpan notifikasi dan menghapusnya setelah 2,8 detik. |

## Lima fitur tes

| Permintaan | Perilaku di aplikasi |
| --- | --- |
| Dialog saat checkout atau hapus | `ConfirmDialog` muncul untuk「確認結帳」dan untuk「移除商品」. Keranjang kosong tidak bisa membuka checkout. Tombol 結帳 nonaktif. |
| Notifikasi saat menambah barang | `ToastStack` menampilkan「已將「nama」加入購物車」. Checkout yang berhasil juga menampilkan toast. |
| Total kuantitas | Badge header dan teks drawer menjumlahkan kuantitas, bukan jumlah baris. |
| Kotak pencarian | `SearchBar` di atas grid. Hasil kosong menampilkan「找不到符合「kata」的商品」. |
| Kuantitas kelipatan | Angka yang diketik dikirim utuh lewat `Number`. Tombol +/− mengirim selisih ke reducer, jadi klik beruntun tetap naik atau turun satu per satu. Nilai di bawah 1 membuka dialog hapus. |

## Layout

CSS memakai variabel di `:root` dan satu file, `src/styles/global.css`.

- Lebar halaman mengikuti `min(1120px, calc(100% - 32px))`.
- Header memakai flex, menempel di atas saat scroll.
- Grid produk: 4 kolom, 2 kolom di bawah 960 px, 1 kolom di bawah 640 px.
- Drawer selebar `min(420px, 100%)`, dengan overlay. Saat tertutup, drawer `inert` supaya tombol di dalamnya tidak ikut tab.
- Overlay di z-index 30, toast di 35, drawer di 40, dialog di 50. Toast tetap terlihat di halaman, lalu berada di bawah drawer saat keranjang terbuka.

Gambar produk sumber tidak tersedia. Setiap kartu memakai bidang warna dan huruf pertama nama, dari field `tone`.

## Batasan

- Checkout menunggu 700 ms, mengosongkan keranjang, lalu menutup drawer. Tidak ada pembayaran dan tidak ada penyimpanan setelah refresh.
- Katalog tetap delapan produk di `src/data/products.js`.
- Pencarian hanya mencocokkan nama.
