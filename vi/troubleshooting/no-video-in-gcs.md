# Không có video trong QGroundControl hoặc Mission Planner

> Telemetry hoạt động nhưng video vẫn đen trong QGroundControl hoặc Mission Planner? Kiểm tra camera, Bật video, IP đích, UDP 5600 và trạm mặt đất.

Telemetry đã về và drone hiện trên bản đồ, nhưng khu vực video vẫn đen, hoặc cửa sổ video của QGroundControl hiện **WAITING FOR VIDEO**. Hãy làm theo các kiểm tra theo thứ tự. Phần lớn trường hợp được giải quyết ở kiểm tra 2 hoặc 3.

![Chế độ Fly view của QGroundControl kết nối với xe ArduPilot: thanh công cụ có Not Ready và Stabilize, một nhiệm vụ năm điểm đường bay trên bản đồ với No GPS Lock for Vehicle, và cửa sổ video ở góc dưới bên trái hiện WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Triệu chứng trong QGroundControl: telemetry đã về (Not Ready, Stabilize trên thanh công cụ; No GPS Lock vì thiết lập thử trên bàn này không có GPS), nhưng cửa sổ video ở góc dưới bên trái báo WAITING FOR VIDEO.*

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| Video đen trong GCS và trong xem trước trực tiếp của UAVcast-Pro | Camera không chạy trên drone | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/#check-1) |
| Xem trước trực tiếp chạy, nhưng trạm mặt đất vẫn đen | Bật video đang tắt cho trạm mặt đất này, hoặc IP sai | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/#check-2) |
| Chạy được trên Wi-Fi ở nhà, đen qua 4G | Đích dùng IP nội bộ thay vì IP VPN | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/#check-2) |
| Mọi thứ có vẻ đúng, vẫn đen trên Windows | Tường lửa chặn UDP đi vào trên cổng 5600 | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl hiện video, Mission Planner thì không | Mission Planner chưa đặt nguồn GStreamer | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/#check-4) |

## Kiểm tra 1: Xác nhận camera đang phát trên drone

Nếu drone không tạo ra video, cài đặt nào trên trạm mặt đất cũng không giúp được.

1. Mở giao diện web UAVcast-Pro và vào **Camera → Cài đặt camera**.
2. Kiểm tra **Bật camera?** là **Có** và đã chọn một camera trong **Chọn camera**.
3. Kiểm tra camera đang chạy: hàng **Video** trên bảng điều khiển phải báo **Đang chạy**. Nếu camera đang dừng, nhấn **Bắt đầu** trên trang Camera (nút hiển thị **Khởi động lại** khi camera đang chạy).
4. Bật **Bật xem trước trực tiếp?** và xem **Xem trước trực tiếp**. Nếu thấy hình, camera hoạt động và bạn có thể chuyển sang kiểm tra 2.
5. Nếu **Chọn camera** báo **Không có camera nào**, xem [Không nhận camera](https://docs.uavmatrix.com/vi/troubleshooting/camera-not-detected/).

![Trang Cài đặt camera của UAVcast-Pro với CAM 1 đã bật và bảng Xem trước trực tiếp hiển thị Không có video](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Camera → Cài đặt camera với CAM 1 đã bật. Xem trước trực tiếp hiển thị Không có video cho đến khi bạn đánh dấu Bật xem trước trực tiếp?.*

> **Xem trước không phải luồng tới trạm mặt đất**
>
> Xem trước trên trình duyệt đi qua máy chủ media tích hợp (WebRTC trên cổng 8889). Trạm mặt đất nhận một luồng H.264 riêng qua UDP. Xem trước chạy được chỉ chứng minh camera hoạt động, không chứng minh luồng UDP tới được laptop của bạn.

Nếu **Nhật ký hoạt động** trên trang Camera báo camera *does not support* một độ phân giải, hãy chọn giá trị khác trong **Độ phân giải**. UAVcast-Pro sẽ dùng kích thước lớn nhất được hỗ trợ và ghi lại kích thước đã dùng.

## Kiểm tra 2: Kiểm tra đích của trạm mặt đất

UAVcast-Pro chỉ gửi video tới các đích có bật video. Telemetry và video có công tắc riêng, và **cả hai đều tắt trên một đích mới**.

1. Vào **Trạm mặt đất** và tìm thẻ của máy tính chạy trạm mặt đất.
2. Đảm bảo **Bật điểm cuối** và **Bật video** đều đang bật.
3. Kiểm tra **IP hoặc máy chủ đích**. Đó phải là địa chỉ IPv4 của máy tính trạm mặt đất khi nhìn từ drone. Không chấp nhận tên máy chủ.
4. Kiểm tra **Cổng video** là `5600`, hoặc cổng mà trạm mặt đất của bạn lắng nghe.
5. Các trường được lưu khi bạn rời khỏi chúng hoặc nhấn Enter. Dấu tick xanh xác nhận đã lưu.

![Cổng video 5600 và công tắc Bật video đã bật](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Trạm mặt đất: một đích có Bật video đang bật và Cổng video 5600.*

> **Bay qua 4G? Dùng IP VPN**
>
> Qua kết nối di động, drone không thể tới địa chỉ nội bộ của laptop (như `192.168.1.20`). Hãy dùng địa chỉ mà laptop có trên VPN (VPN Fleet Manager, Tailscale hoặc ZeroTier). Trên Windows, chạy `ipconfig` và tìm adapter Tailscale hoặc ZeroTier.

Dùng Fleet Manager? Đích được tạo tự động khi bạn thêm một stream binding, và mỗi drone bổ sung trên cùng trạm mặt đất sẽ có cổng riêng. Hãy kiểm tra cổng video hiển thị trên binding, không phải 5600. Xem [Stream bindings](https://docs.uavmatrix.com/vi/fleet-manager/network/stream-bindings/).

## Kiểm tra 3: Cho phép UDP 5600 qua tường lửa

Video đến dưới dạng lưu lượng UDP đi vào. Trên Windows, điều này bị chặn mặc định, ngay cả khi telemetry vẫn đi qua vì trạm mặt đất đã xin một ngoại lệ.

**Windows**

Mở **PowerShell as Administrator** và chạy:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Các adapter ZeroTier và Tailscale thường được xếp vào mạng *Public*. Quy tắc tạo theo cách này áp dụng cho mọi profile.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Tường lửa macOS cho phép UDP đi vào với các ứng dụng bạn chấp thuận. Nếu bạn đã nhấn *Từ chối* khi QGroundControl khởi động lần đầu, hãy cho phép lại trong **System Settings → Network → Firewall → Options**.

## Kiểm tra 4: Thiết lập video trong trạm mặt đất

**QGroundControl**

1. Nhấn biểu tượng **Q**, rồi **Application Settings**.
2. Mở cài đặt video (**Video**, hoặc **General → Video** ở các phiên bản cũ).
3. Đặt **Source** là **UDP h.264 Video Stream**, và kiểm tra địa chỉ UDP dùng cổng `5600` (**UDP URL** `0.0.0.0:5600` ở các phiên bản hiện tại, **UDP Port** `5600` ở các phiên bản cũ).
4. Quay lại Fly view. Ô video sẽ hiện hình trong vài giây.

**Mission Planner**

Mission Planner hiển thị video trong HUD. Nếu vẫn đen, hãy đặt nguồn bằng tay:

1. Nhấp chuột phải vào HUD và chọn **Video → Set GStreamer Source**.
2. Dán pipeline này và xác nhận:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Kiểm tra 5: Thử luồng mà không cần trạm mặt đất

Bước này loại phần mềm trạm mặt đất ra khỏi cuộc kiểm tra. Nếu một cửa sổ có video mở ra, thì drone, mạng và tường lửa đều ổn, và vấn đề nằm ở cài đặt GCS.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: chọn cài đặt Complete**
>
> Khi cài GStreamer (runtime MSVC 64-bit), hãy chọn **Complete**. Cài đặt Typical sẽ bỏ sót bộ giải mã H.264, và lệnh sẽ lỗi với `no element "avdec_h264"`.

Đóng bài kiểm tra này trước khi mở lại trạm mặt đất: chỉ một chương trình có thể lắng nghe cổng 5600 tại một thời điểm. Hướng dẫn thiết lập người nhận từng bước: [Mission Planner](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/qgroundcontrol/), và GStreamer trên [Windows](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-linux/) hoặc [macOS](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-macos/).

> **Có video nhưng bị giật qua 4G?**
>
> Xem [Video giật hoặc trễ](https://docs.uavmatrix.com/vi/troubleshooting/choppy-or-delayed-video/).

## Vẫn không có video?

[Tải log về](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) với **Máy chủ camera** được chọn trong danh sách log, rồi gửi tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)** cùng phiên bản UAVcast-Pro, model camera và trạm mặt đất bạn dùng.

Xem thêm: [Cài đặt camera](https://docs.uavmatrix.com/vi/uavcast-pro/camera/) · [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/
