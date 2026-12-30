# Thu thập log để gửi cho bộ phận hỗ trợ

> Tải file log UAVcast-Pro có diagnostics.txt từ Ứng dụng, Ghi nhật ký hoặc qua SSH, rồi gửi cho bộ phận hỗ trợ UAVmatrix kèm đủ thông tin cần thiết.

Một lần tải log đã trả lời được hầu hết câu hỏi mà bộ phận hỗ trợ sẽ hỏi. Mỗi file nén gồm các log dịch vụ bạn chọn và một ảnh chụp `diagnostics.txt`: phiên bản, hệ điều hành và board, cài đặt, cấu hình telemetry router đã tạo, các thiết bị serial và tiến trình đang giữ chúng, cùng sự kiện nguồn và USB từ kernel. Mật khẩu, khóa và token không bao giờ được đưa vào.

## Tải về từ giao diện web

1. Vào **Ứng dụng** và cuộn đến **Ghi nhật ký**.
2. Ở danh sách đầu tiên, giữ **Tất cả nhật ký**, hoặc chọn dịch vụ khớp với sự cố (xem bảng).
3. Ở danh sách thứ hai, chọn khoảng thời gian bao trùm sự cố. Mặc định là **2 giờ qua**.
4. Nhấn **Tải xuống**. Trình duyệt sẽ lưu một file `.zip`.

![Thẻ Ghi nhật ký trên trang Ứng dụng, danh sách log đặt là Tất cả nhật ký, khoảng thời gian là 2 giờ qua và nút Tải xuống](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Ứng dụng → Ghi nhật ký với Tất cả nhật ký và 2 giờ qua đã được chọn.*

| Sự cố | Chọn trong danh sách log |
| --- | --- |
| Kết nối bộ điều khiển bay, không có heartbeat, không có telemetry | **Trình quản lý Mavlink** |
| Camera, video, xem trước | **Máy chủ camera** |
| Modem, di động | **Trình quản lý modem** |
| ZeroTier, Tailscale | **Trình quản lý VPN** |
| RTK, NTRIP | **Máy khách NTRIP** |
| Giấy phép | **Quản lý giấy phép** |
| DNS động | **Trình quản lý DNS** |
| Cài đặt | **Trình cài đặt ứng dụng** |
| Không chắc | **Tất cả nhật ký** |

Chỉ quản trị viên mới tải được log. **Xóa tất cả nhật ký** sẽ xóa mọi file log và không thể hoàn tác, nên hãy tải về trước.

## Từ dòng lệnh

Nếu giao diện web không mở được, hãy thu thập log qua SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Sao chép cả hai file về máy tính, ví dụ bằng `scp`.

## Gửi cho bộ phận hỗ trợ

Gửi e-mail tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)** và kèm:

- file log nén,
- phiên bản UAVcast-Pro của bạn (hiển thị ở cuối thanh bên),
- board, hệ điều hành, bộ điều khiển bay, camera và modem bạn dùng,
- điều bạn mong đợi, điều đã xảy ra, và những gì bạn đã thử theo các trang này.

Bạn cũng có thể hỏi trên [Discord UAVmatrix](https://discord.gg/xwqMTXh). Đừng đăng công khai file log: chúng chứa địa chỉ IP và tên thiết bị.

Xem thêm: [Cài đặt ứng dụng](https://docs.uavmatrix.com/vi/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/
