# Android và máy tính bảng

> Nhận telemetry và video trực tiếp của UAVcast-Pro trên điện thoại hoặc máy tính bảng Android bằng QGroundControl, qua Wi-Fi hoặc 4G qua VPN, kèm tùy chọn trình duyệt cho iPad.

QGroundControl cho Android nhận telemetry của UAVcast-Pro trên UDP 14550 và video trên UDP 5600, giống hệt phiên bản máy tính để bàn. Qua 4G, hãy cài ứng dụng Tailscale hoặc ZeroTier trên máy tính bảng để drone có thể truy cập được.

## Thiết lập QGroundControl trên Android

1. Cài **QGroundControl** từ [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Kết nối máy tính bảng với mạng mà drone gửi dữ liệu tới:

   - **Cùng Wi-Fi**: tìm địa chỉ IP của máy tính bảng trong Cài đặt → Wi-Fi → (mạng của bạn) → Nâng cao hoặc mục tương tự.
   - **Qua 4G**: cài ứng dụng [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) hoặc [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), tham gia cùng mạng với drone (xem [VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/)), và ghi lại địa chỉ VPN của máy tính bảng.

3. Trên drone, thêm một đích trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) với IP của máy tính bảng, rồi bật **Bật telemetry** và **Bật video**.

4. Mở QGroundControl. Phương tiện sẽ xuất hiện khi telemetry đến.

5. Với video: chọn biểu tượng **Q** → **Application Settings** → **Video** (ở các phiên bản cũ hơn, dùng mục **Video** trong **General**), đặt **Source** thành **UDP h.264 Video Stream** và kiểm tra địa chỉ UDP dùng cổng `5600`.

Khi mọi thứ hoạt động, chế độ **Fly** hiển thị drone trên bản đồ cùng chế độ bay và pin trên thanh công cụ, còn hình ảnh camera nằm trong cửa sổ video nhỏ ở góc. Chạm vào cửa sổ để đổi chỗ video và bản đồ.

> **Giữ ứng dụng VPN luôn kết nối**
>
> Android có thể dừng các ứng dụng VPN chạy nền để tiết kiệm pin. Hãy loại trừ ZeroTier hoặc Tailscale khỏi tối ưu hóa pin, và giữ VPN bật trong suốt chuyến bay.

Chi tiết về cài đặt video, chế độ độ trễ thấp và các sự cố thường gặp có trong [trang QGroundControl](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone và thiết bị khác: dùng trình duyệt

Giao diện web của UAVcast-Pro chạy trên mọi trình duyệt hiện đại. Trên iPad hoặc điện thoại, mở `http://<drone-ip>` (địa chỉ VPN khi dùng 4G) và dùng [Bản đồ bay](https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/): bản đồ trực tiếp, HUD buồng lái, video camera, arm/disarm và RTL. Video ở đó là xem trước trực tiếp (WebRTC), nên trình duyệt phải truy cập được cổng 8889 trên drone.

## Các sự cố thường gặp

| Triệu chứng | Cách khắc phục |
| --- | --- |
| Phương tiện không bao giờ xuất hiện khi qua 4G | Ứng dụng VPN trên máy tính bảng đang tắt, hoặc đích đang dùng IP Wi-Fi. Hãy dùng địa chỉ VPN của máy tính bảng. |
| Chạy được cho đến khi màn hình tắt | Android đã tạm dừng ứng dụng VPN. Tắt tối ưu hóa pin cho ứng dụng đó. |
| Có telemetry, nhưng không có video | Kiểm tra **Bật video**, camera, và cài đặt nguồn video trong QGroundControl. |

Source: https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/android/
