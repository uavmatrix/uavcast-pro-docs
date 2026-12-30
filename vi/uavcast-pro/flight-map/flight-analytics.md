# Phân tích chuyến bay

> Vẽ biểu đồ MAVLink trực tiếp hoặc tệp .tlog đã ghi trong Phân tích chuyến bay của UAVcast-Pro. Chọn tối đa 10 tham số, so sánh theo thời gian và xem lại chuyến bay trên drone.

Phân tích chuyến bay vẽ các giá trị MAVLink theo thời gian, trực tiếp từ bộ điều khiển bay hoặc từ tệp `.tlog` đã ghi. Dùng nó để kiểm tra độ rung, sụt áp pin, giữ độ cao hoặc giá trị tín hiệu mà không cần chép nhật ký sang máy tính. Mở **Bản đồ bay → Phân tích chuyến bay**.

![Tab Phân tích chuyến bay khi Chưa tải tệp nhật ký nào, với nút Mở tệp nhật ký, công tắc Trực tiếp và bảng Tham số](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Phân tích chuyến bay khi chưa tải tệp nhật ký nào. Mở tệp nhật ký sẽ tải một tệp .tlog.*

## Vẽ biểu đồ telemetry trực tiếp

1. Chọn **Trực tiếp**. Danh sách tham số sẽ đầy dần khi các thông điệp đến. Nếu vẫn ở trạng thái *Đang chờ dữ liệu MAVLink*, hãy kết nối bộ điều khiển bay trước.
2. Tìm trong **Tham số** rồi đánh dấu các giá trị muốn vẽ. Bạn có thể vẽ tối đa **10** giá trị cùng lúc.
3. Bật **Tích lũy dữ liệu** để giữ mọi điểm (*Đang lưu tất cả điểm dữ liệu*). Khi tắt, biểu đồ giữ một cửa sổ trượt (*… điểm gần nhất*).

## Phân tích một nhật ký đã ghi

1. Chọn **Mở tệp nhật ký**.
2. Trong **Chọn tệp nhật ký**, chọn một tệp `.tlog` đã ghi. Tệp telemetry lấy từ [Bản ghi](https://docs.uavmatrix.com/vi/uavcast-pro/camera/recordings/) (mặc định mỗi lần bay đã arm sẽ tạo một tệp).
3. Đánh dấu các tham số cần vẽ. **Thời lượng** và số **Tham số** có trong tệp hiển thị ở đầu trang.

**Xóa tất cả** sẽ bỏ mọi tham số đang được vẽ.

## Nhật ký lấy từ đâu

Telemetry được ghi trên drone theo cài đặt **Ghi telemetry** trong **Camera → Bản ghi → Cài đặt**: **Khi đã arm** (mặc định), **Luôn khi đang kết nối** hoặc **Tắt**. Cùng các tệp `.tlog` đó cũng mở được trong Mission Planner, MAVExplorer và UAV Log Viewer.

Tab **Bản ghi** trong thanh bên của Bản đồ bay liệt kê các nhật ký telemetry đó cùng **Thông báo**, **Độ cao tối đa** và **Khoảng cách**, và cho phép bạn **Tải .tlog**, **Xóa** hoặc **Phát** một nhật ký. Khi phát lại, telemetry đã ghi được truyền lên bản đồ như thể drone đang bay.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/flight-analytics/
