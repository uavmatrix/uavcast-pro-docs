# Hai camera: đổi bằng RC hoặc luồng kép

> Kết nối hai camera với UAVcast-Pro và đổi giữa chúng bằng tay điều khiển RC, hoặc phát cả hai cùng lúc với luồng kép. Thiết lập, cổng và CPU.

UAVcast-Pro xử lý hai camera, ví dụ một camera hướng về phía trước và một camera hướng xuống hoặc camera zoom. Bạn chọn giữa hai chế độ:

|  | **Đổi camera** (mặc định) | **Luồng kép** |
| --- | --- | --- |
| Trạm mặt đất nhận được gì | Một luồng video, hiện camera 1 hoặc camera 2 | Hai luồng video cùng lúc |
| Cách chọn | Các nhãn camera trong giao diện web, hoặc một kênh RC | Cả hai luôn trực tiếp |
| Cổng | **Cổng video** | Camera 1 ở **Cổng video**, camera 2 ở **Cổng video (Camera 2)** (mặc định: Cổng video + 1) |
| CPU và băng thông | Một lần mã hóa | Hai lần mã hóa, băng thông lên gần gấp đôi |

## 1. Thêm camera thứ hai

1. Kết nối cả hai camera. Hai camera CSI trên Pi 5, một camera CSI và một camera USB, hoặc hai camera USB đều được.
2. Mở **Camera → Cài đặt camera**. Các khe camera hiện **CAM 1** và **CAM 2**.
3. Nhấn **Thêm camera** ở khe thứ hai và chọn camera.
4. **Sẽ dùng độ phân giải và FPS của Camera 1** ở chế độ đổi camera. Nếu camera 2 hỗ trợ độ phân giải của camera 1, hãy bật **Khớp độ phân giải Camera 1**; nếu không, camera 2 dùng độ phân giải riêng và được chia tỷ lệ cho khớp.

Nếu không thấy camera trong danh sách, xem [Không phát hiện được camera](https://docs.uavmatrix.com/vi/troubleshooting/camera-not-detected/).

## 2a. Đổi camera bằng tay điều khiển

1. Trong **Đổi camera qua kênh RC**, bật **Bật đổi camera qua kênh RC**.
2. Chọn một kênh trống ở **Kênh RC**. Mặc định là kênh 7.
3. Gán một công tắc hai vị trí trên tay điều khiển vào kênh đó.
4. Gạt công tắc và theo dõi **PWM hiện tại**: dưới 1500 µs chọn camera 1, trên 1500 µs chọn camera 2.

![Bảng điều khiển camera với Bật camera đặt thành Có, CAM 1 đã có camera và khe Thêm camera còn trống](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Bảng điều khiển camera với một camera. Bảng Đổi camera qua kênh RC chỉ hiện bên dưới khi đã thêm CAM 2 và luồng kép đang tắt.*

Khi đổi camera bằng RC đang bật, các nhãn camera trong giao diện web sẽ không đổi camera. Tắt đổi camera qua RC để chọn camera bằng tay lại.

## 2b. Phát cả hai camera cùng lúc

1. Bật **Luồng kép**. Nhãn hiện **Cả hai đang trực tiếp**.
2. Mỗi camera giờ có độ phân giải, FPS và tốc độ bit riêng trong **Cài đặt theo từng camera**.
3. Mở **Trạm mặt đất**. Mỗi đích giờ hiện **Cổng video (Camera 2)**. Để trống để dùng **Cổng video** + 1 (5601), hoặc nhập một cổng khác.
4. Trên trạm mặt đất, nhận luồng thứ hai ở cổng đó, ví dụ bằng một nguồn video thứ hai trong QGroundControl hoặc một cửa sổ GStreamer: xem [Trạm mặt đất và video](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/#set-up-the-receiving-side) để biết cách thiết lập QGroundControl, Mission Planner và GStreamer trên mọi hệ điều hành.

> **Theo dõi CPU**
>
> UAVcast-Pro mã hóa video bằng phần mềm. Với hai luồng, hãy theo dõi **Tải hệ thống**. Khi hiện **CPU gần đến giới hạn**, hãy giảm độ phân giải hoặc tốc độ bit của một luồng, hoặc tắt luồng thứ hai. Nên dùng Raspberry Pi 4 hoặc 5 cho luồng kép.

**Bản đồ bay** hiển thị một cửa sổ video cho mỗi luồng đang hoạt động. Bạn có thể ẩn chúng dưới dạng thẻ ở cuối bản đồ.

## Quy hoạch cổng

Khi bật luồng kép, mỗi đích dùng hai cổng video, còn âm thanh (nếu bật **Gửi âm thanh tới các trạm mặt đất**) dùng cổng video + 2. Nếu thêm nhiều đích trên cùng một máy tính, hãy để các cổng video cách nhau ít nhất ba, ví dụ 5600 và 5610.

## Ghi hình cả hai camera

Trong **Camera → Bản ghi → Cài đặt**, **Ghi camera 2** chỉ hoạt động khi bật luồng kép. Xem [Ghi lại chuyến bay và xem lại](https://docs.uavmatrix.com/vi/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/vi/guides/dual-camera-rc-switching/
