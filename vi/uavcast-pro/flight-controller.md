# Kết nối bộ điều khiển bay

> Kết nối Pixhawk hoặc bộ điều khiển bay ArduPilot hoặc PX4 khác với UAVcast-Pro qua USB hoặc UART, có tự dò cổng và tốc độ baud cùng kiểm tra kết nối trực tiếp.

UAVcast-Pro đọc MAVLink từ bộ điều khiển bay (ArduPilot, PX4 hoặc bất kỳ bộ tự lái MAVLink nào khác) qua USB hoặc UART (cổng TELEM) và chuyển tiếp tới mọi trạm mặt đất bạn thêm. Khi **Cổng** và **Tốc độ baud** ở **Tự động** (mặc định), phần mềm tự tìm bộ điều khiển bay, ghi nhớ cấu hình đã hoạt động và tự kết nối lại sau khi khởi động lại, lỗi USB hoặc khi nguồn bật muộn. Bạn tìm mục này trong **Bộ điều khiển bay → Kết nối**.

![Trang Kết nối bộ điều khiển bay hiện Đã kết nối, bảng Kiểm tra kết nối với bốn bước đạt và Mavlink Inspector](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Bộ điều khiển bay → Kết nối với liên kết USB tới một Pixhawk.*

## Kết nối qua USB

1. Cắm cổng USB của bộ điều khiển bay vào máy tính đồng hành bằng cáp có hỗ trợ truyền dữ liệu.
2. Vào **Bộ điều khiển bay → Kết nối** và chọn **USB** ở **Loại kết nối**.
3. Để **Cổng** ở **Tự động**. Kết nối USB không dùng tốc độ baud.
4. Nếu bảng trạng thái hiện **Kết nối đã dừng**, chọn **Kết nối**.

Trong vài giây, trạng thái hiện **ĐÃ KẾT NỐI** kèm loại phương tiện và ID hệ thống, ví dụ *Connected to Quadrotor (system 1) on ArduPilot fmuv2 (ttyACM0)*.

## Kết nối qua cổng TELEM (UART)

1. Đấu dây cổng TELEM: bộ điều khiển bay **TX → RX** trên máy tính đồng hành, **RX → TX**, và **GND → GND**. Không nối 5 V nếu cả hai mạch đều có nguồn riêng.
2. Trên bộ điều khiển bay, đặt cổng sang MAVLink 2: với TELEM2 là `SERIAL2_PROTOCOL = 2`. Ghi lại `SERIAL2_BAUD`.
3. Trong UAVcast-Pro, chọn **UART / Serial** ở **Loại kết nối**.
4. Để **Cổng** và **Tốc độ baud** ở **Tự động**, hoặc chọn cổng (trên Raspberry Pi, UART GPIO được đánh dấu **khuyến nghị**) và tốc độ baud khớp với `SERIALx_BAUD`.
5. Chọn **Kết nối** nếu kết nối đang dừng.

Thay đổi có hiệu lực ngay. Bạn không cần khởi động lại gì cả.

> **Tự động dò tốc độ baud**
>
> Ở chế độ tự động, UAVcast-Pro thử các tốc độ 57600, 115200, 921600, 1500000, 460800, 230400 và 500000 baud, bắt đầu từ tốc độ hoạt động gần nhất. Nếu heartbeat dừng trong 20 giây trong khi dữ liệu vẫn về (ví dụ sau khi bạn đổi `SERIALx_BAUD`), phần mềm sẽ tìm lại.

## Tham chiếu cài đặt

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Kết nối đã bật** | Bật | Bật, tắt | Tắt sẽ giải phóng cổng serial và dừng telemetry tới mọi trạm mặt đất. |
| **Loại kết nối** | **USB** | **USB**, **UART / Serial** | Quyết định **Tự động** sẽ dò các cổng nào. |
| **Cổng** | **Tự động** | **Tự động**, một cổng được phát hiện, **Đường dẫn tùy chỉnh…** | Tự động ưu tiên đường dẫn ổn định `/dev/serial/by-id/…` và theo thiết bị nếu số hiệu thay đổi. Đường dẫn tùy chỉnh nhận bất kỳ thiết bị nào, ví dụ `/dev/ttyAMA0`. Cổng đang được chương trình khác dùng sẽ hiện *đang được dùng bởi …*. |
| **Tốc độ baud** | **Tự động** | **Tự động** hoặc một tốc độ cố định | Bỏ qua với USB. Khi đặt cố định, phải khớp với `SERIALx_BAUD`. |

## Đọc bảng trạng thái

| Trạng thái | Ý nghĩa |
| --- | --- |
| **Đã kết nối** | Heartbeat đang về. **Đã kết nối được**, **Heartbeat gần nhất** và **Tự động kết nối lại** cho biết tình trạng kết nối. |
| **Đang chờ thiết bị** | Cổng không tồn tại. Bộ điều khiển bay chưa được cắm, chưa có nguồn hoặc đang khởi động. |
| **Đang dò tốc độ baud** | Đang thử các tốc độ baud (*Đang thử 115200 baud (2 trên 7)*). |
| **Không có heartbeat** | Cổng đã mở nhưng không nhận được MAVLink hợp lệ: sai tốc độ baud, đảo TX/RX, hoặc cổng chưa được đặt sang MAVLink. |
| **Đang kết nối lại** | Kết nối bị rớt và đang tự khôi phục. |
| **Đang tìm kiếm** | **Tự động dò** đang quét mọi cổng và tốc độ. Việc này có thể mất tới một phút. |
| **Tắt** / **Đã dừng** | Kết nối đã tắt hoặc đã dừng. Chọn **Kết nối**. |

### Kiểm tra kết nối

Thẻ **Kiểm tra kết nối**, cập nhật mỗi giây, theo dõi dữ liệu từ dây tới trạm mặt đất. Dòng đầu tiên không xanh chính là vấn đề:

1. **Đã cắm bộ điều khiển bay** (USB) hoặc **Cổng serial khả dụng** (UART). *Không phát hiện* thường có nghĩa là cáp USB chỉ sạc hoặc không có nguồn.
2. **Tín hiệu trên dây**: có byte đến trên cổng.
3. **Dữ liệu bộ điều khiển bay đọc được**: các byte giải mã được thành MAVLink. *% gói hỏng* cho thấy dây lỏng hoặc quá dài, thiếu dây GND hoặc nhiễu từ dây nguồn.
4. **Bộ điều khiển bay đang phản hồi**: heartbeat từ phương tiện.
5. **Đang gửi tới trạm mặt đất**: số gói mỗi giây tới từng đích đã bật, hoặc *Chưa thiết lập trạm mặt đất*.

### Tự động dò

**Tự động dò** tạm dừng kết nối, lắng nghe trên mọi cổng serial ở mọi tốc độ baud, lưu cổng và tốc độ tìm được rồi khởi động kết nối với chúng. Dùng khi bạn không biết bộ điều khiển bay dùng cổng hay tốc độ baud nào. **Xem những gì đã thử** liệt kê mọi lần thử.

## Khung Mavlink Inspector

Cột bên phải hiển thị trạng thái phương tiện trực tiếp: kết nối, **Thông tin failsafe GCS**, **Thông tin phương tiện** (loại, bộ điều khiển, chế độ bay, đã arm), **Trạng thái pin**, **Thông tin GPS** và dữ liệu bay. Nếu khung hiện **Cảnh báo - Failsafe đã tắt**, bộ điều khiển bay không có failsafe GCS. Hãy bật nó (`FS_GCS_ENABLE` trên ArduPilot) trước khi bay qua kết nối di động.

## Bảo mật: không có cổng telemetry mở

UAVcast-Pro không nhận kết nối telemetry từ bên ngoài. Máy chủ TCP ở cổng 5760 mà mavlink-router thường mở đã bị tắt, nên chỉ các trạm mặt đất bạn thêm trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) mới nhận được telemetry, và chỉ khi **Bật telemetry** đang bật.

> **Nếu bạn dùng phiên bản cũ**
>
> Các phiên bản trước mặc định dùng `/dev/ttyACM0` ở 57600 baud và nhận kết nối TCP ở cổng 5760. Từ v6.4.3, mọi thiết bị được chuyển sang **Tự động** một lần, với cổng và tốc độ cũ được thử trước. Từ v6.5.0, TCP 5760 đã đóng: hãy thêm máy tính của bạn làm trạm mặt đất và kết nối qua UDP.

## Liên quan

- [NTRIP / RTK](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injector: gửi dữ liệu cảm biến của bạn vào MAVLink](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/injectors/)
- [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/)
- [Khắc phục sự cố: không có heartbeat MAVLink](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/
