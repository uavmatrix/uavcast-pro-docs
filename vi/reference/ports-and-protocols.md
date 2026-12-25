# Cổng và giao thức

> Mọi cổng mà UAVcast-Pro và Fleet Manager dùng: MAVLink UDP 14550, video UDP 5600, camera 2 và âm thanh, web, xem trước, RTSP, NTRIP và MQTT 8883.

Dùng trang này để thiết lập tường lửa trên trạm mặt đất, trên mạng của drone và trong mạng công ty. Các giá trị mặc định được hiển thị; khi cổng có thể đổi, cài đặt tương ứng được ghi rõ.

## Trạm mặt đất: lưu lượng đến

UAVcast-Pro **gửi** telemetry và video tới từng trạm mặt đất. Trạm mặt đất chỉ cần chấp nhận UDP đến; không cần thứ gì trên drone lắng nghe cho việc này.

| Cổng (mặc định) | Giao thức | Nội dung | Cài đặt |
| --- | --- | --- | --- |
| **14550** | UDP | Telemetry MAVLink, hai chiều sau khi GCS phản hồi | **Trạm mặt đất → Cổng telemetry** |
| **5600** | UDP | Video: H.264 trong RTP, loại payload 96 | **Cổng video** |
| **Cổng video + 1** (5601) | UDP | Video camera 2 khi bật **Luồng kép** | **Cổng video (Camera 2)** (để trống = Cổng video + 1) |
| **Cổng video + 2** (5602) | UDP | Âm thanh: Opus (loại payload 97) hoặc AAC (98) trong RTP, khi bật **Gửi âm thanh tới các trạm mặt đất** | Theo **Cổng video** |

> **TCP 5760 đã đóng**
>
> Từ v6.5.0, bộ định tuyến telemetry không lắng nghe trên TCP 5760. Trạm mặt đất kết nối qua UDP tới các đích bạn thêm vào.

**Với liên kết luồng của Fleet Manager**, drone đầu tiên được liên kết với một trạm mặt đất dùng 5600/14550, còn mỗi drone bổ sung được cấp một khối cổng riêng: một cổng video, kèm chỗ trống cho camera 2 và âm thanh ngay sau đó, và một cổng telemetry. Hãy đọc các cổng trên từng liên kết.

## Drone: các dịch vụ bạn kết nối tới

| Cổng | Giao thức | Nội dung | Ghi chú |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Giao diện web | Đổi trong **Ứng dụng → Cài đặt → Cổng máy chủ** (80 trở lên). |
| **8889** | TCP (HTTP) | Xem trước trực tiếp trên trình duyệt (WebRTC) | Dùng bởi **Camera → Xem trước trực tiếp** và các cửa sổ video của Bản đồ bay. |
| 8189 | UDP | Luồng media WebRTC cho xem trước trực tiếp | Mặc định của máy chủ media. |
| **9996** | TCP (HTTP) | Phát lại bản ghi hình | Dùng bởi thư viện bản ghi và trình phát xem lại chuyến bay. |
| **8554** | TCP (RTSP) | Bản sao RTSP của luồng camera (`/camera`, `/camera2`) | Có sẵn khi xem trước trực tiếp hoặc ghi hình đang bật. |
| 8888 | TCP (HTTP) | Bản sao HLS của luồng camera | Giao diện web không dùng. |
| Injector HTTP | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Phục vụ trên cổng giao diện web. Xem [Injector](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/injectors/). |
| Injector UDP | UDP | Tùy bạn chọn (14600 là lựa chọn an toàn) | Đặt riêng cho từng injector trong **Bộ điều khiển bay → Injector**. |

Qua VPN, các cổng này phải truy cập được trên địa chỉ VPN của drone. Phía mạng di động không cần chuyển tiếp cổng.

## Drone: lưu lượng đi

Drone tự mở các kết nối này. Mạng chỉ cho phép lưu lượng web sẽ chặn một số kết nối.

| Đích | Cổng | Giao thức | Nội dung |
| --- | --- | --- | --- |
| Trạm mặt đất | 14550, 5600 (+1, +2) | UDP | Telemetry, video, âm thanh |
| `uavmatrix.com` | 443 | HTTPS | Kích hoạt giấy phép và kiểm tra định kỳ |
| `install.uavmatrix.com` | 443 | HTTPS | Trình cài đặt và cập nhật |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Ghép nối Fleet Manager |
| Broker Fleet Manager | **8883** | MQTT qua TLS (chứng chỉ máy khách) | Trạng thái, telemetry và lệnh của Fleet Manager |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Máy chủ đăng nhập VPN của Fleet Manager |
| Máy chủ NTRIP của bạn | 2101 (hoặc theo cài đặt) | TCP, TLS tùy chọn | Hiệu chỉnh RTCM |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (và 443 dự phòng) | UDP | Đường hầm VPN |
| Nhà cung cấp DNS của bạn | 443 | HTTPS | Cập nhật DNS động |

## Bên trong drone (chỉ cục bộ)

Các cổng này dùng giữa các dịch vụ của chính UAVcast-Pro và không cần quy tắc tường lửa:

| Cổng | Nội dung |
| --- | --- |
| 6379 | Redis, bus thông điệp nội bộ |
| 12550, 12551 | Bộ định tuyến telemetry tới ứng dụng UAVcast-Pro và tới máy khách NTRIP |
| 8090 | Bộ lắng nghe HTTP của injector (truy cập qua `/api/inject/…` trên cổng 80) |
| 9997 | API của máy chủ media |
| 5000 | API dịch vụ nền của UAVcast-Pro, dùng bởi giao diện web |

## Quy tắc tường lửa cho trạm mặt đất

**Windows**

```powershell
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

**Linux (UFW)**

```bash
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
sudo ufw allow 5600:5602/udp comment 'UAV Video and audio'
```

Thêm cổng nếu bạn dùng cổng telemetry hoặc video khác, hoặc nhiều drone qua liên kết luồng của Fleet Manager.

Source: https://docs.uavmatrix.com/vi/reference/ports-and-protocols/
