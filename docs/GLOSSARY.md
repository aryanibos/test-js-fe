# Glosarium

Istilah di bawah dipakai di kode atau di antarmuka 精品商店. Label Mandarin dikutip apa adanya.

## Katalog

**Product**  
Satu barang yang bisa dijual. Di data: `id`, `name`, `price`, `tone`. Di UI disebut 商品.

**Tone**  
Warna bidang gambar pengganti pada kartu dan baris keranjang. Bukan harga dan bukan kategori.

**Search keyword**  
Teks di kotak 搜尋商品. Dicocokkan ke nama produk.

## Keranjang

**Cart**  
Daftar barang yang dipilih pengguna. Panelnya berlabel 購物車.

**Cart item**  
Satu baris di keranjang. Menyimpan salinan `id`, `name`, `price`, `tone`, dan `quantity`. Baris yang sama tidak diduplikasi. Penambahan berikutnya menaikkan `quantity`.

**Quantity**  
Jumlah unit pada satu baris. Angka bulat, minimal 1 selama baris masih ada. Label input: 數量.

**Total quantity**  
Jumlah seluruh `quantity` di keranjang. Tampil di badge header dan sebagai「共 N 件」. Bukan jumlah baris.

**Total price / 總計**  
Jumlah `price * quantity` untuk semua baris, diformat `NT$`.

## Aksi

**Add to cart / 加入購物車**  
Memasukkan produk. Jika produk sudah ada, kuantitas baris itu naik 1, lalu toast muncul.

**Remove / 移除**  
Menghapus satu baris setelah dialog「移除商品」dikonfirmasi. Menurunkan kuantitas ke 0 juga membuka dialog yang sama.

**Checkout / 結帳**  
Simulasi pembelian. Dialog「確認結帳」menampilkan ringkasan. Konfirmasi mengosongkan keranjang.

**Toast**  
Notifikasi singkat di pojok layar. Hilang sendiri, atau ditutup dengan tombolnya.

**Dialog**  
Jendela konfirmasi di atas halaman. Dipakai untuk hapus dan untuk checkout. Bukan pengganti drawer.

**Drawer**  
Panel keranjang yang masuk dari kanan. Overlay di belakangnya menutup panel saat diklik.
