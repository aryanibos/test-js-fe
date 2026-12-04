# 06. Konsep kunci

**Pembaca:** kontributor baru  
**Status:** sesuai kode di repositori ini  

Istilah domain ada di [glosarium](../GLOSSARY.md). Empat batas yang mengubah cara membaca kode:

- **Cart item** menyimpan salinan `id`, `name`, `price`, `tone`, dan `quantity`. Baris yang sama tidak diduplikasi.
- **Total quantity** adalah jumlah seluruh `quantity`. Badge dan teks 共 N 件 memakai angka yang sama.
- **Quantity** dari kotak angka dikirim sebagai nilai utuh. Tombol +/− mengirim selisih ke reducer.
- **Checkout** menunggu 700 ms, mengosongkan keranjang, lalu menutup drawer. Tidak ada permintaan ke server.

Alur reducer dan komponen ada di [arsitektur](../architecture.md).
