# Thiếu điện áp và giảm tốc CPU

> UAVcast-Pro cảnh báo Điện áp quá thấp hoặc Bị giảm tốc? Chọn nguồn đủ cho Pi, modem và camera, sửa cáp mỏng và tản nhiệt, ngăn Pi bị reset.

Hàng **Nguồn cấp** trên bảng điều khiển hiện cảnh báo, modem bị rớt, kết nối bộ điều khiển bay bị reset, hoặc Pi khởi động lại giữa chuyến bay. Trên drone, một nguồn cấp thiếu công suất gây ra nhiều lỗi lạ hơn bất kỳ cài đặt phần mềm nào.

![Thẻ trạng thái trên bảng điều khiển với hàng Nguồn cấp thuộc mục Hệ thống, hiển thị Ổn định](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Bảng điều khiển → thẻ trạng thái. Hàng Nguồn cấp nằm dưới mục Hệ thống; ở đây hiển thị Ổn định. Các cảnh báo sẽ thay thế nội dung này như liệt kê dưới đây.*

| Hàng Nguồn cấp | Ý nghĩa |
| --- | --- |
| **Ổn định** | Không có thiếu điện áp hoặc giảm tốc kể từ khi khởi động |
| **Điện áp quá thấp - hãy dùng nguồn cấp mạnh hơn** | Điện áp nguồn thấp hơn mức Pi cần vào lúc này |
| **Điện áp đã giảm từ khi khởi động** | Việc này đã xảy ra trước đó, ví dụ khi modem kết nối hoặc động cơ quay lên |
| **Bị giảm tốc (do nhiệt hoặc nguồn)** | CPU chạy chậm hơn để tự bảo vệ khỏi nhiệt hoặc điện áp thấp |

Các số đo này lấy từ firmware của Raspberry Pi, nên chỉ có trên Raspberry Pi.

## Kiểm tra 1: Chọn nguồn đủ cho mọi thiết bị dùng chung

Pi cấp nguồn cho modem và camera USB qua các cổng USB của nó. Modem 4G lấy dòng đỉnh khi kết nối và khi sóng yếu.

1. Dùng BEC hoặc bộ ổn áp 5 V có định mức cao hơn hẳn tổng dòng của Pi, modem, camera và mọi thứ khác trên cùng đường cấp. Thông số nguồn chính thức của Raspberry Pi liệt kê dòng cần cho từng model.
2. Không bao giờ cấp nguồn cho Pi từ cổng TELEM hoặc USB của bộ điều khiển bay.
3. Nếu modem lấy nhiều hơn mức Pi có thể truyền qua, hãy cấp nguồn cho modem trực tiếp từ bộ ổn áp, qua hub USB có nguồn riêng, hoặc cáp USB có nguồn riêng.

## Kiểm tra 2: Cáp và đầu nối

Cáp mỏng hoặc dài làm sụt điện áp khi có tải. Dùng cáp nguồn ngắn, dày và cáp USB tốt cho modem. Cáp dùng ổn cho bộ sạc điện thoại vẫn có thể gây thiếu điện áp ở dòng đỉnh.

## Kiểm tra 3: Nhiệt

**Nhiệt độ** trong **Thông tin hệ thống** hiển thị nhiệt độ CPU. Một Pi chạy mã hóa video trong khung drone kín dưới nắng sẽ nóng lên. Hãy thêm tản nhiệt hoặc một quạt nhỏ, và tạo luồng khí cho vỏ. Pi 5 cần tản nhiệt chủ động để mã hóa liên tục.

## Kiểm tra 4: Kiểm tra sau khi sửa

**Điện áp đã giảm từ khi khởi động** vẫn giữ nguyên cho đến lần khởi động tiếp theo. Khởi động lại, chạy một nhiệm vụ điển hình trên bàn thử (modem đã kết nối, camera đang truyền), và xác nhận hàng này vẫn là **Ổn định**.

## Vẫn thấy cảnh báo?

File log tải về có các sự kiện nguồn và USB từ kernel trong `diagnostics.txt`. [Tải log về](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) và gửi tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kèm ảnh đấu dây nguồn của bạn.

Xem thêm: [Yêu cầu phần cứng](https://docs.uavmatrix.com/vi/get-started/hardware-requirements/) · [Bảng điều khiển](https://docs.uavmatrix.com/vi/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/undervoltage-and-throttling/
