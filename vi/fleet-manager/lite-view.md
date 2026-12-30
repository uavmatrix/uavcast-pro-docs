# Chế độ xem gọn

> Chế độ xem gọn là màn hình điều khiển Fleet Manager cỡ điện thoại: danh sách đội bay, pin, GPS và độ cao trực tiếp, chế độ bay, bắt đầu, tạm dừng và RTL nhiệm vụ.

**Chế độ xem gọn** (Lite Control) là phiên bản Fleet Manager dành cho điện thoại, dùng ngoài hiện trường: nút lớn, chỉ có những thứ thiết yếu, và cập nhật trực tiếp qua dữ liệu di động của điện thoại.

## Mở chế độ xem gọn

Trên điện thoại, đăng nhập Fleet Manager, mở menu rồi chọn **Đội bay → Chế độ xem gọn**. Bạn cũng có thể vào thẳng `https://fleet-manager.uavmatrix.com/lite`. Hãy thêm trang này vào màn hình chính để mở bằng một chạm.

## Danh sách đội bay

Danh sách hiển thị mọi drone với trạng thái và pin (màu cam dưới 40 %, màu đỏ dưới 20 %), chỉ báo **Đang cập nhật trực tiếp** và số đếm **n trực tuyến / n tổng**. Chạm vào một drone để mở màn hình điều khiển của nó.

![Danh sách đội bay Lite view trên điện thoại với nhiều drone, trạng thái và pin](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Chế độ xem gọn trên điện thoại 390 × 844: danh sách đội bay với 33 trực tuyến / 46 tổng, chế độ bay và pin của từng drone.*

## Màn hình drone

- Biểu ngữ **Phương tiện đã arm** và **Failsafe đang kích hoạt**.
- Thẻ **Pin**, **GPS**, **Độ cao** và **Tốc độ**.
- **ID thiết bị**, **Tổ chức**, **Vị trí** và **Xem đầy đủ chi tiết** (mở trang UAV đầy đủ).

![Màn hình drone Lite view với biểu ngữ đã arm, các thẻ trạng thái và nút điều khiển](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Lite view của một drone đã arm ở chế độ AUTO: biểu ngữ Phương tiện đã arm, các thẻ Pin, GPS, Độ cao và Tốc độ, cùng các điều khiển chế độ và nhiệm vụ.*

### Trạng thái an toàn

Chế độ xem gọn hiển thị **ĐÃ ARM** (*Động cơ đang hoạt động - hãy cẩn thận*) hoặc **ĐÃ DISARM** (*Có thể đến gần an toàn*), nhưng không có nút arm hay disarm: **Để đảm bảo an toàn, nên arm/disarm qua trạm điều khiển mặt đất của bạn (QGC, Mission Planner).**

### Chế độ bay (Chủ sở hữu và Quản trị viên)

**Truy cập nhanh** hiển thị các chế độ bạn dùng nhiều nhất cho loại phương tiện, còn **Tất cả chế độ** hiển thị toàn bộ danh sách. Chế độ an toàn sẽ chuyển sau một bước xác nhận đơn giản; chế độ dẫn đường và chế độ nguy hiểm sẽ hỏi **Chuyển sang *MODE*?** với bước kiểm tra chặt hơn, giống như trong [bảng điều khiển drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remote-control/#flight-mode).

### Điều khiển nhiệm vụ (Chủ sở hữu và Quản trị viên)

Đối với nhiệm vụ đã có trên drone:

- **Bắt đầu** / **Tiếp tục**, **Tạm dừng**, **RTL** và **Dừng**, mỗi thao tác đều có bước xác nhận. Rover dùng HOLD thay cho LOITER để tạm dừng và dừng.
- **Nhảy đến điểm đường bay**: chọn số bằng − và +, rồi chọn **Nhảy đến WP n**. **Hiện đang ở điểm đường bay n** hiển thị tiến độ.
- **Làm mới dữ liệu nhiệm vụ** tải lại nhiệm vụ từ drone.

Nếu drone không có nhiệm vụ, bạn sẽ thấy **Chưa nạp nhiệm vụ**. Hãy tải nhiệm vụ lên từ [Nhiệm vụ](https://docs.uavmatrix.com/vi/fleet-manager/missions/) trên máy tính trước.

Source: https://docs.uavmatrix.com/vi/fleet-manager/lite-view/
