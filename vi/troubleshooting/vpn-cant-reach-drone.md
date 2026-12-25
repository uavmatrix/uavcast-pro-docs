# VPN đã kết nối nhưng không tới được drone

> VPN Fleet Manager, Tailscale hoặc ZeroTier báo đã kết nối nhưng không ping được drone? Kiểm tra cấp quyền, mạng hoặc tailnet, internet và IP của trạm mặt đất.

Cả drone và laptop đều báo đang ở trên VPN, nhưng `ping` tới địa chỉ VPN của drone bị timeout, giao diện web không mở được qua VPN, hoặc telemetry và video không đến.

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| Mạng ZeroTier báo ACCESS_DENIED, hoặc không có địa chỉ IP | Drone chưa được cấp quyền trên mạng | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Drone ổn, nhưng laptop không nhận được địa chỉ hoặc nhận sai địa chỉ | Laptop đã tham gia mạng hoặc tailnet khác | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale chạy được vài tuần rồi ngừng | Khóa thiết bị đã hết hạn | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN trên drone không bao giờ kết nối khi ngoài thực địa | Drone không có internet qua modem | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping được, nhưng không có telemetry hay video | Đích trên trạm mặt đất dùng sai IP | [Kiểm tra 5](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Kiểm tra 1: Cấp quyền cho drone trên mạng

**ZeroTier:**

1. Trong UAVcast-Pro, mở **Mạng riêng ảo (VPN)**. Kiểm tra **Bật VPN** là **Có**, **Services** là **ZeroTier**, và **Network ID** là ID lấy từ bộ điều khiển ZeroTier của bạn.
2. Xem mạng của bạn trong **Các mạng đã kết nối**. Nếu huy hiệu trạng thái là **ACCESS_DENIED**, drone đã tham gia nhưng chưa được cấp quyền.
3. Trong bộ điều khiển ZeroTier, mở mạng và cấp quyền cho thành viên có node ID của drone.
4. Quay lại UAVcast-Pro, đợi đến khi mạng hiển thị trạng thái `OK` và một địa chỉ IP. Đó là địa chỉ bạn dùng từ laptop.

Trên mạng ZeroTier riêng tư, mọi thiết bị tham gia (drone, laptop, máy tính bảng) phải được cấp quyền một lần trong bộ điều khiển trước khi nhận địa chỉ. (Mạng UAVnet cũng là mạng riêng tư; UAVnet đang được ngừng, nên hãy chuyển sang VPN Fleet Manager.)

**Tailscale:** drone hiển thị **Đã kết nối** với **Địa chỉ IPv4** (100.x.y.z) khi đã vào mạng. Nếu báo **Chưa kết nối**, hãy dùng **Đăng nhập web → Tạo URL đăng nhập**, hoặc tab **Khóa xác thực** với khóa lấy từ bảng quản trị Tailscale của bạn.

## Kiểm tra 2: Đặt laptop vào cùng mạng

Cả hai đầu phải cùng mạng ZeroTier hoặc cùng tailnet.

- **ZeroTier**: trên laptop, tham gia cùng Network ID và cấp quyền cho laptop trong bộ điều khiển. Trên Windows, kiểm tra biểu tượng ZeroTier ở khay hệ thống; trên Linux, chạy `sudo zerotier-cli listnetworks`. Trạng thái phải là `OK`.
- **Tailscale**: một client Tailscale chỉ thuộc một tailnet tại một thời điểm. Trên laptop, chạy `tailscale status`. Drone phải có trong danh sách. Nếu không có, laptop đang đăng nhập vào tài khoản hoặc tailnet khác.
- **VPN Fleet Manager**: nếu drone đã được ghép nối với Fleet Manager và VPN, nó nằm trong mạng của tổ chức bạn, không phải Tailscale cá nhân. Kết nối laptop bằng lệnh Fleet Manager đưa ra trong mục **Mạng** (`tailscale up --login-server=… --authkey=…`), và chạy lệnh đó **trên laptop, không bao giờ trên drone**. Xem [Kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/).

> **Ghép nối có thể thay VPN của drone**
>
> Khi bạn ghép nối drone trong Fleet Manager với **Thay VPN hiện có bằng mạng Fleet Manager**, drone rời mạng Tailscale hiện tại và tham gia mạng của tổ chức. Các laptop trên tailnet cũ không còn tới được nó nữa.

## Kiểm tra 3: Khóa Tailscale đã hết hạn

Khóa thiết bị Tailscale có thời hạn. Khi khóa của drone hết hạn, drone rớt khỏi tailnet cho tới khi đăng nhập lại. Trường **Expires** trên trang **Mạng riêng ảo (VPN)** hiển thị ngày hết hạn. Trong bảng quản trị Tailscale, bạn có thể tắt việc hết hạn khóa cho drone, để nó không rớt giữa chừng một dự án.

## Kiểm tra 4: Drone cần internet trước

VPN chạy qua kết nối internet riêng của drone. Nếu modem không có internet, VPN sẽ báo mất kết nối hoặc không bao giờ nhận được địa chỉ. Hãy sửa kết nối trước: [Modem không có internet](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/).

## Kiểm tra 5: Tới được nhưng không có dữ liệu

Nếu `ping <drone-vpn-ip>` chạy được:

- **Giao diện web**: mở `http://<drone-vpn-ip>/`. Xem trước trực tiếp cũng cần cổng 8889 đi qua được VPN.
- **Telemetry và video**: các luồng này được gửi *từ* drone *tới* địa chỉ trong **Trạm mặt đất → IP hoặc máy chủ đích**. Đó phải là địa chỉ VPN của laptop, không phải của drone, và không phải địa chỉ Wi-Fi của laptop. Sau đó xem [Trạm mặt đất không có telemetry](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/) hoặc [Trạm mặt đất không có video](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/).
- **Chậm nhưng vẫn chạy**: Tailscale hiển thị **Relay** đang dùng. Kết nối qua relay vẫn chạy nhưng thêm độ trễ. Một số mạng di động không cho kết nối trực tiếp, nên relay có thể là lựa chọn tốt nhất trên nhà mạng đó.

## Vẫn không tới được?

[Tải log về](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) với **Trình quản lý VPN** được chọn và gửi tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, kèm kết quả của `zerotier-cli listnetworks` hoặc `tailscale status` từ cả drone và laptop.

Xem thêm: [Cài đặt VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/) · [Mạng Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/network/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/
