# Video

> Thiết lập video drone trong MavCraft GCS: tìm camera hoặc nhập địa chỉ RTSP, UDP hay MJPEG, đặt HUD lên video, chọn bộ giải mã và ghi ra đĩa.

Thẻ **Video** ở mép phải đặt nguồn video và cách video được hiển thị và ghi lại. Để gửi video cho người xem, xem [Phát trực tiếp](https://docs.uavmatrix.com/vi/mavcraft/settings/go-live/) và [Đầu ra HUD](https://docs.uavmatrix.com/vi/mavcraft/settings/hud-output/).

## Nguồn

![Mục Nguồn: một ô địa chỉ với udp://0.0.0.0:5600, nút Hiện và nút Dừng, và Trạng thái: Video tắt](https://docs.uavmatrix.com/vi/img/mavcraft/settings/video-source.webp)

Gõ hoặc dán địa chỉ luồng của bạn rồi nhấp **Hiện**. **Trạng thái** cho bạn biết đang xảy ra gì.

Nếu bạn không biết địa chỉ, dùng **Tìm nguồn video** ở mục tiếp theo.

```text
udp://0.0.0.0:5600                        H.264 hoặc H.265 qua RTP, gửi tới cổng 5600 trên máy tính này
udp://239.255.0.1:5600                    giống trên, từ một nhóm multicast
rtsp://192.168.1.20:8554/main             một camera hoặc máy chủ RTSP
rtsp://user:password@192.168.1.20/stream  một camera RTSP có đăng nhập
http://192.168.1.20:8080/video            MJPEG trong một trang web
```

Drone có UAVcast-Pro qua [kết nối trực tiếp](https://docs.uavmatrix.com/vi/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) không cần địa chỉ. Video của nó tự bắt đầu.

## Các nguồn

![Mục Các nguồn: Chưa tìm thấy video, nút Tìm nguồn video, nút Thiết bị thu video USB, và Tự động bắt đầu video đang bật](https://docs.uavmatrix.com/vi/img/mavcraft/settings/video-sources.webp)

- **Tìm nguồn video** tìm các luồng trên mạng và liệt kê chúng. Nhấp một luồng để hiện nó, hoặc thêm nó như một luồng khác.
- **Thiết bị thu video USB** liệt kê webcam và thiết bị thu HDMI trên máy tính này, ví dụ bộ thu của kính analog hoặc kỹ thuật số.
- **Tự động bắt đầu video** hiện luồng đầu tiên nó tìm thấy: trên UDP 5600 đến 5602, qua RTSP trên phương tiện, hoặc do camera của phương tiện thông báo.

## Hiển thị

![Mục Hiển thị: Lớp HUD Đầy đủ, Theo phương tiện đang hoạt động bật, Số luồng tối đa cùng lúc là 6, Khung chính là Bản đồ, Tỷ lệ khung hình Tự động và âm lượng video](https://docs.uavmatrix.com/vi/img/mavcraft/settings/video-display.webp)

- **Lớp HUD:** các đồng hồ đo trên video. Chọn **Đầy đủ**, **Tối giản** hoặc **Tắt**.
- **Theo phương tiện đang hoạt động:** khi bạn chuyển sang phương tiện khác, video chuyển sang camera của nó.
- **Số luồng tối đa cùng lúc:** có bao nhiêu thẻ video có thể phát cùng lúc. Giảm số này trên máy tính chậm.
- **Khung chính:** bản đồ hay video lấp đầy cửa sổ. Nhấp đúp vào khung nhỏ để đổi chỗ hai khung.
- **Tỷ lệ khung hình:** giữ ở **Tự động** trừ khi hình bị kéo giãn.
- **Âm lượng video:** bật âm thanh của một video bằng nút loa trên video đó.

## Giải mã

![Mục Giải mã: Bộ giải mã video Tự động, và Chế độ độ trễ thấp bật](https://docs.uavmatrix.com/vi/img/mavcraft/settings/video-decoding.webp)

- **Bộ giải mã video:** **Tự động** dùng card đồ họa khi có thể, và dùng phần mềm nếu không. Chỉ chọn bộ khác khi hình bị vỡ hoặc đứng hình.
- **Chế độ độ trễ thấp:** bỏ qua các khung hình đến muộn để độ trễ ngắn nhất. Tắt để hình mượt hơn nhưng trễ thêm một chút, ví dụ khi bạn chỉ xem hoặc ghi hình.

## Lưu trữ video cục bộ

![Mục Lưu trữ video cục bộ: Định dạng tệp ghi MP4, Tự động xóa bản ghi đã lưu tắt, và Dung lượng lưu trữ tối đa 20 GB](https://docs.uavmatrix.com/vi/img/mavcraft/settings/video-storage.webp)

- **Định dạng tệp ghi:** MP4 phát được ở mọi nơi và có thể phát lại cùng nhật ký bay. MKV giữ lại phần đã ghi nếu ứng dụng hoặc máy tính dừng giữa chừng. Luồng H.265 luôn được lưu dưới dạng MKV.
- **Tự động xóa bản ghi đã lưu:** khi bật, một bản ghi mới sẽ xóa các bản ghi cũ nhất khi thư mục lớn hơn **Dung lượng lưu trữ tối đa**.

Bắt đầu ghi hình từ menu chuột phải trên video.

Video tắt cho tới khi bạn bật nó. [Bản demo](https://docs.uavmatrix.com/vi/mavcraft/connections/#demo) hiển thị một camera mô phỏng.

Source: https://docs.uavmatrix.com/vi/mavcraft/settings/video/
