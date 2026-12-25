# Luồng dữ liệu

> Tạo bảng điều khiển Luồng dữ liệu trong UAVcast-Pro với biểu đồ, đồng hồ và ô số cho mọi trường MAVLink hoặc giá trị cảm biến NAMED_VALUE_FLOAT, kèm ngưỡng, lịch sử và nhập/xuất JSON.

Luồng dữ liệu cho phép bạn tự xây dựng bảng điều khiển telemetry trực tiếp. Thêm ô số, biểu đồ đường, đồng hồ, thanh và đèn trạng thái, rồi gắn mỗi mục với bất kỳ giá trị MAVLink nào mà bộ điều khiển bay gửi, hoặc bất kỳ tín hiệu `NAMED_VALUE_FLOAT` nào từ cảm biến hay [injector](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/injectors/). Bảng điều khiển được lưu trên drone, nên ai mở giao diện web cũng thấy cùng các bảng. Mở **Luồng dữ liệu** trên thanh bên.

Các ứng dụng điển hình: màn hình của người vận hành tải trọng với số liệu cảm biến, bảng kết nối LTE với RSRP và SINR, hoặc bảng pin và nguồn cho các chuyến bay dài.

![Trang Luồng dữ liệu với dòng Chưa có bảng điều khiển nào và nút Tạo bảng điều khiển](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Luồng dữ liệu trước khi có bảng đầu tiên: Tạo bảng điều khiển để bắt đầu một bảng.*

## Tạo bảng điều khiển

1. Chọn **Tạo bảng điều khiển** (hoặc **Bảng điều khiển mới** nếu bạn đã có bảng), đặt **Tên** rồi chọn **Tạo**.
2. Chọn **Sửa** để vào chế độ chỉnh sửa, rồi chọn **Thêm tiện ích** và chọn một loại.
3. Ở tab **Nguồn**, tìm một tín hiệu và chọn. Chấm xanh nghĩa là mẫu dữ liệu đang về.
4. Đặt tiêu đề, đơn vị và số thập phân trên **Hiển thị**, giới hạn và ngưỡng màu trên **Phạm vi**, và tùy chọn biểu đồ trên **Biểu đồ**. Chọn **Lưu**.
5. Kéo và đổi kích thước các tiện ích, rồi chọn **Xong**.

Chỉ quản trị viên mới tạo và sửa được bảng điều khiển. Người dùng chỉ đọc chỉ có thể xem.

## Loại tiện ích

| Loại | Hiển thị |
| --- | --- |
| **Ô số** | Giá trị hiện tại, cỡ lớn, có thể kèm tiền tố và hậu tố. |
| **Sparkline** | Đường xu hướng nhỏ dưới giá trị. |
| **Biểu đồ đường** | Một hoặc nhiều tín hiệu trong một khoảng thời gian. |
| **Đồng hồ đo** | Giá trị trên thang tròn có ngưỡng màu. |
| **Thanh chỉ thị** | Giá trị dưới dạng thanh nằm giữa mức nhỏ nhất và lớn nhất. |
| **Trạng thái** | Trạng thái có màu theo ngưỡng, ví dụ OK / cảnh báo / báo động. |
| **Bảng giá trị đặt tên** | Mọi tín hiệu `NAMED_VALUE_FLOAT` với **Giá trị**, **Tuổi** và **Nguồn**. **Lọc** chấp nhận một chuỗi con hoặc `*.glob`. |

Tiện ích hiện **Cũ** khi không có mẫu nào về trong 5 giây, và *Chưa có mẫu* khi tín hiệu chưa từng xuất hiện.

## Tín hiệu

- **Các trường MAVLink**: mọi trường số mà bộ điều khiển bay gửi (tư thế, VFR HUD, pin, GPS, vị trí home, RTK, failsafe, heartbeat và các giá trị trạng thái) tự động xuất hiện, với tên dễ đọc và đơn vị khi đã biết.
- **Giá trị đặt tên**: tín hiệu `NAMED_VALUE_FLOAT`, hiển thị dạng `NAME@sysid:compid`, ví dụ `LTE_RSRP@1:194`.

Bạn có thể gõ một tín hiệu chưa gửi và nhấn Enter để thêm, nhờ vậy có thể xây bảng trước khi đấu nối cảm biến. Dùng biểu tượng bút chì trên nguồn đã chọn để đặt tên hiển thị cho nó.

## Tùy chọn biểu đồ

| Tùy chọn | Giá trị |
| --- | --- |
| **Khoảng thời gian** | **1 phút**, **5 phút**, **15 phút**, **1 giờ**, hoặc **Tùy chỉnh (giây)** |
| **Đường cong** | **Tuyến tính**, **Mượt (đơn điệu)**, **Bước**, **Bước trước**, **Bước sau**, **Spline cơ sở** |
| Khác | **Hiện chú giải**, **Hiện lưới**, **Độ dày đường**, **Tô vùng**, **Hiện điểm dữ liệu**, **Đường tham chiếu ngưỡng**, **Nhãn trục Y** |

## Lịch sử

UAVcast-Pro giữ một lịch sử ngắn cho mọi tín hiệu trên drone (tối đa 3600 mẫu mỗi tín hiệu, khoảng một giờ ở 1 Hz), nên biểu đồ có dữ liệu ngay khi bạn mở bảng điều khiển, kể cả sau khi tải lại trang.

## Chia sẻ bảng điều khiển

- **Xuất JSON** sao chép bảng điều khiển vào bộ nhớ tạm.
- **Nhập JSON** tạo bảng điều khiển từ JSON đã dán. Dùng để sao chép một bảng sang drone khác.
- **Nhân bản** và **Đổi tên** nằm trên thanh công cụ; **Xóa** gỡ bỏ một bảng điều khiển cùng các tiện ích của nó.
- **Toàn màn hình** ẩn phần còn lại của giao diện, để dùng cho một màn hình riêng.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/data-streams/
