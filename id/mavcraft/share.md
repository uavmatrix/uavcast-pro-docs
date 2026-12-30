# Tautan berbagi dan privasi

> Cara kerja tautan berbagi MavCraft GCS: enkripsi end-to-end di komputer Anda, relay UAVmatrix di view.uavmatrix.com yang tidak bisa membaca data Anda, penonton hanya lihat, masa berlaku tautan, dan apa yang tersimpan atau tidak (GDPR).

Panel samping **Bagikan** membuat tautan web pribadi ke peta Anda dan ke kendaraan yang Anda pilih. Siapa pun yang Anda kirimi tautan bisa menonton langsung di browser, di ponsel, atau di komputer, tanpa memasang apa pun. Penonton tidak bisa mengontrol apa pun.

Halaman ini menjelaskan cara kerja tautan, siapa yang menjalankan server yang dilewatinya, dan apa saja yang tepatnya tersimpan atau tidak.

## Membuat tautan

Buka tab **Bagikan** di tepi kanan tampilan Terbang, lalu pilih:

- **Judul:** ditampilkan di bagian atas halaman.
- **Kendaraan:** semua kendaraan, termasuk yang terhubung nanti, atau hanya yang Anda pilih.
- **Yang dibagikan:** posisi dan jejak, ketinggian dan kecepatan, status, misi dan pagar, video, serta posisi home. Home dimatikan secara default. Apa pun yang Anda biarkan mati tidak pernah dikirim.
- **Kualitas video:** Otomatis, Rendah, Sedang, atau Tinggi.
- **Tautan berakhir setelah:** 1, 4, 8, atau 24 jam. Anda bisa menambah satu jam saat berbagi, sampai 24 jam secara total.
- **Penonton sekaligus:** 25 secara default, paling banyak 100.
- **Tetap berbagi setelah MavCraft dimulai ulang:** tautan disimpan di keychain komputer Anda dan kembali saat MavCraft dimulai lagi. Tanpa ini, tautan berakhir sekitar 10 menit setelah MavCraft ditutup. Dengan ini, sekitar 1 jam.

Tekan **Mulai berbagi**, lalu salin tautannya atau tampilkan kode QR-nya. **Hentikan berbagi** mengakhiri tautan seketika untuk semua orang.

## Cara kerjanya

