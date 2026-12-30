# Hai camera: đổi camera qua RC và luồng kép

> Kết nối hai camera với UAVcast-Pro và đổi giữa chúng bằng kênh RC trên bộ điều khiển, hoặc phát cả hai cùng lúc tới QGroundControl hoặc Mission Planner trên các cổng UDP riêng.

UAVcast-Pro xử lý hai camera, ví dụ một camera FPV hướng về phía trước và một camera hướng xuống hoặc camera gimbal. Bạn có thể dùng theo hai cách:

- **Đổi camera**: một luồng, và bạn chọn camera nào đưa vào luồng đó, từ giao diện web hoặc từ một kênh RC trên bộ điều khiển. Dùng băng thông và CPU của một luồng.
- **Luồng kép**: cả hai camera phát cùng lúc, mỗi camera tới một cổng UDP riêng, với độ phân giải, FPS và tốc độ bit riêng. Dùng gấp đôi băng thông và CPU.

Các tổ hợp được hỗ trợ: CSI + USB, hai camera USB, hoặc hai camera CSI trên các mạch có hai cổng camera (Raspberry Pi 5, mạch đế Compute Module).

## Thêm camera thứ hai

1. Vào **Camera → Cài đặt camera**. Đảm bảo **CAM 1** đã có camera.
2. Chọn **Thêm camera** cạnh CAM 1 rồi chọn camera thứ hai. Camera đó xuất hiện ở ô **CAM 2**.
3. Nhấn một ô để đặt camera đó làm camera đang dùng (*Nhấn để chuyển sang Camera 2*).

Ở chế độ đổi camera, cả hai camera dùng chung độ phân giải và tốc độ khung hình của Camera 1 (*Sẽ dùng độ phân giải và FPS của Camera 1*). Nếu Camera 2 không hỗ trợ kích thước đó, nó dùng độ phân giải gốc và được co giãn, trừ khi bạn bật **Khớp độ phân giải Camera 1** cho một camera có hỗ trợ tính năng này.

## Đổi camera từ bộ điều khiển RC

**Đổi camera qua kênh RC** xuất hiện khi đã cài đặt hai camera và luồng kép đang tắt.

1. Trên bộ điều khiển, gán công tắc hai vị trí cho một kênh trống, ví dụ kênh 7. Kiểm tra trong Mission Planner hoặc ở **Bản đồ bay → Radio** rằng kênh thay đổi giữa khoảng 1000 và 2000 µs.
2. Trong **Đổi camera qua kênh RC**, bật **Bật đổi camera qua kênh RC**.
3. Chọn **Kênh RC**.
4. Gạt công tắc và quan sát **PWM hiện tại**. Dưới 1500 chọn Camera 1, trên 1500 chọn Camera 2.

![Bảng điều khiển camera với CAM 1 đã có camera và ô Thêm camera còn trống](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Các ô camera: CAM 1 đang dùng và Thêm camera cho camera thứ hai. Đổi camera qua kênh RC hiện khi cả hai ô đã có camera và luồng kép đang tắt.*

Khi đổi camera qua RC đang bật, nhấn vào ô camera sẽ không có tác dụng: bộ điều khiển đang nắm quyền. Hãy tắt đổi camera qua RC nếu bạn muốn tự chọn camera.

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Bật đổi camera qua kênh RC** | Tắt | Bật, tắt |  |
| **Kênh RC** | Kênh 7 | Kênh 1–18 | Đọc từ đầu vào RC của bộ điều khiển bay. |
| Điểm chuyển | 1500 µs | cố định | PWM < 1500 = Camera 1, PWM > 1500 = Camera 2. |

## Phát cả hai camera cùng lúc (luồng kép)

1. Khi đã cài đặt hai camera, bật **Luồng kép** trên trang Camera. Huy hiệu hiển thị **Cả hai đang trực tiếp**.
2. Trong **Cài đặt theo từng camera**, đặt độ phân giải, FPS và tốc độ bit cho từng camera.
3. Trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/), mỗi đích giờ có **Cổng video (Camera 2)**. Để trống để dùng **Cổng video** + 1 (`5601`), hoặc nhập một cổng khác. Nếu có nhiều đích trên cùng một máy tính, hãy cách các cổng video 3 đơn vị (`5600`, `5603` …) để camera 2 và âm thanh không rơi vào cổng của đích khác.
4. Thiết lập một bộ nhận video thứ hai trên trạm mặt đất cho cổng đó.

Camera 1 được gửi tới **Cổng video** của mỗi trạm mặt đất (mặc định `5600`), Camera 2 tới **Cổng video (Camera 2)** (mặc định `5601`).

QGroundControl chỉ hiển thị một luồng video mỗi lần. Để xem Camera 2, hãy chạy một bộ nhận thứ hai, ví dụ một phiên bản QGroundControl thứ hai trên cổng 5601, Mission Planner với nguồn GStreamer trên 5601, hoặc dùng trực tiếp GStreamer:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Theo dõi CPU và đường truyền**
>
> Hai luồng làm tăng gấp đôi tải mã hóa và băng thông. Hãy theo dõi **Tải hệ thống** (*CPU gần đến giới hạn. Hãy giảm độ phân giải/tốc độ bit của một luồng, hoặc tắt luồng thứ hai.*) và giữ tổng tốc độ bit nằm gọn trong đường truyền di động. Cách chia thường gặp là 1280x720 ở 1500 kbps cho camera chính và 854x480 ở 600 kbps cho camera thứ hai.

Bản đồ bay hiển thị một cửa sổ video cho mỗi luồng đang hoạt động. Bản ghi hình có thể gồm cả hai camera: xem **Ghi camera 2** trong [Bản ghi hình](https://docs.uavmatrix.com/vi/uavcast-pro/camera/recordings/).

## Khắc phục sự cố

- **Không thấy camera thứ hai trong danh sách**: hai camera CSI cần một mạch có hai cổng camera. Trên Raspberry Pi, hãy khởi động lại sau khi cài UAVcast-Pro: trình cài đặt sẽ mở rộng vùng nhớ camera (CMA) để hai camera chạy cùng nhau.
- **Hình Camera 2 bị méo**: ở chế độ đổi camera, Camera 2 được co giãn về độ phân giải của Camera 1. Hãy dùng camera có cùng tỷ lệ khung hình, hoặc bật **Khớp độ phân giải Camera 1**.
- **Đổi camera không có tác dụng**: kiểm tra **PWM hiện tại**. *Không có tín hiệu* nghĩa là bộ điều khiển bay không báo đầu vào RC trên kênh đó.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/
