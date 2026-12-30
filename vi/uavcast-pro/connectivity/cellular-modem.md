# Modem di động (4G/LTE)

> Kết nối modem USB 4G/LTE kiểu HiLink hoặc truyền thống với UAVcast-Pro, tự dò APN, nhập PIN SIM, tự kết nối lại và xem thông tin tín hiệu để bay qua mạng di động.

Modem 4G/LTE giúp drone truy cập internet ở bất cứ nơi nào có sóng di động, nhờ đó telemetry và video đến trạm mặt đất của bạn xa hơn rất nhiều so với phạm vi Wi-Fi. UAVcast-Pro hỗ trợ modem **HiLink**, loại tự kết nối, và modem **Truyền thống (PPP)**, loại mà UAVcast-Pro kết nối qua ModemManager. Với modem truyền thống, ứng dụng tự dò APN, kết nối khi khởi động và tự kết nối lại sau khi bị rớt. Mở **Modem** trên thanh bên.

![Trang Modem với Truyền thống (PPP) được chọn, APN để ở Tự động và bảng Chưa kết nối modem](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Trang Modem với Truyền thống (PPP) được chọn và APN để ở Tự động, trước khi cắm modem vào.*

## Modem của tôi thuộc loại nào?

|  | HiLink | Truyền thống (PPP) |
| --- | --- | --- |
| Cách hiển thị | Một giao diện mạng (`usb0` hoặc `eth1`). Modem tự chạy router và trang web riêng, thường ở `192.168.8.1`. | Một thiết bị modem do ModemManager quản lý. Kết nối thường hiện là `ppp0` hoặc `wwan0`. |
| Ai kết nối | Chính modem. | UAVcast-Pro, qua ModemManager và NetworkManager. |
| Cài đặt trong UAVcast-Pro | Không có. Nếu cần, đặt APN trên trang web của chính modem. | APN (tùy chọn), tên người dùng, mật khẩu, PIN. |
| Ví dụ | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Chưa chắc? Cắm modem vào rồi chạy `mmcli -L` trên drone. Nếu ModemManager liệt kê được modem, hãy chọn **Truyền thống (PPP)**. Nếu không, và một giao diện mạng mới xuất hiện trong **Mạng**, thì đó là modem HiLink.

## Thiết lập modem truyền thống

1. Lắp SIM dữ liệu và cắm modem vào máy tính đồng hành.
2. Mở **Modem**. Đặt **Bật modem** thành **Có** và **Loại modem** thành **Truyền thống (PPP)**.
3. Để trống **Tên điểm truy cập APN (tùy chọn)**. UAVcast-Pro sẽ tự dò APN.
4. Nhập **Mã PIN (tùy chọn)** nếu SIM yêu cầu.
5. Chờ từ 30 đến 90 giây. Khi đã kết nối, **Thông tin modem** hiển thị nhà mạng, công nghệ và **Thông tin IPv4**.

Modem đã cắm sẽ tự kết nối. Nếu bạn chọn **Ngắt kết nối**, modem sẽ ở trạng thái ngắt cho đến khi bạn kết nối lại, kể cả sau khi khởi động lại.

### Cách tự dò APN hoạt động

Khi ô APN để trống, UAVcast-Pro thử theo thứ tự sau:

1. APN đã hoạt động lần trước với nhà mạng của SIM này,
2. APN mặc định của mạng (APN trống),
3. APN mà modem đã dùng để gắn vào LTE,
4. các APN internet của nhà mạng trong cơ sở dữ liệu của nhà cung cấp băng rộng di động.

APN đầu tiên lấy được địa chỉ internet sẽ được lưu cho nhà mạng đó. Nếu bạn lắp SIM của nhà mạng khác, ứng dụng sẽ dò lại. Nếu nhà mạng yêu cầu APN riêng (APN riêng, SIM M2M hoặc SIM doanh nghiệp), hãy nhập APN đó vào. Khi ấy, chỉ APN do người dùng đặt mới được thử.

## Thiết lập modem HiLink

1. Cắm modem vào. Chờ đến khi đèn LED báo kết nối ổn định.
2. Trên **Modem**, đặt **Bật modem** thành **Có** và **Loại modem** thành **HiLink**.
3. Kiểm tra **Thông tin modem HiLink**: bạn sẽ thấy **Giao diện** và một **Địa chỉ IP**.

Modem HiLink tự kết nối, tự chọn mạng và tự kết nối lại, nên không có nút kết nối. Muốn đổi APN, mã PIN hoặc chế độ mạng, hãy làm trong trang web của chính modem (mở trang đó từ mạng của drone, thường là `http://192.168.8.1`).

## Tham khảo cài đặt

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Bật modem** | **Có** | **Có**, **Không** |  |
| **Loại modem** | **Truyền thống (PPP)** | **HiLink**, **Truyền thống (PPP)** |  |
| **Tên điểm truy cập APN (tùy chọn)** | trống (**Tự động**) | APN do nhà mạng cung cấp | Chỉ dùng cho loại truyền thống. |
| **Tên người dùng (tùy chọn)** / **Mật khẩu (tùy chọn)** | trống |  | Chỉ dùng cho loại truyền thống. Hầu hết nhà mạng không cần cả hai. |
| **Mã PIN (tùy chọn)** | trống | Mã PIN của SIM | Chỉ dùng cho loại truyền thống. Để trống nếu SIM không có mã PIN. |

## Thông tin modem

Với modem truyền thống, **Thông tin modem** hiển thị **Chất lượng tín hiệu**, **Công nghệ** (LTE, UMTS …), **Cần mở khóa**, **Trạng thái**, **Nhà sản xuất**, **IMEI**, thông tin mạng (**Nhà mạng**, **Mã**, **Đăng ký**), **Thông tin IPv4** (**Địa chỉ IP**, **Gateway**, **DNS**, **MTU**) và **Thuộc tính kết nối** (**APN**, **Loại IP**, **Chuyển vùng**).

Dòng **Di động** trên **Bảng điều khiển** hiển thị cùng phần tóm tắt tín hiệu.

## Trước khi bay qua mạng di động

- Trên trang [Mạng](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/networks/), chọn **Ưu tiên modem (chế độ ngoài trời)** để lưu lượng vẫn đi qua modem khi Wi-Fi còn trong phạm vi lúc cất cánh.
- Dùng [VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/): các nhà mạng không cấp cho drone một địa chỉ mà trạm mặt đất của bạn có thể truy cập.
- Bật GCS failsafe trên bộ điều khiển bay.
- Kiểm tra tín hiệu khi drone ở độ cao: vùng phủ sóng được quy hoạch cho mặt đất, còn tín hiệu thay đổi khi bạn bay lên.

## Khắc phục sự cố

| Triệu chứng | Kiểm tra |
| --- | --- |
| *Chưa kết nối modem* | Không phát hiện được modem. Kiểm tra kết nối USB và đèn nguồn của modem. Dùng hub USB có nguồn riêng nếu Pi tự khởi động lại khi modem kết nối. |
| **Cần mở khóa** hiển thị *bị khóa* | Nhập mã PIN của SIM, hoặc tắt mã PIN trong điện thoại. |
| Đã đăng ký, nhưng không có địa chỉ IP | APN sai. Nhập APN của nhà mạng thay vì dùng chế độ tự động. |
| Kết nối rồi rớt khi có tải | Thường do nguồn điện. Kiểm tra dòng **Nguồn cấp** trên bảng điều khiển. |

**Nhật ký thao tác** ghi lại từng lần thử APN và lý do thất bại. Muốn được hỗ trợ thêm, xem [Modem đã kết nối nhưng không có internet](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/cellular-modem/
