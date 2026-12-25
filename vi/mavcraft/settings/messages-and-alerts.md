# Cảnh báo

> Chọn thông báo nào hiện lên trong MavCraft GCS, chúng hiện bao lâu và được đọc gì. Đặt mức cảnh báo pin và kết nối, và tự tạo quy tắc cảnh báo của riêng bạn.

Thẻ **Cảnh báo** ở mép phải đặt cách bạn được báo về sự cố. Các cài đặt này dành cho máy tính này. Chúng không thay đổi việc phương tiện làm gì. Về việc đó, xem [An toàn](https://docs.uavmatrix.com/vi/mavcraft/settings/safety/).

## Thông báo bật lên

![Mục Thông báo bật lên: bộ chọn vị trí, cỡ chữ, mức thấp nhất để hiện thông báo của ứng dụng và văn bản từ bộ điều khiển bay, thời gian mỗi mức hiện, và nút Hiển thị thông báo thử](https://docs.uavmatrix.com/vi/img/mavcraft/settings/alerts-popups.webp)

- **Vị trí** và **Cỡ chữ:** thông báo bật lên xuất hiện ở đâu và lớn cỡ nào.
- **Thông báo ứng dụng bật lên từ:** mức thấp nhất để thông báo của chính MavCraft hiện lên.
- **Văn bản từ bộ điều khiển bay bật lên từ:** cùng mức đó, cho các văn bản mà phương tiện gửi.
- **Hiện trong:** mỗi mức hiện trên màn hình bao lâu. **Đến khi đóng** giữ nó ở đó.
- **Hiển thị thông báo thử** cho bạn thấy kết quả.

Mọi thứ luôn được liệt kê trong bảng Thông báo, kể cả khi nó không bật lên. Báo động an toàn từ phương tiện đã arm luôn bật lên.

## Bảng thông báo

![Mục Bảng thông báo: Gộp thông báo lặp bật, gộp thông báo lặp xuất hiện trong vòng 2 phút, và Cột đang hoạt động bật](https://docs.uavmatrix.com/vi/img/mavcraft/settings/alerts-panel.webp)

- **Gộp thông báo lặp:** cùng một văn bản lặp lại sẽ tăng bộ đếm thay vì thêm một dòng mới.
- **Gộp thông báo lặp xuất hiện trong vòng:** phải chờ bao lâu trước khi một thông báo lặp được thêm thành dòng mới.
- **Cột đang hoạt động:** hiện các cảnh báo và lỗi vẫn đang diễn ra.

## Tạm tắt tiếng

![Mục Tạm tắt tiếng: một thông báo, GPS 1: phát hiện gây nhiễu, còn 15 phút, và nút Bật tiếng lại](https://docs.uavmatrix.com/vi/img/mavcraft/settings/alerts-silenced.webp)

Nhấp chuột phải vào một thông báo bật lên hoặc một dòng trong Thông báo để tắt tiếng nó từ 1 phút đến 1 giờ, hoặc cho **chuyến bay này**. Nó vẫn được liệt kê trong Thông báo, nhưng không bật lên và không đọc. Các thông báo bị tắt tiếng được liệt kê ở đây, kèm nút để đưa chúng trở lại.

Khi phương tiện đang arm, báo động an toàn có thể bị tắt tiếng tối đa 5 phút.

## Văn bản đã tắt tiếng

![Mục Văn bản đã tắt tiếng: một văn bản, EKF3 IMU0 is using GPS, nút Bật lại và Đặt lại cài đặt thông báo](https://docs.uavmatrix.com/vi/img/mavcraft/settings/alerts-muted.webp)

Một văn bản đã tắt tiếng sẽ im lặng cho đến khi bạn bật lại. Tắt tiếng một văn bản từ dòng của nó trong bảng Thông báo. **Đặt lại cài đặt thông báo** khôi phục mặc định.

## Giọng nói

![Mục Giọng nói: Đọc cảnh báo bật, giọng Ava tiếng Anh, âm lượng, tốc độ đọc, âm báo cảnh báo và nút Thử](https://docs.uavmatrix.com/vi/img/mavcraft/settings/alerts-voice.webp)

- **Đọc cảnh báo:** bật hoặc tắt giọng nói.
- **Giọng nói:** **Ava** là giọng tiếng Anh đã ghi âm. Giọng này đi kèm dưới dạng plugin miễn phí. **Mặc định hệ thống** dùng giọng của máy tính bạn.
- **Ghi âm tên và văn bản mới:** lần đầu Ava cần một tên hoặc văn bản mới, những từ đó được gửi một lần tới UAVmatrix để ghi âm, và bản ghi được giữ trên máy tính này. Văn bản không được lưu lại. Tắt tùy chọn này để không gửi gì cả.
- **Âm báo cảnh báo:** một âm cho cảnh báo, hai âm cho mức nghiêm trọng.
- **Thử** phát một ví dụ.

## Đọc thông báo

![Mục Đọc thông báo: công tắc bật tắt cho thay đổi chế độ, arm, điểm đường bay, pin, kết nối, GPS, thông báo của bộ điều khiển bay và lưu lượng, và thông báo độ cao](https://docs.uavmatrix.com/vi/img/mavcraft/settings/alerts-announce.webp)

Chọn những gì được đọc.

- **Đọc thông điệp từ mức:** thông điệp của bộ điều khiển bay phải nghiêm trọng đến mức nào mới được đọc to.
- **Thông báo độ cao:** đọc độ cao sau mỗi số mét nhất định. 0 sẽ tắt tính năng này.
- **Đọc trạng thái:** đọc độ cao, tốc độ và pin sau mỗi số giây nhất định. 0 sẽ tắt tính năng này.

Pin ở mức nguy cấp luôn được thông báo.

## Ngưỡng cảnh báo

![Mục Ngưỡng cảnh báo: pin thấp 30 %, pin nguy cấp 15 %, điện áp, chênh lệch cell, tín hiệu sóng điều khiển, mất gói tin, độ cao và khoảng cách tới home](https://docs.uavmatrix.com/vi/img/mavcraft/settings/alerts-thresholds.webp)

Các mức mà MavCraft cảnh báo bạn trên HUD, trên thanh trên cùng và bằng giọng nói. 0 sẽ tắt một kiểm tra.

- Dùng hai mức **điện áp** khi phần trăm pin chưa được hiệu chỉnh. Chúng áp dụng cho cả bộ pin.
- **Cảnh báo chênh lệch cell** cần một bộ pin có báo từng cell.
- **Độ cao so với home** và **Khoảng cách từ home** chỉ cảnh báo bạn. Chúng không dừng phương tiện. Để làm việc đó, hãy dùng [hàng rào địa lý](https://docs.uavmatrix.com/vi/mavcraft/settings/safety/#geofence).

## Quy tắc cảnh báo

Tự tạo cảnh báo của riêng bạn cho bất kỳ giá trị nào mà phương tiện gửi.

![Một quy tắc cảnh báo đang mở: giá trị Dòng điện, khi trên 45 A, kéo dài ít nhất 3 s, đọc High current, mức Warning, rồi đọc, âm báo và thông điệp, cho phương tiện đang hoạt động, lặp lại mỗi 30 s](https://docs.uavmatrix.com/vi/img/mavcraft/settings/alerts-rule-open.webp)

1. Nhấp **Thêm quy tắc**.
2. Chọn **Giá trị**, ví dụ **Dòng điện**.
3. Trong **Khi**, chọn trên hoặc dưới rồi gõ giới hạn. **Hiện tại** hiển thị giá trị ở thời điểm này.
4. **Kéo dài ít nhất** là thời gian nó phải kéo dài. Vài giây sẽ tránh báo động giả.
5. Trong **Đọc**, gõ nội dung bạn muốn nghe và thấy.
6. Chọn **Mức độ** và điều gì sẽ xảy ra: **Đọc to**, **Âm báo** hoặc **Thông điệp**.
7. Nhấp **Thử** để dùng thử.

Một số quy tắc hữu ích:

| Quy tắc | Giá trị | Khi | Kéo dài ít nhất |
| --- | --- | --- | --- |
| Dòng điện cao | Dòng điện | trên 45 A | 3 s |
| Gần giới hạn độ cao | Độ cao | trên 110 m | 1 s |
| Ít vệ tinh | Vệ tinh | dưới 8 | 5 s |

Source: https://docs.uavmatrix.com/vi/mavcraft/settings/messages-and-alerts/
