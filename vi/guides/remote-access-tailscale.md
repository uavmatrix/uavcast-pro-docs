# Truy cập từ xa bằng Tailscale

> Kết nối tới drone qua LTE bằng Tailscale và UAVcast-Pro, không cần chuyển tiếp cổng: đăng nhập bằng URL hoặc khóa xác thực, thêm laptop làm GCS, tắt hết hạn khóa.

Tailscale là VPN dựa trên WireGuard. Nếu nhóm của bạn đã dùng nó, đây là cách nhanh nhất để kết nối tới drone qua 4G: drone và laptop cùng tham gia một tailnet và liên lạc với nhau qua địa chỉ `100.x.y.z`.

Chưa có tailnet? VPN của Fleet Manager, được cấp kèm giấy phép, làm việc tương tự mà không cần tài khoản Tailscale: xem [Bay ngoài tầm nhìn qua 4G](https://docs.uavmatrix.com/vi/guides/bvlos-4g/) và [Đưa đội bay lên](https://docs.uavmatrix.com/vi/guides/fleet-onboarding/).

**Bạn cần:** UAVcast-Pro với internet trên drone (Wi-Fi hoặc modem), một tài khoản Tailscale, và ứng dụng Tailscale trên laptop.

## 1. Đăng nhập drone vào Tailscale

1. Trong UAVcast-Pro, mở **Mạng riêng ảo (VPN)**.

2. Đặt **Bật VPN** thành **Có** và **Dịch vụ** thành **Tailscale**.

3. Chọn cách đăng nhập:

   - **Đăng nhập web**: nhấn **Tạo URL đăng nhập**, rồi **Xác thực thiết bị này** và đăng nhập bằng tài khoản Tailscale trong trang mở ra.
   - **Khóa xác thực**: tạo khóa xác thực trong bảng quản trị Tailscale, dán vào **Khóa xác thực**, tùy chọn đặt **Tên máy chủ (tùy chọn)**, rồi nhấn **Kết nối bằng khóa xác thực**. Dùng cách này khi bạn thiết lập drone cho người khác, hoặc cho nhiều drone cùng lúc.

4. Chờ đến khi hiện **Đã kết nối**. Ghi lại **Địa chỉ IPv4** (100.x.y.z).

![Trang Mạng riêng ảo với Bật VPN là Có, Dịch vụ là Tailscale, các tab Fleet Manager, Đăng nhập web và Khóa xác thực, và Thông tin VPN hiện Chưa kết nối](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Mạng riêng ảo với Dịch vụ đặt thành Tailscale, trước khi drone đăng nhập (Chưa kết nối). Sau khi đăng nhập, Thông tin VPN hiện chi tiết kết nối.*

> **Tắt hết hạn khóa cho drone**
>
> Khóa thiết bị Tailscale có thời hạn, và drone có khóa đã hết hạn sẽ rớt khỏi tailnet cho đến khi có người đăng nhập lại. Trường **Hết hạn** cho biết thời điểm đó. Trong bảng quản trị Tailscale, hãy tắt hết hạn khóa cho các drone bạn triển khai.

## 2. Đưa laptop vào cùng tailnet

Cài Tailscale trên laptop và đăng nhập bằng cùng tài khoản hoặc tailnet. Chạy `tailscale status`: drone phải có trong danh sách. Sau đó:

```bash
ping <drone tailscale ip>
```

Mở giao diện web của drone tại `http://<drone tailscale ip>/`.

## 3. Gửi telemetry và video tới laptop

1. Trong UAVcast-Pro, vào **Trạm mặt đất** và nhấn **Thêm đích**.
2. Trong **IP hoặc máy chủ đích**, nhập địa chỉ IPv4 Tailscale của **laptop** (chạy `tailscale ip -4` trên laptop).
3. Bật **Bật telemetry** và **Bật video**.
4. Cho phép UDP vào 14550 và 5600 trong tường lửa của laptop. Windows thường coi adapter Tailscale là mạng công cộng.

Mở QGroundControl hoặc Mission Planner. Telemetry đến qua UDP 14550 và video qua UDP 5600.

## 4. Kiểm tra chất lượng kết nối

Trường **Relay** trên trang **Mạng riêng ảo (VPN)** cho biết dữ liệu có đi qua máy chuyển tiếp của Tailscale hay không. Đường truyền qua relay vẫn hoạt động nhưng có thêm độ trễ. Một số nhà mạng không cho phép kết nối trực tiếp, vì vậy hãy thử nghiệm với đúng nhà mạng bạn bay.

## Xử lý sự cố

- Không ping được drone: [VPN đã kết nối nhưng không tới được drone](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/)
- Ping được nhưng không có telemetry: [Không có telemetry trong trạm mặt đất](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/)
- Nếu sau này drone được ghép nối với Fleet Manager và bạn chọn **Thay VPN hiện có bằng mạng Fleet Manager**, nó sẽ rời tailnet của bạn và tham gia mạng của tổ chức.

Source: https://docs.uavmatrix.com/vi/guides/remote-access-tailscale/
