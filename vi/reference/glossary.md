# Thuật ngữ

> Giải thích dễ hiểu các thuật ngữ trong tài liệu UAVcast-Pro và Fleet Manager: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Độ cao so với mặt đất (ở đây: so với điểm cất cánh) và so với mực nước biển trung bình. UAVcast-Pro dùng các thuật ngữ này từ v6.5.0, thay cho REL và MSL.

### APN (tên điểm truy cập)

Tên của cổng kết nối của nhà mạng mà modem di động kết nối qua đó. UAVcast-Pro tự nhận diện khi **Tên điểm truy cập APN (tùy chọn)** để trống.

### ArduPilot

Firmware autopilot mã nguồn mở cho multicopter, máy bay, VTOL, rover và tàu thuyền. UAVcast-Pro hoạt động với ArduPilot và với mọi bộ điều khiển bay MAVLink khác, như PX4. Các nút chế độ bay của phần mềm dùng tên chế độ của ArduPilot.

### Khóa xác thực

Khóa Tailscale giúp đăng nhập thiết bị vào tailnet mà không cần trình duyệt. Fleet Manager dùng khóa xác thực để đưa trạm mặt đất vào VPN của tổ chức.

### Tốc độ bit

Số bit mà bộ mã hóa video tạo ra mỗi giây. Mức này phải nằm trong băng thông đường lên của kết nối, và vẫn còn chừa dư một khoảng.

### Camera CSI

Camera gắn vào đầu cáp dẹt của Raspberry Pi, ví dụ Camera Module 3.

### Đích

Trong UAVcast-Pro, một mục trạm mặt đất trong **Trạm mặt đất**: một địa chỉ IP cùng cổng telemetry và cổng video.

### Luồng kép

Phát đồng thời hai camera tới trạm mặt đất, trên hai cổng video.

### Fleet Manager

Bảng điều khiển web của UAVmatrix để theo dõi và điều khiển nhiều drone UAVcast-Pro trong một tổ chức.

### GCS (trạm điều khiển mặt đất)

Phần mềm, và máy tính chạy nó, mà bạn dùng để theo dõi và điều khiển drone: QGroundControl, Mission Planner, MAVProxy.

### Failsafe GCS

Cài đặt của bộ điều khiển bay khiến drone tự xử lý (quay về, hạ cánh, loiter) khi không còn nhận tín hiệu từ trạm mặt đất.

### GGA

Một câu NMEA chứa vị trí của bạn. VRS và các máy chủ NTRIP chọn điểm gắn gần nhất cần nó để tính hiệu chỉnh cho vị trí của bạn.

### H.264

Định dạng nén video mà UAVcast-Pro gửi đi. Mọi trạm mặt đất thông dụng đều giải mã được.

### Heartbeat

Thông điệp MAVLink mà bộ điều khiển bay gửi khoảng mỗi giây để báo “tôi đang ở đây”. *Không có heartbeat* nghĩa là kết nối không truyền MAVLink đọc được.

### Modem HiLink

Modem USB có sẵn bộ định tuyến, tự kết nối và hiện với Linux như một card mạng.

### Injector

Bộ lắng nghe của UAVcast-Pro (HTTP, UDP hoặc serial) biến các giá trị cảm biến của bạn thành thông điệp MAVLink `NAMED_VALUE_FLOAT`.

### Khung hình khóa

Một khung hình video đầy đủ để bộ giải mã có thể bắt đầu giải từ đó. Khung hình khóa dày hơn giúp phục hồi nhanh hơn khi mất gói tin. Đặt bằng **Tốc độ phục hồi luồng**.

### MAVLink

Giao thức truyền thông điệp giữa bộ điều khiển bay và trạm mặt đất.

### Điểm gắn (mountpoint)

Luồng hiệu chỉnh có tên trên máy chủ NTRIP, thường gắn với một trạm gốc hoặc một dịch vụ VRS.

### MQTT

Giao thức nhắn tin mà drone dùng để trao đổi với Fleet Manager, được mã hóa bằng TLS trên cổng 8883.

### NTRIP / máy chủ NTRIP

Giao thức, và máy chủ, để phát hiệu chỉnh GNSS qua internet.

### Mã ghép nối

Mã 8 chữ số mà UAVcast-Pro hiển thị khi bạn kết nối drone với Fleet Manager. Mã có hiệu lực 5 phút và chỉ dùng được một lần.

### Chỉ đọc (đích)

Đích trạm mặt đất chỉ nhận telemetry và không thể thay đổi gì trên phương tiện: lệnh, đổi chế độ, ghi tham số và nhiệm vụ từ đích này đều bị chặn. Áp dụng từ UAVcast-Pro 6.5.3; ở các phiên bản cũ hơn, Chỉ đọc không chặn việc ghi tham số.

### Chỉ đọc (người dùng)

Vai trò người dùng của UAVcast-Pro chỉ được xem các trang, không được đổi cài đặt hoặc điều khiển drone.

### RTCM3

Định dạng thông điệp tiêu chuẩn cho hiệu chỉnh GNSS.

### RTK, RTK Float và RTK Fixed

Định vị động thời gian thực với hiệu chỉnh. Float là nghiệm gần đúng; Fixed là nghiệm chính xác đến mức centimét.

### RTP / UDP

Giao thức truyền tải UAVcast-Pro dùng cho video và telemetry: nhanh, không gửi lại gói, nhờ đó độ trễ thấp.

### SERIALx_PROTOCOL / SERIALx_BAUD

Tham số ArduPilot quy định cổng serial dùng giao thức nào (2 = MAVLink2) và chạy với tốc độ bao nhiêu.

### Liên kết luồng

Trong Fleet Manager, một liên kết gửi video và telemetry của một drone tới một trạm mặt đất trên các cổng riêng của nó.

### sysid / compid

ID hệ thống MAVLink (phương tiện nào) và ID thành phần (bộ phận nào của phương tiện). Bộ điều khiển bay thường có sysid 1, compid 1.

### Tailnet

Mạng Tailscale riêng.

### Tailscale

VPN dựa trên WireGuard. UAVcast-Pro có thể tham gia tailnet của bạn, hoặc mạng của tổ chức Fleet Manager.

### UAVnet

Bộ điều khiển mạng ZeroTier do UAVmatrix lưu trữ tại uavnet.uavmatrix.com. Dịch vụ này đang được ngừng, thay bằng VPN của Fleet Manager; người dùng hiện tại nên chuyển sang Fleet Manager.

### VRS (trạm tham chiếu ảo)

Dịch vụ hiệu chỉnh tính toán hiệu chỉnh cho vị trí của bạn từ một mạng trạm gốc. Cần gửi GGA lên.

### ZeroTier

VPN ngang hàng (peer-to-peer). UAVcast-Pro có thể tham gia mạng ZeroTier riêng của bạn.

Source: https://docs.uavmatrix.com/vi/reference/glossary/
