# Khắc phục sự cố Fleet Manager

> Sửa các lỗi thường gặp trong Fleet Manager: lỗi ghép nối, drone kẹt ở ĐANG GHÉP NỐI hoặc ngoại tuyến, cần ghép nối lại, mất luồng và lệnh thất bại.

Bắt đầu từ những gì bạn thấy. Mỗi dòng đều có liên kết tới cách khắc phục, ở ngay bên dưới hoặc trên các trang [khắc phục sự cố](https://docs.uavmatrix.com/vi/troubleshooting/) dùng chung.

| Bạn thấy gì | Nguyên nhân có thể | Xem |
| --- | --- | --- |
| **Mã ghép nối không hợp lệ**, **Mã ghép nối này đã hết hạn**, **Mã ghép nối này đã được sử dụng** | Nhập sai, mã đã quá 5 phút, hoặc mã đã được dùng | [Mã ghép nối không hợp lệ hoặc đã hết hạn](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/) |
| **Không có thành viên nào của tổ chức này sở hữu giấy phép** | Giấy phép mua bằng email không phải thành viên | [Giấy phép mua bằng email khác](https://docs.uavmatrix.com/vi/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **UAV này đã được ghép nối với một tổ chức** | Drone vẫn thuộc về tổ chức khác | [Chuyển drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro hiển thị **Không tìm thấy giấy phép hợp lệ** hoặc **Giấy phép không hợp lệ hoặc chưa kích hoạt** | Giấy phép chưa được kích hoạt trên drone, đã hết hạn hoặc đã được hoàn tiền | [Giấy phép không kích hoạt được](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/) |
| Không có nút **Ghép nối thiết bị** | Bạn là Người xem | [Vai trò và quyền hạn](https://docs.uavmatrix.com/vi/fleet-manager/team/roles-and-permissions/) |
| Drone kẹt ở **ĐANG GHÉP NỐI** | Drone chưa kết nối tới bộ môi giới | [Kẹt ở ĐANG GHÉP NỐI](https://docs.uavmatrix.com/vi/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Drone **NGOẠI TUYẾN** | Không có internet, cổng 8883 bị chặn, hoặc UAVcast-Pro không chạy | [Drone ngoại tuyến trong Fleet Manager](https://docs.uavmatrix.com/vi/troubleshooting/drone-offline-fleet-manager/) |
| **Cần ghép nối lại** | Chứng chỉ kết nối cũ | [Ghép nối lại drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **NO MAVLINK** trên bản đồ | UAVcast-Pro không có dữ liệu từ bộ điều khiển bay | [Không có heartbeat MAVLink](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/) |
| Liên kết luồng bị lỗi: **Không gửi được cấu hình đến drone - drone có thể đang ngoại tuyến** | Drone ngoại tuyến hoặc không xác nhận trong 15 giây | [Không lưu được liên kết luồng](https://docs.uavmatrix.com/vi/fleet-manager/troubleshooting/#binding-wont-save) |
| Liên kết đã có, nhưng trạm mặt đất không có telemetry hoặc video | Tường lửa, sai cổng, hoặc luồng đã bị tắt | [Không có luồng tại trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Trạm mặt đất đã vào VPN nhưng không truy cập được drone | Loại thiết bị, drone không có trong VPN, hoặc UDP bị chặn | [Đã kết nối VPN nhưng không truy cập được drone](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/) |
| Lệnh không chạy, **Cần nâng cấp UAVcast** | Drone ngoại tuyến, vai trò Người xem, hoặc UAVcast-Pro cũ | [Lệnh thất bại](https://docs.uavmatrix.com/vi/fleet-manager/troubleshooting/#commands-fail) |
| **Yêu cầu đã hết thời gian chờ. Có thể không truy cập được UAVcast.** khi mở UAVcast-Pro từ xa | Kết nối chậm qua proxy | [Proxy chậm hoặc không đầy đủ](https://docs.uavmatrix.com/vi/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| Email lời mời không bao giờ đến | Bộ lọc thư rác, hoặc địa chỉ sai | [Không nhận được lời mời](https://docs.uavmatrix.com/vi/fleet-manager/troubleshooting/#invitation-not-received) |

## Kẹt ở ĐANG GHÉP NỐI

**ĐANG GHÉP NỐI** nghĩa là Fleet Manager đã chấp nhận mã và đang chờ heartbeat đầu tiên của drone qua MQTT.

1. Xem trang **Quản lý đội bay** của UAVcast-Pro. Nếu vẫn hiển thị **Đang chờ Manager xác nhận ghép cặp...**, drone chưa tải được chứng chỉ của nó. Kiểm tra xem drone có internet không.

2. Kiểm tra TCP 8883 đi ra từ drone:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Nếu bạn nhập một mã **cũ** của cùng drone (ví dụ sau khi chọn **Kết nối tới Fleet Manager** hai lần), UAVcast-Pro sẽ không chờ mã đó. Chọn **Ngắt kết nối khỏi Fleet** nếu có hiển thị, lấy mã mới rồi ghép nối lại vào cùng tổ chức. Drone vẫn giữ bản ghi của nó.

Drone có 15 phút sau khi mã hết hạn để tải chứng chỉ. Sau thời gian đó, hãy ghép nối lại.

## Không lưu được liên kết luồng

Fleet Manager chỉ lưu liên kết sau khi drone xác nhận. Kiểm tra drone hiển thị **TRỰC TUYẾN**, rồi thử lại. Nếu drone đang trực tuyến nhưng liên kết vẫn lỗi, drone có thể chưa có trong VPN: kiểm tra **Mạng → Thiết bị đã kết nối** với loại **UAV**, hoặc dùng **Đẩy lên drone**.

## Không có luồng tại trạm mặt đất

1. Trong **Mạng → Liên kết luồng**, kiểm tra **Video** và **Telemetry** đã được bật và ghi lại các **Cổng**.
2. Kiểm tra phần mềm trạm mặt đất có lắng nghe đúng các cổng đó không. Chỉ drone đầu tiên trên một laptop dùng 5600 / 14550; mỗi drone tiếp theo có cổng riêng.
3. Cho phép UDP đi vào trên các cổng đó trong tường lửa của laptop. Trên Windows, cho phép QGroundControl hoặc Mission Planner trên mạng **Private** và **Public**.
4. Chạy `tailscale status` trên laptop và kiểm tra drone có trong danh sách.

Chi tiết hơn: [Không có telemetry trong trạm mặt đất](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/) và [Không có video trong trạm mặt đất](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/).

## Lệnh thất bại

- Drone phải **TRỰC TUYẾN**.
- Chỉ Chủ sở hữu và Quản trị viên mới gửi được lệnh. Người xem không thấy nút lệnh, và máy chủ từ chối lệnh từ họ.
- Arm, disarm và hiệu chuẩn trước chuyến bay cần UAVcast-Pro 6.3.0_rc13 trở lên. [Cập nhật UAVcast-Pro](https://docs.uavmatrix.com/vi/get-started/updating/).
- Bộ điều khiển bay có thể từ chối lệnh, ví dụ arm khi kiểm tra trước khi arm không đạt. Đọc thông báo của nó trong cửa sổ bật lên trên bản đồ hoặc tab **Nhật ký**.

## Proxy chậm hoặc không đầy đủ

**Mở qua Proxy** chuyển từng yêu cầu trang qua kết nối của drone, mỗi yêu cầu tối đa 30 giây, và không mang các tính năng trực tiếp (WebSocket). Khi kết nối di động yếu, hãy chờ trang tải xong, hoặc tham gia VPN rồi dùng **Mở qua VPN**. Xem [Mở UAVcast-Pro từ xa](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remote-uavcast/).

## Không nhận được lời mời

Nhờ người đó kiểm tra thư rác. Trên trang **Nhóm**, kiểm tra email trong mục **Lời mời đang chờ**. Nếu email sai, chọn **Thu hồi** rồi mời lại. Lời mời hết hạn sau 7 ngày.

## Vẫn chưa xử lý được

Mở phiếu từ nút hỗ trợ kèm ảnh chụp màn hình, hoặc gửi email tới [support@uavmatrix.com](mailto:support@uavmatrix.com). Ghi kèm tên drone và ID thiết bị (trên trang UAV của drone). Gửi email bộ nhật ký UAVcast-Pro (tệp ZIP) tới [support@uavmatrix.com](mailto:support@uavmatrix.com) kèm số phiếu, vì phiếu chỉ nhận ảnh. Xem [Hỗ trợ](https://docs.uavmatrix.com/vi/fleet-manager/support/) và [Thu thập nhật ký](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/vi/fleet-manager/troubleshooting/
