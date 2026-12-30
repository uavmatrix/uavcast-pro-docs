# Bảo mật và quyền riêng tư

> Cách Fleet Manager bảo vệ drone bằng chứng chỉ TLS riêng cho từng drone, áp dụng vai trò theo từng tổ chức và lưu trữ dữ liệu.

Trang này dành cho những người phải phê duyệt Fleet Manager: cán bộ an ninh, quản lý CNTT và quản lý vận hành.

## Kết nối của drone

- **Chứng chỉ máy khách riêng cho từng drone.** Khi ghép nối, Fleet Manager cấp cho mỗi drone một chứng chỉ TLS máy khách riêng. Drone dùng chứng chỉ này để kết nối tới bộ môi giới MQTT của Fleet Manager trên cổng **8883**, đây là cổng công khai duy nhất của bộ môi giới. Không có mật khẩu dùng chung.
- **Mỗi drone chỉ dùng được các topic của riêng nó.** Danh tính trong chứng chỉ là ID thiết bị của drone, và bộ môi giới chỉ cho phép drone phát và đăng ký trong các topic của chính nó. Một drone bị xâm nhập không thể đọc hoặc điều khiển drone khác.
- **Chỉ kết nối đi ra.** Drone kết nối ra ngoài tới Fleet Manager. Bạn không cần mở cổng đi vào trên drone hoặc mạng của nó.
- **Khoảng thời gian ghép nối ngắn.** Mã ghép nối gồm 8 chữ số ngẫu nhiên, có hiệu lực 5 phút và chỉ dùng được một lần. Số lần kiểm tra mã bị giới hạn tốc độ (10 lần kiểm tra và 5 lần ghép nối mỗi người dùng trong một phút). Chứng chỉ của drone chỉ được cấp cho tới khi drone kết nối lần đầu, và không bao giờ muộn hơn 15 phút sau khi mã hết hạn.
- **Nâng cấp chứng chỉ.** Khi Fleet Manager siết chặt cơ chế chứng chỉ, các drone cũ hơn sẽ được đánh dấu **Cần ghép nối lại** thay vì được tin cậy một cách âm thầm.

## Kết nối tới drone từ trạm mặt đất

- Fleet Manager không còn chạy VPN riêng. Trạm mặt đất kết nối tới drone qua Direct link của drone hoặc VPN riêng của drone. Xem [Kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/).
- Direct link được phê duyệt cho từng drone ngay trên chính drone, trong UAVcast-Pro, nên trạm mặt đất của một tổ chức không bao giờ kết nối được tới drone của tổ chức khác.

## Kiểm soát truy cập

- Đăng nhập thực hiện qua tài khoản UAVmatrix của bạn. Fleet Manager không lưu mật khẩu.
- Ba vai trò cho mỗi tổ chức (Chủ sở hữu, Quản trị viên, Người xem), được áp dụng trên máy chủ cho mọi thao tác. Xem [Vai trò và quyền hạn](https://docs.uavmatrix.com/vi/fleet-manager/team/roles-and-permissions/).
- Terminal SSH và truy cập từ xa tới UAVcast-Pro chỉ dành cho Chủ sở hữu và Quản trị viên.
- Liên kết mời được mã hóa, chỉ dùng được một lần và hết hạn sau 7 ngày.
- UAVmatrix có thể đình chỉ tài khoản hoặc tổ chức vi phạm điều khoản. Người dùng bị đình chỉ sẽ thấy **Tài khoản bị đình chỉ** hoặc **Tổ chức bị đình chỉ** cùng lý do và thông tin liên hệ hỗ trợ.

## Dữ liệu Fleet Manager lưu trữ

| Dữ liệu | Thời gian lưu |
| --- | --- |
| Telemetry (vị trí, độ cao, tốc độ, hướng mũi, pin, chế độ, trạng thái đã arm, GPS, trạng thái dịch vụ), mỗi giây một lần | Theo cài đặt lưu trữ của tổ chức: từ 7 ngày đến 1 năm (mặc định 1 năm). Được nén sau 7 ngày. Bị xóa khi drone bị gỡ bỏ. |
| Tên chuyến bay đã lưu và khoảng thời gian | Cho đến khi bị xóa, hoặc khi drone bị gỡ bỏ |
| Lệnh đã gửi tới drone, kèm người gửi | Cho đến khi drone bị gỡ bỏ |
| Nhật ký hoạt động (ai đã ghép nối, gỡ bỏ, mời, thay đổi vai trò) | Vẫn được giữ khi drone hoặc thành viên bị gỡ bỏ |
| Nhiệm vụ | Cho đến khi bị xóa, hoặc khi tổ chức bị xóa |
| Phiếu hỗ trợ và ảnh chụp màn hình | Được giữ để hỗ trợ |

Fleet Manager không lưu video. Video và MAVLink tới trạm mặt đất truyền trực tiếp giữa các thiết bị của bạn, qua Direct link của drone hoặc VPN riêng của bạn, và Fleet Manager không ghi lại chúng.

Terminal và proxy từ xa tới UAVcast-Pro đi qua kết nối mã hóa của Fleet Manager tới drone; nội dung của chúng không được lưu.

## Bên thứ ba

- **Bản đồ:** các ô bản đồ lấy từ Esri; lớp vùng trời lấy từ OpenAIP thông qua Fleet Manager.
- **FleetBot:** tin nhắn trò chuyện được gửi tới Anthropic để tạo câu trả lời. Không có dữ liệu nào khác từ tổ chức của bạn được gửi đi. Xem [Hỗ trợ và FleetBot](https://docs.uavmatrix.com/vi/fleet-manager/support/#ask-fleetbot).
- **Phân tích sản phẩm và báo lỗi:** Fleet Manager dùng PostHog để phân tích cách sử dụng, ví dụ trang nào được mở và nút nào được dùng, cũng như để báo lỗi ứng dụng.

Source: https://docs.uavmatrix.com/vi/fleet-manager/security/
