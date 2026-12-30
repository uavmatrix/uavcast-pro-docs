# Keselamatan dan privasi

> Cara Fleet Manager melindungi dron dengan sijil TLS bagi setiap dron, mengasingkan organisasi pada VPN WireGuard peribadi, menguatkuasakan peranan bagi setiap organisasi dan menyimpan data.

Halaman ini untuk orang yang perlu meluluskan Fleet Manager: pegawai keselamatan, pengurus IT dan pengurus operasi.

## Sambungan dron

- **Sijil klien bagi setiap dron.** Semasa pemasangan, Fleet Manager mengeluarkan kepada setiap dron sijil klien TLS sendiri. Dron menggunakannya untuk menyambung ke broker MQTT Fleet Manager pada port **8883**, iaitu satu-satunya pendengar awam broker itu. Tiada kata laluan dikongsi.
- **Setiap dron hanya boleh menggunakan topiknya sendiri.** Identiti sijil ialah ID peranti dron, dan broker hanya membenarkan dron menerbit dan melanggan di bawah topiknya sendiri. Satu dron yang dikompromi tidak boleh membaca atau mengarahkan dron lain.
- **Keluar sahaja.** Dron menyambung keluar ke Fleet Manager. Anda tidak perlu membuka port masuk pada dron atau rangkaiannya.
- **Tetingkap pemasangan yang singkat.** Kod pemasangan ialah 8 digit rawak, sah selama 5 minit dan hanya boleh digunakan sekali. Semakan kod dihadkan kadarnya (10 semakan dan 5 percubaan pemasangan bagi setiap pengguna seminit). Sijil dron hanya diberikan sehingga dron pertama kali menyambung, dan tidak lewat daripada 15 minit selepas kod tamat tempoh.
- **Peningkatan sijil.** Apabila Fleet Manager mengetatkan skema sijil, dron yang lebih lama ditanda **Perlu dipasangkan semula** dan bukannya dipercayai begitu sahaja.

## Mencapai dron dari stesen darat

- Fleet Manager tidak lagi menjalankan VPN sendiri. Stesen darat mencapai dron melalui pautan terus dron atau VPN dron itu sendiri. Lihat [Sambungkan stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/).
- Pautan terus diluluskan bagi setiap dron pada dron itu sendiri, dalam UAVcast-Pro, supaya stesen darat satu organisasi tidak sekali-kali mencapai dron organisasi lain.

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

Fleet Manager tidak menyimpan video. Video dan MAVLink ke stesen darat bergerak terus antara peranti anda, melalui pautan terus dron atau VPN anda sendiri, dan Fleet Manager tidak merakamnya.

Terminal dan proksi jauh UAVcast-Pro melalui sambungan disulitkan Fleet Manager ke dron; kandungannya tidak disimpan.

## Pihak ketiga

- **Peta:** jubin peta datang daripada Esri; lapisan ruang udara daripada OpenAIP melalui Fleet Manager.
- **FleetBot:** mesej sembang dihantar kepada Anthropic untuk menjana jawapan. Tiada apa-apa lain daripada organisasi anda dihantar. Lihat [Sokongan dan FleetBot](https://docs.uavmatrix.com/ms/fleet-manager/support/#ask-fleetbot).
- **Analitik produk dan laporan ralat:** Fleet Manager menggunakan PostHog untuk analitik penggunaan, seperti halaman yang dibuka dan butang yang digunakan, dan untuk melaporkan ralat aplikasi.

Source: https://docs.uavmatrix.com/ms/fleet-manager/security/
