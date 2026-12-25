# Không có telemetry trong QGroundControl hoặc Mission Planner

> Bộ điều khiển bay đã kết nối trong UAVcast-Pro nhưng QGroundControl hoặc Mission Planner vẫn chờ? Kiểm tra Bật telemetry, IP, UDP 14550 và VPN.

UAVcast-Pro hiển thị bộ điều khiển bay là **Đã kết nối**, nhưng QGroundControl báo *Waiting for vehicle connection* hoặc Mission Planner hết thời gian chờ với *No heartbeat packets received*. Drone nghe được bộ điều khiển bay, chỉ có telemetry là không tới được trạm mặt đất của bạn.

Nếu chính UAVcast-Pro báo **Không có heartbeat**, hãy sửa trước: [Không có heartbeat MAVLink](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/).

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| Bảng điều khiển, Trạm mặt đất: Chưa thiết lập hoặc Không gửi | Chưa có đích, hoặc Bật telemetry đang tắt | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Bảng điều khiển báo Đang gửi, nhưng GCS không thấy gì | Sai IP, tường lửa, hoặc GCS lắng nghe trên cổng khác | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Chạy được trên Wi-Fi, nhưng không chạy qua 4G | Đích là IP nội bộ thay vì IP VPN | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Từng kết nối qua TCP 5760, ngừng sau khi cập nhật | TCP 5760 đã bị đóng trong v6.5.0 | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetry hiển thị, nhưng lệnh và đổi chế độ không làm gì | Chỉ đọc đang bật cho đích này | [Kiểm tra 5](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Kiểm tra 1: Telemetry có đang được gửi không?

1. Mở **Bảng điều khiển** và đọc hàng **Trạm mặt đất** trong thẻ trạng thái.

   - **Chưa thiết lập**: chưa có đích. Thêm một đích ở bước 2.
   - **Không gửi**: có đích nhưng không có gì đi ra.
   - **Đang gửi tới … · n gói/s**: telemetry rời drone. Chuyển sang kiểm tra 2.

2. Vào **Trạm mặt đất**. Nhấn **Thêm đích** nếu danh sách trống.

3. Trên thẻ của máy tính bạn, bật **Bật điểm cuối** và **Bật telemetry**. Cả video và telemetry đều tắt trên một đích mới.

4. Nhập địa chỉ IPv4 của máy tính vào **IP hoặc máy chủ đích** và giữ **Cổng telemetry** ở `14550`.

![Phần telemetry của một đích với Bật telemetry đang bật và Chỉ đọc đang tắt](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Trạm mặt đất: một đích có Bật telemetry đang bật.*

> **Địa chỉ không hợp lệ sẽ bị bỏ qua**
>
> UAVcast-Pro chỉ chấp nhận địa chỉ IPv4 như `192.168.1.10`. Nếu bạn lưu tên máy chủ, bạn sẽ thấy *Hãy nhập địa chỉ IPv4 hợp lệ, ví dụ 192.168.1.10.* Địa chỉ bị thiếu hoặc không hợp lệ sẽ bị bỏ khỏi telemetry router, và **Kiểm tra kết nối** trên trang Bộ điều khiển bay sẽ liệt kê nó.

## Kiểm tra 2: Đảm bảo trạm mặt đất đang lắng nghe

UAVcast-Pro gửi MAVLink qua UDP tới địa chỉ và cổng bạn đã đặt. Trạm mặt đất phải lắng nghe trên cổng đó.

- **QGroundControl** mặc định lắng nghe UDP 14550. Nếu bạn đổi **Cổng telemetry**, hãy thêm một comm link UDP trên cùng cổng trong **Application Settings → Comm Links**.
- **Mission Planner**: chọn **UDP** trong danh sách kết nối ở góc trên bên phải, nhấn **Connect** và chấp nhận cổng `14550`.
- Chỉ một chương trình có thể lắng nghe một cổng. Đóng MAVProxy, một QGroundControl thứ hai hoặc công cụ khác có thể đang giữ cổng 14550.
- Cho phép UDP 14550 đi vào trong tường lửa. Các lệnh có trong [Không có video, kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/#check-3).

## Kiểm tra 3: Dùng địa chỉ VPN qua di động

Qua 4G, drone không thể tới địa chỉ nội bộ như `192.168.1.20`. Hãy đặt địa chỉ VPN của máy tính (VPN Fleet Manager, Tailscale hoặc ZeroTier) vào **IP hoặc máy chủ đích**.

Từ máy tính, ping địa chỉ VPN của drone. Nếu ping thất bại, VPN là vấn đề: xem [VPN đã kết nối nhưng không tới được drone](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/).

## Kiểm tra 4: TCP 5760 không còn hoạt động

Từ v6.5.0, bộ định tuyến telemetry không nhận kết nối TCP trên cổng 5760, nên chỉ các trạm mặt đất bạn thêm và bật mới nhận được dữ liệu. Nếu bạn từng kết nối Mission Planner qua TCP 5760, hãy thêm máy tính làm đích và kết nối qua UDP.

## Kiểm tra 5: Lệnh bị bỏ qua

Nếu telemetry hiển thị nhưng việc arm, đổi chế độ bay hoặc tải nhiệm vụ không làm gì, hãy kiểm tra **Chỉ đọc** ở đích đó. Chỉ đọc chặn mọi thứ có thể thay đổi phương tiện (lệnh, đổi chế độ, ghi tham số và nhiệm vụ), nên trạm mặt đất chỉ có thể xem. Điều này áp dụng từ UAVcast-Pro 6.5.3; ở các phiên bản cũ hơn, Chỉ đọc không chặn ghi tham số. Một số trạm mặt đất hiện cảnh báo ở chế độ này, vì một số yêu cầu của chúng không nhận được phản hồi.

## Vẫn không có gì?

[Tải log về](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) với **Trình quản lý Mavlink** được chọn và gửi tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Nêu rõ bạn dùng trạm mặt đất nào và địa chỉ IP của nó.

Xem thêm: [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) · [Cổng và giao thức](https://docs.uavmatrix.com/vi/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/
