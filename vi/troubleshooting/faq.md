# Câu hỏi thường gặp

> Trả lời ngắn gọn về phần cứng UAVcast-Pro, modem LTE, trạm mặt đất, cổng, hoạt động khi không có internet, giấy phép, cập nhật, ghi hình và ghép nối Fleet Manager.

## Phần cứng và cài đặt

### Tôi có cần modem LTE không?

Không. UAVcast-Pro chạy trên mọi kết nối IP: 4G/LTE, Wi-Fi hoặc Ethernet. Modem giúp bạn bay ra ngoài phạm vi Wi-Fi. Nhiều người vận hành thử nghiệm trên Wi-Fi, rồi chuyển sang modem trước khi bay bằng **Mạng → Ưu tiên mạng → Ưu tiên modem (chế độ ngoài trời)**.

### Những máy tính nào chạy được UAVcast-Pro?

Mọi board hoặc PC Linux 64-bit chạy arm64 hoặc amd64, dùng Raspberry Pi OS, Debian hoặc Ubuntu: Raspberry Pi Zero 2 W, 3, 4 và 5, NVIDIA Jetson, Orange Pi và mini PC x86. Raspberry Pi 4 hoặc 5 là lựa chọn thoải mái cho video. Xem [Phần cứng được hỗ trợ](https://docs.uavmatrix.com/vi/reference/supported-hardware/).

### Những bộ điều khiển bay nào được hỗ trợ?

Bộ điều khiển bay nào dùng MAVLink qua USB hoặc cổng TELEM đều được: ArduPilot (Copter, Plane, Rover, VTOL và các loại phương tiện khác) và PX4, trên các board họ Pixhawk và Cube, Matek và tương tự. Telemetry, video và định tuyến tới trạm mặt đất đều hoạt động với bất kỳ loại nào trong số đó. Các nút chế độ bay trong Bản đồ bay và Fleet Manager dùng tên chế độ của ArduPilot; với PX4, hãy đổi chế độ từ trạm mặt đất của bạn.

### Tôi có thể kết nối qua cổng USB của bộ điều khiển bay không?

Có, và đây là cách đơn giản nhất: cắm vào rồi để **Cổng** ở **Tự động**. Dùng cáp ngắn có truyền dữ liệu. Xem [Không có heartbeat MAVLink](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/) nếu không tìm thấy bộ điều khiển bay.

## Trạm mặt đất và mạng

### Những trạm mặt đất nào dùng được?

Mọi phần mềm nhận MAVLink qua UDP, gồm QGroundControl, Mission Planner và MAVProxy. Video là H.264 qua RTP/UDP, và QGroundControl cùng Mission Planner phát trực tiếp được. GStreamer và VLC cũng dùng được: xem [Trạm mặt đất và video](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/).

### Có thể để nhiều trạm mặt đất cùng xem không?

Có. Thêm một đích cho mỗi máy tính trong **Trạm mặt đất**, mỗi đích có công tắc video và telemetry riêng. Dùng **Chỉ đọc** cho các trạm chỉ cần xem. Xem [Phát luồng tới nhiều trạm mặt đất](https://docs.uavmatrix.com/vi/guides/multiple-ground-stations/).

### UAVcast-Pro dùng những cổng nào?

Mặc định, telemetry gửi tới UDP **14550** và video tới UDP **5600** trên mỗi trạm mặt đất. Camera thứ hai dùng cổng video + 1, còn âm thanh dùng cổng video + 2. Giao diện web chạy ở cổng **80**. Danh sách đầy đủ có trong [Cổng và giao thức](https://docs.uavmatrix.com/vi/reference/ports-and-protocols/).

### Tôi có cần chuyển tiếp cổng trên router không?

Không. Qua 4G, hãy đặt drone và trạm mặt đất trên cùng một VPN: VPN của Fleet Manager (đi kèm giấy phép của bạn), hoặc mạng Tailscale hay ZeroTier của riêng bạn. Drone gửi telemetry và video tới địa chỉ VPN của trạm mặt đất. Xem [Bay ngoài tầm nhìn qua 4G](https://docs.uavmatrix.com/vi/guides/bvlos-4g/).

### Tôi vẫn kết nối qua TCP 5760 được không?

Không. Từ v6.5.0, TCP 5760 đã đóng, nên chỉ các trạm mặt đất bạn thêm mới nhận được dữ liệu. Thêm máy tính của bạn làm đích và dùng UDP.

### Hệ thống có hoạt động khi không có internet không?

Có. Kết nối bộ điều khiển bay, telemetry và video khởi động ngay khi bật nguồn mà không chờ internet, nên mạng Wi-Fi nội bộ hoặc đường truyền radio vẫn dùng được. Kích hoạt giấy phép cần internet một lần. Sau đó, việc kiểm tra giấy phép thất bại do mất kết nối sẽ không vô hiệu hóa thiết bị.

## Giấy phép và tài khoản

> Bạn cần giấy phép UAVcast-Pro để kích hoạt drone. Hãy mua giấy phép tại cửa hàng UAVmatrix.
>
> [Mua UAVcast-Pro](https://uavmatrix.com/vi/checkout) · [Xem gói và giá](https://uavmatrix.com/vi/products)

### Giấy phép không kích hoạt được. Tôi phải làm gì?

Xem [Giấy phép không kích hoạt được](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/). Nguyên nhân thường gặp là gõ sai khóa, hết suất thiết bị trống, hoặc thiết bị không có internet.

### Điều gì xảy ra khi giấy phép hết hạn?

UAVcast-Pro bị khóa: giao diện web chỉ mở được **Ứng dụng**, còn telemetry, video và các dịch vụ khác dừng cho tới khi bạn gia hạn. Hãy gia hạn tại cửa hàng trước ngày hết hạn, rồi xác thực khóa trên drone. Xem [Khi giấy phép hết hạn](https://docs.uavmatrix.com/vi/get-started/license-activation/#when-a-license-expires).

### Fleet Manager có được gộp trong giấy phép của tôi không?

Có. Fleet Manager, kể cả VPN của nó, được gộp trong giấy phép UAVcast-Pro của bạn mà không tốn thêm phí.

### Tôi đã thay thẻ SD. Tôi có cần giấy phép mới không?

Không cần, nhưng thiết bị được tính là mới và chiếm một suất. Hủy đăng ký mục cũ trong **Ứng dụng → Quản lý giấy phép → Thiết bị đã kích hoạt**.

### Fleet Manager có phải sản phẩm riêng không?

Fleet Manager là bảng điều khiển web của UAVmatrix để quản lý nhiều drone tại [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Nó được gộp trong giấy phép UAVcast-Pro của bạn. Bạn đăng nhập bằng tài khoản uavmatrix.com, và mỗi drone bạn ghép nối cần một giấy phép UAVcast-Pro còn hiệu lực, do một thành viên trong tổ chức của bạn sở hữu. Xem [Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/).

### Làm sao để ghép nối drone với Fleet Manager?

Trong UAVcast-Pro, mở **Quản lý đội bay** và nhấn **Kết nối tới Fleet Manager**. Nhập mã 8 chữ số vào Fleet Manager tại **Đội bay → Ghép nối thiết bị** trong vòng 5 phút. Xem [Ghép nối UAV đầu tiên](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/) và, nếu thất bại, [Mã ghép nối không hợp lệ hoặc đã hết hạn](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/).

## Cập nhật và dữ liệu

### Làm sao để cập nhật UAVcast-Pro?

Vào **Ứng dụng → Cập nhật ứng dụng**, chọn phiên bản trong **Chọn phiên bản để cập nhật** và nhấn **Cập nhật ngay**. Nếu thẻ hiển thị **Đang chờ khởi động lại**, nhấn **Khởi động lại ngay**. Bạn cũng có thể chạy lại trình cài đặt.

### Tôi có thể nhập cài đặt từ v4 hoặc v5 không?

Không. v6 dùng cơ sở dữ liệu mới, nên hãy thiết lập lại sau khi cài mới. Trong v6, dùng **Ứng dụng → Cơ sở dữ liệu → Sao lưu cơ sở dữ liệu** và **Khôi phục cơ sở dữ liệu** để chuyển cài đặt giữa các lần cài.

### UAVcast-Pro có ghi video được không?

Có, từ v6.5.1. Nó ghi camera 1 và 2 từ bản đồ bay, hoặc tự động khi drone đã arm, cùng với nhật ký telemetry. Xem [Ghi lại chuyến bay và xem lại](https://docs.uavmatrix.com/vi/guides/recording-flight-review/).

### UAVcast-Pro lưu file ở đâu?

Trong `/opt/uavcast-pro`: cơ sở dữ liệu `uavcast.db`, các thư mục `logs/`, `recordings/` và `missions/`. Xem [Dịch vụ và file](https://docs.uavmatrix.com/vi/reference/services-and-files/).

### Tôi quên mật khẩu quản trị viên.

Giao diện web không có chức năng đặt lại mật khẩu. Một quản trị viên khác có thể xóa người dùng của bạn trong **Người dùng** rồi tạo lại. Nếu bạn là quản trị viên duy nhất, việc khôi phục không thể tự thực hiện: hãy liên hệ **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kèm các thông tin liệt kê trong [Quên mật khẩu quản trị viên](https://docs.uavmatrix.com/vi/uavcast-pro/users/#forgot-the-admin-password).

### Tôi nhận trợ giúp ở đâu?

Thu thập log như mô tả trong [Thu thập log hỗ trợ](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) và gửi e-mail tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, hoặc hỏi trên [Discord UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/vi/troubleshooting/faq/
