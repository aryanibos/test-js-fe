# 03. Perubahan frontend

**Pembaca:** orang yang mengubah katalog, keranjang, atau tampilan  
**Status:** sesuai kode di repositori ini  

Ini satu-satunya jenis pekerjaan di repositori ini. Tidak ada endpoint backend.

## Menambah produk

Edit `src/data/products.js`. Setiap objek butuh `id` unik, `name`, `price` berupa angka, dan `tone` berupa warna CSS. `useProducts` memuat daftar itu setelah jeda 500 ms. Tidak ada berkas lain yang harus diubah supaya kartu baru muncul.

## Mengubah aturan keranjang

Edit reducer di `src/context/CartProvider.jsx`.

| Aksi | Perilaku |
| --- | --- |
| `add` | Baris baru dengan kuantitas 1, atau menambah 1 pada baris yang `id`-nya sama. |
| `setQuantity` | Menulis kuantitas dari angka yang diketik. Nilai di bawah 1 diabaikan. |
| `adjustQuantity` | Menambah atau mengurangi dari tombol +/−. Hasil tidak turun di bawah 1. |
| `remove` | Menghapus satu baris. Hanya dipanggil setelah dialog dikonfirmasi. |
| `clear` | Mengosongkan keranjang setelah checkout selesai. |

`totalQuantity` dan `totalPrice` dihitung di provider, bukan di komponen. Jangan menjumlahkan ulang di kartu atau di header.

Dialog hapus dan checkout tinggal di `src/App.jsx`. Menurunkan kuantitas di bawah 1 membuka dialog hapus. Jangan menghapus baris langsung dari reducer saat nilai menjadi 0.

## Mengubah tampilan

Komponen ada di `src/components/`, satu file untuk satu bagian. Gaya ada di `src/styles/global.css`, dengan variabel di `:root`. Jangan menambah berkas CSS per komponen.

Grid sekarang 4 kolom, 2 kolom di bawah 960 px, dan 1 kolom di bawah 640 px. Drawer memakai `min(420px, 100%)`.

## Selesai

Jalankan `npm run lint` dan `npm run build` dari folder `Test-js-fe`.
