# UAVcast-Pro là gì?

> UAVcast-Pro biến máy tính đồng hành Raspberry Pi hoặc Linux thành kết nối 4G/LTE cho telemetry MAVLink và video H.264. Xem cách phần mềm hoạt động cùng Fleet Manager.

UAVcast-Pro là phần mềm chạy trên máy tính đồng hành gắn trên drone, thường là Raspberry Pi. Phần mềm đọc MAVLink từ bất kỳ bộ điều khiển bay MAVLink nào (ArduPilot hoặc PX4), truyền video H.264 từ một hoặc hai camera, rồi gửi cả hai về trạm điều khiển mặt đất qua Wi-Fi, Ethernet hoặc modem 4G/LTE. Bạn cài đặt và theo dõi phần mềm từ giao diện web chạy ngay trên drone.

UAVmatrix Fleet Manager là bảng điều khiển trên cloud đi kèm. Khi ghép nối drone chạy UAVcast-Pro với Fleet Manager, bạn xem được cả đội bay trên một bản đồ, mở terminal từ xa, lập kế hoạch nhiệm vụ và định tuyến video cùng telemetry tới trạm mặt đất mà không cần chuyển tiếp cổng. Mọi giấy phép UAVcast-Pro đều có sẵn Fleet Manager.

## Cách các thành phần kết nối với nhau

```text
 Bộ điều khiển bay ──USB/UART──►  Máy tính đồng hành chạy UAVcast-Pro
 (ArduPilot, PX4)                  │  bộ định tuyến MAVLink, máy chủ camera, modem,
 Camera(s) ──CSI/USB────────────►  │  VPN, máy khách NTRIP, bộ ghi, giao diện web
                                   │
                                   ├── UDP 14550 (telemetry) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   qua LAN, VPN hoặc 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (tùy chọn)
```

- **Trên drone**: UAVcast-Pro dùng cổng serial của bộ điều khiển bay và chuyển tiếp MAVLink tới mọi trạm mặt đất bạn thêm vào. Máy chủ camera mã hóa H.264 và gửi RTP qua UDP tới chính các trạm mặt đất đó. Không có dịch vụ nào lắng nghe kết nối telemetry đến, trừ khi bạn bật thêm.
- **Giữa drone và mặt đất**: trong mạng nội bộ, chỉ cần IP của trạm mặt đất là đủ. Qua 4G, drone không có địa chỉ công khai, nên bạn đưa cả hai đầu vào cùng một VPN. [VPN của Fleet Manager](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/), có sẵn trong mọi giấy phép, làm việc này cho bạn. UAVcast-Pro cũng có thể tham gia mạng Tailscale hoặc ZeroTier riêng của bạn.
- **Trên cloud**: khi đã ghép nối, drone duy trì một kết nối MQTT đi ra, xác thực bằng chứng chỉ, tới Fleet Manager. Xem [Ghép nối drone với Fleet Manager](https://docs.uavmatrix.com/vi/uavcast-pro/fleet-pairing/).

## Bạn làm được gì với UAVcast-Pro

| Khu vực | Chức năng | Trang |
| --- | --- | --- |
| Telemetry | Tự dò cổng và tốc độ baud của bộ điều khiển bay, chuyển tiếp MAVLink tới số trạm mặt đất tùy ý, có thể thêm đích chỉ đọc | [Bộ điều khiển bay](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/), [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) |
| Video | Camera CSI và USB trên Raspberry Pi, hai camera chuyển bằng kênh RC hoặc phát luồng kép, âm thanh, pipeline GStreamer tùy chỉnh | [Camera và video](https://docs.uavmatrix.com/vi/uavcast-pro/camera/) |
| Ghi hình | Ghi video và telemetry của mỗi chuyến bay ngay trên drone, kèm trình phát xem lại chuyến bay | [Bản ghi hình](https://docs.uavmatrix.com/vi/uavcast-pro/camera/recordings/) |
| Bản đồ bay | Bản đồ trực tiếp, HUD kiểu buồng lái, arm/disarm, RTL và loiter, trình lập nhiệm vụ, trình kiểm tra MAVLink, phân tích nhật ký | [Bản đồ bay](https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/) |
| Kết nối mạng | Modem 4G/LTE với APN tự động, VPN của Fleet Manager hoặc mạng Tailscale/ZeroTier riêng, DNS động, ưu tiên Wi-Fi hay modem | [Kết nối mạng](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/) |
| RTK | Máy khách NTRIP gửi hiệu chỉnh RTCM3 tới bộ điều khiển bay | [NTRIP / RTK](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/ntrip-rtk/) |
| Dữ liệu tùy chỉnh | Đưa cảm biến và script của bạn vào MAVLink, rồi vẽ biểu đồ | [Injector](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/injectors/), [Luồng dữ liệu](https://docs.uavmatrix.com/vi/uavcast-pro/data-streams/) |

## Bạn cần gì

- Máy tính đồng hành Linux 64-bit (arm64 hoặc amd64). Raspberry Pi 3, 4, 5 và Zero 2 W là lựa chọn phổ biến. Mini PC x86 cũng chạy được, và từ UAVcast-Pro 6.5.3 còn có NVIDIA Jetson, Orange Pi và các board arm64 khác. Xem [Yêu cầu phần cứng](https://docs.uavmatrix.com/vi/get-started/hardware-requirements/).
- Một bộ điều khiển bay MAVLink: ArduPilot hoặc PX4. Các nút chế độ bay theo tên chế độ của ArduPilot.
- Giấy phép UAVcast-Pro mua tại [cửa hàng UAVmatrix](https://uavmatrix.com/products/). Xem [Giấy phép và kích hoạt](https://docs.uavmatrix.com/vi/get-started/license-activation/).
- Với chuyến bay ngoài tầm Wi-Fi: một modem 4G/LTE và một SIM có gói dữ liệu.

## Bước tiếp theo

[Bắt đầu nhanhTừ một Raspberry Pi mới đến telemetry và video trong Mission Planner hoặc QGroundControl.](https://docs.uavmatrix.com/vi/get-started/quick-start/)[Cài đặt UAVcast-ProMột lệnh trên Raspberry Pi OS, Debian hoặc Ubuntu (arm64 và amd64).](https://docs.uavmatrix.com/vi/get-started/installation/)[Kích hoạt giấy phépKích hoạt trên thiết bị, kiểm tra số suất thiết bị và chuyển giấy phép sang phần cứng mới.](https://docs.uavmatrix.com/vi/get-started/license-activation/)

Source: https://docs.uavmatrix.com/vi/get-started/overview/
