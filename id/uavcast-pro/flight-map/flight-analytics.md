# Analitik Penerbangan

> Buat grafik telemetri MAVLink langsung atau file .tlog yang direkam di Analitik Penerbangan UAVcast-Pro. Pilih hingga 10 parameter, bandingkan dari waktu ke waktu, dan tinjau penerbangan di drone.

Analitik Penerbangan membuat grafik nilai MAVLink dari waktu ke waktu, baik langsung dari flight controller maupun dari file `.tlog` yang direkam. Gunakan untuk memeriksa getaran, penurunan tegangan baterai, penahanan ketinggian, atau nilai sinyal tanpa menyalin log ke PC. Buka **Peta Penerbangan → Analitik Penerbangan**.

![Tab Analitik Penerbangan dengan Tidak ada file log dimuat, tombol Buka File Log, sakelar Langsung, dan panel Parameter](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Analitik Penerbangan sebelum log dimuat. Buka File Log memuat file .tlog.*

## Grafik telemetri langsung

1. Pilih **Langsung**. Daftar parameter terisi saat pesan masuk. Jika tetap di *Menunggu Data MAVLink*, sambungkan flight controller terlebih dahulu.
2. Cari **Parameter** dan centang nilai yang ingin digambar. Anda bisa menggambar hingga **10** sekaligus.
3. Aktifkan **Akumulasi Data** untuk menyimpan setiap titik (*Menyimpan semua titik data*). Jika nonaktif, grafik menyimpan jendela bergulir (*Terakhir … titik*).

## Analisis log yang direkam

1. Pilih **Buka File Log**.
2. Di **Pilih File Log**, pilih file `.tlog` yang direkam. File log telemetri berasal dari [Rekaman](https://docs.uavmatrix.com/id/uavcast-pro/camera/recordings/) (secara default satu per penerbangan saat armed).
3. Centang parameter untuk digambar. **Durasi** dan jumlah **Parameter** dalam file ditampilkan di bagian atas.

**Hapus Semua** menghapus setiap parameter yang sudah digambar.

## Asal log

Telemetri dicatat di drone sesuai **Rekam telemetri** pada **Kamera → Rekaman → Pengaturan**: **Saat armed** (bawaan), **Selalu saat terhubung**, atau **Mati**. File `.tlog` yang sama bisa dibuka di Mission Planner, MAVExplorer, dan UAV Log Viewer.

Tab samping **Rekaman** di Peta Penerbangan mencantumkan log telemetri yang sama dengan **Pesan**, **Alt Maks**, dan **Jarak**, serta memungkinkan Anda **Unduh .tlog**, **Hapus**, atau **Putar** log. Pemutaran mengalirkan telemetri yang terekam ke peta seolah-olah drone sedang terbang.

Source: https://docs.uavmatrix.com/id/uavcast-pro/flight-map/flight-analytics/
