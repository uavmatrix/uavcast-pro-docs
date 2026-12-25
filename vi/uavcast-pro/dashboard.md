# Bảng điều khiển

> Xem bảng điều khiển UAVcast-Pro để kiểm tra bộ điều khiển bay, GPS, pin, kết nối trạm mặt đất, modem di động, VPN, RTK, video, cùng nguồn, nhiệt độ và giảm tốc của Raspberry Pi.

Bảng điều khiển là danh sách kiểm tra trước chuyến bay cho máy tính đồng hành. Một thẻ trạng thái cho bạn biết bộ điều khiển bay, GPS, pin, kết nối trạm mặt đất, modem, VPN, RTK, video và nguồn cấp có ổn không, kèm một tóm tắt như *Mọi hệ thống bình thường* hoặc *2 vấn đề*. Bên dưới là thông tin hệ thống, lưu lượng mạng, bộ nhớ và dung lượng lưu trữ. Mở **Bảng điều khiển** trên thanh bên.

![Bảng điều khiển UAVcast-Pro với thẻ trạng thái hiện 2 vấn đề, thông tin hệ thống có nhiệt độ và biểu đồ lưu lượng mạng](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Bảng điều khiển trên bộ thử: hai vấn đề (chưa có fix GPS, VPN chưa kết nối), thông tin hệ thống và lưu lượng mạng.*

## Thẻ trạng thái

Thẻ có ba nhóm. Mỗi dòng có một chấm màu: xanh lá là bình thường, vàng là cảnh báo, đỏ là vấn đề.

| Dòng | Giá trị ví dụ | Cần làm gì nếu không xanh |
| --- | --- | --- |
| **Bộ điều khiển bay** | *Đã arm*, *Đã disarm*, *Kết nối đã dừng*, *Đang kết nối…* | Xem [Bộ điều khiển bay](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/). |
| **GPS** | *Fix 3D · 14 vệ tinh*, *RTK fixed*, *Chưa có fix*, *Không có GPS* | Chờ có fix ngoài trời, hoặc kiểm tra dây GPS. |
| **Pin** | điện áp và phần trăm | Sạc pin hoặc kiểm tra cài đặt bộ đo pin trên bộ điều khiển bay. |
| **Trạm mặt đất** | *Đang gửi tới 2 · 16 gói/giây*, *Không gửi*, *Đã thiết lập 1 · đang chờ bộ điều khiển bay*, *Chưa thiết lập* | Xem [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/). |
| **Di động** | nhà mạng và tín hiệu, *Không phát hiện modem* | Xem [Modem di động](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Đã kết nối*, *Chưa kết nối*, *Đã tắt* | Xem [VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/). |
| **Hiệu chỉnh RTK** | *Đang kết nối…*, *Lỗi - kiểm tra cài đặt*, *Đã tắt* | Xem [NTRIP / RTK](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Đang chạy*, *Đã dừng*, *Đã tắt* | Xem [Camera](https://docs.uavmatrix.com/vi/uavcast-pro/camera/). |
| **DNS động** | *Đang chạy*, *Đã tắt* | Xem [DNS động](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/dynamic-dns/). |
| **Nguồn cấp** | *Ổn định*, *Điện áp quá thấp - hãy dùng nguồn cấp mạnh hơn*, *Bị giảm tốc (do nhiệt hoặc nguồn)*, *Điện áp đã giảm từ khi khởi động* | Xem [Nguồn và nhiệt độ](https://docs.uavmatrix.com/vi/uavcast-pro/dashboard/#power-and-temperature). |

*Dịch vụ lỗi - đang khởi động lại* ở bất kỳ dòng nào nghĩa là dịch vụ đã dừng lỗi và đang được tự động khởi động lại. Nếu thông báo này cứ hiện, hãy tải nhật ký từ **Ứng dụng → Ghi nhật ký**.

## Nguồn và nhiệt độ

Trên Raspberry Pi, **Thông tin hệ thống** hiển thị **Nguồn**, **CPU bị giảm tốc** và **Nhiệt độ**:

- **Điện áp quá thấp - hãy dùng nguồn cấp mạnh hơn**: Pi đang thiếu điện áp. Điều này gây reset USB, nên modem hoặc bộ điều khiển bay có thể bị mất kết nối. Hãy khắc phục nguồn cấp trước khi bay.
- **Điện áp đã giảm từ khi khởi động**: việc này đã xảy ra ở một thời điểm nào đó kể từ lúc khởi động. Thường do các đỉnh phát của modem gây ra.
- **Bị giảm tốc (do nhiệt hoặc nguồn)**: CPU bị giới hạn. Mã hóa video bị ảnh hưởng trước tiên. Hãy thêm tản nhiệt hoặc luồng gió, hoặc khắc phục nguồn cấp.

Thanh nhiệt độ chuyển sang đỏ khi Pi tiến gần ngưỡng giảm tốc.

## Các thẻ khác

| Thẻ | Hiển thị |
| --- | --- |
| **Thông tin hệ thống** | **Hệ điều hành**, **Phần cứng** (CPU và số nhân), **Thời gian chạy**, nguồn và **Nhiệt độ**. |
| **Lưu lượng mạng** | Tổng và tốc độ dữ liệu nhận và truyền theo từng giao diện mạng. Chọn số mẫu từ **50 gần nhất** đến **1000 gần nhất**. Tiện để kiểm tra video dùng bao nhiêu dữ liệu trên modem. |
| **Bộ nhớ đã dùng** | **Tổng**, **Đã dùng** và **Trống**. Dữ liệu được thu thập mỗi 10 giây. |
| **Bộ nhớ** | **Tổng**, **Đã dùng** và **Trống** theo từng phân vùng. |

Biểu đồ cần vài phút dữ liệu sau khi khởi động trước khi hiển thị gì.

## Hướng dẫn trên giao diện

Lần đầu mở giao diện web, một hướng dẫn sẽ đề nghị đưa bạn qua các trang chính. Bạn có thể chọn **Bỏ qua hướng dẫn** hoặc **Không hiện lại**. Để chạy lại, vào **Ứng dụng → Cài đặt → Xem hướng dẫn**.

Chi tiết về vấn đề nguồn điện: [Thiếu điện áp và giảm tốc](https://docs.uavmatrix.com/vi/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/vi/uavcast-pro/dashboard/
