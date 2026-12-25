# Kiểm tra MAVLink

> Dùng Kiểm tra MAVLink của UAVcast-Pro để xem mọi thông điệp từ bộ điều khiển bay cùng tốc độ, system ID và component ID, và gỡ lỗi telemetry cùng các injector.

Kiểm tra liệt kê mọi thông điệp MAVLink mà UAVcast-Pro nhận được, nhóm theo phương tiện, kèm tốc độ và giá trị trường mới nhất. Dùng nó để kiểm tra bộ điều khiển bay có gửi đúng những gì bạn mong đợi không, tìm tên trường chính xác của một thông điệp, hoặc xác nhận rằng một [injector](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/injectors/) tạo ra các thông điệp `NAMED_VALUE_FLOAT`. Mở **Bản đồ bay → Kiểm tra**.

![Kiểm tra MAVLink với trạng thái kết nối và danh sách thông điệp của hệ thống 1, hiển thị tên thông điệp, tốc độ tính bằng Hz và số lượng](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Bản đồ bay → Kiểm tra với các thông điệp từ bộ điều khiển bay (hệ thống 1) và ATTITUDE đã mở rộng.*

## Những gì bạn thấy

**Trạng thái kết nối MAVLink** ở đầu trang: **Kết nối**, **Phương tiện**, **Vệ tinh GPS**, **Tổng số thông điệp** và **System ID**.

**Kiểm tra thông điệp** bên dưới: mỗi phương tiện có một nhóm (*Phương tiện (System ID: 1)*), và trong nhóm đó mỗi thông điệp có một dòng, gồm:

- tên thông điệp,
- **COMP**: component ID đã gửi thông điệp (1 = autopilot, 194 = mặc định cho injector),
- tốc độ tính bằng **Hz** và số thông điệp đã nhận.

Mở một thông điệp để xem các trường và giá trị hiện tại của nó.

## Các kiểm tra thường gặp

| Câu hỏi | Cần tìm gì |
| --- | --- |
| GPS có đang gửi dữ liệu không? | `GPS_RAW_INT` ở 2 đến 10 Hz, và `GPS_RTK` nếu bạn dùng [RTK](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/ntrip-rtk/). |
| Vì sao telemetry trong trạm mặt đất chậm? | Tốc độ thấp ở `ATTITUDE`, `VFR_HUD` hoặc `GLOBAL_POSITION_INT`. Tăng tốc độ luồng `SRx_` trên cổng MAVLink của bộ điều khiển bay. |
| Injector của tôi có hoạt động không? | `NAMED_VALUE_FLOAT` dưới COMP 194 (hoặc compid bạn đã đặt). |

Nếu danh sách hiển thị *Đang chờ thông điệp...*, nghĩa là kết nối tới bộ điều khiển bay chưa được thiết lập. Xem [Bộ điều khiển bay](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/inspector/
