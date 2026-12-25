# Chi tiết UAV

> Trang của mỗi drone trong Fleet Manager hiển thị telemetry trực tiếp và tình trạng máy tính đồng hành, terminal SSH và nhật ký MAVLink, cùng khởi động lại hoặc xóa.

Mỗi drone có trang riêng. Mở trang bằng nút **Chi tiết** trên thẻ [Fleet](https://docs.uavmatrix.com/vi/fleet-manager/fleet/), từ bảng điều khiển, hoặc bằng nút **Xem UAV** ở cuối bước ghép nối.

Đầu trang hiển thị tên, nhãn trạng thái trực tiếp, **Cần ghép nối lại** nếu cần, tổ chức, **ID** thiết bị và **Lần cuối thấy**. Owner và Admin còn có **Đổi tên** và **Xóa**.

Trang có bốn tab: **Tổng quan**, **Terminal**, **Nhật ký** và **Thao tác**.

## Tổng quan

Dữ liệu trực tiếp, được đẩy về trình duyệt ngay khi nhận được.

![Tab Tổng quan trong chi tiết UAV với thẻ Ứng dụng UAVcast và thẻ MAVLink / Bộ điều khiển bay](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Tab Tổng quan của một VTOL đã arm ở AUTO: thẻ Ứng dụng UAVcast với Nhiệt độ CPU, CPU, Bộ nhớ và Đĩa, và thẻ MAVLink / Bộ điều khiển bay với pin, GPS, độ cao và hướng.*

**Ứng dụng UAVcast** mô tả máy tính đồng hành: trạng thái kết nối (**Đã kết nối**, **Đang chờ dữ liệu...** hoặc **Đang kết nối...**), **Tên máy**, **Thời gian chạy**, **Nhiệt độ CPU**, **CPU**, mức sử dụng **Bộ nhớ** và **Đĩa**, các dịch vụ UAVcast-Pro cùng trạng thái, và địa chỉ mạng của drone (LAN và VPN). Thẻ này cũng có các nút [mở UAVcast-Pro từ xa](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remote-uavcast/): **Mở qua Proxy** và, khi drone nằm trên VPN, **Mở qua VPN**.

**MAVLink / Bộ điều khiển bay** hiển thị những gì bộ điều khiển bay báo cáo: **ĐÃ ARM** hoặc **ĐÃ DISARM**, các nhãn **FAILSAFE** và **Failsafe GCS**, **Pin**, **GPS** (số vệ tinh và trạng thái định vị), **Độ cao** và **Hướng**.

> **Theo dõi Nhiệt độ CPU vào những ngày nóng**
>
> Raspberry Pi nóng lên sẽ chạy chậm lại, và video là thứ đầu tiên bị ảnh hưởng. Nếu **Nhiệt độ CPU** tăng trong chuyến bay, xem [Sụt áp và giảm xung nhịp](https://docs.uavmatrix.com/vi/troubleshooting/undervoltage-and-throttling/).

### Trạm mặt đất đã kết nối

Bên dưới các thẻ, **Trạm mặt đất đã kết nối** liệt kê các trạm mặt đất nhận luồng của drone này, với các công tắc **Video** và **Telemetry** cùng **Tạm dừng** / **Tiếp tục**. **Thêm GCS** (Owner và Admin) gắn thêm một trạm mặt đất khác vào drone này. Nút này tạo cùng liên kết luồng như **Mạng → Liên kết luồng**, dùng các cổng trống tiếp theo trên trạm mặt đất đó, rồi gửi đích mới tới drone. Xem [Liên kết luồng](https://docs.uavmatrix.com/vi/fleet-manager/network/stream-bindings/).

## Terminal

Phiên SSH trên trình duyệt tới máy tính đồng hành, qua kết nối mã hóa của Fleet Manager. Không cần chuyển tiếp cổng hay VPN. Chỉ Owner và Admin. Drone phải trực tuyến.

Chọn **Kết nối** để mở shell. Các nút lệnh nhanh sẽ chạy sẵn những kiểm tra thường dùng: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` và `ps aux`. **Ngắt kết nối** sẽ đóng phiên.

![Tab Terminal với phiên SSH hiển thị kết quả df -h và các nút lệnh nhanh](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Tab Terminal đã kết nối tới một drone ngoài hiện trường, sau khi chạy lệnh nhanh df -h.*

> **Đây là shell trực tiếp trên phương tiện bay**
>
> Terminal là một shell thật trên máy tính đồng hành. Khởi động lại dịch vụ hoặc mạng khi drone đang bay có thể làm mất telemetry và video. Hãy dùng khi drone ở mặt đất, trừ khi bạn biết rõ một lệnh làm gì.

## Nhật ký

Chế độ xem trực tiếp các thông điệp telemetry và heartbeat mà drone gửi tới Fleet Manager, có bộ lọc **Telemetry** và **Heartbeat**, **Tự cuộn**, **Tạm dừng** và nút Xóa. **Tải nhật ký xuống** lưu nội dung đang hiển thị thành tệp văn bản (`mavlink-log-<id>-<time>.txt`). Tệp này hữu ích khi bạn gửi email cho bộ phận hỗ trợ kèm số phiếu (phiếu hỗ trợ chỉ nhận ảnh đính kèm).

Đây là nhật ký trực tiếp, không phải kho lưu nhật ký bay. Fleet Manager có lưu telemetry cho [lịch sử bay](https://docs.uavmatrix.com/vi/fleet-manager/map/flight-history/), nhưng không lưu hay xuất các tệp DataFlash hoặc `.tlog`. Những tệp này vẫn nằm trên bộ điều khiển bay và trong phần mềm trạm mặt đất của bạn.

![Tab Nhật ký với danh sách cuộn các mục telemetry và heartbeat cùng các công tắc Telemetry, Heartbeat và Tự cuộn](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Tab Nhật ký đang phát các mục TELEMETRY và HEARTBEAT, với Telemetry, Heartbeat và Tự cuộn đang bật.*

## Thao tác

**Thao tác hệ thống** có **Khởi động lại** (khởi động lại máy tính đồng hành) và **Tắt máy** (tắt nguồn máy tính đồng hành). Cả hai đều cần drone trực tuyến. Để xác nhận, bạn nhập tên thao tác.

Các thao tác này chỉ tác động lên máy tính đồng hành, không tác động lên bộ điều khiển bay. Việc tắt máy không thể hoàn tác từ xa: phải có người ngắt nguồn rồi bật lại drone.

![Tab Thao tác với thẻ Thao tác hệ thống và các nút Khởi động lại và Tắt máy](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Tab Thao tác với hộp thoại Xác nhận khởi động lại đang mở, yêu cầu nhập reboot để xác nhận.*

## Đổi tên

Chọn **Đổi tên**, nhập tên mới trong **Sửa UAV** rồi lưu. Tên sẽ được đồng bộ sang UAVcast-Pro khi drone trực tuyến.

## Xóa

**Xóa** sẽ xóa drone khỏi tổ chức và hủy ghép nối. Xem [Ghép nối lại, xóa hoặc chuyển drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/vi/fleet-manager/fleet/uav-details/
