# Lisensi tidak bisa diaktifkan

> Atasi Kunci lisensi tidak valid, Jumlah aktivasi maksimum sudah tercapai, dan Aktivasi lisensi gagal di UAVcast-Pro: kuncinya, internet, slot yang kosong, dan perangkat yang diganti.

Anda memasukkan kunci di **Aplikasi → Manajer lisensi**, menekan **Validasi**, dan mendapat galat alih-alih **Lisensi berhasil diaktifkan**. Selama lisensi belum aktif di perangkat ini, setiap halaman akan membawa Anda kembali ke **Aplikasi**.

> Anda memerlukan lisensi UAVcast-Pro untuk mengaktifkan drone. Belilah satu di toko UAVmatrix.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/id/checkout) · [Lihat paket dan harga](https://uavmatrix.com/id/products)

![Halaman Aplikasi, kartu Manajer lisensi dengan kolom kunci lisensi, Detail lisensi, dan tabel Perangkat yang diaktifkan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikasi → Manajer lisensi pada perangkat yang sudah diaktifkan: Detail lisensi dan tabel Perangkat yang diaktifkan, dengan perangkat ini ditandai Saat ini.*

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| Kunci lisensi tidak valid, atau Format kunci lisensi tidak valid | Salah ketik, spasi tambahan, atau kunci untuk produk lain | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/#check-1) |
| Jumlah aktivasi maksimum sudah tercapai | Semua slot perangkat pada kunci sedang dipakai | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/#check-2) |
| Pernah berhasil, lalu diminta lagi setelah kartu SD atau board baru | Perangkat dihitung sebagai perangkat baru | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/#check-3) |
| Aktivasi lisensi gagal, atau tidak terjadi apa-apa | Tidak ada internet, atau jam perangkat salah | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/#check-4) |
| Tidak bisa terhubung ke layanan lisensi | Layanan latar belakang UAVcast-Pro tidak berjalan | [Pemeriksaan 5](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/#check-5) |
| Status lisensi: Kedaluwarsa | Lisensi dengan masa berlaku sudah habis | [Pemeriksaan 6](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/#check-6) |

## Cek 1: Kuncinya sendiri

1. Salin kunci dari email pesanan Anda atau dari akun Anda di [uavmatrix.com](https://uavmatrix.com/), lalu tempel ke kolom **Kunci Lisensi**. Mengetik secara manual adalah sumber galat yang paling sering.
2. Pastikan tidak ada spasi sebelum atau sesudah kunci.
3. Tekan **Validasi**.

## Cek 2: Kosongkan slot perangkat

Setiap lisensi memungkinkan jumlah perangkat yang tetap (**Perangkat yang diizinkan**). Jika **Sisa perangkat** bernilai 0, aktivasi gagal dengan **Jumlah aktivasi maksimum sudah tercapai. Nonaktifkan perangkat lain terlebih dahulu atau tingkatkan lisensi Anda.**

1. Di perangkat mana pun yang lisensinya aktif, buka **Aplikasi → Manajer lisensi → Perangkat yang diaktifkan**.
2. Cari perangkat yang tidak lagi Anda pakai, lalu tekan **Batalkan pendaftaran**. Slot langsung dilepas.
3. Aktifkan perangkat baru.

Jika Anda tidak bisa menjangkau perangkat yang sudah aktif, hubungi **[support@uavmatrix.com](mailto:support@uavmatrix.com)** dengan kunci lisensi, dan mereka bisa mengosongkan satu slot. Untuk menambah slot, beli perangkat tambahan untuk lisensi tersebut di [uavmatrix.com](https://uavmatrix.com/).

## Cek 3: Anda mengganti kartu SD atau board

Lisensi terikat pada perangkat keras, termasuk media penyimpanan. Kartu SD baru, SSD baru, atau board baru dihitung sebagai perangkat baru dan memakai slot baru. Batalkan pendaftaran entri lama di **Perangkat yang diaktifkan** sebelum atau sesudah Anda memindahkannya, seperti pada cek 2. **Lisensi sudah diaktifkan di perangkat ini** bukan galat: kunci itu memang sudah aktif di sini.

## Cek 4: Internet dan waktu

Aktivasi menghubungi server lisensi UAVmatrix lewat HTTPS (port 443), sehingga perangkat memerlukan internet yang berfungsi saat itu juga.

1. Di perangkat, jalankan `curl -I https://uavmatrix.com`. Anda seharusnya mendapat respons HTTP, bukan timeout.
2. Jika Anda memakai modem seluler, pastikan modem benar-benar punya internet: [Modem terhubung, tidak ada internet](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/).
3. Periksa tanggal dengan `date`. Perangkat dengan jam yang salah tidak bisa membuka koneksi HTTPS. Board tanpa jam real-time mengatur waktu dari internet setelah boot, jadi tunggu satu menit setelah boot lalu coba lagi.

## Cek 5: Tidak bisa terhubung ke layanan lisensi

Pesan ini berarti antarmuka web tidak bisa menjangkau layanan latar belakang UAVcast-Pro, bukan internet. Mulai ulang layanan itu lalu coba lagi:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Jika tidak tetap **active (running)**, [kumpulkan log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) dengan **Manajer lisensi** dipilih.

## Cek 6: Lisensi kedaluwarsa

Detail lisensi menampilkan **Status lisensi:** dan **Tanggal kedaluwarsa:**. Lisensi yang sudah kedaluwarsa harus diperpanjang di [uavmatrix.com](https://uavmatrix.com/).

> **Sistem operasi 64-bit**
>
> UAVcast-Pro v6 hanya berjalan di OS 64-bit. Jika Anda sudah sampai di sini, OS-nya sudah benar; di OS 32-bit, installer sudah berhenti dengan *No installation candidate*.

## Masih gagal?

[Unduh log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) dengan **Manajer lisensi** dipilih. Log berisi kode respons dari server lisensi, misalnya `code 550` untuk tidak adanya slot kosong. Kirim log itu beserta empat karakter pertama dan empat karakter terakhir kunci Anda ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Memakai Fleet Manager? Lisensi yang berhasil diaktifkan tetap bisa ditolak saat pemasangan. Lihat [Kode pemasangan tidak valid atau kedaluwarsa](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/).

Terkait: [Aktifkan lisensi Anda](https://docs.uavmatrix.com/id/get-started/license-activation/)

Source: https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/
