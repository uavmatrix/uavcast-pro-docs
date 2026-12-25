# Ghép nối với Fleet Manager

> Kết nối drone chạy UAVcast-Pro với UAVmatrix Fleet Manager: lấy mã ghép nối trên drone, nhập vào Fleet Manager, kiểm tra kết nối, đổi tên hoặc hủy ghép nối.

Ghép nối kết nối một drone chạy UAVcast-Pro với tổ chức của bạn trong [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/), bảng điều khiển đám mây cho đội bay của bạn. Sau khi ghép nối, drone duy trì một kết nối được mã hóa và xác thực bằng chứng chỉ tới Fleet Manager, và tự kết nối lại sau khi khởi động lại hoặc khi mạng thay đổi. Bạn bắt đầu ghép nối trên drone và hoàn tất trong Fleet Manager. Việc này mất khoảng hai phút.

## Trước khi bắt đầu

- UAVcast-Pro với **giấy phép đã kích hoạt** trên drone. Không có giấy phép thì không thể ghép nối (*Không tìm thấy giấy phép hợp lệ. Vui lòng kích hoạt giấy phép trước.*).
- Một người dùng **quản trị viên** trong UAVcast-Pro. **Quản lý đội bay** bị ẩn với người dùng chỉ đọc.
- Một tài khoản Fleet Manager có vai trò **Owner** hoặc **Admin** trong tổ chức. Giấy phép của drone phải thuộc về một thành viên của tổ chức đó.
- Drone có Internet, cho phép TCP **8883** chiều đi (MQTT qua TLS) và HTTPS (443).

## Ghép nối drone

1. Trên giao diện web của drone, vào **Quản lý → Quản lý đội bay**.
2. Chọn **Kết nối tới Fleet Manager**. Drone xin một mã từ Fleet Manager và hiển thị **Mã ghép cặp** với bộ đếm **Hết hạn sau**, và *Đang chờ Manager xác nhận ghép cặp...*.
3. Ở một tab khác, đăng nhập tại [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) và vào **Đội bay → Ghép nối thiết bị**.
4. Nhập mã từ drone và xác nhận thông tin thiết bị (tên máy chủ, kiến trúc, phiên bản UAVcast-Pro) khớp với drone trước mặt bạn.
5. Hoàn tất các bước trong Fleet Manager (chọn VPN và đặt tên).
6. Quay lại drone, trang chuyển sang **Kết nối Fleet** với trạng thái **Đã kết nối**.

![Thẻ Kết nối tới Fleet Manager với nút Kết nối tới Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Quản lý → Quản lý đội bay trên drone chưa ghép nối. Chọn Kết nối tới Fleet Manager sẽ thay thế thẻ này bằng Mã ghép cặp 8 chữ số và bộ đếm Hết hạn sau.*

> **Mã có hiệu lực trong 5 phút**
>
> Nếu mã hết hạn trước khi bạn nhập, hãy chọn lại **Kết nối tới Fleet Manager** để lấy mã mới.

Phần Fleet Manager, bao gồm tổ chức, VPN và những việc cần làm với drone sau khi đã vào đội bay, được trình bày trong [Thêm drone đầu tiên vào Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/).

## Sau khi ghép nối

Thẻ **Kết nối Fleet** hiển thị:

| Trường | Ý nghĩa |
| --- | --- |
| **Đã kết nối** / **Mất kết nối** | Drone có đang kết nối với Fleet Manager hay không. |
| **Tên thiết bị** | Tên hiển thị trong Fleet Manager. Có thể sửa ở đây hoặc trong Fleet Manager. *Được quản lý bởi Fleet Manager* nghĩa là tên được đặt bên đó. |
| **Tên máy chủ**, **ID thiết bị** | Cách Fleet Manager nhận diện drone này. |
| **URL Manager** | Phiên bản Fleet Manager mà drone đã ghép nối. |
| **Kết nối lần cuối** | Lần cuối drone kết nối được tới Fleet Manager. |

Fleet Manager nhận từ drone: telemetry trực tiếp (vị trí, pin, GPS, trạng thái bay), trạng thái hệ thống UAVcast-Pro và điều khiển dịch vụ từ xa. Các đích trạm mặt đất mà Fleet Manager tạo qua ràng buộc luồng sẽ hiện trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) kèm biểu tượng đám mây.

Để đưa drone vào VPN của tổ chức sau này, dùng tab **Fleet Manager** trên trang [VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/).

## Hủy ghép nối

1. Vào **Quản lý → Quản lý đội bay**.
2. Chọn **Ngắt kết nối khỏi Fleet** rồi xác nhận.

Thao tác này xóa việc ghép nối và chứng chỉ của drone. Muốn dùng lại drone trong Fleet Manager, hãy ghép nối lại bằng mã mới. Cũng hãy gỡ drone khỏi đội bay trong Fleet Manager, để drone không còn hiện là ngoại tuyến.

## Khắc phục sự cố

| Triệu chứng | Kiểm tra |
| --- | --- |
| *Không tìm thấy giấy phép hợp lệ. Vui lòng kích hoạt giấy phép trước.* | Kích hoạt giấy phép trên **Ứng dụng**. Xem [Cấp phép và kích hoạt](https://docs.uavmatrix.com/vi/get-started/license-activation/). |
| Fleet Manager báo giấy phép không thuộc về thành viên của tổ chức | Giấy phép được mua bằng một email không phải thành viên. Thêm email đó trong Fleet Manager (xem [Giấy phép](https://docs.uavmatrix.com/vi/fleet-manager/licenses/)), hoặc mời tài khoản đó vào tổ chức. |
| Mã đã hết hạn | Chọn lại **Kết nối tới Fleet Manager**. |
| Đã ghép nối, nhưng trạng thái vẫn là **Mất kết nối** | Drone không kết nối được tới Fleet Manager qua TCP 8883. Một số mạng chặn cổng này. Hãy kiểm tra kết nối Internet và tường lửa của drone. |

Thêm trợ giúp: [Mã ghép cặp không hợp lệ](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/) và [Drone ngoại tuyến trong Fleet Manager](https://docs.uavmatrix.com/vi/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/vi/uavcast-pro/fleet-pairing/
