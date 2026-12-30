# Câu hỏi thường gặp về Fleet Manager

> Trả lời các câu hỏi thường gặp về Fleet Manager: số lượng drone, giấy phép, VPN, trạm mặt đất, ArduPilot và PX4, thời gian lưu dữ liệu và chuyển drone.

### Tôi cần gì để dùng Fleet Manager?

Một tài khoản UAVmatrix, và các drone chạy UAVcast-Pro đã kích hoạt giấy phép. Giấy phép của mỗi drone phải thuộc về một thành viên trong tổ chức bạn. Xem [Giấy phép và suất](https://docs.uavmatrix.com/vi/fleet-manager/licenses/).

### Fleet Manager có tốn thêm phí không?

Không. Fleet Manager được bao gồm trong giấy phép UAVcast-Pro của bạn. Không có gói đăng ký riêng, và thành viên nhóm không mất phí.

### Tôi có thể quản lý bao nhiêu drone?

Bản thân Fleet Manager không giới hạn số lượng. Mỗi drone cần một lần kích hoạt giấy phép UAVcast-Pro riêng, nên số drone phụ thuộc vào giấy phép và suất thiết bị bạn có.

### Thành viên nhóm có cần giấy phép không?

Không. Bạn có thể mời bao nhiêu Quản trị viên và Người xem tùy ý. Xem [Mời nhóm của bạn](https://docs.uavmatrix.com/vi/fleet-manager/team/).

### Có những vai trò nào?

**Chủ sở hữu**, **Quản trị viên** và **Người xem**. Không có vai trò “Thành viên”. Xem [Vai trò và quyền hạn](https://docs.uavmatrix.com/vi/fleet-manager/team/roles-and-permissions/).

### Mã ghép nối lấy ở đâu?

Lấy từ chính drone. Trong UAVcast-Pro, mở **Quản lý đội bay → Kết nối tới Fleet Manager**. Màn hình sẽ hiển thị mã gồm 8 chữ số, có hiệu lực trong 5 phút. Bạn nhập mã đó vào Fleet Manager tại **Đội bay → Ghép nối thiết bị**. Xem [Thêm drone đầu tiên vào Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/).

### Fleet Manager có hoạt động qua 4G/LTE không?

Có. Drone kết nối ra ngoài tới Fleet Manager qua TCP 8883, nên vẫn hoạt động sau NAT của nhà mạng mà không cần IP công khai. Nhà mạng không được chặn cổng 8883.

### Tôi có cần VPN không?

Không. Fleet Manager không còn chạy VPN riêng nữa. Fleet Manager hiển thị, lập bản đồ và điều khiển drone qua kết nối mã hóa riêng của drone, không cần thiết lập gì. Để bay từ MavCraft, hãy kết nối qua liên kết trực tiếp (Direct link) của drone, không cần VPN. Chỉ QGroundControl và Mission Planner cần mạng tới drone, và khi đó bạn dùng VPN Tailscale hoặc ZeroTier riêng của drone. Xem [Kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/).

### Một trạm mặt đất có nhận được nhiều drone không?

Có. Trong MavCraft, hãy kết nối từng drone bằng Connect ID của nó. Với QGroundControl hoặc Mission Planner qua VPN riêng của bạn, hãy thêm một đích trong UAVcast-Pro cho mỗi drone, mỗi đích có các cổng riêng. Xem [Phát MAVLink và video tới nhiều trạm mặt đất](https://docs.uavmatrix.com/vi/guides/multiple-ground-stations/).

### Tôi có thể dùng mạng ZeroTier hoặc Tailscale riêng của mình không?

Có. Thiết lập Tailscale hoặc ZeroTier trong UAVcast-Pro, và Fleet Manager sẽ không can thiệp vào mạng đó. Việc ghép nối không còn bước VPN, và Fleet Manager không còn chạy VPN riêng, nên mạng riêng của bạn chính là cách để QGroundControl hoặc Mission Planner kết nối tới drone.

### Có hoạt động với ArduPilot và PX4 không?

Fleet Manager hoạt động với mọi bộ điều khiển bay MAVLink mà UAVcast-Pro giao tiếp được, ArduPilot hoặc PX4: bản đồ trực tiếp, telemetry, trạng thái và terminal đều giống nhau. Các điều khiển chế độ bay dùng chế độ của ArduPilot cho Copter, Plane, Rover và Sub, còn danh sách lệnh nhiệm vụ theo cách đặt tên của ArduPilot, nên với PX4, hãy đổi chế độ và lập kế hoạch nhiệm vụ từ trạm mặt đất.

### Tôi có thể chỉ dùng Fleet Manager để bay drone không?

Fleet Manager có thể đổi chế độ, arm, cũng như bắt đầu, tạm dừng và dừng nhiệm vụ. Nó không được thiết kế để điều khiển cần gạt thủ công. Luôn để phi công điều khiển bằng trạm mặt đất hoặc bộ điều khiển RC, và tuân thủ quy định địa phương.

### Lịch sử bay được lưu trong bao lâu?

Mặc định tối đa 1 năm. Chủ sở hữu và Quản trị viên có thể rút ngắn xuống 7, 14, 30, 60 hoặc 90 ngày hoặc 6 tháng. Xem [Lịch sử bay](https://docs.uavmatrix.com/vi/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Tôi có thể xuất nhật ký bay không?

Hiện chưa được. Fleet Manager phát lại chuyến bay trên bản đồ nhưng không xuất tệp hay lưu `.tlog`, DataFlash hoặc video.

### Fleet Manager có gửi cảnh báo qua email không?

Chưa. Trạng thái hiển thị trực tiếp trên bản đồ, danh sách đội bay và trang UAV. Xem [Chỉ báo trạng thái và thông báo](https://docs.uavmatrix.com/vi/fleet-manager/alerts-and-status/).

### Điều gì xảy ra khi drone mất kết nối?

Sau 20 giây không có dữ liệu, drone được hiển thị là **OFFLINE**, và tự kết nối lại khi đường kết nối trở lại. Failsafe của bộ điều khiển bay quyết định phương tiện sẽ làm gì; Fleet Manager không gửi lệnh nào khi mất kết nối.

### Làm sao để chuyển drone sang tổ chức khác?

Xóa drone khỏi tổ chức hiện tại (thao tác này xóa lịch sử của drone ở đó), rồi ghép nối vào tổ chức mới. Xem [Xóa hoặc chuyển drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/).

### Tôi đã mua giấy phép bằng email khác. Giờ phải làm sao?

Mời email đó vào tổ chức, hoặc nhờ bộ phận hỗ trợ thêm email đó làm email giấy phép bổ sung cho tài khoản của bạn. Xem [Giấy phép mua bằng email khác](https://docs.uavmatrix.com/vi/fleet-manager/licenses/#licenses-bought-with-another-email).

### Có ứng dụng di động không?

Có [Chế độ xem gọn](https://docs.uavmatrix.com/vi/fleet-manager/lite-view/) dành cho điện thoại, chạy trên trình duyệt.

### Dữ liệu của tôi có an toàn không?

Mỗi drone có chứng chỉ TLS máy khách riêng, kết nối với Fleet Manager qua kết nối mã hóa riêng của nó, và vai trò được áp dụng trên máy chủ. Xem [Bảo mật và quyền riêng tư](https://docs.uavmatrix.com/vi/fleet-manager/security/).

Source: https://docs.uavmatrix.com/vi/fleet-manager/faq/
