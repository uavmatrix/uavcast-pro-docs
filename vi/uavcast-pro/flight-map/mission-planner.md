# Tab Lập kế hoạch nhiệm vụ

> Lập kế hoạch nhiệm vụ điểm đường bay trong tab Lập kế hoạch nhiệm vụ của UAVcast-Pro, đặt hệ quy chiếu độ cao và bán kính, lưu thành tệp .waypoints và tải lên bộ điều khiển bay ArduPilot.

Tab Lập kế hoạch nhiệm vụ cho phép bạn lập một nhiệm vụ điểm đường bay đơn giản trên trình duyệt và tải lên bộ điều khiển bay qua UAVcast-Pro, từ bất cứ đâu có thể truy cập giao diện web. Nhiệm vụ được lưu theo cùng định dạng `.waypoints` (QGC WPL 110) mà Mission Planner và QGroundControl dùng, nên bạn có thể chuyển qua lại giữa các công cụ. Mở **Bản đồ bay → Lập kế hoạch nhiệm vụ**.

![Tab Lập kế hoạch nhiệm vụ với bản đồ vệ tinh, bảng điểm đường bay còn trống và các nút Lưu, Mở, Tải lên, Đọc và Xóa](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Bản đồ bay → Lập kế hoạch nhiệm vụ trước khi thêm điểm nào. Nhấn lên bản đồ để thêm một điểm.*

## Lập nhiệm vụ

1. Nhấn lên bản đồ tại vị trí điểm đường bay đầu tiên. Lần đầu tiên, **Đặt giá trị mặc định** sẽ hỏi **Độ cao mặc định (mét)**, **Bán kính điểm đường bay (mét)** và **Hệ quy chiếu độ cao**. Chọn **Tiếp tục**.
2. Tiếp tục nhấn để thêm điểm đường bay. Kéo một điểm đánh dấu để di chuyển nó.
3. Chỉnh từng điểm trong bảng: **Độ cao (m)**, **Hệ** và **Bán kính (m)**. Xóa một điểm ở cột **Hành động**.
4. Kiểm tra **Điểm đường bay** và **Khoảng cách** để xem tổng quãng đường.

| Mặc định | Giá trị | Lựa chọn |
| --- | --- | --- |
| **Độ cao mặc định (mét)** | `100` | bất kỳ |
| **Bán kính điểm đường bay (mét)** | `30` | bất kỳ |
| **Hệ quy chiếu độ cao** | **Tương đối** | **Tương đối** (so với home), **Tuyệt đối** (so với mực nước biển trung bình), **Địa hình** (so với mặt đất, cần dữ liệu địa hình trên bộ điều khiển bay) |

Trong bảng, các hệ được rút gọn thành **Tương đối**, **Tuyệt đối** và **Địa hình**. Điểm đường bay được gửi dưới dạng `MAV_CMD_NAV_WAYPOINT`.

## Tải lên bộ điều khiển bay

1. Trong **Bộ điều khiển bay**, chọn **Tải lên**.
2. Xác nhận **Tải nhiệm vụ lên**. Hộp thoại cảnh báo rằng thao tác này sẽ thay thế nhiệm vụ đang có trên bộ điều khiển bay.
3. Bạn sẽ thấy *Đã tải nhiệm vụ lên bộ điều khiển bay*.

- **Đọc** tải nhiệm vụ đang có trên bộ điều khiển bay vào trình lập kế hoạch.
- **Xóa** bỏ các điểm đường bay khỏi trình lập kế hoạch.

Để bay nhiệm vụ, dùng **Bắt đầu** trong tab **Thao tác** của Bản đồ bay, hoặc chuyển sang AUTO từ tay cầm RC hoặc trạm mặt đất của bạn.

## Lưu và mở tệp

Trong **Tệp**:

- **Lưu** tải nhiệm vụ về dưới dạng `mission.waypoints`.
- **Mở** mở một tệp `.waypoints` hoặc `.txt` theo định dạng QGC WPL, ví dụ tệp đã lưu từ Mission Planner.

## Giới hạn

Trình lập kế hoạch này chỉ xử lý các điểm đường bay thông thường. **Mở** giữ lại vị trí, độ cao, hệ và bán kính của từng dòng, nhưng biến mọi dòng thành điểm đường bay thông thường: các lệnh cất cánh, hạ cánh, bay vòng và lệnh DO (kích hoạt camera, servo) không được giữ lại, và một lệnh không có vị trí sẽ thành điểm đường bay tại 0, 0. Với lệnh cất cánh và hạ cánh, lệnh DO, lưới khảo sát, hàng rào địa lý và điểm tập kết, hãy lập kế hoạch và tải lên trực tiếp từ Mission Planner hoặc QGroundControl.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/mission-planner/
