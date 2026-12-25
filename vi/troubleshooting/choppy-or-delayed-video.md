# Video giật, lag hoặc nhòe xám qua 4G

> Sửa video UAVcast-Pro bị giật, nhòe xám và lag qua LTE hoặc VPN bằng cách chỉnh bitrate, độ phân giải, FPS và Tốc độ phục hồi luồng cho khớp đường truyền.

Hình vẫn về, nhưng bị khựng, đứng hình, có vệt xám trên màn hình hoặc chạy chậm sau vài giây. Gần như luôn là do luồng đòi nhiều dữ liệu hơn đường truyền chịu được, hoặc bộ mã hóa gửi khung hình khóa quá thưa nên không khôi phục được khi mất gói tin.

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| Vệt xám hoặc xanh lá biến mất sau một hai giây | Mất gói tin, và quá ít khung hình khóa để khôi phục | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/choppy-or-delayed-video/#check-2) |
| Mượt trên Wi-Fi, nhưng giật hoặc đứng hình qua LTE | Bitrate cao hơn mức đường lên di động chịu được | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/choppy-or-delayed-video/#check-1) |
| Vẫn giật ngay trong mạng nội bộ | CPU trên drone bị giới hạn, hoặc GCS không giải mã kịp | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/choppy-or-delayed-video/#check-3) |
| Video chậm hơn drone vài giây | Bạn đang xem bản xem trước trên trình duyệt, hoặc GCS đệm dữ liệu | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/choppy-or-delayed-video/#check-4) |

## Kiểm tra 1: Giảm bitrate và độ phân giải

Đường đi lên của modem di động chậm hơn nhiều so với tốc độ tải xuống, và nó thay đổi khi drone di chuyển giữa các trạm phát. Hãy bắt đầu ở mức thấp rồi tăng dần.

1. Vào **Camera → Cài đặt camera**.
2. Đặt **Độ phân giải** là 1280×720 hoặc thấp hơn.
3. Đặt **Chọn FPS** là 15 hoặc 20.
4. Kéo thanh **Tốc độ bit:** về khoảng 1000–1500 kbps. `0` nghĩa là tự động.
5. Cài đặt được lưu khi bạn thay đổi, và camera sẽ áp dụng ngay.
6. Bay, hoặc lái xe, theo tuyến bạn cần. Nếu tuyến ổn định, hãy tăng từng giá trị một.

![Thẻ Cài đặt camera có Độ phân giải, Chọn FPS, Tốc độ bit và Tốc độ phục hồi luồng](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Camera → Cài đặt camera: Độ phân giải, Chọn FPS, Tốc độ bit và Tốc độ phục hồi luồng là các giá trị cần chỉnh theo đường đi lên.*

> **Đường truyền mang được bao nhiêu?**
>
> **Bảng điều khiển → Lưu lượng mạng** hiển thị tốc độ TX trực tiếp của từng giao diện. Nếu giao diện modem luôn ở cùng một mức trần dù bạn đặt bitrate thế nào, mức trần đó chính là đường đi lên của bạn.

## Kiểm tra 2: Đặt Tốc độ phục hồi luồng nhanh hơn

Vệt xám do mất gói tin. Bộ giải mã chỉ sửa được hình tại khung hình khóa tiếp theo. **Tốc độ phục hồi luồng** quyết định tần suất gửi khung hình khóa.

1. Trong **Camera → Cài đặt camera**, tìm **Tốc độ phục hồi luồng**.
2. Kéo thanh trượt từ **Tự động** về phía **Siêu nhanh**: ít khung hình hơn giữa hai khung hình khóa giúp sửa hình nhanh hơn nhưng tốn băng thông hơn. Về phía **Tiết kiệm băng thông** thì tiết kiệm băng thông hơn nhưng phục hồi chậm. Gợi ý dưới thanh trượt (ví dụ *Thân thiện VPN/WiFi*) cho biết mỗi vị trí phù hợp với trường hợp nào.
3. Lưu rồi so sánh. Nếu đường truyền rất chậm, kết hợp tốc độ phục hồi nhanh hơn với bitrate thấp hơn (kiểm tra 1).

Ở **Tự động**, UAVcast-Pro gửi một khung hình khóa mỗi giây (cứ mỗi *FPS* khung hình, hoặc mỗi 30 khung hình khi FPS để ở chế độ tự động).

## Kiểm tra 3: Xem tải CPU

UAVcast-Pro mã hóa H.264 bằng phần mềm. Trên Raspberry Pi Zero 2 W, hoặc khi hai camera cùng truyền, CPU có thể hết tài nguyên.

1. Mở **Camera → Cài đặt camera** và xem thẻ **Tải hệ thống**.
2. Nếu thẻ báo **CPU gần đến giới hạn. Hãy giảm độ phân giải hoặc tốc độ bit.**, thì làm đúng như vậy.
3. Khi bật **Luồng kép**, hãy giảm độ phân giải hoặc tốc độ bit của một luồng, hoặc tắt luồng thứ hai.
4. Trên **Bảng điều khiển**, xem dòng **Bị giảm tốc (do nhiệt hoặc nguồn)** trong mục **Nguồn cấp**. CPU bị giảm tốc sẽ mã hóa chậm hơn. Xem [Thiếu điện áp và giảm tốc](https://docs.uavmatrix.com/vi/troubleshooting/undervoltage-and-throttling/).

## Kiểm tra 4: Biết bạn đang xem luồng nào

**Xem trước trực tiếp** trên trình duyệt và cửa sổ video trên **Bản đồ bay** đi qua máy chủ media tích hợp, nên có độ trễ. Chúng dùng để cài đặt, không phải để bay. Luồng gửi tới trạm mặt đất đi thẳng qua UDP và có độ trễ thấp hơn nhiều.

Nếu chính trạm mặt đất bị lag:

- Trong QGroundControl, kiểm tra chế độ độ trễ thấp đã được bật trong cài đặt video chưa.
- Trong pipeline GStreamer, dùng `sync=false` ở video sink, như trong [lệnh kiểm tra](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/#check-5).
- Qua VPN, đảm bảo ZeroTier hoặc Tailscale kết nối trực tiếp tới drone, không qua relay. Tailscale hiển thị relay đang dùng ở mục **Relay** trên trang **Mạng riêng ảo (VPN)**.

## Kiểm tra 5: Kiểm tra tín hiệu di động

Vào **Modem** và xem **Chất lượng tín hiệu** và **Công nghệ** trong **Thông tin modem**. Tín hiệu yếu, hoặc việc chuyển từ LTE xuống 3G, sẽ làm đứt đường đi lên. Hãy đặt modem xa bộ điều khiển bay, ESC và dây nguồn, hoặc dùng modem có ăng-ten ngoài.

## Vẫn bị giật?

[Tải log về](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) (**Máy chủ camera**, 30 phút gần nhất) rồi gửi tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kèm model camera, độ phân giải, FPS, bitrate và loại kết nối bạn dùng khi bay.

Xem thêm: [Cài đặt camera](https://docs.uavmatrix.com/vi/uavcast-pro/camera/) · [Modem di động](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/choppy-or-delayed-video/
