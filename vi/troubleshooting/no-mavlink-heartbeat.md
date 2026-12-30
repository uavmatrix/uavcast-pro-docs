# Không có heartbeat MAVLink từ bộ điều khiển bay

> UAVcast-Pro báo Không có heartbeat hoặc Đang chờ thiết bị? Kiểm tra cáp USB, đấu dây TELEM, giao thức SERIAL và tốc độ baud, rồi dùng Tự động dò.

Trang **Bộ điều khiển bay → Kết nối** hiển thị **Không có heartbeat**, **Đang chờ thiết bị**, **Đang dò tốc độ baud** hoặc **Đang tìm kiếm**, và hàng **Bộ điều khiển bay** trên bảng điều khiển không bao giờ chuyển sang màu xanh. UAVcast-Pro chưa nghe được bộ điều khiển bay.

Trang này có một **Kiểm tra kết nối** trực tiếp, kiểm tra từng bước mỗi giây và giải thích lỗi đầu tiên nó tìm thấy. Hãy đọc nó trước: thường nhanh hơn trang này.

![Thẻ Kiểm tra kết nối với bốn hàng: Đã cắm bộ điều khiển bay, Dữ liệu bộ điều khiển bay đọc được, Bộ điều khiển bay phản hồi và Đang gửi tới trạm mặt đất](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Kiểm tra kết nối khi đường truyền hoạt động: cả bốn bước đều đạt. Khi đường truyền lỗi, bước lỗi đầu tiên được đánh dấu và giải thích.*

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| Đang chờ thiết bị, hoặc Đã cắm bộ điều khiển bay: Không phát hiện | Không có cáp dữ liệu, hoặc board chưa có nguồn | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Có tín hiệu trên dây, nhưng không có dữ liệu đọc được | Sai tốc độ baud, TX/RX bị đảo, hoặc cổng chưa đặt là MAVLink | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Dữ liệu đọc được hiển thị tỷ lệ % hỏng cao | Dây lỏng hoặc quá dài, thiếu dây GND, hoặc nhiễu điện | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Cổng đang bị chương trình khác dùng | Một thứ khác đang giữ cổng serial | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Trạng thái Kết nối đã dừng | Kết nối đang bị tắt | [Kiểm tra 5](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Kiểm tra 1: Có thấy bộ điều khiển bay không?

**Qua USB:**

1. Đảm bảo bộ điều khiển bay có nguồn và cáp USB nối tới máy tính đồng hành.
2. Thử cáp khác. Nhiều cáp USB chỉ sạc và không truyền dữ liệu. Nếu board sáng nhưng **Đã cắm bộ điều khiển bay** hiển thị **Không phát hiện**, cáp thường là nguyên nhân.
3. Ở **Loại kết nối**, chọn **USB** và để **Cổng** ở **Tự động**. Chế độ Tự động sẽ tìm bộ điều khiển bay và theo dõi nó nếu số thiết bị thay đổi.

**Qua cổng TELEM (UART / Serial):**

1. Ở **Loại kết nối**, chọn **UART / Serial**.
2. Kiểm tra dây: bộ điều khiển bay **TX → RX** tới máy tính đồng hành, **RX → TX**, và **GND → GND**. Thiếu dây GND là nguyên nhân thường gặp.
3. Không bao giờ cấp nguồn cho Raspberry Pi từ cổng TELEM. Hãy cấp nguồn riêng cho Pi.

> **Cổng serial của Raspberry Pi**
>
> Trình cài bật UART của Pi và gỡ console serial khỏi `cmdline.txt`. Trên Pi 3, 4 hoặc Zero 2 W, nó cũng tắt Bluetooth để UART đầy đủ được giải phóng. Nếu bạn cài lại OS sau khi cài UAVcast-Pro, hãy chạy lại trình cài.

## Kiểm tra 2: Khớp cài đặt cổng trên bộ điều khiển bay

Trên cổng TELEM, bộ điều khiển bay phải nói MAVLink ở tốc độ mà UAVcast-Pro lắng nghe. Kết nối USB không dùng tốc độ baud.

1. Kết nối bộ điều khiển bay với Mission Planner hoặc QGroundControl qua USB.
2. Mở danh sách tham số đầy đủ và tìm cổng serial bạn đã đấu dây: `SERIAL1` cho TELEM1, `SERIAL2` cho TELEM2.
3. Đặt `SERIALx_PROTOCOL` là `2` (MAVLink2). Ghi tham số và khởi động lại bộ điều khiển bay.
4. Ghi lại `SERIALx_BAUD`. Trong UAVcast-Pro, để **Tốc độ baud** ở **Tự động**, hoặc chọn đúng giá trị đó.

Ở chế độ **Tự động**, UAVcast-Pro thử 57600, 115200, 921600, 1500000, 460800, 230400 và 500000 baud, rồi ghi nhớ tốc độ hoạt động. Trạng thái hiển thị *Trying … baud (n of 7)* trong lúc tìm kiếm.

> **Để UAVcast-Pro tự tìm**
>
> Nhấn **Tự động dò**. Nó tạm dừng kết nối, lắng nghe mọi cổng và tốc độ baud, rồi lưu lại những gì tìm thấy. Việc này có thể mất tới một phút. Nếu báo **Không tìm thấy bộ điều khiển bay**, hãy mở **Xem những gì đã thử** để xem từng cổng và tốc độ đã thử.

## Kiểm tra 3: Dữ liệu bị hỏng

Nếu **Dữ liệu bộ điều khiển bay đọc được** hiển thị tỷ lệ % hỏng, byte vẫn đến nhưng bị lỗi. Thường là do dây lỏng hoặc quá dài, thiếu dây GND, hoặc nhiễu từ động cơ và dây nguồn.

- Cắm lại các đầu nối và rút ngắn cáp.
- Đi dây tín hiệu tránh xa dây ESC và dây pin.
- Thử `SERIALx_BAUD` thấp hơn, ví dụ 57600 hoặc 115200.

## Kiểm tra 4: Cổng đang bị chiếm

Danh sách **Cổng** đánh dấu các cổng mà chương trình khác đang giữ (*in use by …*). Dừng chương trình đó, ví dụ MAVProxy hoặc một router thứ hai do bạn tự chạy, hoặc chọn cổng khác.

## Kiểm tra 5: Kết nối có đang bật không?

Ở đầu trang, **Kết nối đã bật** phải được bật. Nếu trạng thái hiển thị **Kết nối đã dừng**, nhấn **Kết nối**. Cài đặt áp dụng ngay, không cần khởi động lại.

## Vẫn không có heartbeat?

[Tải log về](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) với **Trình quản lý Mavlink** được chọn. File `diagnostics.txt` đi kèm liệt kê các cổng serial, tiến trình nào đang giữ chúng và các sự kiện USB và nguồn từ kernel. Đó là những thứ bộ phận hỗ trợ cần để xem sự cố kết nối.

Khi bộ điều khiển bay đã hiện **Đã kết nối** nhưng trạm mặt đất vẫn chờ, hãy xem [Trạm mặt đất không có telemetry](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/).

Xem thêm: [Kết nối bộ điều khiển bay](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/) · [Yêu cầu phần cứng](https://docs.uavmatrix.com/vi/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/
