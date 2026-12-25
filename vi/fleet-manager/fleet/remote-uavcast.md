# Mở UAVcast-Pro từ xa

> Truy cập cài đặt UAVcast-Pro của drone từ bất kỳ đâu qua Fleet Manager, bằng proxy có sẵn không cần VPN hoặc trực tiếp qua VPN của tổ chức.

Bạn có thể thay đổi cài đặt UAVcast-Pro của drone (camera, modem, trạm mặt đất và các mục khác) mà không cần ở cùng mạng với drone. Trên [trang UAV](https://docs.uavmatrix.com/vi/fleet-manager/fleet/uav-details/), thẻ **Ứng dụng UAVcast** có hai nút:

| Nút | Cách kết nối | Dùng cho |
| --- | --- | --- |
| **Mở qua Proxy** | Qua kết nối mã hóa của Fleet Manager tới drone. Hoạt động với mọi drone trực tuyến, không cần VPN. | Thay đổi cấu hình và quản lý cơ bản. |
| **Mở qua VPN** | Mở trực tiếp `http://<drone VPN address>`. Chỉ hiện khi drone nằm trong VPN của tổ chức bạn, và máy tính của bạn cũng phải kết nối VPN đó. | Mọi việc, kể cả bản đồ bay và telemetry trực tiếp. |

Proxy chỉ dành cho Owner và Admin. Fleet Manager từ chối Viewer và hiển thị **Không có quyền truy cập. Chỉ quản trị viên mới có thể truy cập UAVcast từ xa.**

## Mở qua Proxy

1. Trên trang UAV, chọn **Mở qua Proxy**.
2. Đọc hộp thoại **Truy cập UAVcast từ xa qua Proxy** rồi chọn **Tiếp tục**.
3. UAVcast-Pro mở trong tab mới ở trang **Ứng dụng**. Đăng nhập bằng người dùng UAVcast-Pro của drone: proxy không chuyển đăng nhập Fleet Manager của bạn. (Drone chưa có người dùng UAVcast-Pro nào sẽ mở mà không cần đăng nhập.)

![Hộp thoại Truy cập UAVcast từ xa qua Proxy liệt kê các tính năng không dùng được](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Hộp thoại Truy cập UAVcast từ xa qua Proxy, liệt kê các tính năng WebSocket không dùng được: telemetry trực tiếp, trạng thái kết nối MAVLink và bản đồ bay.*

Proxy chỉ chuyển các yêu cầu trang thông thường, không chuyển kết nối trực tiếp. **Không dùng được các tính năng WebSocket** nghĩa là những mục sau không hoạt động qua proxy:

- telemetry trực tiếp và cập nhật theo thời gian thực
- trạng thái kết nối MAVLink
- bản đồ bay

Mỗi yêu cầu có 30 giây để hoàn tất. Với đường truyền chậm, trang lớn có thể hết thời gian chờ và hiển thị **Yêu cầu đã hết thời gian chờ. Có thể không truy cập được UAVcast.** Nếu drone ngoại tuyến, bạn sẽ thấy **Drone đang ngoại tuyến. Không truy cập được giao diện UAVcast.**

> **Cẩn thận khi đổi cài đặt mạng qua proxy**
>
> Proxy chạy qua kết nối internet riêng của drone. Nếu bạn đổi cài đặt modem, ưu tiên mạng hoặc VPN và drone mất internet, proxy cũng sẽ mất theo, và bạn sẽ cần truy cập trực tiếp tại chỗ để khắc phục.

## Mở qua VPN

Kết nối máy tính của bạn vào VPN của tổ chức giống như khi kết nối một trạm mặt đất (xem [Kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/)). Sau đó **Mở qua VPN** sẽ mở giao diện của drone trực tiếp, với đầy đủ các tính năng trực tiếp. Đây là lựa chọn tốt hơn cho mọi việc ngoài thay đổi một cài đặt.

Source: https://docs.uavmatrix.com/vi/fleet-manager/fleet/remote-uavcast/
