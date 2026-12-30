# Phương tiện, Đầu ra và Kiểm tra trước bay

> Arm, cất cánh, đổi chế độ bay và kiểm tra tình trạng phương tiện trong MavCraft GCS. Di chuyển servo và relay, chạy chức năng AUX của RC, và thiết lập danh sách kiểm tra trước bay.

Ba thẻ ở mép phải này nói về phương tiện trước mặt bạn.

## Hành động

![Mục Hành động của ngăn Phương tiện: Trượt để arm, Arm và cất cánh 10 m, Arm và bắt đầu nhiệm vụ, RTL, Hạ cánh, Độ cao cất cánh 10 m, và Tốc độ mặt đất với nút Đặt](https://docs.uavmatrix.com/vi/img/mavcraft/settings/vehicle-actions.webp)

- **Trượt để arm:** kéo núm trượt đi hết đường. Trượt lần nữa để disarm.
- **Arm và cất cánh:** arm rồi bay lên tới **Độ cao cất cánh** bạn đặt phía dưới các nút.
- **Arm và bắt đầu nhiệm vụ:** bay nhiệm vụ đang có trên phương tiện.
- **RTL** quay về home. **Hạ cánh** hạ cánh ngay tại vị trí phương tiện.
- **Tốc độ mặt đất:** đổi tốc độ khi đang bay.

> **cảnh báo**
>
> Động cơ có thể chạy ngay khi phương tiện đã arm. Giữ người tránh xa cánh quạt, và tháo cánh quạt khi thử trên băng thử.

## Chế độ bay

![Mục Chế độ bay với một nút cho mỗi chế độ, như Stabilize, Guided, Loiter và RTL](https://docs.uavmatrix.com/vi/img/mavcraft/settings/vehicle-modes.webp)

Nhấp một chế độ để chuyển sang chế độ đó. Danh sách hiển thị các chế độ mà phương tiện này có. Khi phương tiện đang arm, MavCraft sẽ hỏi trước khi chuyển sang một chế độ cần phi công dùng cần điều khiển.

## Tình trạng

![Mục Tình trạng: RC OK, Phương sai EKF 0.10, rung động, tải CPU và chất lượng kết nối, với các giá trị tốt màu xanh lá](https://docs.uavmatrix.com/vi/img/mavcraft/settings/vehicle-health.webp)

- **Phương sai EKF:** bộ điều khiển bay chắc chắn đến mức nào về vị trí của nó. Màu xanh lá là tốt. ArduPilot cảnh báo ở mức 0.8.
- **Rung động:** trên ba trục, tính bằng m/s². Giữ dưới 30.
- **Tải CPU** của bộ điều khiển bay.
- **Kết nối:** số thông điệp mỗi giây, và số thông điệp bị mất.

## Thiết lập và hiệu chuẩn

![Mục Thiết lập và hiệu chuẩn với các nút cho từng trang thiết lập, và Khởi động lại phương tiện](https://docs.uavmatrix.com/vi/img/mavcraft/settings/vehicle-setup.webp)

Mỗi nút mở một trang trong **Thiết lập**, như khung, la bàn, sóng điều khiển và kiểm tra động cơ. **Khởi động lại phương tiện** khởi động lại bộ điều khiển bay. Nó chỉ hoạt động khi phương tiện đã disarm.

## Đầu ra

Thẻ **Đầu ra** di chuyển servo và bật tắt relay bằng tay, ví dụ cho gripper, đèn hoặc bộ kích hoạt camera.

> **cảnh báo**
>
> Các đầu ra điều khiển động cơ hoặc bề mặt điều khiển có thể làm phương tiện di chuyển. MavCraft ẩn chúng cho đến khi bạn nhấp **+4 đầu ra động cơ**, và sẽ hỏi trước khi gửi bất cứ thứ gì tới chúng hoặc khi phương tiện đang arm. Hãy tháo cánh quạt trước khi thử.

### Đầu ra servo

![Mục Đầu ra servo: một hàng cho mỗi đầu ra với các nút Thấp, Giữa, Cao và Đảo. Đầu ra 9 tên là Gripper và đầu ra 10 tên là Đèn](https://docs.uavmatrix.com/vi/img/mavcraft/settings/outputs-servos.webp)

- **Thấp**, **Giữa** và **Cao** gửi giá trị PWM đó. **Đảo** chuyển sang Thấp hoặc Cao, tùy mức nào xa hơn.
- Nhấp biểu tượng bút chì để **đặt tên cho đầu ra** và đặt giá trị Thấp và Cao. Chúng bắt đầu ở 1100 và 1900 µs, và được lưu cho phương tiện này.
- ArduPilot chỉ cho bạn di chuyển các đầu ra chưa gán, RC passthrough, gripper hoặc sprayer. Các đầu ra khác được đánh dấu **đang dùng**.

### Relay

![Mục Relay với một relay tên là Đèn rọi và các nút Tắt, Bật và Đảo](https://docs.uavmatrix.com/vi/img/mavcraft/settings/outputs-relays.webp)

Mỗi relay đã được thiết lập trên phương tiện có một hàng. Nhấp biểu tượng bút chì để đặt tên cho chúng.

Không thấy relay nào trong danh sách? Đặt chức năng và chân của relay trong Tham số, ví dụ:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Chức năng AUX

![Mục Chức năng AUX với các hàng Camera Trigger, Gripper, Fence Enable và Relay2 On/Off, mỗi hàng có Thấp, Giữa và Cao](https://docs.uavmatrix.com/vi/img/mavcraft/settings/outputs-aux.webp)

Chạy một trong các chức năng AUX của RC trong ArduPilot mà không cần công tắc trên bộ điều khiển từ xa. Chọn một chức năng trong danh sách, rồi nhấp **Thấp**, **Giữa** hoặc **Cao** như thể bạn vừa gạt công tắc. Nhấp **+** để thêm một hàng. Các hàng được lưu cho phương tiện này.

### Đầu ra PX4

![Mục Actuator Offboard trên phương tiện PX4: Actuator 1 trên MAIN 5 và Actuator 2 trên MAIN 6, với Thấp, Giữa và Cao](https://docs.uavmatrix.com/vi/img/mavcraft/settings/px4-actuators.webp)

Trên PX4, bạn có thể di chuyển các đầu ra được đặt thành **Offboard Actuator Set 1** đến **6**. Hãy đặt chức năng đó trong **Thiết lập › Cơ cấu chấp hành** trước. **Đầu ra trực tiếp** hiển thị giá trị trên mọi đầu ra ngay lúc này.

## Kiểm tra trước bay

Thẻ **Kiểm tra trước bay** hiển thị danh sách kiểm tra của bạn, với một danh sách riêng cho copter, máy bay, VTOL và rover. MavCraft chọn danh sách phù hợp với phương tiện đã kết nối. Bộ đếm ở trên cùng hiển thị có bao nhiêu mục đã đạt.

### Kiểm tra của bộ điều khiển bay

![Mục Kiểm tra của bộ điều khiển bay: Không thể arm, với Compass not calibrated màu đỏ và liên kết Sửa](https://docs.uavmatrix.com/vi/img/mavcraft/settings/preflight-autopilot.webp)

Thông tin do chính bộ điều khiển bay báo về việc arm. Nếu không thể arm, mỗi lý do được liệt kê ở đây, và **Sửa** mở trang nơi bạn có thể xử lý.

### Kiểm tra tự động

![Mục Tự động: GPS fix, vệ tinh, pin, EKF và các kiểm tra khác với chấm xanh lá, vàng hoặc đỏ, giá trị hiện tại và giới hạn](https://docs.uavmatrix.com/vi/img/mavcraft/settings/preflight-automatic.webp)

MavCraft đọc các mục này từ phương tiện. Màu xanh lá là đã đạt, màu đỏ là chưa đạt, còn màu vàng nghĩa là chưa có thông tin. Con số màu xám ở bên phải là giới hạn. Nhấp biểu tượng bút chì ở đầu ngăn để đổi giới hạn, hoặc thêm và xóa kiểm tra.

### Kiểm tra thủ công

![Mục Thủ công: danh sách hộp kiểm, như Cánh quạt chắc chắn và không hỏng, và Pin đã được buộc chặt](https://docs.uavmatrix.com/vi/img/mavcraft/settings/preflight-manual.webp)

Những việc chỉ bạn mới nhìn thấy. Đánh dấu chúng khi bạn đi quanh phương tiện. Các dấu đánh được xóa sau mỗi chuyến bay. Dùng biểu tượng bút chì để viết mục của riêng bạn.

### Tùy chọn

![Mục Tùy chọn với Cảnh báo khi arm được bật](https://docs.uavmatrix.com/vi/img/mavcraft/settings/preflight-options.webp)

**Cảnh báo khi arm** sẽ hỏi trước nếu bạn trượt để arm khi còn mục chưa hoàn thành. Tùy chọn này không bao giờ chặn việc arm.

Source: https://docs.uavmatrix.com/vi/mavcraft/settings/vehicle/