![MavCraft mengenkripsi tampilan di komputer Anda dan mengirim data terkunci ke relay UAVmatrix di view.uavmatrix.com. Relay meneruskannya ke browser yang membuka tautan. Kuncinya hanya berpindah di dalam tautan yang Anda kirim sendiri](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft membuat rahasia** di komputer Anda: 22 karakter acak. Dari situ MavCraft menurunkan dua hal: **id channel**, yang memberi tahu relay tautan mana ini, dan **kunci AES-256-GCM**, yang mengunci data.
2. **MavCraft mengenkripsi semuanya di komputer Anda**, yaitu kendaraan, misi, pagar, dan video, sebelum apa pun meninggalkannya.
3. **Data terkunci dikirim ke relay UAVmatrix** di `view.uavmatrix.com`, yang meneruskannya ke semua orang yang menonton tautan itu. Relay hanya memegang id channel. Relay tidak pernah memegang kuncinya, jadi tidak bisa membaca posisi, nama, video, atau apa pun yang Anda bagikan.
4. **Anda sendiri mengirim tautannya**, lewat chat, email, atau kode QR. Bentuknya seperti `https://view.uavmatrix.com/#…`. Kuncinya ada di bagian setelah `#`. Browser tidak pernah mengirim bagian itu ke server, jadi kunci tidak pernah sampai ke relay, Cloudflare, atau pihak lain di antaranya.
5. **Browser membuka data** dengan kunci dari tautan, lalu menampilkan peta, kendaraan, dan video.

### Hanya lihat

Browser penonton hanya bisa mengirim satu hal kembali: ping untuk menjaga koneksi. Tidak ada cara mengirim perintah, mengubah pengaturan, atau menjangkau kendaraan lewat tautan berbagi. MavCraft sendiri hanya tahu berapa banyak orang yang menonton dan kapan tautan berakhir.

### Tautan berakhir

Tautan berakhir saat Anda menekan **Hentikan berbagi**, saat waktunya habis (paling lama 24 jam), atau saat MavCraft sudah tidak berjalan selama 10 menit (1 jam dengan **Tetap berbagi setelah MavCraft dimulai ulang**). Setelah itu halaman menyatakan bahwa tautannya sudah berakhir. Tautan yang sudah berakhir tidak bisa dibuka lagi atau dihidupkan kembali oleh siapa pun, jadi buat tautan baru jika Anda ingin berbagi lagi.

### Siapa yang menjalankan relay

Relay dijalankan oleh **UAVmatrix**, yang dioperasikan oleh **Kodea Solutions Egeland ENK** (Norwegia, org. nr. 911 782 162). Relay berjalan di server yang disewa dari **Hetzner Online GmbH**, dengan **Cloudflare** di depannya untuk perlindungan terhadap serangan. Cloudflare dan Hetzner hanya melihat data berbagi yang terenkripsi, sama seperti relay.

Relay adalah bagian dari layanan UAVmatrix. MavCraft sendiri gratis dan open source, dan kode enkripsinya ada di [repositori MavCraft](https://github.com/uavmatrix/mavcraft) publik (`crates/mavcraft-share`).

## Privasi dan GDPR

Kami membuat tautan berbagi agar kami **tidak bisa melihat apa yang Anda bagikan**. Kami tidak menyimpan data pribadi tentang orang yang berbagi maupun penontonnya. Untuk menjalankan layanan dan melindunginya dari penyalahgunaan, relay memang memproses sedikit data teknis, dan semuanya tercantum lengkap di sini.

### Yang tidak bisa dilihat relay

- Posisi, jejak, ketinggian, nama, misi, pagar, posisi home, atau video kendaraan. Semuanya dienkripsi dengan kunci yang tidak pernah kami miliki.
- Kunci tautan atau tautan lengkapnya.
- Judul berbagi.

### Yang disimpan relay selama tautan terbuka

- **Id channel** dari setiap tautan yang terbuka, hash dari token rahasia yang dipakai MavCraft untuk mengelolanya, kapan tautan dibuat, kapan berakhir, dan batas penontonnya. Ini disimpan di disk server (`shares.json`) hanya agar tautan yang terbuka tetap berfungsi jika relay dimulai ulang. Tidak berisi kunci dan tidak ada apa pun tentang Anda. Data ini dihapus saat tautan berakhir.
- **Id tautan yang sudah berakhir** selama sampai 25 jam setelah berakhir, agar tidak ada yang bisa membuat tautan baru dengan id yang sama. Setelah itu dihapus.
- **Bingkai terenkripsi terbaru** dari setiap jenis (kendaraan, misi, jejak), hanya di memori, agar siapa pun yang membuka tautan langsung melihat peta. Bingkai ini tetap terenkripsi, dan hilang saat tautan berakhir.
- **Alamat IP, hanya di memori,** untuk membatasi berapa banyak tautan yang bisa dibuat dari satu alamat per jam, dan berapa banyak tampilan yang bisa dibuka dari satu alamat sekaligus. Alamat ini tidak pernah ditulis ke disk atau log, dan dilupakan saat tampilan ditutup atau setelah satu jam.

### Hitungan penggunaan anonim

Relay menyimpan **hitungan per hari**, tanpa apa pun yang mengidentifikasi seseorang, tautan, atau alamat IP. Hitungan ini membantu kami melihat apakah fitur ini dipakai dan berjalan dengan baik:

- Tautan yang dibuat, tautan yang ditonton, berapa kali tautan dibuka, jumlah penonton terbanyak sekaligus, dan berapa lama tautan bertahan.
- Cara tautan berakhir (dihentikan, kedaluwarsa, atau MavCraft sudah tidak berjalan).
- Versi MavCraft dan sistem operasi pengirim (misalnya `0.2.30`, `windows`).
- **Negara** pengirim dan setiap penonton, sebagai dua huruf (misalnya `NO`). Ini berasal dari header negara Cloudflare. Alamat IP-nya sendiri tidak disimpan.
- **Jenis perangkat** penonton (ponsel, tablet, atau desktop) dan **browser** (Chrome, Edge, Safari, Firefox, atau lainnya), dibaca dari User-Agent browser. User-Agent itu sendiri tidak disimpan.
- Apakah video dibagikan dan ditonton, serta berapa banyak data terenkripsi yang diteruskan.

Hitungan ini disimpan selama **400 hari**, lalu dihapus. Karena hanya berupa total per hari, hitungan ini tidak bisa dilacak kembali ke Anda atau ke sebuah tautan.

### Yang tidak disimpan

- **Tidak ada log akses.** Pencatatan akses server web dimatikan untuk `view.uavmatrix.com`.
- **Tidak ada cookie dan tidak ada skrip pelacakan** di halaman penonton. Halaman hanya mengingat pilihan peta terang atau gelap Anda di browser sendiri (local storage).
- **Tidak ada akun.** Anda tidak perlu masuk untuk berbagi atau menonton.

### Layanan lain yang terlibat

- **Cloudflare** menangani koneksi ke `view.uavmatrix.com` dan melihat alamat IP pengunjung, seperti situs mana pun yang berada di balik Cloudflare. Ia hanya melihat data berbagi yang terenkripsi. Lihat [kebijakan privasi Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Ubin peta** di halaman penonton dimuat dari [OpenFreeMap](https://openfreemap.org/), langsung oleh browser penonton. Seperti layanan peta mana pun, layanan ini melihat alamat IP penonton dan area peta yang ditampilkan.

### Hak Anda

Dasar hukum untuk data teknis di atas adalah kepentingan sah kami dalam menjalankan layanan yang berfungsi dan aman (GDPR pasal 6(1)(f)). Karena kami tidak menyimpan data pribadi tentang pengirim maupun penonton, biasanya tidak ada yang bisa kami cari, koreksi, atau hapus tentang Anda. Jika ada pertanyaan, hubungi kami di [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) atau baca [kebijakan privasi UAVmatrix](https://uavmatrix.com/privacy-policy).

### Jaga tautan Anda tetap pribadi

Siapa pun yang memegang tautan bisa menontonnya sampai tautan berakhir, jadi bagikan hanya kepada orang yang Anda percaya. Jika tautan sampai ke orang yang salah, tekan **Hentikan berbagi** dan buat yang baru.

Source: https://docs.uavmatrix.com/id/mavcraft/share/
