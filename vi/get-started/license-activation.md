# Giấy phép và kích hoạt

> Cách mua giấy phép UAVcast-Pro, kích hoạt trên drone, kiểm tra suất thiết bị, gia hạn và chuyển giấy phép sang Raspberry Pi hoặc thẻ SD mới bằng cách hủy đăng ký thiết bị cũ.

Mỗi drone cần một khóa giấy phép UAVcast-Pro đã được kích hoạt. Bạn mua giấy phép trong cửa hàng UAVmatrix, dán khóa vào **Ứng dụng → Quản lý giấy phép** trên drone rồi chọn **Xác thực**. Mỗi giấy phép có một số suất thiết bị. Kích hoạt một drone sẽ dùng một suất; hủy đăng ký drone đó sẽ giải phóng suất cho drone khác.

> Bạn cần giấy phép UAVcast-Pro để kích hoạt drone. Hãy mua giấy phép tại cửa hàng UAVmatrix.
>
> [Mua UAVcast-Pro](https://uavmatrix.com/vi/checkout) · [Xem gói và giá](https://uavmatrix.com/vi/products)

## Mua giấy phép

Giấy phép được bán tại [uavmatrix.com/products](https://uavmatrix.com/products/). Mọi giấy phép đều bao gồm bản cập nhật trong suốt thời hạn và [Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/), kể cả VPN để kết nối tới drone qua 4G.

| Gói | Suất thiết bị | Thời hạn |
| --- | --- | --- |
| Basic | 1 | 1 năm |
| Silver | 2 | 1 năm |
| Gold | 4 | 2 năm |

Trang cửa hàng luôn hiển thị gói và giá hiện hành. Không có giấy phép dùng thử miễn phí.

Sau khi thanh toán, bạn nhận email xác nhận đơn hàng có **khóa giấy phép** gồm năm nhóm, mỗi nhóm bốn ký tự.

Khóa cũng có trong tài khoản cửa hàng của bạn, mục **Giấy phép**, cùng số suất thiết bị và ngày hết hạn.

> **Thời hạn giấy phép bắt đầu từ lần kích hoạt đầu tiên**
>
> Giấy phép mua hôm nay và kích hoạt vào tháng sau sẽ hết hạn sau một kỳ hạn tính từ ngày kích hoạt, không phải ngày mua.

## Kích hoạt giấy phép trên drone

Drone cần kết nối internet khi bạn kích hoạt (Wi-Fi, Ethernet hoặc modem).

1. Mở giao diện web UAVcast-Pro. Thiết bị chưa có giấy phép luôn mở ở trang **Ứng dụng**.
2. Trong **Quản lý giấy phép**, dán khóa vào **Nhập khóa giấy phép**.
3. Chọn **Xác thực**. Bạn sẽ thấy *Đã kích hoạt giấy phép thành công* và phần còn lại của thanh bên được mở khóa.

![Màn hình Quản lý giấy phép của UAVcast-Pro hiển thị giấy phép đang hoạt động, tên đăng ký, số thiết bị được phép và còn lại, ngày hết hạn và bảng thiết bị đã kích hoạt](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Ứng dụng → Quản lý giấy phép sau khi kích hoạt. Thiết bị đang dùng được đánh dấu hiện tại trong Thiết bị đã kích hoạt.*

**Chi tiết giấy phép** hiển thị:

| Trường | Ý nghĩa |
| --- | --- |
| **Tên đăng ký** | Tài khoản cửa hàng mà giấy phép thuộc về. |
| **Trạng thái giấy phép** | **Đang hoạt động**, **Không hoạt động** hoặc **Đã hết hạn**. |
| **Thiết bị được phép** | Tổng số suất thiết bị. |
| **Thiết bị còn lại** | Số suất còn trống. |
| **Ngày kích hoạt** / **Ngày hết hạn** | Thời điểm kỳ hạn giấy phép bắt đầu và kết thúc. |

**Thiết bị đã kích hoạt** liệt kê mọi drone thuộc giấy phép này, với **Tên thiết bị**, **Tên máy chủ** và **Ngày kích hoạt**. Drone bạn đang dùng được đánh dấu **hiện tại**. Chọn **Sửa** để đặt tên dễ nhận biết cho thiết bị.

### Lỗi kích hoạt

| Thông báo | Cách xử lý |
| --- | --- |
| *Đã đạt số lần kích hoạt tối đa. Vui lòng hủy đăng ký thiết bị khác trước hoặc nâng cấp giấy phép.* | Tất cả suất đã được dùng. [Hủy đăng ký một thiết bị](https://docs.uavmatrix.com/vi/get-started/license-activation/#unregister-a-device) hoặc thêm suất. |
| *Khóa giấy phép không hợp lệ* | Kiểm tra lỗi gõ hoặc khoảng trắng thừa. Sao chép khóa từ tài khoản cửa hàng của bạn. |
| *Giấy phép đã được kích hoạt trên thiết bị này* | Không cần làm gì. Thiết bị này đã có suất (ví dụ sau khi cài lại trên cùng thẻ SD). |
| *Lỗi mạng! Không thể tải thông tin giấy phép…* | Thiết bị không có internet. Kiểm tra mục **Mạng** rồi thử lại. |

## Cách giấy phép được kiểm tra

- Drone kiểm tra giấy phép với máy chủ cấp phép UAVmatrix mỗi **4 giờ**.
- Nếu không kết nối được máy chủ, drone giữ trạng thái gần nhất đã biết. Bạn vẫn có thể bay mà không có internet; không có gì bị khóa khi bạn ngoại tuyến.
- Thiết bị được nhận diện bằng số serial CPU và số serial của ổ khởi động (thẻ SD hoặc SSD). Cài lại trên cùng Pi và cùng thẻ sẽ giữ nguyên danh tính và suất. Thẻ SD hoặc SSD mới được tính là một **thiết bị mới**.
- Dữ liệu giấy phép trên drone được mã hóa theo danh tính đó, nên [bản sao lưu cơ sở dữ liệu](https://docs.uavmatrix.com/vi/uavcast-pro/application-settings/#database) được khôi phục sang phần cứng khác cần kích hoạt lại giấy phép.

## Hủy đăng ký thiết bị

Hủy đăng ký giải phóng suất ngay lập tức. Bạn có thể hủy đăng ký **bất kỳ** thiết bị nào thuộc giấy phép từ **bất kỳ** drone nào mà giấy phép đang hoạt động, không chỉ drone bạn đang dùng.

1. Vào **Ứng dụng → Quản lý giấy phép → Thiết bị đã kích hoạt**.
2. Tìm thiết bị rồi chọn **Hủy đăng ký**. Bạn sẽ thấy *Đã hủy đăng ký thiết bị thành công*.

Nếu bạn hủy đăng ký drone đang làm việc, drone sẽ không còn giấy phép và giao diện web chỉ mở trang **Ứng dụng** cho đến khi bạn kích hoạt lại một khóa.

> **Không thể hủy đăng ký trên cửa hàng**
>
> Cửa hàng chỉ hiển thị các thiết bị đã đăng ký, không xóa được chúng. Hãy hủy đăng ký trong UAVcast-Pro trên một thiết bị thuộc giấy phép. Nếu mọi thiết bị của giấy phép đã bị mất hoặc xóa sạch, hãy gửi email tới [support@uavmatrix.com](mailto:support@uavmatrix.com) kèm khóa giấy phép của bạn.

## Chuyển sang phần cứng mới

Thực hiện khi bạn thay Pi, đổi thẻ SD, hoặc chuyển từ bàn thử nghiệm sang máy bay.

1. Trên thiết bị **cũ**, vào **Ứng dụng → Quản lý giấy phép** rồi chọn **Hủy đăng ký** bên cạnh thiết bị đó. Hãy làm việc này trước khi xóa thẻ.
2. Cài UAVcast-Pro trên phần cứng mới. Xem [Cài đặt](https://docs.uavmatrix.com/vi/get-started/installation/).
3. Kích hoạt cùng khóa đó trên thiết bị mới.

Nếu thiết bị cũ đã hỏng, hãy hủy đăng ký nó từ một drone khác thuộc cùng giấy phép, hoặc liên hệ bộ phận hỗ trợ.

## Gia hạn hoặc nâng cấp

Trong tài khoản cửa hàng, mở giấy phép rồi chọn **Tùy chọn nâng cấp**:

- **Gia hạn đăng ký** thêm một kỳ hạn mới. Nếu giấy phép còn hiệu lực, kỳ hạn mới được cộng vào ngày hết hạn hiện tại; nếu đã hết hạn, kỳ hạn mới bắt đầu từ ngày gia hạn. Khóa vẫn giữ nguyên.
- **Thêm thiết bị** thêm suất vào giấy phép. Giấy phép đã hết hạn cần được gia hạn trước.
- **Nâng cấp gói** chuyển giấy phép sang gói có nhiều suất hơn.

Drone nhận ngày hết hạn và số suất mới ở lần kiểm tra tiếp theo, trong vòng 4 giờ. Để làm mới ngay, chọn **Đổi** trong **Quản lý giấy phép**, nhập cùng khóa rồi chọn **Xác thực**.

## Khi giấy phép hết hạn

> **Giấy phép hết hạn sẽ khóa UAVcast-Pro**
>
> Khi giấy phép hết hạn, UAVcast-Pro không còn dùng được trên bất kỳ drone nào thuộc giấy phép. Phần mềm cũng không tiếp tục chạy trên phiên bản đã cài.

Khi máy chủ cấp phép báo giấy phép đã hết hạn, drone tự đánh dấu là chưa có giấy phép: giao diện web chỉ mở **Ứng dụng**, còn telemetry, video, NTRIP và DNS động dừng ở lần khởi động lại dịch vụ tiếp theo. Hãy gia hạn giấy phép trước ngày hết hạn để tránh gián đoạn, rồi xác thực lại khóa trên drone (hoặc đợi lần kiểm tra tiếp theo, trong vòng 4 giờ) để mở khóa.

## Giấy phép và Fleet Manager

Fleet Manager được kèm theo giấy phép UAVcast-Pro của bạn và dùng chung giấy phép đó. Một drone chỉ có thể ghép nối với tổ chức nếu giấy phép của nó thuộc về một thành viên của tổ chức đó. Nếu bạn mua giấy phép bằng email khác với email đăng nhập Fleet Manager, hãy thêm email đó trong Fleet Manager (xem [Giấy phép trong Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/licenses/)). Xem [Ghép nối drone với Fleet Manager](https://docs.uavmatrix.com/vi/uavcast-pro/fleet-pairing/).

Lỗi kích hoạt: xem [Kích hoạt giấy phép thất bại](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/vi/get-started/license-activation/
