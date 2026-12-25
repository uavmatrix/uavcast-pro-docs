# Dukungan dan FleetBot

> Dapatkan bantuan di Fleet Manager: tanya asisten FleetBot, buka tiket dukungan dengan tangkapan layar, pantau statusnya, dan cek status sistem.

Bantuan hanya satu klik dari setiap halaman Fleet Manager. Tombol dukungan bulat di kanan bawah membuka panel dengan dua tab, **FleetBot** dan **Tiket**.

## Tanya FleetBot

**FleetBot** adalah asisten AI yang memahami halaman dan fitur Fleet Manager. Tanyakan hal seperti "Bagaimana cara menghubungkan stasiun darat kedua?", dan ia akan menjawab dengan tautan ke halaman yang tepat.

![Panel dukungan di tab FleetBot dengan pertanyaan dan jawaban yang menautkan ke halaman Jaringan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Panel dukungan, tab FleetBot, menjawab cara menambahkan binding stream dengan tautan ke Jaringan → Binding stream.*

- Ketik pertanyaan Anda di **Tanya FleetBot...** lalu kirim.
- Satu percakapan memuat hingga 20 pesan, masing-masing hingga 2.000 karakter. Jika mencapai batas, mulai percakapan baru.
- FleetBot bisa keliru, terutama soal angka. Jika jawabannya berbeda dengan dokumen ini, dokumen ini yang berlaku.

> **Apa yang dilihat FleetBot**
>
> FleetBot hanya menerima apa yang Anda ketik di obrolan, bukan data drone Anda. Pesan dikirim ke model AI Claude milik Anthropic untuk menghasilkan jawaban. Jangan tempelkan kunci autentikasi, kata sandi, atau kunci lisensi.

## Buka tiket dukungan

1. Buka panel dukungan dan pilih tab **Tiket**.
2. Pilih **Kategori**: **Laporan bug**, **Permintaan fitur**, **Pertanyaan umum**, atau **Pertanyaan**.
3. Masukkan **Subjek** (5 hingga 200 karakter) dan **Pesan** (20 hingga 5.000 karakter). Sebutkan drone mana, apa yang Anda lakukan, dan apa yang Anda harapkan.
4. Opsional: tambahkan tangkapan layar. **Ambil** menangkap layar lewat browser Anda (Anda memilih jendelanya), dan **Unggah** melampirkan file gambar hingga 5 MB.
5. Pilih **Kirim tiket**.

![Panel dukungan di tab Tiket dengan kolom kategori, subjek, pesan, dan tangkapan layar](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Tab Tiket diisi sebagai Laporan bug tentang drone yang macet di MEMASANGKAN, dengan Ambil dan Unggah untuk tangkapan layar opsional.*

Anda mendapat nomor tiket seperti `SUP-7KQ2XA`. Fleet Manager juga mencatat halaman yang sedang Anda buka dan browser Anda, sehingga dukungan dapat mereproduksi masalahnya.

> **Sertakan log untuk masalah drone**
>
> Untuk masalah di sisi drone, log paling membantu. Tiket hanya menerima gambar, jadi kirim bundel log UAVcast-Pro (file ZIP, lihat [Kumpulkan log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/)) atau file **Unduh log** dari tab **Log** drone lewat email ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, dengan nomor tiket Anda (misalnya `SUP-7KQ2XA`) di subjek.

## Pantau tiket Anda

**Pengaturan → Dukungan** menampilkan tiket Anda beserta statusnya: **Terbuka**, **Diproses**, **Terselesaikan**, atau **Ditutup**. Buka salah satu untuk melihat detail dan tangkapan layar yang dilampirkan. Pilih **Tutup tiket** jika masalah Anda sudah selesai. Anda juga bisa membuat tiket di sana dengan **Buat tiket dukungan**.

## Sembunyikan tombol dukungan

Pilih ikon sembunyikan (**Sembunyikan gelembung dukungan**) di header panel, atau matikan sakelar **Gelembung chat dukungan** di **Pengaturan → Dukungan**. Nyalakan kembali di tempat yang sama. Anda selalu bisa membuka tiket dari **Pengaturan → Dukungan**.

## Cara lain untuk mendapat bantuan

- **Status sistem:** **Sistem → Status** menampilkan insiden aktif dan yang sudah lalu. Jika banyak drone luring sekaligus, periksa halaman ini dulu. Lihat [Indikator status dan notifikasi](https://docs.uavmatrix.com/id/fleet-manager/alerts-and-status/#status-page).
- **Email:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Komunitas:** [Discord UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/id/fleet-manager/support/
