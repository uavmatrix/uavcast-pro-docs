# Drone hiện Ngoại tuyến trong Fleet Manager

> UAV đã ghép nối hiện Ngoại tuyến hoặc Cần ghép nối lại trong Fleet Manager? Kiểm tra internet của drone, cổng 8883 đi ra, Quản lý đội bay trong UAVcast-Pro và giấy phép.

UAV đã được ghép nối, nhưng Fleet Manager hiển thị là **Ngoại tuyến** (màu xám trên bản đồ đội bay), telemetry của nó bị đứng, hoặc nó có huy hiệu **Cần ghép nối lại**.

Fleet Manager đánh dấu một UAV là ngoại tuyến khi không nhận được gì từ nó trong 20 giây. Drone nói chuyện với Fleet Manager qua một kết nối MQTT được mã hóa, trên đường internet của chính nó.

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| Ngoại tuyến, và Quản lý đội bay trong UAVcast-Pro báo Mất kết nối | Drone không có internet, hoặc cổng 8883 bị chặn | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Huy hiệu Cần ghép nối lại, hoặc UAV này cần được ghép nối lại | Drone còn chứng chỉ cũ | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Ngoại tuyến ngay sau khi bạn cài lại hoặc đặt lại UAVcast-Pro | Việc ghép nối đã bị xóa trên drone | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Trực tuyến, nhưng không có vị trí hoặc pin | Bộ điều khiển bay chưa được kết nối với UAVcast-Pro | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Kiểm tra 1: Kết nối của drone tới Fleet Manager

1. Mở UAVcast-Pro trên drone và vào **Quản lý đội bay**. **Kết nối Fleet** hiển thị **Đã kết nối** hoặc **Mất kết nối**, cùng **Kết nối lần cuối**.
2. Nếu hiển thị **Mất kết nối**, kiểm tra drone có internet: xem hàng **Di động** trên bảng điều khiển, hoặc chạy `curl -I https://fleet-manager.uavmatrix.com` trên thiết bị. Sửa kết nối trước bằng [Modem không có internet](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/).
3. Drone phải mở được **kết nối TCP đi ra trên cổng 8883** (MQTT qua TLS). Một số mạng công ty, Wi-Fi công cộng và vài gói SIM IoT chỉ cho phép cổng web. Hãy thử mạng khác, hoặc nhờ nhà cung cấp mở cổng 8883.
4. Kiểm tra ngày và giờ trên thiết bị bằng `date`. Kết nối dùng chứng chỉ, và chứng chỉ sẽ lỗi trên thiết bị có đồng hồ sai.
5. Đảm bảo giấy phép trên drone vẫn còn hiệu lực (**Ứng dụng → Quản lý giấy phép**).

## Kiểm tra 2: Cần ghép nối lại

Fleet Manager đã thay đổi cách drone kết nối, nên các UAV được ghép nối trước thay đổi đó phải ghép nối lại một lần. Không mất gì cả: UAV giữ tên và lịch sử, và bạn không cần xóa nó trong Fleet Manager.

1. Trong UAVcast-Pro trên drone, mở **Quản lý đội bay**, nhấn **Ngắt kết nối khỏi Fleet**, rồi xác nhận.
2. Nhấn **Kết nối tới Fleet Manager**. Một **Mã ghép cặp** gồm 8 chữ số sẽ hiện ra kèm bộ đếm ngược.
3. Trong Fleet Manager, vào **Đội bay → Ghép nối thiết bị**, chọn tổ chức và nhập mã.

## Kiểm tra 3: Drone đã mất việc ghép nối

Cài lại kèm đặt lại cơ sở dữ liệu, **Đặt lại cơ sở dữ liệu** hoặc **Ngắt kết nối khỏi Fleet** sẽ xóa việc ghép nối trên drone, nên drone ngừng báo cáo. Hãy ghép nối lại như ở kiểm tra 2. Ghép nối vào cùng tổ chức sẽ dùng lại mục UAV đã có.

## Kiểm tra 4: Trực tuyến, nhưng không có telemetry

Vị trí, pin và chế độ bay lấy từ bộ điều khiển bay. Nếu UAV trực tuyến nhưng các trường đó trống, UAVcast-Pro không nghe được bộ điều khiển bay: xem [Không có heartbeat MAVLink](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/).

## Vẫn ngoại tuyến?

[Tải log về](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) từ drone với **Tất cả nhật ký** được chọn, rồi gửi tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kèm tên UAV và tổ chức. Các sự cố khác của Fleet Manager được nêu trong [Khắc phục sự cố Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/troubleshooting/).

Xem thêm: [Ghép nối Fleet Manager trong UAVcast-Pro](https://docs.uavmatrix.com/vi/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/drone-offline-fleet-manager/
