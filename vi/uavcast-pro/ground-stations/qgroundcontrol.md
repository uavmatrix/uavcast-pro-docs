# QGroundControl

> Đưa telemetry UAVcast-Pro và video H.264 trực tiếp vào QGroundControl trên Windows, macOS hoặc Linux: tự kết nối UDP 14550, nguồn UDP h.264 Video Stream trên cổng 5600, chế độ độ trễ thấp và cách khắc phục.

QGroundControl mặc định lắng nghe MAVLink trên cổng UDP 14550, nên drone UAVcast-Pro xuất hiện ngay khi telemetry đến. Với video, chỉ cần đặt nguồn video thành **UDP h.264 Video Stream** trên cổng 5600 một lần. QGroundControl đã tích hợp sẵn GStreamer, nên không cần cài thêm gì. Cách làm này giống nhau trên Windows, macOS và Linux; với máy tính bảng, xem [Android](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/android/).

## Trước khi bắt đầu

- Trên drone, thêm một đích trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) với địa chỉ IP của máy tính này (địa chỉ VPN khi dùng 4G), bật **Bật telemetry**, và bật **Bật video** nếu muốn có video.
- Camera đang phát luồng ở **Camera → Cài đặt camera**.
- QGroundControl từ [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetry

Khởi động QGroundControl. Trong vài giây kể từ gói tin đầu tiên, phương tiện sẽ xuất hiện và thanh công cụ hiển thị chế độ bay và pin.

![Chế độ Fly của QGroundControl đã kết nối với phương tiện ArduPilot: thanh công cụ hiển thị Not Ready và Stabilize, một nhiệm vụ năm điểm đường bay trên bản đồ với No GPS Lock for Vehicle, và cửa sổ video ở góc dưới bên trái hiển thị WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetry đang hoạt động: thanh công cụ hiển thị trạng thái và chế độ bay của phương tiện (Not Ready, Stabilize). Đây là thiết lập thử nghiệm không có GPS, nên hiển thị No GPS Lock for Vehicle. Cửa sổ video (góc dưới bên trái) hiển thị WAITING FOR VIDEO cho đến khi bạn thiết lập video bên dưới.*

Không thấy gì? Hãy kiểm tra tự động kết nối UDP đã bật: biểu tượng **Q** → **Application Settings**, rồi **AutoConnect to the following devices** → đánh dấu **UDP** (mặc định). Tùy phiên bản QGroundControl, danh sách AutoConnect nằm ở trang **Comm Links** hoặc trang **General**. Nếu bạn đặt **Cổng telemetry** khác 14550 trên drone, hãy thêm một kết nối thay thế: **Application Settings** → **Comm Links** → **Add**, chọn **UDP**, nhập cổng bạn đã chọn, rồi **Connect**.

## Video

1. Nhấn biểu tượng **Q** (góc trên bên trái) → **Application Settings**.
2. Mở trang **Video**. Ở các phiên bản cũ, video là một mục **Video** trong trang **General**.
3. Đặt **Source** thành **UDP h.264 Video Stream**.
4. Kiểm tra địa chỉ UDP. Mặc định `0.0.0.0:5600` lắng nghe trên cổng 5600, khớp với **Cổng video** mặc định trên drone. Nếu bạn đã đổi **Cổng video** trên drone, hãy dùng cổng đó ở đây. Các phiên bản hiện tại gọi trường này là **UDP URL**; các phiên bản cũ hiển thị số **UDP Port**.
5. Quay lại chế độ **Fly**. Video xuất hiện trong cửa sổ nhỏ ở góc. Nhấn vào cửa sổ để đổi chỗ video và bản đồ.

*Minh họa Cài đặt ứng dụng QGroundControl: trang Video với Nguồn đặt là UDP h.264 Video Stream, địa chỉ UDP 0.0.0.0:5600 và Low Latency Mode.*

*Minh họa QGroundControl, đơn giản hóa. (1) Biểu tượng Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL với cổng 5600.*

### Chế độ độ trễ thấp

Trong cùng phần cài đặt video, bật **Low Latency Mode**. Khi đó QGroundControl bỏ các khung hình đến muộn thay vì lưu đệm, nhờ vậy độ trễ giảm rõ rệt khi đường truyền tốt. Qua 4G yếu, chế độ này có thể làm hình ảnh giật; nếu vậy, hãy tắt lại.

## Tường lửa

- **Windows**: cho phép QGroundControl trên mạng **Private** và **Public** khi Windows hỏi. Bộ điều hợp VPN (ZeroTier, Tailscale) thường được xếp vào Public. Để mở cổng bằng tay, xem [Mission Planner: tường lửa Windows](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); các quy tắc đều giống nhau.
- **macOS**: cho phép kết nối đến cho QGroundControl khi macOS hỏi.
- **Linux**: nếu `ufw` đang hoạt động, chạy `sudo ufw allow 14550/udp` và `sudo ufw allow 5600:5602/udp`.

## Camera thứ hai và âm thanh

QGroundControl chỉ phát một luồng video. Khi bật [luồng kép](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/), camera 2 được gửi tới cổng 5601: đổi cổng UDP thành `5601` để xem, hoặc mở camera 2 trong một cửa sổ GStreamer ([Windows](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-macos/)) đặt cạnh QGroundControl.

QGroundControl bỏ qua âm thanh. Hãy phát âm thanh bằng GStreamer trên Cổng video + 2 (`5602`).

## Các sự cố thường gặp

| Triệu chứng | Nguyên nhân và cách khắc phục |
| --- | --- |
| *Waiting For Vehicle Connection* | Không có telemetry nào đến máy tính này. Kiểm tra IP đích (IP VPN khi dùng 4G), **Bật telemetry**, và tường lửa. |
| Telemetry hoạt động, nhưng cửa sổ video báo không có video | **Bật video** đang tắt, camera không chạy, nguồn không phải **UDP h.264 Video Stream**, hoặc UDP 5600 bị chặn. |
| Video hiện ra, rồi đứng hình khi qua 4G | Mất gói tin. Giảm tốc độ bit trên drone, đặt **Tốc độ phục hồi luồng** là 15–30 khung hình, và tắt **Low Latency Mode**. |
| Phương tiện xuất hiện hai lần | Hai đích cùng trỏ tới máy tính này, hoặc một kết nối thứ hai trùng với tự động kết nối. Hãy xóa một cái. |
| Video dừng khi bạn bắt đầu thử GStreamer | Chỉ một chương trình có thể lắng nghe trên một cổng UDP. Đóng một trong hai. |

Thêm các kiểm tra khác: [Không có video trong QGroundControl hoặc Mission Planner](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/qgroundcontrol/
