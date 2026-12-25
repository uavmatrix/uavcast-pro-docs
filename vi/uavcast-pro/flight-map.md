# Bản đồ bay

> Theo dõi drone trực tiếp trên Bản đồ bay của UAVcast-Pro với HUD buồng lái, cửa sổ video, arm/disarm, chế độ bay, RTL, loiter, GCS failsafe và thông báo từ bộ điều khiển bay.

Bản đồ bay là trạm mặt đất chạy trên trình duyệt, được tích hợp sẵn trong UAVcast-Pro. Bản đồ hiển thị drone cùng vệt đường bay, nhiệm vụ đang chạy và vị trí home, một HUD buồng lái, video trực tiếp và các thông báo của bộ điều khiển bay. Bạn có thể arm và disarm, đổi chế độ bay, bắt đầu nhiệm vụ và kích hoạt RTL hoặc loiter, tất cả đều qua hộp thoại xác nhận. Mở **Bản đồ bay → Chế độ xem bản đồ**.

Trang này dùng để giám sát và gửi lệnh đơn giản từ bất kỳ điện thoại, máy tính bảng hay laptop nào. Với việc lập kế hoạch nhiệm vụ đầy đủ và chỉnh tham số, hãy tiếp tục dùng Mission Planner hoặc QGroundControl song song với nó.

