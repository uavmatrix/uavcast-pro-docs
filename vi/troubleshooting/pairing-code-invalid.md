# Mã ghép nối không hợp lệ hoặc đã hết hạn

> Sửa lỗi Mã ghép nối không hợp lệ, Mã ghép nối này đã hết hạn và Không thành viên nào của tổ chức này sở hữu giấy phép khi ghép nối UAV với Fleet Manager.

Bạn đã nhập mã từ UAVcast-Pro vào wizard **Ghép nối thiết bị** của Fleet Manager, và mã đã bị từ chối.

Chiều ghép nối diễn ra như sau: **UAVcast-Pro hiển thị mã, bạn nhập mã vào Fleet Manager**. Mã có 8 chữ số và có hiệu lực trong 5 phút.

![Wizard ghép nối UAV của Fleet Manager với thông báo lỗi Mã ghép nối này đã hết hạn](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager từ chối một mã: lỗi hiện dưới dạng thông báo ở bước nhập mã ghép nối, ở đây là Mã ghép nối này đã hết hạn.*

| Lỗi trong Fleet Manager | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| **Mã ghép nối phải gồm 8 chữ số** / **Vui lòng nhập mã 8 chữ số hợp lệ** | Thiếu chữ số, hoặc có chữ cái | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/#check-1) |
| **Mã ghép nối không hợp lệ** | Gõ sai, hoặc mã chưa từng tồn tại | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/#check-1) |
| **Mã ghép nối này đã hết hạn** | Đã quá 5 phút | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/#check-2) |
| **Mã ghép nối này đã được sử dụng** | Mã đã được dùng một lần | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/#check-2) |
| **Không thành viên nào của tổ chức này sở hữu giấy phép** | Giấy phép của drone thuộc về một tài khoản ngoài tổ chức | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/#check-3) |
| **Khóa giấy phép không hợp lệ** / **Giấy phép đã hết hạn** / **Giấy phép đã được hoàn tiền** | Giấy phép của drone không hợp lệ trong cửa hàng | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/#check-4) |
| **UAV này đã được ghép nối với một tổ chức** | Đã ghép nối với tổ chức khác | [Kiểm tra 5](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/#check-5) |
| **Quá nhiều lần thử. Vui lòng đợi một phút rồi thử lại.** | Giới hạn tần suất sau nhiều lần thử | Đợi một phút |

## Kiểm tra 1: Nhập mã hiện tại

1. Trong UAVcast-Pro, vào **Quản lý đội bay** và nhấn **Kết nối tới Fleet Manager**.
2. Chép 8 chữ số hiển thị dưới **Mã ghép cặp**.
3. Trong Fleet Manager, vào **Đội bay → Ghép nối thiết bị**, chọn tổ chức và nhập mã vào **Nhập mã ghép nối**.

## Kiểm tra 2: Lấy mã mới

Mã có hiệu lực 5 phút và chỉ dùng được một lần. Khi **Hết hạn sau** về 0, nhấn lại **Kết nối tới Fleet Manager** trong UAVcast-Pro để lấy mã mới. Nếu UAVcast-Pro không lấy được mã nào, nó sẽ hiển thị *Không thể kết nối tới Fleet Manager. Hãy kiểm tra kết nối internet của bạn.*: hãy sửa internet của drone trước.

## Kiểm tra 3: Giấy phép thuộc về người ngoài tổ chức

Fleet Manager chỉ chấp nhận drone có giấy phép UAVcast-Pro do một thành viên của tổ chức bạn ghép nối vào mua. Việc khớp được thực hiện dựa trên địa chỉ e-mail của tài khoản cửa hàng sở hữu giấy phép.

Hãy sửa theo một trong các cách sau:

- Mời tài khoản đã mua giấy phép vào tổ chức (**Nhóm**), rồi ghép nối lại.
- Ghép nối vào một tổ chức có chủ giấy phép là thành viên.
- Nếu giấy phép được mua bằng một địa chỉ e-mail khác của bạn, hãy nhờ **[support@uavmatrix.com](mailto:support@uavmatrix.com)** thêm địa chỉ đó làm e-mail giấy phép cho người dùng Fleet Manager của bạn.

Xem [Giấy phép trong Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/licenses/).

## Kiểm tra 4: Giấy phép không hợp lệ

Mở **Ứng dụng → Quản lý giấy phép** trên drone và kiểm tra **Trạng thái giấy phép**. Giấy phép đã hết hạn hoặc đã hoàn tiền phải được gia hạn trên [uavmatrix.com](https://uavmatrix.com/). Nếu chính UAVcast-Pro không có giấy phép còn hiệu lực, nó không thể yêu cầu mã (*Không tìm thấy giấy phép hợp lệ. Hãy kích hoạt giấy phép trước.*): xem [Giấy phép không kích hoạt được](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/).

## Kiểm tra 5: Đã được ghép nối ở nơi khác

Một UAV thuộc về một tổ chức. Để chuyển nó, hãy xóa nó khỏi tổ chức cũ trước. Ghép nối lại vào cùng tổ chức là được phép và giữ được lịch sử của UAV. Xem [Xóa hoặc chuyển UAV](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/).

## Vẫn bị từ chối?

Gửi đúng nội dung lỗi, tên máy chủ của UAV và tên tổ chức tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Xem thêm: [Ghép nối Fleet Manager trong UAVcast-Pro](https://docs.uavmatrix.com/vi/uavcast-pro/fleet-pairing/) · [Ghép nối UAV đầu tiên](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/
