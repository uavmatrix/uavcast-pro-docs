# Cài đặt camera

> Thiết lập camera Raspberry Pi hoặc webcam USB trong UAVcast-Pro và truyền video H.264 độ trễ thấp qua UDP tới QGroundControl hoặc Mission Planner. Độ phân giải, FPS và tốc độ bit.

UAVcast-Pro thu video từ camera CSI của Raspberry Pi hoặc webcam USB, mã hóa thành H.264 và gửi dưới dạng RTP qua UDP tới mọi trạm mặt đất đã bật **Bật video**. Mission Planner và QGroundControl phát trực tiếp trên cổng 5600. Một bản sao của luồng được đưa vào phần xem trước trực tiếp trên giao diện web và bộ ghi hình trên drone. Mở **Camera → Cài đặt camera**.

![Bảng điều khiển camera với CAM 1 là camera Raspberry Pi, các cài đặt camera về độ phân giải, FPS, tốc độ bit và phục hồi luồng, cùng bảng Xem trước trực tiếp](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Camera → Cài đặt camera với camera Raspberry Pi làm CAM 1 ở 1536×864 và 30 FPS, tốc độ bit Tự động. Xem trước trực tiếp đang tắt ở đây.*

## Thiết lập camera

1. Kết nối camera rồi vào **Camera → Cài đặt camera**.
2. Đặt **Bật camera?** thành **Có**.
3. Nhấn vào ô **CAM 1** và chọn camera. Camera CSI hiện là *Raspberry Pi Camera - imx708 (CSI)* hoặc tương tự; camera USB hiện theo tên của chúng.
4. Trong **Cài đặt camera**, chọn một **Độ phân giải** mà camera hỗ trợ. Các kích thước không hỗ trợ sẽ được đánh dấu.
5. Để **Chọn FPS** ở **Tự động** và **Tốc độ bit** ở `0` (tự động) để bắt đầu.
6. Trong **Cài đặt luồng**, đánh dấu **Bật xem trước trực tiếp?** rồi chọn **Bắt đầu**.
7. Trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/), bật **Bật video** cho từng trạm cần nhận video.

Nếu không có camera nào trong danh sách, hãy xem **Nhật ký thao tác** ở cuối trang: nhật ký hiện mọi thiết bị mà bộ dò camera đã kiểm tra và lý do bỏ qua.

