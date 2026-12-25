# Peranan dan kebenaran

> Matriks kebenaran tepat bagi peranan Pemilik, Admin dan Pemerhati di Fleet Manager: memasangkan, arahan penerbangan, terminal, misi, VPN dan pasukan.

Fleet Manager mempunyai tiga peranan, ditetapkan bagi setiap organisasi. Seseorang boleh menjadi Admin dalam satu organisasi dan Pemerhati dalam organisasi lain.

| Peranan | Ringkasnya |
| --- | --- |
| **Pemilik** | Semua yang boleh dilakukan Admin, serta memadam organisasi dan memindahkan pemilikan. Tepat satu bagi setiap organisasi: orang yang mencipta organisasi itu, atau sesiapa yang pemilikannya dipindahkan kepadanya. |
| **Admin** | Menguruskan armada: memasangkan dan membuang dron, menghantar arahan, membuka terminal, merancang dan memuat naik misi, menguruskan VPN dan pengikatan strim, serta menguruskan pasukan. |
| **Pemerhati** | Baca sahaja. Melihat papan pemuka, armada, peta langsung, sejarah penerbangan, misi, rangkaian dan pasukan, tetapi tidak boleh menukar atau mengarahkan apa-apa. |

Ahli baharu dijemput sebagai Admin atau Pemerhati. Peranan Pemilik hanya berpindah tangan melalui [Pindahkan pemilikan](https://docs.uavmatrix.com/ms/fleet-manager/team/#transfer-ownership).

## Matriks kebenaran

Matriks ini datang daripada peraturan kebenaran yang dikuatkuasakan oleh Fleet Manager pada pelayan, supaya butang yang tersembunyi tidak pernah menjadi satu-satunya penghalang.

| Tindakan | Pemilik | Admin | Pemerhati |
| --- | --- | --- | --- |
| **Armada dan dron** |  |  |  |
| Lihat papan pemuka, senarai armada, halaman UAV dan peta langsung | ✓ | ✓ | ✓ |
| Tonton main semula sejarah penerbangan | ✓ | ✓ | ✓ |
| Simpan, namakan semula dan padam penerbangan yang dinamakan | ✓ | ✓ | – |
| Pasangkan dron (**Pasangkan peranti**) | ✓ | ✓ | – |
| Namakan semula dron, tukar warna peta | ✓ | ✓ | – |
| Buang dron | ✓ | ✓ | – |
| **Arahan** |  |  |  |
| Tukar mod penerbangan, RTL, Berlegar, Bulatan | ✓ | ✓ | – |
| ARM, nyahdiarmkan, paksa ARM | ✓ | ✓ | – |
| Penentukuran pra-penerbangan | ✓ | ✓ | – |
| Mula, henti dan baca misi pada dron | ✓ | ✓ | – |
| But semula atau matikan komputer pendamping | ✓ | ✓ | – |
| **Terminal** SSH pada halaman UAV | ✓ | ✓ | – |
| **Buka melalui proksi** (antara muka web UAVcast-Pro melalui Fleet Manager) | ✓ | ✓ | – |
| **Misi** |  |  |  |
| Lihat misi yang disimpan | ✓ | ✓ | ✓ |
| Cipta, sunting dan padam misi | ✓ | ✓ | – |
| **Muat naik ke dron** | ✓ | ✓ | – |
| **Rangkaian dan VPN** |  |  |  |
| Lihat halaman Rangkaian, peranti dan pengikatan strim | ✓ | ✓ | ✓ |
| Lihat kunci pengesahan VPN dan **Arahan sambungan GCS** | ✓ | ✓ | – |
| Dayakan VPN, jana kunci pengesahan, **Hantar ke dron** | ✓ | ✓ | – |
| Namakan semula, tukar jenis, atau buang peranti VPN | ✓ | ✓ | – |
| Tambah, jeda atau buang pengikatan strim | ✓ | ✓ | – |
| Padam rangkaian VPN | ✓ | ✓ | – |
| **Pasukan** |  |  |  |
| Lihat ahli dan peranan | ✓ | ✓ | ✓ |
| Jemput ahli (sebagai Admin atau Pemerhati) | ✓ | ✓ | – |
| Tukar peranan ahli (kecuali Pemilik) | ✓ | ✓ | – |
| Buang ahli (kecuali Pemilik), batalkan jemputan | ✓ | ✓ | – |
| Pindahkan pemilikan | ✓ | – | – |
| **Organisasi dan tetapan** |  |  |  |
| Namakan semula organisasi, sunting penerangannya | ✓ | ✓ | – |
| Tukar tempoh pengekalan telemetri, pangkas atau padam sejarah | ✓ | ✓ | – |
| Padam organisasi | ✓ | – | – |
| **Semua orang** |  |  |  |
| Guna FleetBot, cipta dan tutup tiket sokongan sendiri | ✓ | ✓ | ✓ |
| Sunting profil sendiri (dalam akaun UAVmatrix) | ✓ | ✓ | ✓ |

> **Admin boleh menguruskan Admin lain**
>
> Admin boleh menjemput Admin baharu, menurunkan Admin lain kepada Pemerhati dan membuang Admin lain. Berikan peranan Admin hanya kepada orang yang anda percayai untuk mengendalikan seluruh armada. Pemilik ialah satu-satunya ahli yang tidak boleh diubah oleh Admin.

> **Apa yang dilihat oleh Pemerhati**
>
> Pemerhati mendapat halaman yang sama, tanpa kawalan. Panel kawalan UAV menunjukkan kepada Pemerhati status dan log langsung, tetapi tiada butang mod penerbangan, misi atau ARM dan tiada tab Terminal. Pada **Rangkaian**, Pemerhati tidak melihat kunci pengesahan VPN: *Hanya Pemilik dan Admin boleh melihat kunci pengesahan VPN.* Fleet Manager juga menyemak setiap arahan di pelayan, jadi Pemerhati tidak boleh menghantarnya dengan cara lain.

## Memilih peranan untuk armada perniagaan

| Orang | Peranan yang dicadangkan |
| --- | --- |
| Pengurus armada atau operasi | Pemilik (seorang sahaja) |
| Juruterbang, juruteknik, orang yang memasangkan rangka pesawat baharu | Admin |
| Pelanggan yang mengikuti kerja mereka secara langsung, pengurusan, juruaudit | Pemerhati |
| Kontraktor yang perlu menerbangkan dron anda | Admin, dibuang apabila kerja tamat |

## Bukan peranan: super admin

Pasukan UAVmatrix mempunyai peranan sokongan berasingan merentas semua organisasi. Ia digunakan untuk tugas sokongan seperti [menambah e-mel lesen tambahan](https://docs.uavmatrix.com/ms/fleet-manager/licenses/#licenses-bought-with-another-email) kepada akaun. Ia bukan sebahagian daripada organisasi anda dan tidak boleh diberikan.

Source: https://docs.uavmatrix.com/ms/fleet-manager/team/roles-and-permissions/
