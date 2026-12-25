# An toàn

> Đặt phương tiện ArduPilot hoặc PX4 của bạn làm gì khi pin yếu, mất sóng điều khiển hoặc mất trạm mặt đất, cùng độ cao quay về, tốc độ hạ cánh và hàng rào địa lý trong MavCraft GCS.

Thẻ **An toàn** ở mép phải đặt phương tiện tự làm gì khi có sự cố. Các cài đặt này là tham số trên phương tiện, nên vẫn hoạt động khi MavCraft đã đóng.

Giá trị được gửi tới phương tiện mỗi khi bạn thay đổi. Bạn chỉ thấy các mục và cài đặt mà phương tiện của bạn có. Các hình ở đây minh họa một copter ArduPilot. **Hiện tất cả tham số** mở danh sách đầy đủ trong Tham số.

> **Kiểm tra trước khi tin cậy**
>
> Sau khi thay đổi, hãy kiểm tra trên mặt đất khi đã tháo cánh quạt, hoặc bay thử trong [trình mô phỏng](https://docs.uavmatrix.com/vi/mavcraft/simulator/) trước.

## Pin

![Mục Pin: điện áp thấp 14 V với hành động RTL, điện áp nguy cấp 13.2 V với hành động Hạ cánh, dung lượng thấp tắt và dung lượng 5200 mAh](https://docs.uavmatrix.com/vi/img/mavcraft/settings/safety-battery.webp)

Có hai mức. **Thấp** phải để lại đủ năng lượng để bay về home. **Nguy cấp** là cơ hội cuối cùng để hạ cánh.

- **Điện áp thấp** và **Hành động khi yếu:** thường là **RTL**.
- **Điện áp nguy cấp** và **Hành động khi nguy cấp:** thường là **Hạ cánh**.
- **Dung lượng thấp:** cũng được tính là thấp khi còn lại ít hơn số mAh này. 0 sẽ tắt tính năng này.
- **Dung lượng:** kích thước pin tính bằng mAh.

Điểm khởi đầu phổ biến cho LiPo là 3.5 V mỗi cell cho mức thấp và 3.3 V cho mức nguy cấp. Với 4 cell, tương ứng là 14.0 V và 13.2 V. Hãy kiểm tra datasheet của pin bạn.

Trên PX4, các mức tính theo phần trăm: **Thấp**, **Nguy cấp** và **Ngưỡng khẩn cấp**.

## Sóng điều khiển

![Mục Sóng điều khiển: Hành động khi mất sóng là RTL và PWM sóng điều khiển 975 µs](https://docs.uavmatrix.com/vi/img/mavcraft/settings/safety-radio.webp)

Phương tiện làm gì khi mất tín hiệu từ bộ điều khiển từ xa.

- **Hành động khi mất sóng:** thường là **RTL**.
- **PWM sóng điều khiển:** tín hiệu được coi là mất khi ga thấp hơn giá trị này. Đặt nó thấp hơn ga thấp nhất của bạn ít nhất 10 µs, và cao hơn giá trị mà máy thu gửi khi đã mất bộ điều khiển từ xa.

Trên PX4, **Thời gian chờ mất sóng** là khoảng thời gian tín hiệu phải mất.

## Kết nối GCS

![Mục Kết nối GCS: Hành động GCS là RTL và Hết thời gian GCS 5 giây](https://docs.uavmatrix.com/vi/img/mavcraft/settings/safety-gcs.webp)

Phương tiện làm gì khi không còn nhận được tín hiệu từ MavCraft.

- **Hành động GCS:** làm gì. Bật mục này khi bạn bay không có bộ điều khiển từ xa, ví dụ qua 4G.
- **Hết thời gian GCS:** chờ bao nhiêu giây. Mạng di động có thể có các khoảng gián đoạn ngắn, nên 5 giây trở lên sẽ tránh báo động giả.

> **ghi chú**
>
> Khi mục này bật, việc đóng MavCraft hoặc kết nối của nó khi đang bay cũng kích hoạt hành động này.

## EKF

![Mục EKF: Hành động EKF là Hạ cánh và Ngưỡng EKF 0.8](https://docs.uavmatrix.com/vi/img/mavcraft/settings/safety-ekf.webp)

EKF tính xem phương tiện đang ở đâu. Khi nó không còn chắc chắn, ví dụ khi GPS kém hoặc la bàn bị nhiễu, hành động này sẽ bắt đầu. Hãy giữ ngưỡng ở 0.8, trừ khi bạn biết rõ vì sao cần đổi.

## Quay về

![Mục Quay về: độ cao quay về 30 m, tốc độ quay về 0, bay vòng tại nhà 5 giây và tốc độ hạ cánh 0.5 m/s](https://docs.uavmatrix.com/vi/img/mavcraft/settings/safety-return.webp)

- **Độ cao quay về:** phương tiện bay lên độ cao này trước khi bay về home. Đặt cao hơn mọi cây, cột và tòa nhà xung quanh bạn.
- **Tốc độ quay về:** 0 dùng tốc độ bình thường của phương tiện.
- **Bay vòng tại nhà:** phương tiện chờ trên home bao lâu trước khi hạ cánh.
- **Tốc độ hạ cánh:** tốc độ cho đoạn cuối của quá trình hạ cánh.

## Hàng rào địa lý

![Mục Hàng rào địa lý: Hàng rào bật, độ cao tối đa 100 m, bán kính 300 m và hành động hàng rào RTL hoặc Hạ cánh](https://docs.uavmatrix.com/vi/img/mavcraft/settings/safety-fence.webp)

Một giới hạn mà phương tiện sẽ quay đầu khi chạm tới.

- **Hàng rào:** bật hoặc tắt.
- **Độ cao tối đa** và **Bán kính:** đo từ home.
- **Hành động hàng rào:** điều gì xảy ra khi phương tiện đến đó.

Để vẽ vùng cho phép bay và vùng cấm bay trên bản đồ, dùng thẻ **Hàng rào** trong [Kế hoạch](https://docs.uavmatrix.com/vi/mavcraft/plan/).

## Offboard (PX4)

![Mục Offboard trên phương tiện PX4: Hành động khi mất Offboard là chế độ Position](https://docs.uavmatrix.com/vi/img/mavcraft/settings/px4-offboard.webp)

Phương tiện PX4 làm gì khi máy tính đồng hành đang điều khiển nó ở chế độ Offboard bị im lặng.

## Các bộ điều khiển bay khác

Một số bộ điều khiển bay tự báo là ArduPilot hoặc PX4 nhưng dùng tên tham số riêng. Khi đó MavCraft liệt kê các tham số có vẻ liên quan đến an toàn. Hãy đọc sách hướng dẫn của bộ điều khiển bay trước khi thay đổi chúng.

Source: https://docs.uavmatrix.com/vi/mavcraft/settings/safety/
