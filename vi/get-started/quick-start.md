# Bắt đầu nhanh

> Kết nối bộ điều khiển bay MAVLink với UAVcast-Pro và nhận telemetry cùng video trong Mission Planner hoặc QGroundControl, trước trên mạng nội bộ rồi qua 4G/LTE.

Hướng dẫn này đưa một drone đã cài UAVcast-Pro đến telemetry và video trực tiếp trong Mission Planner hoặc QGroundControl. Bạn sẽ làm trên mạng nội bộ trước, nơi ít điều có thể trục trặc hơn, rồi chuyển sang 4G/LTE. Phần nội bộ mất khoảng 10 phút.

## Trước khi bắt đầu

- Đã cài UAVcast-Pro và khởi động lại thiết bị. Xem [Cài đặt](https://docs.uavmatrix.com/vi/get-started/installation/).
- Khóa giấy phép của bạn. Xem [Giấy phép và kích hoạt](https://docs.uavmatrix.com/vi/get-started/license-activation/).
- Bộ điều khiển bay đã nối với máy tính đồng hành qua USB hoặc cổng TELEM, và đã có nguồn.
- Camera đã kết nối (tùy chọn).
- Một laptop có Mission Planner hoặc QGroundControl, nằm trên **cùng mạng** với drone. Ghi lại địa chỉ IP của laptop (`ipconfig` trên Windows, `ip a` trên Linux, **Cài đặt hệ thống → Mạng** trên macOS).

## 1. Kích hoạt giấy phép

> Bạn cần giấy phép UAVcast-Pro để kích hoạt drone. Hãy mua giấy phép tại cửa hàng UAVmatrix.
>
> [Mua UAVcast-Pro](https://uavmatrix.com/vi/checkout) · [Xem gói và giá](https://uavmatrix.com/vi/products)

1. Mở `http://<drone-ip>` trong trình duyệt. Bạn sẽ vào trang **Ứng dụng**.
2. Dán khóa vào **Nhập khóa giấy phép** rồi chọn **Xác thực**.

Thanh bên được mở khóa. Bây giờ vào **Người dùng**, chọn **Thêm người dùng** và tạo tài khoản quản trị, để giao diện web không mở cho bất kỳ ai trên mạng.

## 2. Kết nối bộ điều khiển bay

1. Vào **Bộ điều khiển bay → Kết nối**.
2. Trong **Loại kết nối**, chọn **USB** hoặc **UART / Serial** tùy theo cách đấu dây.
3. Giữ **Cổng** và **Tốc độ baud** ở **Tự động**.
4. Nếu bảng trạng thái hiện **Kết nối đã dừng**, chọn **Kết nối**.
5. Đợi trạng thái chuyển sang **Đã kết nối**. **Thông tin MAVLink** hiện loại phương tiện, chế độ bay, GPS và pin, còn thanh trên cùng hiện **Đã kết nối FC**.

![Trang Kết nối của Bộ điều khiển bay hiển thị Đã kết nối qua USB, bảng Kiểm tra kết nối với bốn bước đã đạt và trình kiểm tra MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Bộ điều khiển bay → Kết nối với liên kết USB đang hoạt động.*

Bị kẹt ở **Đang chờ thiết bị**, **Đang dò tốc độ baud** hoặc **Không có heartbeat**? Chọn **Tự động dò** rồi đọc bảng **Kiểm tra kết nối**: bảng sẽ chỉ ra lỗi đầu tiên. Xem thêm trong [Bộ điều khiển bay](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/).

## 3. Gửi telemetry và video tới laptop

1. Vào **Trạm mặt đất**. Đã có sẵn một thẻ đích trống.
2. Nhập **Tên**, ví dụ `Laptop`.
3. Trong **IP hoặc máy chủ đích**, nhập địa chỉ IPv4 của laptop, ví dụ `192.168.1.20`, rồi nhấn Enter. Dấu tích xanh cho biết đã lưu.
4. Giữ **Cổng telemetry** ở `14550` và **Cổng video** ở `5600`.
5. Bật tùy chọn **Bật telemetry**.
6. Nếu bạn có camera, bật tùy chọn **Bật video**.

Các trường được lưu khi bạn rời khỏi ô. Không có nút Lưu.

## 4. Bật camera

Bỏ qua bước này nếu bạn không có camera.

1. Vào **Camera → Cài đặt camera**.
2. Đặt **Bật camera?** thành **Có**.
3. Nhấn vào ô **CAM 1** và chọn camera của bạn, ví dụ *Raspberry Pi Camera - imx708 (CSI)* hoặc webcam USB.
4. Trong **Cài đặt camera**, chọn **Độ phân giải**. Bắt đầu với `1280x720` hoặc kích thước gần nhất mà camera hỗ trợ.
5. Giữ **Chọn FPS** ở **Tự động** và **Tốc độ bit** ở `0` (tự động).
6. Trong **Cài đặt luồng**, đánh dấu **Bật xem trước trực tiếp?** rồi chọn **Bắt đầu**. **Xem trước trực tiếp** hiển thị hình ảnh.

## 5. Mở trạm mặt đất

**QGroundControl**

QGroundControl lắng nghe UDP 14550 theo mặc định, nên drone tự xuất hiện trong vài giây.

Để xem video: nhấn biểu tượng **Q** → **Application Settings** → **Video** (ở các phiên bản cũ, mục **Video** trong **General**). Đặt **Source** thành **UDP h.264 Video Stream** và giữ cổng UDP mặc định `5600`. Video hiện trong chế độ Fly view.

**Mission Planner**

Ở góc trên bên phải, chọn **UDP**, nhấn **Connect** và chấp nhận cổng `14550`.

![Mission Planner ở chế độ Flight Data kết nối qua UDP: hộp kết nối góc trên bên phải hiện UDP, liên kết UDP14550-1-QUADRO và nút DISCONNECT; HUD hiện DISARMED, Unhealthy AHRS và GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner kết nối qua UDP 14550: hộp kết nối (góc trên bên phải) hiện liên kết và nút DISCONNECT. Đây là thiết lập thử trên bàn không có GPS, nên HUD hiện Unhealthy AHRS và GPS: No Fix.*

Để xem video: nhấp chuột phải vào HUD → **Video** → **Set GStreamer Source**, rồi dán:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Hướng dẫn đầy đủ kèm ảnh chụp màn hình và cách khắc phục: [Mission Planner](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/android/), và GStreamer trên [Windows](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-linux/) hoặc [macOS](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-macos/).

> **Tường lửa Windows**
>
> Windows chặn UDP đến trừ khi ứng dụng đã xin ngoại lệ. Nếu telemetry hoặc video không đến, hãy cho phép Mission Planner hoặc QGroundControl qua tường lửa cho mạng **riêng tư và công cộng**, hoặc mở UDP 14550 và 5600.

Bây giờ bạn đã có telemetry và video trong mạng nội bộ. Dòng **Trạm mặt đất** trên bảng điều khiển hiện *Đang gửi · … gói/s*.

## 6. Bay qua 4G/LTE

Qua mạng di động, drone không có địa chỉ mà laptop của bạn truy cập được, nên cả hai cùng tham gia một VPN. VPN của Fleet Manager được kèm theo giấy phép của bạn.

1. Cắm modem. Trong **Modem**, đặt **Loại modem** thành **HiLink** hoặc **Truyền thống (PPP)**. Để trống **Tên điểm truy cập APN (tùy chọn)**: UAVcast-Pro tự tìm APN. Xem [Modem di động](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/cellular-modem/).
2. Đăng nhập [Fleet Manager](https://fleet-manager.uavmatrix.com/), mở **Mạng** và chọn **Bật mạng VPN** nếu chưa bật.
3. Ghép nối drone: trong UAVcast-Pro, vào **Quản lý → Quản lý đội bay → Kết nối tới Fleet Manager**, rồi nhập mã trong Fleet Manager tại **Đội bay → Ghép nối thiết bị**. Giữ đánh dấu **Bật VPN cho UAV này**.
4. Đưa laptop vào VPN: cài Tailscale và chạy **Lệnh kết nối GCS** từ trang **Mạng** của Fleet Manager, rồi đánh dấu laptop là **Trạm điều khiển mặt đất (GCS)**.
5. Trong **Mạng → Liên kết luồng**, thêm một liên kết từ drone tới laptop. Fleet Manager gửi đích tới drone, còn cột **Cổng** cho biết nên lắng nghe các cổng nào.
6. Trong **Mạng**, chọn **Ưu tiên modem (chế độ ngoài trời)** để lưu lượng đi qua modem khi Wi-Fi bị rớt.

Hướng dẫn đầy đủ: [Bay ngoài tầm nhìn qua 4G](https://docs.uavmatrix.com/vi/guides/bvlos-4g/). Bạn đã có mạng Tailscale hoặc ZeroTier riêng? Thay vào đó, hãy đưa drone và laptop vào mạng đó và dùng địa chỉ VPN của laptop làm đích: xem [VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/).

> **Hãy đặt failsafe GCS trước khi bay qua LTE**
>
> Kết nối di động hay bị rớt. Hãy đảm bảo bộ điều khiển bay đã cấu hình failsafe GCS (`FS_GCS_ENABLE` trên ArduPilot, `NAV_DLL_ACT` trên PX4). Thanh trên cùng hiện **Đã bật failsafe GCS** hoặc **Đã tắt failsafe GCS**.

## Bước tiếp theo

- [Hai camera, chuyển bằng kênh RC và luồng kép](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/)
- [Ghi lại mọi chuyến bay trên drone](https://docs.uavmatrix.com/vi/uavcast-pro/camera/recordings/)
- [Hiệu chỉnh RTK qua 4G với NTRIP](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/ntrip-rtk/)
- [Ghép nối drone với Fleet Manager](https://docs.uavmatrix.com/vi/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/vi/get-started/quick-start/
