# Dịch vụ, tệp và tùy chọn trình cài đặt

> Các dịch vụ systemd mà UAVcast-Pro cài đặt, nơi lưu cơ sở dữ liệu, nhật ký và bản ghi, tùy chọn trình cài đặt để chọn phiên bản, và lệnh SSH hữu ích.

Dành cho khi bạn làm việc trên thiết bị qua SSH: những dịch vụ nào tạo nên UAVcast-Pro, các tệp nằm ở đâu, và cách cài một phiên bản cụ thể.

## Dịch vụ

UAVcast-Pro chạy như một nhóm dịch vụ systemd. Mỗi dịch vụ tự khởi động lại nếu bị lỗi.

| Dịch vụ | Chức năng |
| --- | --- |
| `uavcast-web` | Giao diện web (Node.js). Lắng nghe trên cổng 80, trừ khi bạn đã đổi **Cổng máy chủ**. |
| `uavcast-factory` | API nền: giấy phép, modem, VPN, mạng, nhật ký, bộ nhớ ghi hình và kết nối Fleet Manager. |
| `mavlink-manager` | Kết nối bộ điều khiển bay và bộ định tuyến telemetry tới các trạm mặt đất. Khởi động mà không cần đợi internet. |
| `uavcast-camera` | Thu hình camera, mã hóa H.264 và luồng video UDP. Khởi động mà không cần đợi internet. |
| `mediamtx` | Máy chủ media cho xem trước trên trình duyệt, RTSP và bản ghi hình. |
| `uavcast-ntrip` | Máy khách NTRIP cho hiệu chỉnh RTK. |
| `uavcast-dns` | Bộ cập nhật DNS động. |
| `redis-server` | Bus thông điệp nội bộ mà các dịch vụ khác phụ thuộc vào. |
| `zerotier-one`, `tailscaled` | Máy khách VPN, được trình cài đặt UAVcast-Pro cài đặt. |

Các lệnh hữu ích:

```bash
sudo systemctl status uavcast-web            # đang chạy không?
sudo systemctl restart uavcast-camera        # khởi động lại một dịch vụ
journalctl -u mavlink-manager -f             # theo dõi nhật ký dịch vụ theo thời gian thực
journalctl -u uavcast-web --since yesterday  # đọc lịch sử gần đây
```

## Tệp và thư mục

Mọi thứ nằm trong `/opt/uavcast-pro`.

| Đường dẫn | Nội dung |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Cơ sở dữ liệu cài đặt (SQLite). Sao lưu từ **Ứng dụng → Cơ sở dữ liệu → Sao lưu cơ sở dữ liệu**. |
| `/opt/uavcast-pro/logs/` | Nhật ký dịch vụ, tự động xoay vòng. Tải về từ **Ứng dụng → Ghi nhật ký**. |
| `/opt/uavcast-pro/recordings/` | Bản ghi camera và nhật ký telemetry trên bộ nhớ trong (trừ khi **Vị trí lưu trữ** trỏ tới ổ USB hoặc thư mục khác). |
| `/opt/uavcast-pro/missions/` | Nhiệm vụ đã lưu. |
| `/opt/uavcast-pro/installer.log` | Nhật ký của lần cài đặt gần nhất. |
| `/etc/systemd/system/uavcast-web.service` | Dịch vụ giao diện web, gồm `SERVER_PORT`. |

## Tùy chọn trình cài đặt

Trình cài đặt là một lệnh duy nhất. Có thể chạy lại bất cứ lúc nào để sửa hoặc cập nhật bản cài.

```bash
# Cài hoặc cập nhật lên phiên bản mới nhất
curl -fsSL https://install.uavmatrix.com | sudo bash

# Liệt kê các phiên bản có sẵn cho kiến trúc của thiết bị này
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Cài một phiên bản cụ thể
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Tùy chọn | Ý nghĩa |
| --- | --- |
| `-l` | Liệt kê các phiên bản có sẵn cho kiến trúc này (arm64 hoặc amd64). |
| `-b <version>` | Cài phiên bản đó thay vì phiên bản mới nhất. |

Trình cài đặt nhận diện kiến trúc và hệ điều hành, cài các gói hệ thống, ZeroTier, Tailscale và các gói camera, cấu hình UART của Raspberry Pi, thiết lập dịch vụ và khởi động giao diện web. Nhật ký nằm tại `/opt/uavcast-pro/installer.log`.

Bạn cũng có thể cập nhật từ giao diện web: **Ứng dụng → Cập nhật ứng dụng**, chọn phiên bản trong **Chọn phiên bản để cập nhật**, rồi **Cập nhật ngay**.

## Điểm tích hợp

UAVcast-Pro không có REST API công khai. Để tích hợp, hãy dùng:

- **MAVLink qua UDP** tới từng đích trạm mặt đất (cổng 14550 theo mặc định), cho mọi phần mềm hỗ trợ MAVLink.
- **Video** qua RTP/UDP (cổng 5600) hoặc RTSP từ drone (cổng 8554). Xem [VLC và RTSP](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injector** để đẩy giá trị cảm biến của bạn vào luồng MAVLink qua HTTP, UDP hoặc serial. Xem [Injector](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/vi/reference/services-and-files/
