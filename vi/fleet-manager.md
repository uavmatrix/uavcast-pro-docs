# Fleet Manager

> UAVmatrix Fleet Manager theo dõi mọi drone UAVcast-Pro trên một bản đồ trực tiếp, với điều khiển từ xa, nhiệm vụ, kết nối tới trạm mặt đất và vai trò nhóm.

UAVmatrix Fleet Manager là ứng dụng web tại [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/), dùng để điều hành nhiều drone từ một nơi. Mỗi drone chạy UAVcast-Pro đều có thể ghép nối vào tổ chức của bạn. Sau đó, bạn thấy drone trên bản đồ trực tiếp, mở terminal của nó, gửi lệnh, tải nhiệm vụ lên và chuyển video cùng telemetry tới các trạm mặt đất mà phi công của bạn dùng.

![Bảng điều khiển Fleet Manager với thẻ thống kê, danh sách Trạng thái UAV và Hoạt động gần đây](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Bảng điều khiển: thẻ thống kê, danh sách Trạng thái UAV và Hoạt động gần đây từ nhiều thành viên trong nhóm.*

## Bạn có thể làm gì với ứng dụng này

[Thêm drone đầu tiênGhép nối drone UAVcast-Pro bằng mã 8 chữ số trong khoảng hai phút.](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/)[Theo dõi đội bay trực tiếpMọi drone trên một bản đồ, với vòng trạng thái, vệt bay 5 phút và chế độ theo dõi.](https://docs.uavmatrix.com/vi/fleet-manager/map/)[Điều khiển drone từ xaChế độ bay, arm và disarm, nhiệm vụ và hiệu chuẩn trước chuyến bay ngay trên trình duyệt.](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remote-control/)[Kết nối trạm mặt đấtBay từ MavCraft qua Direct link của drone, hoặc từ QGroundControl hoặc Mission Planner qua VPN riêng của bạn.](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/)[Mời nhóm của bạnVai trò Chủ sở hữu, Quản trị viên và Người xem cho từng tổ chức.](https://docs.uavmatrix.com/vi/fleet-manager/team/)[Lập kế hoạch nhiệm vụVẽ điểm đường bay, lưu nhiệm vụ cho tổ chức và tải lên bất kỳ drone nào.](https://docs.uavmatrix.com/vi/fleet-manager/missions/)

## Cách các phần kết hợp

Fleet Manager không bao giờ giao tiếp trực tiếp với bộ điều khiển bay. UAVcast-Pro trên máy tính đồng hành của drone làm việc đó, và giữ một kết nối mã hóa duy nhất tới Fleet Manager:

1. **Ghép nối.** UAVcast-Pro yêu cầu Fleet Manager cấp mã ghép nối. Bạn nhập mã vào Fleet Manager. Sau đó Fleet Manager cấp cho drone chứng chỉ máy khách riêng của nó.
2. **Kênh điều khiển.** Drone kết nối tới bộ môi giới MQTT của Fleet Manager qua TLS trên cổng **8883**, xác thực bằng chứng chỉ đó. Telemetry, heartbeat, lệnh, phiên terminal và truy cập từ xa tới giao diện web UAVcast-Pro đều đi qua kết nối này. Kết nối hoạt động qua NAT và mạng di động vì drone luôn chủ động kết nối ra ngoài.
3. **Phần mềm điều khiển mặt đất (tùy chọn).** Để bay drone từ phần mềm trên máy tính của bạn, MavCraft kết nối qua Direct link của drone, còn QGroundControl hoặc Mission Planner kết nối qua VPN riêng của drone. Fleet Manager không cần những thứ này để hiển thị và điều khiển drone. Xem [Kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/).

## Khái niệm

| Thuật ngữ | Ý nghĩa trong Fleet Manager |
| --- | --- |
| **Tổ chức** | Công ty hoặc nhóm của bạn. Drone, nhiệm vụ và thành viên thuộc về một tổ chức. Mỗi người dùng có thể sở hữu một tổ chức và là thành viên của bất kỳ số tổ chức nào khác. |
| **UAV** | Một drone (hoặc rover, thuyền hay phương tiện khác) chạy UAVcast-Pro, tại một thời điểm chỉ ghép nối với một tổ chức. Fleet Manager nhận diện nó bằng ID thiết bị do UAVcast-Pro tạo từ số serial CPU và đĩa khởi động của máy tính đồng hành, nên ID vẫn giữ nguyên qua các lần khởi động lại và khi đổi mạng. |
| **Ghép nối** | Liên kết một UAV với tổ chức bằng mã 8 chữ số mà UAVcast-Pro hiển thị. Mã có hiệu lực trong 5 phút. |
| **Trạm mặt đất (GCS)** | Laptop hoặc PC chạy MavCraft, QGroundControl, Mission Planner hoặc phần mềm tương tự, nhận video và telemetry của drone. Xem [Kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/). |
| **Connect ID** | Mã nhận diện Direct link của drone. Dán vào MavCraft để bay drone mà không cần VPN. |
| **Vai trò** | **Chủ sở hữu**, **Quản trị viên** hoặc **Người xem**, đặt cho từng tổ chức. Người xem chỉ được theo dõi; Quản trị viên và Chủ sở hữu có thể ghép nối, điều khiển và cấu hình. Xem [Vai trò và quyền hạn](https://docs.uavmatrix.com/vi/fleet-manager/team/roles-and-permissions/). |
| **Giấy phép và suất** | Mỗi UAV đã ghép nối cần một giấy phép UAVcast-Pro đang hoạt động, thuộc về một thành viên của tổ chức. Thành viên nhóm không chiếm suất. Xem [Giấy phép](https://docs.uavmatrix.com/vi/fleet-manager/licenses/). |
| **Trạng thái và cảnh báo** | Cảnh báo trực tuyến, ngoại tuyến, không có MAVLink và GPS trên bản đồ và danh sách đội bay, cùng thông báo hệ thống. Xem [Chỉ báo trạng thái và thông báo](https://docs.uavmatrix.com/vi/fleet-manager/alerts-and-status/). |

## Bạn cần gì

Fleet Manager được bao gồm trong giấy phép UAVcast-Pro của bạn: không có gói đăng ký riêng, không có suất thêm.

> Fleet Manager được cấp kèm giấy phép UAVcast-Pro. Mỗi drone bạn ghép nối cần một giấy phép.
>
> [Mua UAVcast-Pro](https://uavmatrix.com/vi/checkout) · [Xem gói và giá](https://uavmatrix.com/vi/products)

- Một tài khoản UAVmatrix (cùng tài khoản bạn dùng tại [uavmatrix.com](https://uavmatrix.com/) để mua giấy phép).
- Ít nhất một máy tính đồng hành đã cài UAVcast-Pro và đã kích hoạt giấy phép. Xem [Cài đặt](https://docs.uavmatrix.com/vi/get-started/installation/) và [Kích hoạt giấy phép](https://docs.uavmatrix.com/vi/get-started/license-activation/).
- Drone có internet với HTTPS đi ra (443) và TCP **8883** được mở.

## Bắt đầu tại đây

1. [Thiết lập tổ chức](https://docs.uavmatrix.com/vi/fleet-manager/set-up-organization/)
2. [Thêm drone đầu tiên](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/)
3. [Kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/)
4. [Mời nhóm của bạn](https://docs.uavmatrix.com/vi/fleet-manager/team/)

Source: https://docs.uavmatrix.com/vi/fleet-manager/
