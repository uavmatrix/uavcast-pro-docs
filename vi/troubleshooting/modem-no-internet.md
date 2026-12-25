# Modem 4G đã kết nối nhưng không có internet

> Modem LTE hiện sóng và nhà mạng nhưng drone không có internet? Kiểm tra loại modem, APN, mã PIN và dữ liệu SIM, ưu tiên mạng và tuyến mặc định.

Trang **Modem** hiển thị sóng, nhà mạng và có thể cả địa chỉ IP, nhưng drone không tới được internet: VPN không kết nối được, giấy phép không kiểm tra được, và video cùng telemetry không tới được trạm mặt đất qua LTE.

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| Chưa kết nối modem | Linux không thấy modem, hoặc modem thiếu nguồn | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/#check-1) |
| Lỗi nhắc đến modem HiLink, hoặc không có nút Kết nối với USB stick | Sai Loại modem | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/#check-2) |
| Đã đăng ký mạng nhưng không có địa chỉ IPv4 | Sai APN, PIN, hoặc SIM không có dữ liệu | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/#check-3) |
| Modem có địa chỉ IP, nhưng internet vẫn đi qua Wi-Fi | Ưu tiên mạng đang ưu tiên Wi-Fi | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/#check-4) |
| Chạy được ở nhà, không chạy được ngoài thực địa (hoặc ngược lại) | Chuyển vùng, vùng phủ sóng, hoặc mạng nhà trùng dải modem | [Kiểm tra 5](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/#check-5) |

![Trang Modem của UAVcast-Pro với Truyền thống (PPP) được chọn và bảng Chưa kết nối modem](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Trang Modem với Truyền thống (PPP) được chọn và chưa cắm modem. Khi có modem, thẻ bên phải hiển thị chất lượng tín hiệu, trạng thái, nhà mạng và thông tin IPv4.*

## Kiểm tra 1: Modem có được nhận diện không?

Nếu trang báo **Chưa kết nối modem**:

1. Kiểm tra đèn nguồn của modem đã sáng và modem cắm chắc vào cổng USB.
2. Modem có thể lấy nhiều dòng hơn mức cổng USB của Raspberry Pi cung cấp. Theo dõi hàng **Nguồn cấp** trên bảng điều khiển. Nếu hiển thị **Điện áp quá thấp - hãy dùng nguồn cấp mạnh hơn**, hãy sửa nguồn trước: [Thiếu điện áp và giảm tốc](https://docs.uavmatrix.com/vi/troubleshooting/undervoltage-and-throttling/).
3. Trên Pi, chạy `lsusb` để xem modem, và `mmcli -L` để xem ModemManager có tìm thấy nó không. Modem HiLink không hiện trong `mmcli`; nó xuất hiện như một giao diện mạng trong `ip addr`.

Modem sẽ tự hiện trên trang khi được nhận diện.

## Kiểm tra 2: Chọn đúng loại modem

Có hai loại modem USB, và **Loại modem** phải khớp với modem của bạn.

|  | **HiLink** | **Truyền thống (PPP)** |
| --- | --- | --- |
| Linux nhìn nhận nó thế nào | Một adapter mạng (modem là một router nhỏ) | Một modem do ModemManager quản lý |
| Ai kết nối | Chính modem, tự động | UAVcast-Pro, với nút **Kết nối** và **Ngắt kết nối** |
| Ví dụ Huawei | E3372**h** | E3372**s** |

Nếu bạn chọn **Truyền thống (PPP)** cho modem HiLink, log ghi *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Hãy đổi **Loại modem** và lỗi sẽ biến mất.

## Kiểm tra 3: APN, PIN và SIM

Với modem **Truyền thống (PPP)**:

1. Để trống **Tên điểm truy cập APN (tùy chọn)** trước. UAVcast-Pro sẽ thử APN mặc định của mạng và các APN đã biết cho SIM, rồi ghi nhớ APN hoạt động (*Found a working … it will be used from now on* trong log).
2. Nếu vẫn thất bại, nhập APN mà nhà mạng cung cấp cho dữ liệu di động. Một số nhà mạng cũng cần **Tên người dùng (tùy chọn)** và **Mật khẩu (tùy chọn)**.
3. Nếu SIM có mã PIN, nhập vào **Mã PIN (tùy chọn)**, hoặc tắt PIN bằng cách đặt SIM vào điện thoại. **Cần mở khóa** trong **Thông tin modem** cho biết SIM có bị khóa hay không.
4. Đặt SIM vào điện thoại và kiểm tra dữ liệu di động có hoạt động, và gói còn dữ liệu không.

Với modem **HiLink**, APN được đặt trên trang web của chính modem, thường là `http://192.168.8.1`. Mở trang đó từ Pi, hoặc cắm modem vào laptop.

> **UAVcast-Pro vẫn tiếp tục thử**
>
> Modem Truyền thống tự kết nối khi khởi động và tự kết nối lại sau khi mất sóng. Nếu modem kết nối nhưng không nhận được địa chỉ, UAVcast-Pro sẽ chuyển nó sang chế độ raw-IP và thử lại. Hãy đợi một phút sau khi khởi động trước khi đổi cài đặt.

## Kiểm tra 4: Đặt modem làm tuyến mặc định

Nếu Pi cũng kết nối Wi-Fi hoặc Ethernet, lưu lượng sẽ đi ra qua giao diện có ưu tiên cao hơn, không nhất thiết là modem.

1. Vào **Mạng**.
2. Trong **Ưu tiên mạng**, chọn **Ưu tiên modem (chế độ ngoài trời)** trước khi bay. **Ưu tiên WiFi (chế độ trong nhà)** tiết kiệm dữ liệu di động khi ở nhà, nhưng gửi mọi thứ qua Wi-Fi.
3. Trong **Giao diện mạng**, kiểm tra giao diện modem được đánh dấu **Mặc định**, và **Gateway mặc định** hiển thị *via* giao diện modem.

![Trang Mạng với Ưu tiên mạng đặt là Tự động và bảng giao diện có wlan0 là mặc định](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Trang Mạng với Tự động (mặc định hệ thống) đang bật và Wi-Fi (wlan0) là tuyến mặc định. Chọn Ưu tiên modem (chế độ ngoài trời) tại đây để đi qua modem.*

Kiểm tra từ Pi chỉ qua modem:

```bash
ping -c 3 -I wwan0 1.1.1.1   # modem Truyền thống (tên giao diện có thể khác)
ip route                     # dòng "default via" đầu tiên là tuyến đang dùng
```

## Kiểm tra 5: Sự cố chỉ xảy ra ngoài thực địa

- **Chuyển vùng**: SIM dùng ở nước ngoài có thể cần nhà mạng bật chuyển vùng. Kiểm tra trên điện thoại dùng cùng SIM.
- **Vùng phủ sóng**: xem **Chất lượng tín hiệu** và **Công nghệ**. Một số SIM IoT chỉ hoạt động trên một số băng tần hoặc công nghệ nhất định.
- **Trùng dải mạng**: modem HiLink cấp địa chỉ `192.168.8.x`. Nếu mạng nhà hoặc văn phòng bạn cũng dùng `192.168.8.0/24`, định tuyến sẽ hỏng. Hãy đổi LAN hoặc dải của modem.

## Vẫn không có internet?

[Tải log về](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) với **Trình quản lý modem** được chọn, thêm kết quả của `mmcli -m 0` và `ip route`, rồi gửi tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kèm model modem và nhà mạng.

Xem thêm: [Modem di động](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/cellular-modem/) · [Mạng](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/
