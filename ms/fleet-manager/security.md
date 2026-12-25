# Keselamatan dan privasi

> Cara Fleet Manager melindungi dron dengan sijil TLS bagi setiap dron, mengasingkan organisasi pada VPN WireGuard peribadi, menguatkuasakan peranan dan menyimpan data.

Halaman ini untuk orang yang perlu meluluskan Fleet Manager: pegawai keselamatan, pengurus IT dan pengurus operasi.

## Sambungan dron

- **Sijil klien bagi setiap dron.** Semasa pemasangan, Fleet Manager mengeluarkan kepada setiap dron sijil klien TLS sendiri. Dron menggunakannya untuk menyambung ke broker MQTT Fleet Manager pada port **8883**, iaitu satu-satunya pendengar awam broker itu. Tiada kata laluan dikongsi.
- **Setiap dron hanya boleh menggunakan topiknya sendiri.** Identiti sijil ialah ID peranti dron, dan broker hanya membenarkan dron menerbit dan melanggan di bawah topiknya sendiri. Satu dron yang dikompromi tidak boleh membaca atau mengarahkan dron lain.
- **Keluar sahaja.** Dron menyambung keluar ke Fleet Manager. Anda tidak perlu membuka port masuk pada dron atau rangkaiannya.
- **Tetingkap pemasangan yang singkat.** Kod pemasangan ialah 8 digit rawak, sah selama 5 minit dan hanya boleh digunakan sekali. Semakan kod dihadkan kadarnya (10 semakan dan 5 percubaan pemasangan bagi setiap pengguna seminit). Sijil dron dan kunci VPN hanya diberikan sehingga dron pertama kali menyambung, dan tidak lewat daripada 15 minit selepas kod tamat tempoh.
- **Peningkatan sijil.** Apabila Fleet Manager mengetatkan skema sijil, dron yang lebih lama ditanda **Perlu dipasangkan semula** dan bukannya dipercayai begitu sahaja.

## VPN peribadi bagi setiap organisasi

- Setiap organisasi mendapat rangkaiannya sendiri pada pelayan VPN Fleet Manager (`vpn-connect.uavmatrix.com`), iaitu pelayan kawalan serasi Tailscale yang dihoskan sendiri. Trafik antara peranti disulitkan hujung ke hujung dengan WireGuard. Peranti satu organisasi tidak boleh melihat peranti organisasi lain: pelayan VPN menguatkuasakan peraturan akses yang berasingan bagi setiap organisasi. Jika Fleet Manager tidak dapat mengesahkan pengasingan itu, ia menyembunyikan kunci pengesahan (*Pengasingan VPN tidak dapat disahkan, jadi kunci pengesahan disembunyikan.*) dan tidak memberikan kunci.
- Untuk menyertai, diperlukan kunci pengesahan yang hanya boleh dicipta oleh Pemilik dan Admin. Kunci tamat tempoh selepas 90 hari. Dron menerima kunci secara automatik semasa pemasangan atau **Hantar ke dron**, dan hanya dengan persetujuan Pemilik atau Admin.
- Membuang peranti dalam **Rangkaian** akan mengeluarkannya daripada pelayan VPN.

## Kawalan akses

- Log masuk melalui akaun UAVmatrix anda. Fleet Manager tidak menyimpan kata laluan.
- Tiga peranan bagi setiap organisasi (Pemilik, Admin, Pemerhati), dikuatkuasakan pada pelayan bagi setiap tindakan. Lihat [Peranan dan kebenaran](https://docs.uavmatrix.com/ms/fleet-manager/team/roles-and-permissions/).
- Terminal SSH dan akses jauh ke UAVcast-Pro hanya terhad kepada Pemilik dan Admin.
- Pautan jemputan disulitkan, boleh digunakan sekali dan tamat tempoh selepas 7 hari.
- UAVmatrix boleh menggantung akaun atau organisasi yang melanggar terma. Pengguna yang digantung akan melihat **Akaun digantung** atau **Organisasi digantung** beserta sebab dan hubungan sokongan.

## Data yang disimpan Fleet Manager

| Data | Disimpan |
| --- | --- |
| Telemetri (kedudukan, ketinggian, kelajuan, haluan, bateri, mod, keadaan diarmkan, GPS, status perkhidmatan), sekali sesaat | Mengikut tetapan pengekalan organisasi: 7 hari hingga 1 tahun (lalai 1 tahun). Dimampatkan selepas 7 hari. Dipadam apabila dron dibuang. |
| Nama dan julat masa penerbangan yang disimpan | Sehingga dipadam, atau dron dibuang |
| Arahan yang dihantar ke dron, bersama siapa yang menghantarnya | Sehingga dron dibuang |
| Log aktiviti (siapa yang memasangkan, membuang, menjemput atau menukar peranan) | Dikekalkan apabila dron atau ahli dibuang |
| Misi | Sehingga dipadam, atau organisasi dipadam |
| Tiket sokongan dan tangkapan skrinnya | Disimpan untuk sokongan |

Fleet Manager tidak menyimpan video. Video dan MAVLink ke stesen darat bergerak melalui VPN antara peranti anda, dan Fleet Manager tidak merakamnya.

Terminal dan proksi jauh UAVcast-Pro melalui sambungan disulitkan Fleet Manager ke dron; kandungannya tidak disimpan.

Trafik VPN bergerak terus antara peranti anda apabila rangkaian membenarkannya. Apabila tidak (contohnya di sebalik NAT yang ketat atau pembawa mudah alih), ia beralih kepada pelayan geganti awam Tailscale (DERP). Trafik kekal disulitkan hujung ke hujung dengan WireGuard dalam kedua-dua keadaan; UAVmatrix tidak menjalankan geganti.

## Pihak ketiga

- **Peta:** jubin peta datang daripada Esri; lapisan ruang udara daripada OpenAIP melalui Fleet Manager.
- **FleetBot:** mesej sembang dihantar kepada Anthropic untuk menjana jawapan. Tiada apa-apa lain daripada organisasi anda dihantar. Lihat [Sokongan dan FleetBot](https://docs.uavmatrix.com/ms/fleet-manager/support/#ask-fleetbot).
- **Analitik produk dan laporan ralat:** Fleet Manager menggunakan PostHog untuk analitik penggunaan, seperti halaman yang dibuka dan butang yang digunakan, dan untuk melaporkan ralat aplikasi.

Source: https://docs.uavmatrix.com/ms/fleet-manager/security/