## Tham chiếu cài đặt

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Bật camera?** | **Có** | **Có**, **Không** | **Không** dừng hẳn video. |
| **CAM 1** | Camera Raspberry Pi | Các camera đã phát hiện, **Camera mạng (RTSP)…**, **Nhập pipeline tùy chỉnh** | Chọn **Camera mạng (RTSP)…** cho camera IP hoặc gimbal. Xem [Camera mạng (IP)](https://docs.uavmatrix.com/vi/uavcast-pro/camera/network-camera/). Chọn **Nhập pipeline tùy chỉnh** để viết pipeline GStreamer của riêng bạn. Xem [Pipeline tùy chỉnh](https://docs.uavmatrix.com/vi/uavcast-pro/camera/custom-pipeline/). |
| **Độ phân giải** | `640x480` | Các kích thước camera báo về | Nếu camera không xuất được kích thước này, UAVcast-Pro chuyển về kích thước hỗ trợ lớn nhất và ghi nhật ký kích thước đã dùng. |
| **Chọn FPS** | **Tự động** | **Tự động** hoặc các tốc độ camera hỗ trợ ở độ phân giải này | **Tự động** để camera tự chọn. |
| **Tốc độ bit** | `0` (**Tự động**) | 0–10000 kbps, mỗi bước 100 | Đặt giá trị cố định cho kết nối di động. |
| **Tốc độ phục hồi luồng** | **Tự động** (0) | **Tự động** (0), 1, 5, 10, 15, 30, 60, 90, 120 khung hình | Khoảng cách khung hình khóa. Giá trị thấp hơn giúp phục hồi nhanh hơn sau khi mất gói và khắc phục hình bị nhòe xám qua VPN, đổi lại tốn thêm băng thông. |
| **Cài đặt lật** | Tắt | **Lật dọc**, **Lật ngang** | Camera CSI. |
| **Xoay** | `0°` | 0°, 90°, 180°, 270° | Camera USB và các camera không phải CSI khác. |
| **Bật xem trước trực tiếp?** | Bật | Bật, tắt | Xem trước trên trang này và trên Bản đồ bay. Ghi hình cũng dùng bản sao luồng này. |

Cài đặt được lưu ngay khi bạn thay đổi. Nếu luồng đang chạy không nhận thay đổi, hãy chọn **Khởi động lại** trong **Cài đặt luồng**.

## Chọn cài đặt cho đường truyền

Không có cài đặt nào đúng cho mọi trường hợp: tốc độ bit phải nằm trong giới hạn của đoạn chậm nhất trên đường truyền và vẫn chừa chỗ cho telemetry. Đây là điểm bắt đầu cho một camera:

| Đường truyền | Độ phân giải | FPS | Tốc độ bit | Tốc độ phục hồi luồng |
| --- | --- | --- | --- | --- |
| Wi-Fi hoặc Ethernet cục bộ | 1920x1080 | 30 | 4000–6000 kbps | Tự động |
| 4G/LTE tốt | 1280x720 | 30 | 1500–2500 kbps | 30 khung hình |
| 4G yếu hoặc tầm xa | 1280x720 hoặc 854x480 | 15–20 | 800–1200 kbps | 15 khung hình |

Nếu hình bị đứng hoặc nhòe xám sau khi mất gói, hãy giảm tốc độ bit trước, sau đó giảm **Tốc độ phục hồi luồng** để khung hình khóa đến thường xuyên hơn.

### Tải CPU

Chỉ báo **Tải hệ thống** cho biết bộ mã hóa làm việc nặng đến mức nào. Trên Raspberry Pi 5, mọi luồng đều được mã hóa bằng phần mềm (Pi 5 không có bộ mã hóa H.264), nên độ phân giải cao hoặc hai luồng có thể làm CPU đạt tối đa. Khi nó cảnh báo *CPU gần đến giới hạn. Hãy giảm độ phân giải hoặc tốc độ bit.*, hãy xử lý trước khi bay.

## Xem trước trực tiếp

**Xem trước trực tiếp** phát luồng trong trình duyệt qua máy chủ media tích hợp (WebRTC ở cổng **8889**). Độ trễ so với luồng UDP mà trạm mặt đất nhận được là vài trăm mili giây, tùy mạng. Dùng nút mở tab mới để xem toàn màn hình. Trình duyệt khởi động phần xem trước ở chế độ tắt tiếng; hãy bỏ tắt tiếng trong trình phát nếu bạn dùng [âm thanh](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/).

Phần xem trước cần trình duyệt kết nối trực tiếp tới cổng 8889 trên drone. Nó hoạt động trong mạng LAN và qua VPN, nhưng không hoạt động qua **Mở qua Proxy** của Fleet Manager, vì tùy chọn đó chỉ chuyển tiếp giao diện web. Qua internet, hãy truy cập drone bằng địa chỉ VPN riêng của nó (Tailscale hoặc ZeroTier) để xem trước.

## Cách luồng được gửi

| Luồng | Giao thức | Cổng trên trạm mặt đất |
| --- | --- | --- |
| Video camera 1 | H.264, RTP qua UDP | **Cổng video** (mặc định `5600`) |
| Video camera 2 (luồng kép) | H.264, RTP qua UDP | **Cổng video (Camera 2)**, mặc định Cổng video + 1 (`5601`) |
| Âm thanh (tùy chọn) | Opus hoặc [AAC](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/#aac), RTP qua UDP | Cổng video + 2 (`5602`) |
| Xem trước | WebRTC | Từ trình duyệt tới drone, cổng 8889 |

Drone chủ động gửi luồng tới trạm mặt đất. Trạm mặt đất không cần yêu cầu luồng, và không có gì trên drone lắng nghe các kết nối video đến.

## Liên quan

- [Camera mạng (IP)](https://docs.uavmatrix.com/vi/uavcast-pro/camera/network-camera/)
- [Hai camera: đổi camera qua RC và luồng kép](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/)
- [Âm thanh](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/)
- [Bản ghi hình và xem lại chuyến bay](https://docs.uavmatrix.com/vi/uavcast-pro/camera/recordings/)
- [Pipeline GStreamer tùy chỉnh](https://docs.uavmatrix.com/vi/uavcast-pro/camera/custom-pipeline/)
- [Khắc phục sự cố: không phát hiện camera](https://docs.uavmatrix.com/vi/troubleshooting/camera-not-detected/)
- [Khắc phục sự cố: video giật hoặc trễ](https://docs.uavmatrix.com/vi/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/vi/uavcast-pro/camera/
