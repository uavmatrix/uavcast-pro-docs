# Pipeline GStreamer tùy chỉnh

> Dùng pipeline GStreamer tùy chỉnh trong UAVcast-Pro để phát RTSP từ camera IP, camera nhiệt, H.265 hoặc mẫu kiểm tra, kèm ví dụ và cách xem trước và đích hoạt động.

Khi tính năng hỗ trợ camera có sẵn không bao gồm camera của bạn, hãy cung cấp cho UAVcast-Pro một pipeline GStreamer riêng. Các trường hợp thường gặp là camera IP hoặc camera gimbal dùng RTSP, camera nhiệt, H.265, hoặc gửi tới một địa chỉ cố định. UAVcast-Pro chạy pipeline như dịch vụ camera, tự khởi động lại nếu lỗi, và vẫn có thể cấp dữ liệu cho xem trước trực tiếp và thiết bị ghi hình.

> **Camera IP RTSP hoặc gimbal không cần pipeline**
>
> Hãy thêm nó dưới dạng [camera mạng](https://docs.uavmatrix.com/vi/uavcast-pro/camera/network-camera/). Khi đó camera dùng danh sách trạm mặt đất, kết nối trực tiếp, luồng kép và đổi camera qua RC như mọi camera khác, và tự kết nối lại.

## Thiết lập pipeline tùy chỉnh

1. Vào **Camera → Cài đặt camera**.
2. Nhấn vào ô **CAM 1** và chọn **Nhập pipeline tùy chỉnh**.
3. Gõ pipeline vào **Pipeline tùy chỉnh**, không kèm tiền tố `gst-launch-1.0`. (Nếu bạn dán cả tiền tố, UAVcast-Pro sẽ tự xóa.)
4. Chọn **Bắt đầu** (hoặc **Khởi động lại**) và kiểm tra **Nhật ký thao tác** để tìm lỗi.

> **Pipeline tùy chỉnh bỏ qua danh sách trạm mặt đất của bạn**
>
> Pipeline quyết định video được gửi đi đâu. **Cổng video** và **Bật video** trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) không có tác dụng: hãy ghi địa chỉ và cổng của trạm mặt đất vào `udpsink` của pipeline.

Kiểm tra pipeline qua SSH bằng `gst-launch-1.0 -v <pipeline>` trước khi dán vào. Thông báo lỗi ở đó rõ ràng hơn.

## Ví dụ

```text
videotestsrc ! x264enc ! video/x-h264, stream-format=byte-stream ! rtph264pay ! udpsink host=192.168.0.100 port=5600
```

```text
rtspsrc location=rtsp://192.168.144.25:8554/main.264 latency=0 ! rtph264depay ! h264parse ! rtph264pay config-interval=1 pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
v4l2src device=/dev/video0 ! video/x-raw,width=1280,height=720,framerate=30/1 ! videoconvert ! x264enc tune=zerolatency speed-preset=superfast bitrate=1500 key-int-max=30 ! h264parse config-interval=1 ! rtph264pay pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
videotestsrc ! x264enc tune=zerolatency ! rtph264pay pt=96 ! multiudpsink clients=10.147.17.20:5600,10.147.17.21:5600
```

Thay các địa chỉ IP bằng địa chỉ của trạm mặt đất (địa chỉ VPN qua 4G).

## Xem trước trực tiếp và ghi hình

Khi đánh dấu **Bật xem trước trực tiếp?**, UAVcast-Pro thêm một nhánh vào pipeline của bạn để gửi video đã mã hóa tới máy chủ media tích hợp. Nhờ vậy, phần xem trước, cửa sổ video trên Bản đồ bay và ghi hình vẫn hoạt động. UAVcast-Pro tự tìm vị trí phù hợp:

- Nếu pipeline có `tee name=t`, nó thêm một nhánh từ tee đó.
- Nếu không, nó tách luồng ngay trước `rtph264pay` hoặc `rtph265pay`.
- Với nguồn RTSP không có parser được nhận diện, nó giữ nguyên pipeline và sẽ không có xem trước.

Để kết quả ổn định nhất, hãy kết thúc luồng đã mã hóa bằng `h264parse` và `tee name=t`, rồi đặt `udpsink` của riêng bạn trên một nhánh của tee đó.

## Giới hạn

- Luồng kép, đổi camera qua RC và cài đặt theo từng camera không áp dụng cho pipeline tùy chỉnh. Pipeline chính là toàn bộ cấu hình video.
- Các cài đặt độ phân giải, FPS, tốc độ bit và lật bị ẩn, vì pipeline tự đặt các giá trị này.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/camera/custom-pipeline/
