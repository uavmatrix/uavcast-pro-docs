# Tab Radio

> Xem giá trị PWM kênh RC trực tiếp và RSSI từ bộ điều khiển bay trong tab Radio của UAVcast-Pro, để kiểm tra công tắc trên tay cầm và chuyển camera bằng RC.

Tab Radio hiển thị tín hiệu RC mà bộ điều khiển bay nhận được từ tay cầm của bạn: giá trị PWM của từng kênh và RSSI (cường độ tín hiệu). Dùng nó để kiểm tra việc gán công tắc, chẳng hạn kênh bạn dùng để [chuyển camera bằng RC](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/), mà không cần kết nối trạm mặt đất. Mở **Bản đồ bay → Radio**.

![Tab Radio với huy hiệu RSSI, bốn kênh chính và các kênh phụ, tất cả đều ở 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Bản đồ bay → Radio trên thiết bị thử nghiệm không có bộ thu RC, nên mọi kênh đều hiển thị 0.*

## Những gì bạn thấy

- **RSSI**: cường độ tín hiệu của bộ thu, lấy từ bộ điều khiển bay, được đánh giá **Không có tín hiệu**, **Yếu**, **Trung bình**, **Tốt** hoặc **Rất tốt**. Cần thiết lập RSSI trên bộ điều khiển bay (`RSSI_TYPE` trên ArduPilot).
- **Điều khiển chính**: **Kênh 1 - Roll**, **Kênh 2 - Pitch**, **Kênh 3 - Ga** và **Kênh 4 - Yaw**, theo bố cục của Mission Planner.
- **Kênh phụ**: các kênh còn lại.

Giá trị PWM thường nằm trong khoảng từ 1000 (tối thiểu) đến 2000 (tối đa). Kênh không bao giờ thay đổi nghĩa là kênh đó chưa được gán trên tay cầm, hoặc bộ thu không gửi kênh đó.

Các giá trị lấy từ thông điệp `RC_CHANNELS` của bộ điều khiển bay, nên chúng chỉ cập nhật khi kết nối tới bộ điều khiển bay ở trạng thái **Đã kết nối**.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/flight-map/radio/