![Bản đồ bay với bản đồ, HUD buồng lái bên phải và tab Trạng thái gồm các thẻ KẾT NỐI, Pin, Bộ điều khiển bay, Telemetry, GPS và tư thế](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Bản đồ bay → Chế độ xem bản đồ trên một thiết bị thử nghiệm không có khóa GPS, nên bản đồ không hiển thị vị trí drone.*

## Bố cục

- **Bản đồ** (bên trái): drone với hướng bay, vệt đường bay, điểm home và nhiệm vụ. **Vệ tinh** hiển thị số vệ tinh; **Tự động di chuyển bản đồ** giữ drone ở giữa. Đổi lớp bản đồ bằng nút lớp (**Bản đồ đường phố**, **Vệ tinh** và các lớp khác). Nếu drone chưa có định vị, bạn sẽ thấy **Không có khóa GPS**: *Cần ít nhất 4 vệ tinh*.
- **Thanh trên cùng**: các nút **Ghi hình** (**Telemetry**, **CAM 1**, **CAM 2**), dung lượng ghi còn trống, tốc độ cập nhật telemetry (**1 Hz** đến **10 Hz**), tốc độ dữ liệu hiện tại, và nút mở bản đồ trong cửa sổ riêng.
- **Buồng lái** (bên phải): HUD tư thế với thang tốc độ và thang độ cao, chế độ bay hiện tại, trạng thái arm, điện áp pin và thông báo kiểm tra trước khi arm gần nhất.
- **Tab bên**: **Trạng thái**, **Đồng hồ đo**, **Thao tác**, **Thông báo** và **Bản ghi**. Kéo mép bảng để đổi kích thước; nhấp đúp vào tay cầm để đặt lại.
- **Cửa sổ video**: một cửa sổ cho mỗi luồng camera đang chạy. Bạn có thể kéo, phóng to, thu nhỏ hoặc ẩn chúng; cửa sổ bị ẩn sẽ nằm dưới dạng tab ở cuối bản đồ.

Thanh trên cùng của mọi trang cũng hiển thị **Đã kết nối FC**, **Đã arm**/**Đã disarm**, loại phương tiện, chế độ bay, và **Đã bật failsafe GCS** hoặc **Đã tắt failsafe GCS**.

## Arm và disarm

1. Mở tab **Thao tác**, hoặc dùng nút arm bên dưới buồng lái.
2. Chọn **Arm**. Hộp thoại cảnh báo *Cánh quạt có thể bắt đầu quay. Hãy chắc chắn không có ai ở gần drone và khu vực xung quanh drone đã trống.*
3. Xác nhận bằng **Arm**.

Bộ điều khiển bay vẫn tự quyết định dựa trên kiểm tra trước khi arm của nó. Nếu nó từ chối, bạn sẽ thấy *Drone đã từ chối arm. Hãy kiểm tra thông báo PreArm trên màn hình.* Lý do hiển thị dưới buồng lái và trong **Thông báo**.

**Disarm** dừng động cơ ngay lập tức. Bộ điều khiển bay sẽ từ chối lệnh này khi drone đang bay.

## Đổi chế độ bay

Chọn một chế độ từ điều khiển chế độ bay. Danh sách khớp với loại phương tiện (Copter, Plane, Rover, Sub) và được nhóm thành **Chế độ an toàn** (giữ vị trí và ổn định), **Dẫn đường** (chế độ tự hành) và **Nâng cao** (chế độ thủ công và khẩn cấp). Các chế độ có rủi ro cao hơn được đánh dấu bằng biểu tượng cảnh báo và yêu cầu xác nhận trước khi lệnh được gửi đi.

## Tab Thao tác

| Nhóm | Nút | Điều gì xảy ra |
| --- | --- | --- |
| **Nhiệm vụ** | **Đọc**, **Ẩn**, **Bắt đầu**, **Xóa** | **Đọc** tải nhiệm vụ từ bộ điều khiển bay lên bản đồ. **Bắt đầu** khởi chạy nhiệm vụ (có xác nhận). **Xóa** xóa nhiệm vụ khỏi bộ điều khiển bay và chờ xác nhận từ bộ điều khiển. |
| **Chế độ** | **Bay vòng VH**, **RTL** | Đổi chế độ nhanh. |
| **Trước khi bay** | **Hiệu chuẩn trước khi bay**, **Tải nhiệm vụ**, **Xóa nhiệm vụ** | Hiệu chuẩn chạy quy trình hiệu chuẩn mặt đất của bộ điều khiển bay (gyro, baro). Chỉ thực hiện khi drone đang ở trên mặt đất. |
| **Lệnh khẩn cấp** | **Quay về điểm cất cánh**, **Bay vòng vô hạn** | Có xác nhận trước khi thực hiện. Quay về điểm cất cánh sẽ về đó, rồi hạ cánh hoặc bay vòng tùy theo cài đặt của bộ điều khiển bay. Bay vòng vô hạn sẽ bay vòng quanh vị trí hiện tại. |
| **Failsafe** | Công tắc **Failsafe GCS** | Ghi `FS_GCS_ENABLE` (Copter) và `FS_GCS_ENABL` (Plane) lên bộ điều khiển bay. |

> **Bật failsafe GCS khi bay qua mạng di động**
>
> Failsafe GCS được kích hoạt khi bộ điều khiển bay ngừng nhận heartbeat MAVLink từ trạm mặt đất. Qua 4G/LTE, kết nối có thể bị rớt bất cứ lúc nào. Hãy cấu hình failsafe sẽ làm gì (hành động của `FS_GCS_ENABLE`, `FS_GCS_TIMEOUT`) trong trạm mặt đất của bạn trước khi dựa vào nó.

Người dùng chỉ đọc vẫn thấy tab **Thao tác** nhưng không dùng được (*Người dùng chỉ đọc không thể điều khiển drone*).

## Thông báo

**Thông báo** liệt kê mọi thông điệp văn bản từ bộ điều khiển bay. **Cảnh báo đang hoạt động** hiển thị các sự cố hiện tại (ví dụ lỗi kiểm tra trước khi arm) tách riêng khỏi **Nhật ký thông báo**. Bật **Chỉ sự cố** để ẩn thông báo thường quy, và chọn **Xóa nhật ký** để bắt đầu lại từ đầu. Tab hiển thị một huy hiệu với số cảnh báo đang hoạt động.

## Tab Trạng thái và Đồng hồ đo

- **Trạng thái**: các thẻ **KẾT NỐI** (mất gói tin, đã kết nối), **BỘ ĐIỀU KHIỂN BAY** (đã arm, chế độ, phương tiện), tốc độ dữ liệu telemetry, vị trí, **GPS** (khóa, vệ tinh, **ĐỘ CAO (AGL)**, **ĐỘ CAO (AMSL)**) và **PIN**.
- **Đồng hồ đo**: các đồng hồ tròn hiển thị cùng dữ liệu.

AGL là độ cao so với điểm cất cánh; AMSL là độ cao so với mực nước biển trung bình.

## Cài đặt bản đồ

| Cài đặt | Tác dụng |
| --- | --- |
| **Tự động di chuyển bản đồ** | Giữ drone ở giữa bản đồ. |
| **Hiển thị hướng phương tiện** | Vẽ một đường hướng từ drone. |
| **Độ dài vệt** | Số điểm được giữ trên vệt đường bay. |
| **Màu vệt** | Màu của vệt. **Xóa vệt đường bay** sẽ xóa vệt. |
| **Hiển thị khoảng cách từ home** | Hiển thị khoảng cách tới điểm home. |
| **Khôi phục mặc định** | Khôi phục mọi cài đặt bản đồ. |

## Cửa sổ tách rời

- **Cửa sổ bản đồ bay**: nút ở bên phải thanh trên cùng mở riêng bản đồ trong một cửa sổ mới (`/flightmapwindow`), có kích thước phù hợp cho màn hình thứ hai.
- **Cửa sổ HUD**: từ buồng lái, mở HUD trong cửa sổ riêng (`/hud`).

![HUD buồng lái với chỉ báo tư thế, thang tốc độ và thang độ cao, hướng và chế độ bay](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*HUD buồng lái tại /hud. Chân trời bị lật ngược vì bộ điều khiển bay của thiết bị thử nghiệm này được lắp úp.*

## Tốc độ cập nhật telemetry

Bộ chọn tốc độ trên thanh trên cùng (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) đặt tần suất UAVcast-Pro đẩy telemetry tới trình duyệt. Nó không thay đổi dữ liệu mà các trạm mặt đất nhận được. Hãy chọn tốc độ thấp khi kết nối tới giao diện web đang chậm.

## Liên quan

- [Tab Lập kế hoạch nhiệm vụ](https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/mission-planner/)
- [Radio (kênh RC)](https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/radio/)
- [Kiểm tra MAVLink](https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/inspector/)
- [Phân tích chuyến bay](https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/flight-analytics/)
- [Bản ghi và xem lại chuyến bay](https://docs.uavmatrix.com/vi/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/
