# Mạng và VPN

> Bật mạng VPN WireGuard riêng của tổ chức trong Fleet Manager, kết nối drone và laptop trạm mặt đất, và quản lý bảng thiết bị.

Mỗi tổ chức có thể có VPN riêng: một mạng mesh WireGuard nối giữa drone và trạm mặt đất, do Fleet Manager vận hành. Trên mạng này, mỗi thiết bị nhận một địa chỉ cố định `100.x.y.z` và có thể kết nối trực tiếp với nhau, dù đang dùng 4G, Wi-Fi hay vệ tinh, mà không cần chuyển tiếp cổng hay địa chỉ IP công khai.

Fleet Manager dùng mạng này để định tuyến [liên kết luồng](https://docs.uavmatrix.com/vi/fleet-manager/network/stream-bindings/): video và MAVLink từ drone tới các laptop mà phi công chạy QGroundControl hoặc Mission Planner.

Tất cả nằm ở **Mạng** (trên thanh bên, **Quản lý đội bay → Mạng**).

## Khi nào cần VPN?

VPN là **tùy chọn**: Fleet Manager vẫn hiển thị, lập bản đồ và điều khiển drone mà không cần VPN, qua kết nối mã hóa riêng của drone. Hãy bật VPN khi bạn muốn luồng tới được các trạm mặt đất.

| Nên dùng VPN | Không cần VPN |
| --- | --- |
| Drone và trạm mặt đất ở các mạng khác nhau (4G, các địa điểm xa) | Drone và trạm mặt đất cùng một Wi-Fi nội bộ |
| Bạn muốn truyền video và telemetry trực tiếp | Bạn dùng kết nối telemetry USB hoặc serial trực tiếp |
| Bạn cần kết nối mã hóa giữa các địa điểm | Bạn đang thử nghiệm trong môi trường được kiểm soát |
| Bạn vận hành ở nhiều địa điểm |  |

## Bật VPN

Chỉ Owner và Admin.

1. Mở **Mạng**. Nếu VPN đang tắt, trang sẽ hiển thị **Bật mạng VPN** cùng những gì bạn nhận được: kết nối an toàn dựa trên WireGuard, truyền video và telemetry với độ trễ thấp, và hoạt động trên mọi mạng.
2. Chọn **Bật mạng VPN**.

![Trang Mạng với thẻ Bật mạng VPN cho tổ chức chưa có VPN](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Trang Mạng trước khi bật VPN, với ba lợi ích và nút Bật mạng VPN.*

Khi VPN đã bật, trang hiển thị bốn bộ đếm (**Tổng số thiết bị**, **Trực tuyến**, **UAV**, **Trạm mặt đất**) và ba tab: **Thiết bị**, **Liên kết luồng** và **Cài đặt**.

![Trang Mạng, tab Thiết bị với các bộ đếm trạng thái và bảng thiết bị đã kết nối](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Mạng → Thiết bị của một đơn vị vận hành lớn: Tổng số thiết bị 51, Trực tuyến 39, UAV 44, Trạm mặt đất 7, cùng bảng Thiết bị đã kết nối.*

## Đưa drone vào VPN

Drone không bao giờ cần lệnh thủ công. Có hai cách:

- **Khi ghép nối.** Nếu VPN được bật trước khi bạn ghép nối, bước **Kết nối VPN** của trình hướng dẫn sẽ đưa drone vào mạng. Xem [Thêm drone đầu tiên](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/).
- **Đẩy lên drone.** Với các drone đã ghép nối trước khi bật VPN, thẻ **Đẩy lên drone** trên tab **Thiết bị** liệt kê mọi drone chưa có trong mạng của bạn. Chọn **Kết nối** bên cạnh một drone để gửi cài đặt VPN tới drone đó. Drone phải trực tuyến.

Nếu drone đã nằm trong một mạng Tailscale khác, nó sẽ có nhãn **VPN sẵn có**. Khi đó **Kết nối** sẽ yêu cầu xác nhận (**Phát hiện kết nối VPN sẵn có**), và **Thay thế & kết nối** sẽ chuyển drone sang mạng của tổ chức bạn.

Drone xuất hiện trong **Thiết bị đã kết nối** với loại **UAV** và địa chỉ VPN của nó, còn trang UAV sẽ có thêm nút **Mở qua VPN**.

## Đưa trạm mặt đất vào VPN

Trạm mặt đất tham gia bằng một lệnh Tailscale từ **Kết nối thiết bị**. Làm theo [Kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/).

## Thiết bị đã kết nối

Bảng liệt kê mọi thiết bị trong mạng:

| Cột | Hiển thị |
| --- | --- |
| **Trạng thái** | Trực tuyến hoặc ngoại tuyến trên VPN |
| **Thiết bị** | Tên và tên máy |
| **Loại** | **UAV**, **GCS** hoặc **Không rõ**. Thiết bị không rõ có nút **Cấu hình**. |
| **Địa chỉ IP** | Địa chỉ VPN của thiết bị (`100.x.y.z`) |
| **Lần báo cáo cuối** | Lần cuối thiết bị được thấy trên mạng |

Chọn **Đồng bộ** để làm mới danh sách từ máy chủ VPN. Menu thao tác của mỗi dòng có:

- **Đổi tên**: một tên dễ đọc, ví dụ “Laptop hiện trường – Nhóm Bắc”.
- **Đổi loại**: chuyển giữa **UAV**, **GCS** và **Không rõ**. Với UAV, chọn đó là drone đã ghép nối nào.
- **Xóa thiết bị**: đưa thiết bị ra khỏi mạng. Với drone, Fleet Manager yêu cầu drone rời VPN, và các liên kết luồng của drone sẽ bị xóa.

### Cấu hình thiết bị không rõ

Trạm mặt đất mới sẽ hiện là **Không rõ**, và một banner đếm số thiết bị cần cấu hình. Chọn **Cấu hình** rồi trả lời **Đây là loại thiết bị nào?**

- **Trạm điều khiển mặt đất (GCS):** máy tính chạy QGroundControl, Mission Planner hoặc tương tự. Thiết bị này sẽ **nhận** video và telemetry, và trở thành lựa chọn cho liên kết luồng.
- **Drone / UAV:** drone có UAVcast-Pro. Chọn đó là drone đã ghép nối nào, để bạn quản lý việc truyền luồng của nó.

Chọn **Tiếp tục**, rồi chọn **Hoàn tất thiết lập**.

## Tab Cài đặt

**Vùng nguy hiểm → Xóa mạng** sẽ xóa vĩnh viễn mạng VPN, mọi thiết bị đã kết nối, mọi khóa xác thực và mọi liên kết luồng. Các thiết bị sẽ rời khỏi mạng, và bạn phải kết nối lại mọi trạm mặt đất và drone.

Xóa mạng cũng sẽ tắt VPN cho tổ chức, và các UAV đang trực tuyến sẽ được yêu cầu rời VPN. Sau đó trang Mạng lại hiển thị **Bật mạng VPN**, và thao tác này sẽ tạo một mạng mới, trống. Không có công tắc riêng để tắt VPN: **Xóa mạng** là cách để làm điều đó.

## Yêu cầu mạng

| Thiết bị | Cần kết nối ra ngoài |
| --- | --- |
| Drone (kết nối Fleet Manager) | HTTPS (TCP 443) tới `fleet-manager.uavmatrix.com`, TCP 8883 cho MQTT qua TLS |
| Drone và trạm mặt đất (VPN) | HTTPS (TCP 443) tới `vpn-connect.uavmatrix.com`, cộng thêm UDP cho WireGuard. Tailscale mặc định dùng UDP 41641. |

Hầu hết mạng di động và mạng văn phòng đều cho phép việc này. Nếu thiết bị đã vào VPN nhưng không kết nối được với nhau, xem [VPN đã kết nối nhưng không tới được drone](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/).

Khi hai thiết bị không thể kết nối trực tiếp qua UDP, lưu lượng của chúng sẽ được chuyển tiếp qua các máy chủ relay DERP công khai của Tailscale qua HTTPS (TCP 443). Lưu lượng vẫn được mã hóa đầu cuối, nhưng relay làm tăng độ trễ, nên hãy cho phép UDP đi ra ngoài nếu có thể.

Source: https://docs.uavmatrix.com/vi/fleet-manager/network/
