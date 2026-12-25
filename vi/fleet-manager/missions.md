# Nhiệm vụ

> Vẽ nhiệm vụ điểm đường bay trên bản đồ, chọn lệnh MAVLink và hệ quy chiếu độ cao, lưu nhiệm vụ cho cả tổ chức và tải lên bất kỳ drone trực tuyến nào.

**Nhiệm vụ** (thanh bên **Quản lý đội bay → Nhiệm vụ**) là trình lập kế hoạch điểm đường bay chạy trên trình duyệt. Nhiệm vụ được lưu cho cả tổ chức, nên bất kỳ ai trong nhóm cũng có thể tải một nhiệm vụ, và Chủ sở hữu hoặc Quản trị viên có thể tải nó lên bất kỳ drone trực tuyến nào.

![Trình lập nhiệm vụ với mẫu quét khu vực có các điểm đường bay trên bản đồ vệ tinh](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Trình lập nhiệm vụ ở kiểu Vệ tinh với lưới quét 18 điểm đường bay, Takeoff và Return to Launch, tiêu đề hiển thị 18 điểm đường bay và tổng quãng đường.*

Người xem có thể mở và xem các nhiệm vụ đã lưu. Lưu, tải lên và xóa cần vai trò Chủ sở hữu hoặc Quản trị viên.

## Lập kế hoạch nhiệm vụ

1. Chọn **Tạo mới** (hoặc **Nhiệm vụ → Nhiệm vụ mới**).
2. Nhấn vào bản đồ để thêm điểm đường bay. Kéo một điểm để di chuyển nó. Trong lúc đặt điểm, **WP tiếp** hiển thị khoảng cách từ điểm trước (**Trước:**) và từ home (**Home:**).
3. Mở ngăn điểm đường bay (**n điểm đường bay**) để sửa từng dòng: **Lệnh**, **Tham số**, **Độ cao**, **Hệ quy chiếu** và **Bán kính**. Kéo các dòng để sắp xếp lại. Dòng **H** là home.
4. Đặt phần **Mặc định** cho điểm đường bay mới ở đầu ngăn: **Độ cao** (mặc định 50 m) và **Bán kính WP** (mặc định 30 m).

![Ngăn điểm đường bay với các cột lệnh, tham số, tọa độ, độ cao, hệ quy chiếu, bán kính và khoảng cách](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Ngăn điểm đường bay gồm Takeoff, nhiều dòng Waypoint, một Change Speed và một Return to Launch, với Hệ quy chiếu đặt là Tương đối.*

### Hệ quy chiếu độ cao

| Hệ quy chiếu | Độ cao được đo từ |
| --- | --- |
| **Tương đối** (mặc định) | Vị trí home |
| **Tuyệt đối** | Mực nước biển trung bình |
| **Địa hình** | Mặt đất bên dưới điểm đường bay (cần dữ liệu địa hình trên bộ điều khiển bay) |

### Lệnh

Bộ chọn **Lệnh** có ô tìm kiếm và liệt kê các lệnh nhiệm vụ MAVLink mà ArduPilot hiểu, được nhóm như sau:

- **Dẫn đường:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay và nhiều lệnh khác.
- **Điều kiện:** Delay, Change Alt, Distance, Yaw.
- **Lệnh DO:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition và các lệnh khác.

Lệnh có tham số (ví dụ thời gian trễ, số vòng loiter, tốc độ hoặc PWM của servo) sẽ có ô chỉnh sửa trong **Tham số**.

Giới hạn: độ cao từ 0 đến 10,000 m, bán kính từ 1 đến 1,000 m, và ít nhất một điểm đường bay.

## Lưu

Chọn **Lưu**, nhập **Tên** (tối đa 100 ký tự) và **Mô tả** nếu muốn, rồi xác nhận **Lưu nhiệm vụ**. Phần đầu trang hiển thị **Chưa lưu** khi có thay đổi; **Cập nhật nhiệm vụ** sẽ lưu các thay đổi đó. Mở nhiệm vụ đã lưu từ **Nhiệm vụ → Nhiệm vụ đã lưu**.

## Tải lên drone

1. Lưu nhiệm vụ. Nhiệm vụ chưa lưu không thể tải lên (**Nhiệm vụ chưa được lưu**).
2. Chọn **Tải lên drone**, chọn UAV trong **Chọn UAV** rồi xác nhận.
3. Chờ xác nhận. Nếu drone không phản hồi, quá trình tải lên sẽ hết thời gian sau 30 giây.

![Hộp thoại Tải nhiệm vụ lên drone với danh sách UAV trực tuyến](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Hộp thoại Tải nhiệm vụ lên drone với các UAV trực tuyến để chọn.*

Để bay nhiệm vụ này, chọn nhiệm vụ trong [bảng điều khiển drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remote-control/#mission) của drone rồi chọn **Bắt đầu**. Nếu nhiệm vụ trên drone khác với nhiệm vụ bạn đã chọn, bảng điều khiển sẽ đề nghị **Tải lên & bắt đầu**.

## Đọc nhiệm vụ từ drone

Trong **Nhiệm vụ → Đọc từ drone**, chọn một drone trực tuyến. Nhiệm vụ hiện tại của drone sẽ được tải vào trình lập kế hoạch dưới dạng **Nhiệm vụ từ *name***. Hãy lưu lại để giữ một bản sao, ví dụ trước khi bạn ghi đè lên nó.

> **Kiểm tra nhiệm vụ trong trạm mặt đất trước khi bay**
>
> Fleet Manager tải lên đúng những gì bạn đã lập kế hoạch. Trước khi bay tự động, hãy kiểm tra nhiệm vụ và failsafe của phương tiện trong QGroundControl hoặc Mission Planner, như bạn vẫn làm với bất kỳ công cụ lập kế hoạch nào khác.

Source: https://docs.uavmatrix.com/vi/fleet-manager/missions/
