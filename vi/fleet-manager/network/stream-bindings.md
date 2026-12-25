# Liên kết luồng

> Định tuyến video và MAVLink từ mọi drone tới mọi trạm mặt đất qua VPN, cách Fleet Manager gán cổng UDP, và cách cài đặt QGC và Mission Planner.

Liên kết luồng yêu cầu một drone gửi video và telemetry tới một trạm mặt đất qua VPN của tổ chức bạn. Một drone có thể truyền tới nhiều trạm mặt đất, và một trạm mặt đất có thể nhận từ nhiều drone. Fleet Manager chọn cổng để các luồng không bao giờ đụng nhau.

## Trước khi bắt đầu

- [Đã bật VPN](https://docs.uavmatrix.com/vi/fleet-manager/network/#enable-vpn) và drone đã nằm trong VPN (loại **UAV** trong **Thiết bị đã kết nối**).
- Trạm mặt đất đã [kết nối và cấu hình là **GCS**](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/).
- Vai trò **Owner** hoặc **Admin**.
- Drone **trực tuyến**. Fleet Manager gửi đích mới tới UAVcast-Pro ngay và chờ phần mềm xác nhận.

## Thêm liên kết

1. Vào **Mạng → Liên kết luồng** và chọn **Thêm liên kết**.
2. Trong **Thêm liên kết luồng**, chọn **Drone** và **Trạm mặt đất**.
3. Chọn **Tạo liên kết**.

![Hộp thoại Thêm liên kết luồng với ô chọn drone và trạm mặt đất, cùng ghi chú về cổng tự động](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Hộp thoại Thêm liên kết luồng với một drone và một trạm mặt đất đã chọn, và ghi chú rằng cổng được gán tự động.*

Liên kết hiện trong bảng với **Video** và **Telemetry** đang bật, cùng các **Cổng** (video / telemetry) của nó. UAVcast-Pro bắt đầu gửi trong vài giây.

Nếu drone không xác nhận trong 15 giây, Fleet Manager sẽ hủy liên kết với thông báo **Không gửi được cấu hình đến drone - drone có thể đang ngoại tuyến**. Hãy kiểm tra drone đã trực tuyến chưa rồi thử lại.

## Cách gán cổng

Cổng được đếm **theo từng trạm mặt đất**. Mỗi liên kết có một khối cổng UDP riêng trên trạm mặt đất đó, nên các drone không bao giờ trùng nhau:

- một cổng **video** cho camera 1, tiếp theo là chỗ dành cho **camera 2** (luồng kép) và **âm thanh**, mà UAVcast-Pro gửi tới các cổng kế tiếp sau cổng video;
- một cổng **telemetry** cho MAVLink.

Liên kết đầu tiên trên một trạm mặt đất dùng giá trị mặc định là video **5600** và telemetry **14550**. Các liên kết sau được gán khối trống tiếp theo.

Có vài hệ quả cần biết:

- **Mỗi trạm mặt đất bắt đầu từ giá trị mặc định.** Cùng một drone có thể dùng cổng khác nhau trên hai laptop, tùy vào những gì mỗi laptop đang nhận.
- **Cổng được giải phóng sẽ được dùng lại.** Khi xóa một liên kết, khối cổng của nó được giải phóng cho liên kết mới tiếp theo trên laptop đó.
- **Cổng không đi theo drone.** Xóa rồi thêm lại một liên kết có thể cho cổng khác. Luôn đọc cột **Cổng** trước khi cài đặt phần mềm trạm mặt đất.
- Cổng do Fleet Manager gán và không thể chỉnh sửa trong ứng dụng.
- **Cổng video (Camera 2)** đặt bằng tay trên drone sẽ được giữ lại khi Fleet Manager chỉ cập nhật đích từ UAVcast-Pro 6.5.3. Trên các phiên bản cũ hơn, lần cập nhật tiếp theo sẽ xóa cổng đó.

## Cài đặt phần mềm trạm mặt đất

Dùng các cổng trong cột **Cổng** của liên kết. Luồng sẽ đến từ địa chỉ VPN của drone.

**QGroundControl**

- **Telemetry:** QGroundControl mặc định nghe trên UDP 14550, nên drone đầu tiên tự kết nối. Với nhiều drone hơn, mở **Application Settings → Comm Links**, thêm một liên kết loại **UDP** với cổng telemetry của liên kết, rồi kết nối nó.
- **Video:** trong **Application Settings → Video** (mục **General** ở các phiên bản cũ), đặt **Source** thành **UDP h.264 Video Stream** và cổng UDP thành cổng video của liên kết (**UDP URL** `0.0.0.0:<port>` ở các phiên bản hiện tại). QGroundControl chỉ hiển thị một video mỗi lần; để xem nhiều drone, hãy mở thêm một bản QGroundControl thứ hai hoặc dùng trình phát video cho các drone còn lại.

**Mission Planner**

- **Telemetry:** trong danh sách kết nối ở góc trên bên phải, chọn **UDP**, chọn **Connect** và nhập cổng telemetry của liên kết. Với nhiều drone, kết nối một lần cho mỗi cổng; Mission Planner liệt kê từng phương tiện theo system ID.
- **Video:** nhấp chuột phải vào HUD, chọn **Video → Set GStreamer Source** và nhập pipeline nghe trên cổng video của liên kết. Xem [Mission Planner](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/mission-planner/) để biết pipeline chính xác.

> **Đặt system ID MAVLink riêng cho từng drone**
>
> Khi một trạm mặt đất nhận nhiều drone, mỗi bộ điều khiển bay cần một `SYSID_THISMAV` (ArduPilot) hoặc `MAV_SYS_ID` (PX4) duy nhất. Nếu không, trạm mặt đất sẽ trộn lẫn các drone.

Thêm về việc điều khiển nhiều phương tiện từ một trạm: [Truyền luồng tới nhiều trạm mặt đất](https://docs.uavmatrix.com/vi/guides/multiple-ground-stations/).

## Tạm dừng hoặc xóa liên kết

- Tắt **Video** hoặc **Telemetry** trong bảng để dừng luồng đó mà không mất liên kết hay các cổng của nó. Làm việc này khi drone đang trực tuyến để drone nhận được thay đổi.
- Chọn biểu tượng thùng rác để xóa liên kết. Các cổng sẽ được giải phóng cho liên kết tiếp theo trên trạm mặt đất đó.

Dùng ô tìm kiếm và bộ lọc **Trạng thái video** (**Tất cả video**, **Video bật**, **Video tắt**) để tìm liên kết trong đội bay lớn.

![Bảng Liên kết luồng liệt kê drone, trạm mặt đất, công tắc video và telemetry, và các cổng](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Tab Liên kết luồng: mỗi liên kết liệt kê drone, trạm mặt đất, công tắc Video và Telemetry và các cổng của nó.*

## Liên kết trên trang UAV

Mỗi [trang UAV](https://docs.uavmatrix.com/vi/fleet-manager/fleet/uav-details/#connected-ground-stations) liệt kê các trạm mặt đất dưới **Trạm mặt đất đã kết nối**, với các công tắc tương tự và **Tạm dừng** / **Tiếp tục**. **Thêm GCS** ở đó tạo một liên kết theo cùng cách như **Thêm liên kết** ở đây, với các cổng trống tiếp theo trên trạm mặt đất đó.

## Không có luồng về?

Xem [Không có telemetry trên trạm mặt đất](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/) và [Không có video trên trạm mặt đất](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/). Nguyên nhân thường gặp là tường lửa trên laptop chặn UDP đi vào, phần mềm trạm mặt đất nghe trên sai cổng, hoặc luồng đã bị tắt trong liên kết.

Source: https://docs.uavmatrix.com/vi/fleet-manager/network/stream-bindings/
