# Penyelesaian masalah Fleet Manager

> Betulkan masalah Fleet Manager yang biasa: ralat pemasangan, dron tersekat pada PEMASANGAN atau luar talian, perlu dipasangkan semula, strim yang hilang dan arahan yang gagal.

Mulakan daripada apa yang anda lihat. Setiap baris memautkan kepada penyelesaiannya, sama ada di bawah atau pada halaman [penyelesaian masalah](https://docs.uavmatrix.com/ms/troubleshooting/) yang dikongsi.

| Apa yang anda lihat | Punca yang mungkin | Pergi ke |
| --- | --- | --- |
| **Kod pemasangan tidak sah**, **Kod pemasangan ini telah tamat tempoh**, **Kod pemasangan ini sudah digunakan** | Salah taip, kod lebih 5 minit, atau kod telah dituntut | [Kod pemasangan tidak sah atau tamat tempoh](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/) |
| **Lesen tidak dimiliki oleh mana-mana ahli organisasi ini** | Lesen dibeli dengan e-mel yang bukan ahli | [Lesen yang dibeli dengan e-mel lain](https://docs.uavmatrix.com/ms/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **UAV ini sudah dipasangkan ke sebuah organisasi** | Dron masih tergolong dalam organisasi lain | [Pindahkan dron](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro memaparkan **Tiada lesen yang sah ditemui** atau **Lesen tidak sah atau tidak aktif** | Lesen tidak diaktifkan pada dron, telah tamat tempoh atau dipulangkan | [Lesen tidak dapat diaktifkan](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/) |
| Tiada butang **Pasangkan peranti** | Anda ialah Pemerhati | [Peranan dan kebenaran](https://docs.uavmatrix.com/ms/fleet-manager/team/roles-and-permissions/) |
| Dron tersekat pada **PEMASANGAN** | Dron belum menyambung ke broker | [Tersekat pada PEMASANGAN](https://docs.uavmatrix.com/ms/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Dron **LUAR TALIAN** | Tiada internet, port 8883 disekat, atau UAVcast-Pro tidak berjalan | [Dron luar talian dalam Fleet Manager](https://docs.uavmatrix.com/ms/troubleshooting/drone-offline-fleet-manager/) |
| **Perlu dipasangkan semula** | Sijil sambungan lama | [Pasangkan semula dron](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **TIADA MAVLINK** pada peta | UAVcast-Pro tiada data daripada pengawal penerbangan | [Tiada heartbeat MAVLink](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/) |
| Pengikatan gagal: **Gagal menghantar konfigurasi kepada dron - ia mungkin luar talian** | Dron luar talian atau tidak mengesahkan dalam masa 15 s | [Pengikatan tidak dapat disimpan](https://docs.uavmatrix.com/ms/fleet-manager/troubleshooting/#binding-wont-save) |
| Pengikatan wujud, tiada telemetri atau video dalam stesen darat | Tembok api, port salah, atau strim dimatikan | [Tiada strim di stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Stesen darat menyertai VPN tetapi tidak dapat mencapai dron | Jenis peranti, dron tidak dalam VPN, atau UDP disekat | [VPN bersambung tetapi tidak dapat mencapai dron](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/) |
| Arahan tidak berfungsi, **Naik taraf UAVcast diperlukan** | Dron luar talian, peranan Pemerhati, atau UAVcast-Pro yang lama | [Arahan gagal](https://docs.uavmatrix.com/ms/fleet-manager/troubleshooting/#commands-fail) |
| **Permintaan tamat masa. UAVcast mungkin tidak dapat dicapai.** apabila membuka UAVcast-Pro dari jauh | Pautan perlahan melalui proksi | [Proksi perlahan atau tidak lengkap](https://docs.uavmatrix.com/ms/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| E-mel jemputan tidak sampai | Penapis spam, atau alamat yang salah | [Jemputan tidak diterima](https://docs.uavmatrix.com/ms/fleet-manager/troubleshooting/#invitation-not-received) |

## Tersekat pada PEMASANGAN

**PEMASANGAN** bermakna Fleet Manager telah menerima kod itu dan sedang menunggu heartbeat pertama daripada dron melalui MQTT.

1. Lihat halaman **Pengurusan armada** dalam UAVcast-Pro. Jika ia masih memaparkan **Menunggu Manager mengesahkan pemasangan...**, dron belum mengambil sijilnya. Semak sama ada ia mempunyai internet.

2. Semak TCP 8883 keluar dari dron:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Jika anda memasukkan kod **lama** daripada dron yang sama (contohnya selepas memilih **Sambung ke Fleet Manager** dua kali), UAVcast-Pro tidak menunggunya. Pilih **Putuskan dari Fleet** jika dipaparkan, dapatkan kod baharu dan pasangkan semula ke organisasi yang sama. Dron itu mengekalkan rekodnya.

Dron mempunyai 15 minit selepas kod tamat tempoh untuk mengambil sijilnya. Selepas itu, pasangkan semula.

## Pengikatan tidak dapat disimpan

Fleet Manager hanya menyimpan pengikatan selepas dron mengesahkannya. Semak bahawa dron memaparkan **DALAM TALIAN**, kemudian cuba lagi. Jika dron dalam talian tetapi pengikatan masih gagal, dron itu mungkin tidak berada dalam VPN: semak **Rangkaian → Peranti bersambung** untuknya dengan jenis **UAV**, atau gunakan **Hantar ke dron**.

## Tiada strim di stesen darat

1. Dalam **Rangkaian → Pengikatan strim**, semak bahawa **Video** dan **Telemetri** dihidupkan dan catat **Port**.
2. Semak bahawa perisian stesen darat mendengar tepat pada port itu. Hanya dron pertama pada komputer riba menggunakan 5600 / 14550; setiap dron lain mempunyai portnya sendiri.
3. Benarkan UDP masuk pada port tersebut dalam tembok api komputer riba. Pada Windows, benarkan QGroundControl atau Mission Planner pada rangkaian **Persendirian** dan **Awam**.
4. Jalankan `tailscale status` pada komputer riba dan semak bahawa dron itu disenaraikan.

Maklumat lanjut: [Tiada telemetri dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/) dan [Tiada video dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/).

## Arahan gagal

- Dron mesti **DALAM TALIAN**.
- Hanya Pemilik dan Admin boleh menghantar arahan. Pemerhati tidak mendapat butang arahan, dan pelayan menolak arahan daripada mereka.
- ARM, nyahdiarmkan dan penentukuran pra-penerbangan memerlukan UAVcast-Pro 6.3.0_rc13 atau lebih baharu. [Kemas kini UAVcast-Pro](https://docs.uavmatrix.com/ms/get-started/updating/).
- Pengawal penerbangan boleh menolak arahan, contohnya ARM dengan semakan pra-ARM yang gagal. Baca mesejnya dalam tingkap timbul peta atau tab **Log**.

## Proksi perlahan atau tidak lengkap

**Buka melalui proksi** menghantar setiap permintaan halaman melalui pautan dron, dengan 30 saat bagi setiap permintaan, dan tidak membawa ciri langsung (WebSocket). Pada pautan selular yang lemah, tunggu sehingga halaman selesai dimuatkan, atau sertai VPN dan gunakan **Buka melalui VPN**. Lihat [Buka UAVcast-Pro dari jauh](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remote-uavcast/).

## Jemputan tidak diterima

Minta orang itu semak spam. Pada **Pasukan**, semak e-mel di bawah **Jemputan belum selesai**. Jika ia salah, **Tarik balik** dan jemput semula. Jemputan tamat tempoh selepas 7 hari.

## Masih bermasalah

Buka tiket daripada butang sokongan dengan tangkapan skrin, atau e-mel [support@uavmatrix.com](mailto:support@uavmatrix.com). Sertakan nama dron dan ID peranti (pada halaman UAVnya). E-melkan bundle log UAVcast-Pro (ZIP) ke [support@uavmatrix.com](mailto:support@uavmatrix.com) dengan nombor tiket anda, kerana tiket hanya menerima imej. Lihat [Sokongan](https://docs.uavmatrix.com/ms/fleet-manager/support/) dan [Kumpul log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/ms/fleet-manager/troubleshooting/
