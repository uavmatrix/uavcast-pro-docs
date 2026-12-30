# Điều khiển từ xa

> Đổi chế độ bay, arm hoặc disarm, chạy nhiệm vụ và bắt đầu hiệu chuẩn trước bay từ bảng điều khiển UAV của Fleet Manager, có kiểm tra an toàn.

**Bảng điều khiển UAV** gửi lệnh tới bộ điều khiển bay qua UAVcast-Pro, dùng kết nối mã hóa của Fleet Manager. Bảng này hoạt động qua mọi kết nối internet mà drone có, kể cả 4G, và không cần VPN.

Mở bảng bằng nút **Vận hành** trên thẻ [Fleet](https://docs.uavmatrix.com/vi/fleet-manager/fleet/), hoặc nút **Điều khiển** trong cửa sổ bật lên của drone trên [Bản đồ đội bay](https://docs.uavmatrix.com/vi/fleet-manager/map/). Trên bản đồ, bảng này còn có các tab **Terminal** và **Nhật ký**.

![Bảng điều khiển UAV với các cột Chế độ bay, Nhiệm vụ và Thao tác cho một quadcopter đã arm](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Bảng điều khiển UAV cho một quadcopter đã arm ở LOITER: Chế độ bay với các nút RTL, Circle và Loiter, Nhiệm vụ với một khảo sát 18 điểm đường bay được chọn, và Thao tác với Arm và Disarm.*

Chỉ **Owner** và **Admin** mới gửi được lệnh. Xem [Vai trò và quyền hạn](https://docs.uavmatrix.com/vi/fleet-manager/team/roles-and-permissions/).

> **Lệnh từ xa tác động lên phương tiện bay thật**
>
> Lệnh từ Fleet Manager tác động lên phương tiện bay y như khi trạm mặt đất gửi lệnh. Luôn để một phi công dùng trạm mặt đất hoặc tay điều khiển RC nắm quyền kiểm soát mỗi chuyến bay, tuân thủ quy định địa phương về bay từ xa và BVLOS, và chỉ coi Fleet Manager là công cụ giám sát và điều phối, không phải đường liên kết duy nhất của bạn.

## Đầu trang

Đầu trang hiển thị trạng thái drone, nhãn **ĐÃ ARM** và **FAILSAFE**, nhãn **Failsafe GCS**, bộ chọn màu bản đồ (**Đổi màu trên bản đồ**, kèm **Đặt lại tự động**) và liên kết **Chi tiết** tới [trang UAV](https://docs.uavmatrix.com/vi/fleet-manager/fleet/uav-details/).

Nếu failsafe GCS của bộ điều khiển bay đang tắt, bảng sẽ cảnh báo: **Chưa bật Failsafe GCS. Nếu không có Failsafe GCS, phương tiện sẽ không quay về điểm cất cánh khi mất kết nối với trạm mặt đất.** Hãy cài đặt failsafe trong phần mềm trạm mặt đất của bạn (tham số ArduPilot `FS_GCS_ENABLE`) trước khi bay ngoài tầm nhìn trực tiếp.

## Chế độ bay

Chọn một chế độ trong danh sách thả xuống, hoặc dùng các nút nhanh **RTL**, **Circle** và **Loiter** (**Hold** trên rover). Mỗi lần đổi chế độ đều yêu cầu xác nhận, và chế độ càng nguy hiểm thì bước kiểm tra càng chặt:

| Cách xác nhận | Chế độ |
| --- | --- |
| Đơn giản: **Đổi sang *MODE*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Xác nhận kèm mô tả chế độ đó làm gì | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Nhập tên chế độ để xác nhận | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Hộp thoại xác nhận đổi chế độ yêu cầu nhập LAND để xác nhận](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Xác nhận cho LAND, chế độ phải nhập tên để xác nhận.*

Danh sách chế độ là của ArduPilot (Copter, Plane, Rover và Sub). Với bộ điều khiển bay PX4, hãy đổi chế độ bằng trạm mặt đất.

## Nhiệm vụ

Chạy các [nhiệm vụ](https://docs.uavmatrix.com/vi/fleet-manager/missions/) đã lưu trong tổ chức của bạn:

- **Chọn nhiệm vụ** chọn một nhiệm vụ đã lưu. Bộ đếm hiển thị điểm đường bay hiện tại trên tổng số, ví dụ `3/18`, hoặc **Không có**.
- **Bắt đầu** trước tiên đọc nhiệm vụ trên drone và so với nhiệm vụ bạn đã chọn. Nếu khác nhau, **Nhiệm vụ chưa được nạp lên drone** sẽ đưa ra **Tải lên & bắt đầu**.
- **Dừng**, **Đọc** (lấy nhiệm vụ từ drone) và **Xóa**.

Mỗi thao tác đều yêu cầu xác nhận.

## Thao tác

- **Arm** và **Disarm**. Hộp thoại arm ghi **Thao tác này sẽ arm UAV. Đảm bảo mọi người đã tránh xa cánh quạt trước khi arm.** Chỉ đánh dấu **Buộc arm (bỏ qua kiểm tra trước khi arm)** khi thử trên bàn: lúc này các kiểm tra ngăn việc cất cánh không an toàn sẽ bị bỏ qua.
- **Chọn thao tác... → Hiệu chuẩn trước bay** hiệu chuẩn con quay hồi chuyển và cân bằng gia tốc kế. Giữ phương tiện hoàn toàn đứng yên trên mặt phẳng ngang, rồi chọn **Bắt đầu hiệu chuẩn**.

![Hộp thoại xác nhận arm với cảnh báo cánh quạt và ô Buộc arm](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Hộp thoại Arm với cảnh báo cánh quạt, và ô Buộc arm (bỏ qua kiểm tra trước khi arm) chưa được đánh dấu.*

Arm, disarm và hiệu chuẩn trước bay cần UAVcast-Pro **6.3.0_rc13** trở lên trên drone. Với phiên bản cũ hơn, bảng sẽ hiển thị **Cần nâng cấp UAVcast**. Xem [Cập nhật](https://docs.uavmatrix.com/vi/get-started/updating/).

## Khi lệnh không thực hiện được

- Drone phải trực tuyến. Lệnh gửi tới drone ngoại tuyến sẽ thất bại.
- Fleet Manager chờ drone xác nhận từng lệnh. Nếu bộ điều khiển bay từ chối, ví dụ arm khi kiểm tra trước khi arm không đạt, lỗi sẽ hiện trên bảng và trong thông báo trạng thái của drone.
- Thông báo từ bộ điều khiển bay (lỗi kiểm tra trước khi arm, thay đổi chế độ) hiện trong cửa sổ bật lên của drone trên bản đồ và trong tab [Nhật ký](https://docs.uavmatrix.com/vi/fleet-manager/fleet/uav-details/#logs).

Với màn hình cỡ điện thoại, xem [Chế độ xem gọn](https://docs.uavmatrix.com/vi/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/vi/fleet-manager/fleet/remote-control/
