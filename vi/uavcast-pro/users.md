# Người dùng và quyền truy cập

> Bảo mật giao diện web UAVcast-Pro bằng đăng nhập quản trị viên, thêm người dùng chỉ đọc chỉ xem được telemetry và video nhưng không điều khiển drone, và đổi hoặc đặt lại mật khẩu.

Khi mới cài đặt, UAVcast-Pro không có người dùng và không có đăng nhập: bất kỳ ai mở được giao diện web đều có toàn quyền quản trị. Hãy thêm một người dùng quản trị để bật đăng nhập. Sau đó, bạn có thể thêm người dùng **Chỉ đọc** cho người quan sát, khách hàng hoặc người vận hành tải trọng, những người cần xem mọi thứ nhưng không được thay đổi gì. Mở **Quản lý → Người dùng**.

![Trang Người dùng với hộp thoại Thêm người dùng mới đang mở, có các trường tên người dùng, mật khẩu, xác nhận mật khẩu và vai trò](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Quản lý → Người dùng với hộp thoại Thêm người dùng mới đang mở.*

## Bật đăng nhập

1. Vào **Người dùng** và chọn **Thêm người dùng**.
2. Nhập **Tên người dùng** (ít nhất 3 ký tự), **Mật khẩu** (ít nhất 6 ký tự) và **Xác nhận mật khẩu**.
3. Chọn **Tạo người dùng**. Người dùng đầu tiên luôn là **Quản trị viên** (*Người dùng đầu tiên phải là quản trị viên*).

Từ đó, mọi người truy cập đều thấy trang đăng nhập. Một phiên đăng nhập kéo dài 7 ngày trên trình duyệt đó, hoặc cho đến khi bạn chọn **Đăng xuất** trong menu người dùng ở cuối thanh bên.

> **Giao diện web dùng HTTP thường**
>
> Thông tin đăng nhập và cài đặt được truyền không mã hóa. Điều này chấp nhận được trong mạng LAN riêng của bạn hoặc trong [VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/), nhưng tuyệt đối không mở cổng giao diện web ra Internet.

## Vai trò

| Có thể… | **Quản trị viên** | **Chỉ đọc** |
| --- | --- | --- |
| Xem các trang Bảng điều khiển, Luồng dữ liệu, Bộ điều khiển bay, Bản đồ bay, Trạm mặt đất và Camera | Có | Có |
| Xem video và telemetry trực tiếp, xem bảng điều khiển và bản ghi hình | Có | Có |
| Thay đổi bất kỳ cài đặt nào | Có | Không |
| Arm, disarm, đổi chế độ, bắt đầu hoặc xóa nhiệm vụ | Có | Không |
| Bắt đầu hoặc dừng ghi hình | Có | Không |
| Mở Modem, VPN, DNS động, Mạng, Quản lý đội bay, Người dùng và Ứng dụng | Có | Không (ẩn) |

Bạn không thể tạo người dùng **Chỉ đọc** khi chưa có quản trị viên (*Hãy tạo tài khoản quản trị viên trước khi thêm người dùng chỉ đọc*).

Người dùng web chỉ đọc khác với công tắc **Chỉ đọc** trên một đích trạm mặt đất, công tắc này chặn lệnh từ chương trình trạm mặt đất. Xem [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/).

## Đổi mật khẩu

Chọn **Đổi mật khẩu**, nhập **Mật khẩu hiện tại** và **Mật khẩu mới** hai lần, rồi chọn **Cập nhật mật khẩu**. Mật khẩu được lưu dưới dạng băm bcrypt.

## Xóa người dùng

Chọn **Xóa** ở dòng của người dùng rồi xác nhận.

- Bạn không thể xóa tài khoản của chính mình khi còn người dùng khác.
- Xóa người dùng **cuối cùng** sẽ tắt đăng nhập: *Sau khi xóa, ứng dụng sẽ mở mà không cần xác thực cho đến khi tạo người dùng mới.*

## Quên mật khẩu quản trị viên

Không có liên kết đặt lại, vì drone không có email và việc khôi phục mật khẩu không tự thực hiện được.

- Nếu quản trị viên khác vẫn đăng nhập được, người đó có thể xóa người dùng của bạn trong **Người dùng** rồi tạo lại.
- Nếu không có ai có vai trò quản trị viên đăng nhập được, hãy liên hệ bộ phận hỗ trợ tại **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Kèm theo khóa giấy phép của bạn (hoặc email bạn đã dùng để mua), tên máy chủ hoặc tên thiết bị như hiện trong **Ứng dụng → Quản lý giấy phép → Thiết bị đã kích hoạt**, phiên bản UAVcast-Pro, và việc bạn có truy cập được thiết bị qua SSH hay không.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/users/
