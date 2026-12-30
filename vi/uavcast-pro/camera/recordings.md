# Bản ghi hình và xem lại chuyến bay

> Ghi video camera và nhật ký telemetry MAVLink trên drone bằng UAVcast-Pro, tự động khi arm, vào thẻ SD hoặc SSD USB, và xem lại chuyến bay với video, bản đồ và dữ liệu.

UAVcast-Pro ghi lại mỗi chuyến bay ngay trên drone: video camera và nhật ký telemetry MAVLink (`.tlog`). Việc ghi hình dùng luồng đã được mã hóa sẵn, nên không tốn thêm CPU và không bao giờ làm gián đoạn video trực tiếp gửi tới trạm mặt đất. Vì các tệp được ghi trên drone, bạn vẫn có video chất lượng đầy đủ ngay cả khi kết nối di động bị rớt. Ghi hình bắt đầu tự động khi bạn arm, hoặc ghi thủ công từ Bản đồ bay. Yêu cầu v6.5.1 trở lên.

Mở **Camera → Bản ghi hình**. Trang này có hai tab: **Thư viện** và **Cài đặt**.

![Thư viện bản ghi với thanh dung lượng và hai chuyến bay đã ghi kèm thời lượng, huy hiệu CAM 1 và Telemetry](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Camera → Bản ghi hình → Thư viện với hai chuyến bay đã ghi.*

## Ghi tự động khi arm

Tính năng này bật sẵn. Ghi hình bắt đầu khi động cơ arm và dừng khi động cơ disarm. Nếu kết nối bị rớt khi đang bay, việc ghi hình vẫn tiếp tục.

Trước khi dựa vào tính năng này:

- Kiểm tra dung lượng trống trong **Bộ nhớ ghi hình** trên Bản đồ bay hoặc trong **Cài đặt**.
- Ghi hình không cần **Bật xem trước trực tiếp?**. Khi bật ghi hình, camera vẫn giữ một bản sao của luồng trong máy chủ media tích hợp ngay cả khi xem trước đang tắt.

## Ghi thủ công

Thanh trên cùng của Bản đồ bay có nhóm **Ghi hình**: **CAM 1** (và **CAM 2** khi dùng luồng kép) để bắt đầu và dừng video, và **Telemetry** để bắt đầu và dừng nhật ký telemetry. Chấm đỏ cho biết mục nào đang ghi. Người dùng chỉ đọc không thể bắt đầu ghi hình.

## Cài đặt lưu trữ

Mở **Camera → Bản ghi hình → Cài đặt**.

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Vị trí lưu trữ** | **Bộ nhớ trong** | Bộ nhớ trong, ổ USB hoặc SSD được phát hiện, **Hoặc thư mục khác** | Cắm ổ đĩa rồi chọn **Tìm lại ổ đĩa** để thấy nó. Bộ nhớ trong là `/opt/uavcast-pro/recordings/video`. |
| **Giữ trống** | `2` GB | 0.5–1000 GB | Ghi hình không bao giờ lấp đầy đĩa vượt mức này. Hệ thống cũng cần chỗ trống. |
| **Xóa bản ghi cũ nhất khi sắp hết dung lượng** | Bật | Bật, tắt | Giống camera hành trình: việc ghi hình không bao giờ dừng vì thiếu dung lượng. Khi tắt, ghi hình sẽ dừng lại. |
| **Xóa bản ghi cũ hơn** | `0` ngày | 0–3650 ngày | `0` giữ bản ghi cho đến khi cần dung lượng. |
| **Tự động ghi khi arm** | Bật | Bật, tắt |  |
| **Ghi camera 1** | Bật | Bật, tắt | Áp dụng cho ghi hình tự động. |
| **Ghi camera 2** | Bật | Bật, tắt | Chỉ khi luồng kép đang bật. |
| **Độ dài tệp** | `1` phút | 1–30 phút | Video được lưu thành các đoạn có độ dài này. Đoạn ngắn hơn sẽ mất ít dữ liệu hơn khi mất điện. |
| **Ghi telemetry** | **Khi đã arm** | **Khi đã arm**, **Luôn khi đang kết nối**, **Tắt** | Tệp `.tlog` hiển thị cạnh video. **Luôn luôn** cũng ghi khi đang ở dưới đất và tạo tệp mới mỗi lần arm, disarm và mỗi giờ. |

![Cài đặt bản ghi với Bộ nhớ trong được chọn, Giữ trống 2 GB, Xóa bản ghi cũ nhất khi sắp hết dung lượng và Tự động ghi khi arm đều bật](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Đã chọn Bộ nhớ trong, với tự động ghi khi arm đang bật.*

> **Ghi vào SSD USB**
>
> SSD USB 3 nhanh hơn và bền hơn nhiều so với thẻ microSD khi ghi video liên tục. Cắm vào, chọn **Tìm lại ổ đĩa**, rồi chọn nó trong **Vị trí lưu trữ**.

## Tệp và định dạng

- Video được ghi thành các đoạn MP4 phân mảnh, vẫn phát được nếu mất điện giữa chuyến bay. Tệp tải về là MP4.
- Telemetry là tệp `.tlog` MAVLink chuẩn, đọc được trong Mission Planner, MAVExplorer, UAV Log Viewer và [Phân tích chuyến bay](https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/flight-analytics/).
- Một bản ghi trong thư viện là một clip, miễn là các tệp của nó nối tiếp nhau và không có khoảng trống quá 15 giây.

## Xem lại chuyến bay

Chọn **Phát** trên một bản ghi để mở **Xem lại chuyến bay**: video, đường bay trên bản đồ, góc nhìn cockpit và dữ liệu chuyến bay trên cùng một dòng thời gian.

- Dòng thời gian đánh dấu các thay đổi **Đã arm**, **Đã disarm** và chế độ bay.
- **Lùi 10 giây**, **Phát**/**Tạm dừng**, **Tua tới 10 giây** và **Tốc độ phát** (0.5× đến 4×).
- Với hai camera, **Đổi bố cục video** chuyển giữa **Hình trong hình** và **Song song**; **Hiện camera này lớn** đổi chỗ hai camera.
- Bảng dữ liệu hiển thị **Độ cao**, **Tốc độ**, **Pin**, **Vệ tinh** và **Chế độ** tại thời điểm hiện tại.
- **Tải xuống** lưu clip dưới dạng MP4.

![Trình phát xem lại chuyến bay với vùng video, đường bay trên bản đồ, góc nhìn cockpit và dòng thời gian có các nút điều khiển phát](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Xem lại chuyến bay: video, bản đồ, cockpit và telemetry trên cùng một dòng thời gian.*

Nếu trình phát báo *Không có nhật ký telemetry cho bản ghi này*, nghĩa là lúc đó telemetry không được ghi (mặc định chỉ ghi khi đã arm).

## Xóa bản ghi

Chọn **Xóa** trên một bản ghi. Nếu bản ghi có nhật ký telemetry, bạn chọn **Chỉ xóa video** hoặc **Xóa video và telemetry**. Việc xóa là vĩnh viễn. Bản ghi đang chạy phải được dừng trước.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/camera/recordings/
