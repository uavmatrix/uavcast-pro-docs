# Giao diện web không mở được

> Không mở được UAVcast-Pro tại http://device-ip sau khi cài? Tìm đúng địa chỉ, kiểm tra dịch vụ uavcast-web, cổng máy chủ và cổng 80.

Trình cài đã chạy xong, nhưng `http://<device-ip>/` bị timeout, bị từ chối kết nối, hoặc hiển thị trang của chương trình khác.

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| Timeout, hoặc trang không bao giờ tải | Sai địa chỉ, hoặc máy tính của bạn ở mạng khác | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | Dịch vụ web chưa chạy | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/web-interface-wont-open/#check-2) |
| Một trang web khác, ví dụ nginx hoặc Apache | Có thứ khác đang dùng cổng 80 | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/web-interface-wont-open/#check-3) |
| Từng chạy được, nhưng ngừng sau khi đổi cài đặt | Cổng máy chủ đã bị đổi | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/web-interface-wont-open/#check-4) |
| Trang tải được, nhưng mọi trang đều nhảy về Ứng dụng | Chưa có giấy phép đang hoạt động | [Kiểm tra 5](https://docs.uavmatrix.com/vi/troubleshooting/web-interface-wont-open/#check-5) |

## Kiểm tra 1: Dùng đúng địa chỉ

Giao diện web chạy trên **cổng 80** mặc định, nên địa chỉ chỉ là `http://<device-ip>/`.

1. Tìm IP của thiết bị. Trình cài in ra ở cuối. Trên thiết bị, bạn cũng có thể chạy `hostname -I`.
2. Với Raspberry Pi dùng hostname mặc định, thử `http://raspberrypi.local/`.
3. Dùng `http://`, không dùng `https://`. Giao diện web không phục vụ HTTPS.
4. Đảm bảo máy tính của bạn ở cùng mạng với thiết bị, hoặc cùng VPN. Qua 4G, bạn phải dùng địa chỉ VPN của drone.

## Kiểm tra 2: Dịch vụ web có đang chạy không?

Trên thiết bị, chạy:

```bash
sudo systemctl status uavcast-web
```

Kết quả phải là **active (running)**. Nếu không, hãy khởi động dịch vụ và đọc lý do nó dừng:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Giao diện web cũng cần các dịch vụ nền. Kiểm tra chúng tương tự: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` và `redis-server`. Danh sách đầy đủ có trong [Dịch vụ và file](https://docs.uavmatrix.com/vi/reference/services-and-files/).

## Kiểm tra 3: Cổng 80 đang được dùng

Nếu một web server khác được cài trên thiết bị, nó có thể đang giữ cổng 80. Tìm xem ai đang lắng nghe:

```bash
sudo ss -ltnp | grep ':80 '
```

Dừng và tắt server đó (ví dụ `sudo systemctl disable --now nginx`), rồi khởi động lại `uavcast-web`.

## Kiểm tra 4: Cổng máy chủ đã bị đổi

**Ứng dụng → Cài đặt → Cổng máy chủ** chuyển giao diện web sang cổng khác, và địa chỉ sẽ là `http://<device-ip>:<port>/`. Nếu bạn không nhớ cổng, hãy đọc nó trên thiết bị:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Kiểm tra 5: Mọi trang đều nhảy về Ứng dụng

Điều này là bình thường cho tới khi có giấy phép đang hoạt động trên thiết bị. Kích hoạt trong **Ứng dụng → Quản lý giấy phép**. Nếu việc đó thất bại, xem [Giấy phép không kích hoạt được](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/).

## Kiểm tra 6: Trình cài chưa hoàn tất

Nếu `uavcast-web` không tồn tại (`Unit uavcast-web.service could not be found`), việc cài đặt đã dừng sớm. Xem [Cài đặt bị lỗi](https://docs.uavmatrix.com/vi/troubleshooting/installation-fails/).

## Vẫn không được?

Gửi kết quả của `systemctl status uavcast-web` và `journalctl -u uavcast-web --since yesterday`, cùng `/opt/uavcast-pro/installer.log`, tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Xem thêm: [Cài đặt UAVcast-Pro](https://docs.uavmatrix.com/vi/get-started/installation/) · [Cài đặt ứng dụng](https://docs.uavmatrix.com/vi/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/web-interface-wont-open/
