# Cập nhật UAVcast-Pro

> Cập nhật UAVcast-Pro từ giao diện web hoặc dòng lệnh, cài phiên bản cũ hơn, và xem điều gì xảy ra với cài đặt, cổng máy chủ và bản ghi.

Cập nhật UAVcast-Pro từ **Ứng dụng → Cập nhật ứng dụng** trong giao diện web, hoặc chạy lại trình cài đặt qua SSH. Cả hai cách đều giữ lại cài đặt, người dùng, giấy phép và bản ghi của bạn. Drone cần kết nối internet, và bạn phải khởi động lại khi cập nhật xong.

> **Không bao giờ cập nhật trước chuyến bay**
>
> Cập nhật sẽ dừng mọi dịch vụ UAVcast-Pro, kể cả telemetry và video, và cần khởi động lại. Hãy cập nhật khi drone đang nằm trên mặt đất và đã disarm.

## Cập nhật từ giao diện web

1. Vào **Ứng dụng**. Thẻ **Cập nhật ứng dụng** hiển thị **Phiên bản hiện tại** và **Phiên bản mới nhất**. Khi có bản mới hơn, một biểu ngữ màu xanh *Có phiên bản mới … sẵn sàng* sẽ hiện ra.
2. Giữ **Chọn phiên bản để cập nhật** ở phiên bản mới nhất, hoặc chọn phiên bản khác.
3. Chọn **Cập nhật lên …** (hoặc **Cập nhật ngay**). **Tiến độ** hiển thị các bước tải về và cài đặt. Quá trình mất vài phút, lâu hơn trên Pi Zero 2 W hoặc Pi 3.
4. Khi biểu ngữ **Đang chờ khởi động lại** xuất hiện, chọn **Khởi động lại ngay**. Thiết bị sẽ khởi động lại.
5. Mở lại giao diện web và kiểm tra **Phiên bản hiện tại**.

![Thẻ Cập nhật ứng dụng với phiên bản hiện tại và phiên bản mới nhất, biểu ngữ Có phiên bản mới và nút Cập nhật](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Ứng dụng → Cập nhật ứng dụng khi có phiên bản mới hơn.*

## Cập nhật bằng dòng lệnh

Chạy lại trình cài đặt. Trình này thay thế các tệp chương trình và giữ nguyên cơ sở dữ liệu:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Để cài một phiên bản cụ thể, hãy liệt kê các phiên bản (không cần quyền root), rồi cài một bản bằng `-b`:

```bash
# Liệt kê các phiên bản có sẵn cho thiết bị này
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Cài một phiên bản cụ thể
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Quay lại phiên bản cũ hơn

Chọn phiên bản cũ trong **Chọn phiên bản để cập nhật** rồi cập nhật như thường lệ, hoặc dùng `-b` trên dòng lệnh. Cài đặt được tạo trong phiên bản mới hơn có thể không tồn tại trong phiên bản cũ.

## Những gì cập nhật giữ lại và thay thế

| Được giữ lại | Bị thay thế |
| --- | --- |
| Cơ sở dữ liệu cài đặt (`/opt/uavcast-pro/uavcast.db`): trạm mặt đất, camera, modem, VPN, người dùng, giấy phép | Tệp chương trình trong `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Bản ghi hình và nhật ký telemetry | Tệp dịch vụ systemd |
| Tư cách thành viên ZeroTier và Tailscale | Các gói hệ thống mà UAVcast-Pro phụ thuộc (được apt cập nhật) |

Từ UAVcast-Pro 6.5.3, **Cổng máy chủ** tùy chỉnh đặt trên trang Ứng dụng được giữ lại khi bạn cập nhật. Các phiên bản cũ hơn đặt lại về 80: sau khi cập nhật từ một trong số đó, hãy mở giao diện web ở cổng 80 và lưu lại cổng của bạn.

## Xem những thay đổi

Mỗi bản phát hành đều được liệt kê cùng các thay đổi trong [nhật ký thay đổi](https://docs.uavmatrix.com/vi/reference/changelog/). Hãy đọc trước khi cập nhật drone đang bay vận hành.

Source: https://docs.uavmatrix.com/vi/get-started/updating/
