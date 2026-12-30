# UAVcast-Pro

> Tài liệu tham khảo giao diện web UAVcast-Pro: bảng điều khiển, bộ điều khiển bay, bản đồ bay, trạm mặt đất, camera, modem, VPN, ghép nối Fleet Manager, người dùng và cài đặt.

Phần này giải thích mọi trang của giao diện web UAVcast-Pro, theo đúng thứ tự trên thanh bên của ứng dụng. Mỗi trang cho bạn biết màn hình đó dùng để làm gì, cách thiết lập và liệt kê mọi cài đặt cùng mặc định. Mới dùng UAVcast-Pro? Hãy bắt đầu với [Bắt đầu nhanh](https://docs.uavmatrix.com/vi/get-started/quick-start/).

## Hoạt động

[Bảng điều khiểnTình trạng bộ điều khiển bay, GPS, kết nối, video và nguồn trong một lần nhìn.](https://docs.uavmatrix.com/vi/uavcast-pro/dashboard/)[Luồng dữ liệuBảng điều khiển trực tiếp tùy chỉnh cho mọi giá trị MAVLink hoặc cảm biến.](https://docs.uavmatrix.com/vi/uavcast-pro/data-streams/)[Bộ điều khiển bayKết nối USB hoặc UART với tự dò cổng và tốc độ baud, NTRIP/RTK và injector.](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/)[Bản đồ bayBản đồ trực tiếp, HUD buồng lái, arm/disarm, chế độ bay, nhiệm vụ, radio, inspector và phân tích nhật ký.](https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/)[Trạm mặt đất và videoCác đích, kèm hướng dẫn từng bước cài đặt Mission Planner, QGroundControl, GStreamer, Android và VLC.](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/)

## Kết nối

[ModemModem 4G/LTE kiểu HiLink và truyền thống, với APN tự động.](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/cellular-modem/)[VPNMạng Tailscale hoặc ZeroTier riêng của bạn, để telemetry và video hoạt động qua 4G.](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/)[DNS độngGiữ một tên miền trỏ tới IP công khai của drone.](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/dynamic-dns/)[MạngCác giao diện mạng và ưu tiên giữa Wi-Fi với modem.](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/networks/)

## Video và âm thanh

[Cài đặt cameraCamera CSI và USB, độ phân giải, tốc độ bit, H.264 độ trễ thấp qua UDP.](https://docs.uavmatrix.com/vi/uavcast-pro/camera/)[Hai cameraĐổi camera qua kênh RC hoặc luồng kép.](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/)[Âm thanhÂm thanh từ micro trong xem trước và gửi tới trạm mặt đất.](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/)[Bản ghi hìnhGhi video và telemetry trên drone, kèm xem lại chuyến bay.](https://docs.uavmatrix.com/vi/uavcast-pro/camera/recordings/)

## Quản lý

[Quản lý đội bayGhép nối drone với UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/vi/uavcast-pro/fleet-pairing/)[Người dùngĐăng nhập quản trị viên và người dùng chỉ đọc.](https://docs.uavmatrix.com/vi/uavcast-pro/users/)[Ứng dụngCổng, ngôn ngữ, nhật ký để hỗ trợ, sao lưu và khôi phục cơ sở dữ liệu.](https://docs.uavmatrix.com/vi/uavcast-pro/application-settings/)

## Cổng tổng quan

| Cổng | Chiều | Dùng cho |
| --- | --- | --- |
| TCP 80 | Trình duyệt → drone | Giao diện web (có thể đổi) và injector HTTP |
| UDP 14550 | Drone → trạm mặt đất | Telemetry MAVLink (theo từng đích, có thể đổi) |
| UDP 5600 | Drone → trạm mặt đất | Video, camera 1 (theo từng đích, có thể đổi) |
| UDP 5601 | Drone → trạm mặt đất | Video, camera 2 khi dùng luồng kép (mặc định Cổng video + 1) |
| UDP 5602 | Drone → trạm mặt đất | Âm thanh (Cổng video + 2) |
| TCP 8889, UDP 8189 | Trình duyệt → drone | Xem trước trực tiếp (báo hiệu và media WebRTC) |
| TCP 8883 | Drone → Fleet Manager | Kết nối Fleet Manager (MQTT qua TLS) |
| TCP 2101 | Drone → máy chủ NTRIP | Hiệu chỉnh RTK (cổng của máy chủ) |
| UDP 14600 | Cảm biến → drone | Injector UDP (mặc định, có thể đổi) |

Source: https://docs.uavmatrix.com/vi/uavcast-pro/
