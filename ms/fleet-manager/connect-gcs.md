# Sambungkan stesen darat

> Sertai komputer riba QGroundControl atau Mission Planner ke VPN organisasi anda dengan satu arahan Tailscale dan mula menerima video dan telemetri dron.

Stesen darat (GCS) ialah komputer riba atau PC tempat juruterbang menjalankan QGroundControl, Mission Planner atau perisian yang serupa. Untuk menerima video dan telemetri dron melalui Fleet Manager, stesen darat itu menyertai VPN peribadi organisasi anda. Selepas itu, anda tentukan dron mana yang strim ke stesen darat itu melalui [pengikatan strim](https://docs.uavmatrix.com/ms/fleet-manager/network/stream-bindings/).

Proses ini mengambil masa kira-kira lima minit bagi setiap stesen darat.

## Sebelum anda mula

- **Peranan Pemilik atau Admin.** Pemerhati boleh melihat halaman **Rangkaian**, tetapi tidak boleh melihat kunci pengesahan atau arahan sambungan. Mereka juga tidak boleh mendayakan VPN atau mengkonfigurasi peranti. Mereka akan nampak *Minta Pemilik atau Admin organisasi ini untuk menyambungkan peranti baharu ke VPN.*
- **VPN didayakan** untuk organisasi. Jika **Rangkaian** memaparkan **Dayakan rangkaian VPN**, pilih itu dahulu. Lihat [Rangkaian dan VPN](https://docs.uavmatrix.com/ms/fleet-manager/network/).
- **Hak pentadbir pada komputer stesen darat** untuk memasang Tailscale dan menjalankan satu arahan.
- Sekurang-kurangnya satu dron [dipasangkan](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/) dan disertakan dalam VPN.

> **Fleet Manager menjalankan pelayan VPN sendiri**
>
> Rangkaian organisasi menggunakan klien Tailscale tetapi pelayan kawalan Fleet Manager sendiri, bukan akaun tailscale.com. Anda tidak perlu mendaftar untuk Tailscale. Jika komputer sudah berada dalam rangkaian Tailscale yang lain, arahan di bawah akan memindahkannya ke rangkaian organisasi anda.

## Sertai stesen darat ke VPN

1. **Pasang Tailscale** pada stesen darat dari [tailscale.com/download](https://tailscale.com/download) (Windows, macOS atau Linux).

2. **Salin arahan sambungan.** Dalam Fleet Manager, buka **Rangkaian**, kekal pada tab **Peranti** dan cari **Sambungkan peranti**. Di bawah **Arahan sambungan GCS**, salin arahan itu. Bentuknya seperti ini:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Kad Sambungkan peranti dengan amaran Komputer GCS sahaja dan arahan tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Rangkaian → Peranti → Sambungkan peranti, dengan amaran Komputer GCS sahaja dan butang salin di sebelah arahan (kunci pengesahan dikaburkan).*

   > **Untuk stesen darat sahaja**
   >
   > Jangan tampal arahan ini ke dalam UAVcast-Pro atau jalankannya pada dron. Dron menyertai VPN semasa pemasangan, atau dengan **Hantar ke dron** pada halaman yang sama.

3. **Jalankan arahan sebagai pentadbir.**

   - Windows: buka **Terminal** atau **PowerShell** dengan **Jalankan sebagai pentadbir**, dan tampal arahan itu.
   - macOS dan Linux: tampal arahan itu dalam terminal, dengan awalan `sudo`.

   Apabila arahan kembali tanpa ralat, komputer sudah berada dalam rangkaian. `tailscale status` menyenaraikan dron dan peranti lain yang boleh dilihatnya.

4. **Cari komputer dalam Peranti bersambung.** Kembali ke Fleet Manager, komputer akan muncul dalam **Peranti bersambung** dengan nama hos dan alamat `100.x.y.z`. Pilih **Segerakkan** jika ia tidak muncul dalam beberapa saat. Peranti baharu mempunyai jenis **Tidak diketahui**, dan sepanduk memberitahu berapa banyak peranti yang perlu dikonfigurasi.

5. **Tandakan sebagai stesen darat.** Dalam lajur **Jenis**, pilih **Konfigurasikan**. Pilih **Stesen kawalan darat (GCS)**, pilih **Teruskan**, kemudian **Selesaikan persediaan**.

   ![Wizard persediaan peranti yang bertanya apakah jenis peranti ini, dengan Stesen kawalan darat dipilih](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dialog Konfigurasikan: Apakah jenis peranti ini? dengan Stesen kawalan darat (GCS) dipilih untuk komputer riba bernama ops-laptop-03.*

Komputer kini mempunyai lencana **GCS** dan muncul dalam senarai **Stesen darat** apabila anda menambah pengikatan strim.

> **Namakan stesen darat mengikut orang atau jawatan**
>
> Gunakan **Namakan semula** dalam menu tindakan peranti (butang **⋯**) untuk memberinya nama seperti "Komputer riba lapangan – Pasukan Utara". Senarai pengikatan lebih mudah dibaca dalam armada yang besar.

## Mula menerima dron

1. Pergi ke **Rangkaian → Pengikatan strim** dan pilih **Tambah pengikatan**.

2. Pilih **Dron** dan **Stesen darat**, kemudian pilih **Cipta pengikatan**. Dron mesti dalam talian.

3. Baca port dalam lajur **Port**, contohnya `5600 / 14550`.

4. Dalam perisian kawalan darat anda, dengar pada port tersebut:

   - **QGroundControl:** telemetri pada UDP 14550 bersambung secara automatik. Untuk video, buka **Application Settings → Video** (di bawah **General** dalam versi lama), tetapkan **Source** kepada **UDP h.264 Video Stream** dan port UDP kepada port video pengikatan (**UDP URL** `0.0.0.0:<port>` dalam versi semasa). Untuk dron tambahan, tambah pautan UDP pada port telemetri setiap pengikatan di bawah **Application Settings → Comm Links**.
   - **Mission Planner:** pilih **UDP** dalam senarai juntai bawah sambungan, pilih **Connect** dan masukkan port telemetri.

Maklumat lanjut, termasuk banyak dron pada satu stesen darat: [Pengikatan strim](https://docs.uavmatrix.com/ms/fleet-manager/network/stream-bindings/) dan [Strim ke beberapa stesen darat](https://docs.uavmatrix.com/ms/guides/multiple-ground-stations/).

## Kunci pengesahan

Arahan itu mengandungi kunci boleh guna semula untuk rangkaian organisasi anda. Kunci itu sah selama 90 hari dan boleh digunakan pada sebarang bilangan stesen darat. Pemilik dan Admin boleh memilih butang segar semula dalam **Sambungkan peranti** untuk mencipta kunci baharu. Stesen darat yang sudah menyertai kekal bersambung. Jika kad memaparkan **Tiada kunci pengesahan yang sah tersedia. Jana kunci baharu untuk menyambungkan peranti.**, kunci itu telah tamat tempoh. Cipta yang baharu.

## Buang stesen darat

Pada **Rangkaian → Peranti**, buka menu tindakan peranti dan pilih **Buang peranti**. Ini akan membuangnya daripada VPN dan memadam pengikatan strimnya. Untuk menyambungkannya semula kemudian, jalankan arahan sambungan sekali lagi.

## Penyelesaian masalah

- **Arahan gagal atau tamat masa:** semak sama ada komputer boleh mencapai `https://vpn-connect.uavmatrix.com` dan kunci itu belum tamat tempoh.
- **Stesen darat bersambung tetapi tiada telemetri atau video:** semak bahawa terdapat pengikatan, **Video** dan **Telemetri** dihidupkan, dan perisian stesen darat mendengar pada port pengikatan. Tembok api Windows sering menyekat UDP masuk untuk aplikasi baharu. Lihat [Tiada telemetri dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/) dan [Tiada video dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/).
- **Tidak dapat mencapai dron melalui VPN:** lihat [VPN bersambung tetapi tidak dapat mencapai dron](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/
