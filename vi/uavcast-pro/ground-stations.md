# Trạm mặt đất

> Thêm đích trạm mặt đất trong UAVcast-Pro để truyền telemetry MAVLink (UDP 14550) và video H.264 (UDP 5600) tới Mission Planner, QGroundControl hoặc nhiều PC.

Đích cho UAVcast-Pro biết nơi cần gửi telemetry và video. Mỗi đích gồm một địa chỉ IP cùng một cổng telemetry và một cổng video. UAVcast-Pro gửi đồng thời tới mọi đích đang bật qua UDP, nên Mission Planner trên một laptop và QGroundControl trên máy tính bảng đều có thể nhận dữ liệu từ drone. Mở **Trạm mặt đất** trên thanh bên.

![Trang Trạm mặt đất với hai thẻ đích và nút Thêm đích](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Hai thẻ đích: một thẻ trống đang tắt và một đích đã bật telemetry và video.*

## Thêm một đích

1. Chọn **Thêm đích**. Một thẻ mới xuất hiện. (Bản cài đặt mới đã có sẵn một thẻ trống.)
2. Nhập **Tên**, ví dụ `Pilot laptop`.
3. Nhập địa chỉ IPv4 của máy tính trạm mặt đất vào **IP hoặc máy chủ đích** rồi nhấn Enter. Dấu kiểm xanh nghĩa là đã lưu.
4. Kiểm tra **Cổng telemetry** (mặc định `14550`) và **Cổng video** (mặc định `5600`). Dùng đúng các cổng mà trạm mặt đất của bạn đang lắng nghe.
5. Bật **Bật telemetry** và, nếu muốn có video, bật **Bật video**.

Mỗi ô được lưu khi bạn nhấn Enter hoặc rời khỏi ô. Không có nút Lưu. Việc định tuyến telemetry sẽ nhận thay đổi trong vài giây.

> **Dùng địa chỉ IPv4, không dùng tên máy chủ**
>
> Mặc dù nhãn là **IP hoặc máy chủ đích**, UAVcast-Pro chỉ chấp nhận địa chỉ IPv4 như `192.168.1.20` hoặc địa chỉ VPN như `10.147.17.5`. Tên máy chủ sẽ bị từ chối với thông báo *Hãy nhập địa chỉ IPv4 hợp lệ, ví dụ 192.168.1.10.*

## Địa chỉ IP nào nên dùng

| Trạm mặt đất đang ở đâu | Dùng |
| --- | --- |
| Cùng mạng Wi-Fi hoặc Ethernet với drone | Địa chỉ LAN của trạm mặt đất, ví dụ `192.168.1.20`. |
| Ở bất cứ đâu, qua 4G/LTE | Địa chỉ **VPN** của trạm mặt đất (mạng ZeroTier hoặc Tailscale riêng của bạn). Xem [VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/). |
| Nhiều máy tính | Một đích cho mỗi máy tính. |

## Cài đặt đích

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Bật điểm cuối** | Bật | Bật, Tắt | Công tắc tổng. Tắt sẽ dừng telemetry, video và âm thanh tới đích này, nhưng vẫn giữ cài đặt. |
| **Tên** | trống | tối đa 49 ký tự | Hiển thị trên thẻ và trên bảng điều khiển. |
| **IP hoặc máy chủ đích** | trống | địa chỉ IPv4 | Bắt buộc trước khi bật telemetry hoặc video. |
| **Cổng telemetry** | `14550` | 1–65535 | Cổng UDP mà trạm mặt đất lắng nghe MAVLink. |
| **Cổng video** | `5600` | 1–65535 | Cổng UDP cho video H.264 RTP (camera 1). |
| **Cổng video (Camera 2)** | trống = Cổng video + 1 | 1–65535 | Chỉ hiện khi [luồng kép](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/) được bật. |
| **Bật video** | Tắt | Bật, Tắt | Gửi luồng camera tới đích này. |
| **Bật telemetry** | Tắt | Bật, Tắt | Gửi MAVLink tới đích này và nhận lệnh từ đích đó. |
| **Chỉ đọc** | Tắt | Bật, Tắt | Cần **Bật telemetry**. Trạm mặt đất nhận được telemetry nhưng không thể thay đổi gì trên phương tiện: lệnh, arm, đổi chế độ, ghi tham số, ghi nhiệm vụ, RC override và điều khiển thủ công từ trạm này đều bị chặn. Áp dụng từ UAVcast-Pro 6.5.3; trên các phiên bản cũ hơn, Chỉ đọc không chặn việc ghi tham số. |

Âm thanh, khi bạn bật **Gửi âm thanh tới các trạm mặt đất** trên trang **Camera**, sẽ được gửi tới mọi đích nhận video, ở **Cổng video + 2** (ví dụ `5602`). Xem [Âm thanh](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/).

Vì vậy mỗi đích chiếm ba cổng phía video: **Cổng video**, + 1 (camera 2) và + 2 (âm thanh). Nếu hai đích cùng trỏ tới một máy tính, hãy cách các cổng video nhau 3, ví dụ `5600` và `5603`. Xem [Hai trạm trên cùng một máy tính](https://docs.uavmatrix.com/vi/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Thiết lập phía nhận

Chọn chương trình bạn dùng trên mặt đất. Mỗi trang có đúng cài đặt, bước mở tường lửa và cách khắc phục các lỗi thường gặp.

| Trạm mặt đất | Telemetry | Video | Trang |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | GStreamer source trên 5600 | [Mission Planner](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, tự kết nối | UDP h.264 trên 5600 | [QGroundControl](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/qgroundcontrol/) |
| Máy tính bảng hoặc điện thoại Android | QGroundControl, UDP 14550 | UDP h.264 trên 5600 | [Android](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/android/) |
| GStreamer trên Windows | – | `gst-launch-1.0` trên 5600 | [GStreamer trên Windows](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer trên Linux | – | `gst-launch-1.0` trên 5600 | [GStreamer trên Linux](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer trên macOS | – | `gst-launch-1.0` trên 5600 | [GStreamer trên macOS](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, hoặc kéo RTSP từ drone | – | Tệp SDP, hoặc RTSP trên 8554 | [VLC và RTSP](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Drone gửi những gì

| Luồng | Định dạng | Cổng trên trạm mặt đất |
| --- | --- | --- |
| Telemetry | MAVLink qua UDP | **Cổng telemetry** (mặc định `14550`) |
| Video camera 1 | H.264 trong RTP, payload type 96, qua UDP | **Cổng video** (mặc định `5600`) |
| Video camera 2 (luồng kép) | H.264 trong RTP, payload type 96, qua UDP | **Cổng video (Camera 2)** (mặc định Cổng video + 1, `5601`) |
| Âm thanh (tùy chọn) | Opus trong RTP, payload type 97, 48 kHz, qua UDP. Với [AAC](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/#aac): payload type 98 | Cổng video + 2 (`5602`) |

Drone đẩy mọi luồng tới đích. Không cần kết nối nào tới drone, nhưng tường lửa của trạm mặt đất phải cho phép các gói UDP đi vào.

## Nhiều trạm mặt đất

Thêm một đích cho mỗi máy tính. Nếu hai trạm mặt đất chạy trên **cùng** một máy tính (ví dụ QGroundControl và một công cụ ghi nhật ký), hãy đặt cho chúng các cổng telemetry khác nhau, chẳng hạn `14550` và `14551`, và đặt từng ứng dụng dùng đúng cổng của nó.

Dùng **Chỉ đọc** cho người quan sát, người vận hành tải trọng hoặc màn hình thứ hai: họ thấy mọi thứ nhưng không thể điều khiển phương tiện.

## Phê duyệt liên kết trực tiếp từ Fleet Manager

Khi drone đã ghép nối với Fleet Manager, bạn có thể cho phép trạm mặt đất MavCraft kết nối tới drone qua liên kết trực tiếp (Direct link) của drone. Yêu cầu đang chờ sẽ hiện trên trang này trong mục **Direct link**: chọn **Allow** và xác nhận mã 6 chữ số để phê duyệt. Xem [Kết nối trạm mặt đất với Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/)..

## Kiểm tra dữ liệu có đang chảy không

- [Bảng điều khiển](https://docs.uavmatrix.com/vi/uavcast-pro/dashboard/), dòng **Trạm mặt đất** hiển thị *Đang gửi · 16 gói/s* hoặc *Đang gửi tới 2 · … gói/s*.
- **Bộ điều khiển bay → Kết nối → Kiểm tra kết nối** liệt kê từng đích cùng tốc độ gói tin.
- *1 đã thiết lập · đang chờ bộ điều khiển bay* nghĩa là đích đã ổn, nhưng chưa có telemetry nào từ bộ điều khiển bay.

Người dùng chỉ đọc vẫn thấy trang này nhưng không thể thay đổi.

## Khắc phục sự cố

- [Không có telemetry trong trạm mặt đất](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/)
- [Không có video trong QGroundControl hoặc Mission Planner](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/
