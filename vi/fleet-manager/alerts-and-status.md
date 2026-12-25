# Chỉ báo trạng thái và thông báo

> Ý nghĩa các chỉ báo OFFLINE, NO MAVLINK, GPS, failsafe và pin trong Fleet Manager, cùng thông báo hệ thống, trang trạng thái và cảnh báo.

Fleet Manager hiển thị sự cố ngay tại nơi bạn đang xem: trên bản đồ, trong danh sách đội bay và trên trang của từng drone. Trang này liệt kê mọi chỉ báo và cách xử lý từng loại.

## Chỉ báo của drone

| Chỉ báo | Vị trí | Ý nghĩa | Việc cần kiểm tra trước |
| --- | --- | --- | --- |
| **OFFLINE**, điểm đánh dấu màu xám có biểu tượng đồng hồ | Đội bay, bản đồ, trang UAV | Không nhận được dữ liệu từ UAVcast-Pro trong 20 giây | Kết nối internet của drone và cổng 8883. Xem [Drone offline trong Fleet Manager](https://docs.uavmatrix.com/vi/troubleshooting/drone-offline-fleet-manager/). |
| **NO MAVLINK**, vòng màu cam có dấu **!** | Bản đồ | UAVcast-Pro đang trực tuyến nhưng không nhận được dữ liệu từ bộ điều khiển bay trong 10 giây | Nguồn và cáp của bộ điều khiển bay. Xem [Không có heartbeat MAVLink](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/). |
| Vòng đứt nét màu đỏ, **NO GPS** | Bản đồ | Không có vệ tinh hoặc chưa định vị được | Anten nhìn thấy bầu trời, cáp GPS. |
| Vòng đứt nét màu vàng, **WEAK GPS** | Bản đồ | Ít hơn 6 vệ tinh hoặc chỉ định vị 2D | Chờ đủ vệ tinh trước khi bay. |
| Pin màu vàng / đỏ | Thẻ trong đội bay | Dưới 50 % / dưới 20 % | Lên kế hoạch hạ cánh. |
| **ARMED** | Trang UAV, bảng điều khiển drone, cửa sổ bật lên trên bản đồ | Động cơ đã arm | Coi drone như đang có điện. |
| **FAILSAFE** | Trang UAV, bảng điều khiển drone | Bộ điều khiển bay đang ở chế độ failsafe | Thông báo của bộ điều khiển bay, hiển thị trong cửa sổ bật lên trên bản đồ và **Nhật ký**. |
| **Failsafe GCS** / **Chưa bật failsafe GCS** | Trang UAV, bảng điều khiển drone | Failsafe trạm mặt đất đã được kích hoạt, hoặc chưa được cấu hình | Đặt `FS_GCS_ENABLE` trước khi bay BVLOS. |
| **Cần ghép nối lại** | Đội bay, trang UAV | Drone dùng chứng chỉ kết nối cũ | [Ghép nối lại drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Tín hiệu** yếu | Cửa sổ bật lên trên bản đồ | Thời gian khứ hồi tới drone trên 600 ms, hoặc ba lần ping không có phản hồi | Vùng phủ sóng di động, hoặc kết nối bị nghẽn. |

Chỉ báo cập nhật trực tiếp khi trang đang mở. Fleet Manager kiểm tra drone ngoại tuyến mỗi 5 giây.

![Cận cảnh bản đồ với các điểm đánh dấu OFFLINE, NO MAVLINK và WEAK GPS](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Cận cảnh bốn điểm đánh dấu: một drone khỏe mạnh, một drone OFFLINE có biểu tượng đồng hồ, một drone NO MAVLINK có vòng màu cam và một drone WEAK GPS có vòng đứt nét màu vàng.*

## Nhật ký hoạt động

Các thay đổi của nhóm (ghép nối, xóa drone, liên kết luồng, lời mời, thay đổi vai trò, VPN) được ghi vào **Hoạt động gần đây** trên [Bảng điều khiển](https://docs.uavmatrix.com/vi/fleet-manager/dashboard/), kèm người thực hiện.

## Thông báo hệ thống

Khi UAVmatrix có lịch bảo trì hoặc sự cố, một biểu ngữ sẽ hiện ở đầu mọi trang: màu xanh dương cho thông tin, màu hổ phách cho cảnh báo, màu đỏ cho mức nghiêm trọng. Khi bạn đóng biểu ngữ, nó sẽ ẩn cho đến khi bạn mở Fleet Manager trong một phiên trình duyệt mới.

## Trang trạng thái

**Hệ thống → Trạng thái** (trang **Trạng thái hệ thống**) cho biết Fleet Manager có đang hoạt động bình thường hay không: **Tất cả hệ thống hoạt động bình thường**, hoặc **Chúng tôi đang gặp một số sự cố** cùng với mục **Sự cố đang diễn ra**. **Sự cố trước đây** liệt kê các sự cố đã được xử lý gần nhất, kèm **Độ phân giải**. Hãy kiểm tra trang này đầu tiên khi nhiều drone cùng lúc ngoại tuyến.

![Trang Trạng thái hệ thống với dòng Tất cả hệ thống hoạt động bình thường và danh sách sự cố trước đây](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Trạng thái hệ thống hiển thị Tất cả hệ thống hoạt động bình thường và hai mục Sự cố trước đây được đánh dấu Đã giải quyết.*

## Cảnh báo qua email và webhook

Hiện Fleet Manager chưa gửi cảnh báo qua email, SMS hay webhook cho các sự kiện của drone (ví dụ pin yếu hoặc drone ngoại tuyến). Hãy mở sẵn bản đồ hoặc danh sách đội bay trong phòng điều khiển, và dựa vào failsafe của chính bộ điều khiển bay để xử lý khi pin yếu hoặc mất kết nối.

Source: https://docs.uavmatrix.com/vi/fleet-manager/alerts-and-status/
