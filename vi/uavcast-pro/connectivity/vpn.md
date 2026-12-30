# VPN

> Đưa drone và trạm mặt đất vào cùng một mạng riêng bằng mạng Tailscale hoặc ZeroTier của riêng bạn, để telemetry và video hoạt động qua 4G/LTE.

Qua 4G/LTE, drone nhận một địa chỉ từ nhà mạng mà trạm mặt đất của bạn không thể truy cập. VPN giải quyết việc này: drone và trạm mặt đất cùng tham gia một mạng riêng và được cấp địa chỉ cố định trong mạng đó, bất kể chúng ở đâu và đang dùng mạng nào. Mở **Mạng riêng ảo (VPN)** trên thanh bên.

UAVcast-Pro tham gia drone vào tailnet **Tailscale** hoặc mạng **ZeroTier** riêng của bạn. Chọn mạng bạn đang dùng, hoặc mạng dễ thiết lập nhất cho nhóm.

![Trang Mạng riêng ảo (VPN) với VPN được bật, Tailscale được chọn và Thông tin VPN hiện Chưa kết nối](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Mạng riêng ảo (VPN) với Tailscale được chọn, trên một drone chưa đăng nhập.*

> **Fleet Manager không còn chạy VPN riêng**
>
> Fleet Manager hiển thị drone của bạn trên bản đồ trực tiếp và điều khiển chúng qua liên kết mã hóa riêng của mỗi drone, không cần thiết lập VPN nào. VPN trên trang này chỉ dùng để gửi telemetry và video trực tiếp tới trạm mặt đất như QGroundControl hoặc Mission Planner. Để bay drone đã ghép nối từ trạm mặt đất, xem [Kết nối trạm mặt đất với Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/).

## Nên dùng cái nào?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Tài khoản | Tài khoản Tailscale riêng của bạn | Mạng ZeroTier riêng của bạn (tự quản lý) |
| Thiết lập trên drone | Đăng nhập bằng liên kết trên trình duyệt hoặc bằng khóa xác thực | Dán một ID mạng |
| Trạm mặt đất | Tham gia tailnet của bạn | Tham gia mạng của bạn |
| Phù hợp nhất với | Nhóm đã dùng Tailscale | Nhóm đã dùng ZeroTier |

Qua trang này, drone chỉ có thể tham gia một VPN tại một thời điểm.

> **UAVnet đang ngừng hoạt động**
>
> UAVnet, bộ điều khiển ZeroTier được lưu trữ của UAVmatrix tại uavnet.uavmatrix.com, đang được ngừng. Nếu drone của bạn dùng mạng UAVnet, hãy chuyển chúng sang mạng Tailscale hoặc ZeroTier riêng của bạn. Nút **Mở bộ điều khiển UAVNet** trên trang này sẽ mở UAVnet.

## Tailscale

UAVcast-Pro sẽ cài đặt Tailscale. Chọn cách drone đăng nhập trong một trong hai tab.

**Đăng nhập web**

1. Đặt **Bật VPN** thành **Có** và chọn **Tailscale** trong **Dịch vụ**.
2. Ở **Đăng nhập web**, chọn **Tạo URL đăng nhập**, rồi chọn **Xác thực thiết bị này**.
3. Đăng nhập Tailscale ở tab mới và phê duyệt thiết bị.
4. Quay lại UAVcast-Pro, trạng thái chuyển thành **Đã kết nối** và hiển thị **Địa chỉ IPv4**, **Tên máy chủ** và **Tailnet**.

**Khóa xác thực**

1. Trong [bảng quản trị Tailscale](https://login.tailscale.com/admin/settings/keys), tạo một khóa xác thực. Đặt khóa được phê duyệt sẵn; đặt khóa dùng lại được nếu bạn thiết lập nhiều drone.
2. Trong UAVcast-Pro, chọn **Tailscale**, mở ô **Khóa xác thực**, dán khóa (`tskey-auth-…`) và tùy chọn đặt **Tên máy chủ (tùy chọn)**.
3. Chọn **Kết nối bằng khóa xác thực**.

Dùng cách này cho drone không có sẵn trình duyệt, hoặc khi cần thiết lập nhiều drone theo cùng một cách.

Cài Tailscale trên trạm mặt đất, đăng nhập vào cùng tailnet, rồi dùng địa chỉ IP Tailscale của trạm (`100.x.y.z`) làm đích trên **Ground Control Stations**.

Khi đã kết nối, **Tắt giao diện** sẽ tắt giao diện Tailscale mà không đăng xuất, **Bật giao diện** sẽ bật lại, còn **Đăng xuất** sẽ gỡ thiết bị khỏi tailnet.

## ZeroTier

Dùng mục này nếu bạn tự chạy mạng ZeroTier, ví dụ trong ZeroTier Central hoặc trên bộ điều khiển riêng của bạn.

### Tham gia trên drone

1. Trong UAVcast-Pro, mở **Mạng riêng ảo (VPN)**.
2. Đặt **Bật VPN** thành **Có**.
3. Trong **Dịch vụ**, chọn **ZeroTier**.
4. Dán ID mạng gồm 16 ký tự vào ô **Network ID** và chọn **Tham gia mạng**.
5. Cấp quyền cho drone trong bộ điều khiển ZeroTier nếu mạng là riêng tư. Khi đó, bảng **Mạng ZeroTier** hiển thị **Đã kết nối** và **Device IP**.

**ACCESS_DENIED** nghĩa là thành viên chưa được cấp quyền.

### Tham gia trên trạm mặt đất

1. Cài [ZeroTier One](https://www.zerotier.com/download/) trên máy tính trạm mặt đất.
2. Tham gia cùng ID mạng: trên Windows và macOS, chọn **Tham gia mạng mới** từ biểu tượng ZeroTier trên khay hệ thống hoặc thanh menu; trên Linux, dùng `sudo zerotier-cli join <network-id>`.
3. Cấp quyền cho trạm trong bộ điều khiển của bạn và ghi lại địa chỉ IP mà trạm nhận được.

Trên [Ground Control Stations](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/), đặt **IP hoặc máy chủ đích** thành địa chỉ IP **ZeroTier** của trạm mặt đất. Telemetry và video giờ sẽ đi qua VPN.

> **Chuyển giữa Wi-Fi và 4G**
>
> ZeroTier và Tailscale luôn theo mạng tốt nhất đang có. Bạn có thể bắt đầu bằng Wi-Fi tại bãi bay, rồi kết nối sẽ chuyển sang modem khi Wi-Fi ra khỏi phạm vi, mà không cần đổi địa chỉ nào.

## Tham khảo cài đặt

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Bật VPN** | **Không** | **Có**, **Không** |  |
| **Dịch vụ** | **ZeroTier** | **ZeroTier**, **Tailscale** | Bị tắt cho đến khi bật VPN. |
| **Network ID** (ZeroTier) | trống | ID mạng ZeroTier gồm 16 ký tự | Lấy từ bộ điều khiển ZeroTier của riêng bạn. |
| **Khóa xác thực** (Tailscale) | trống | `tskey-auth-…` |  |
| **Tên máy chủ (tùy chọn)** (Tailscale) | tên máy chủ hệ thống | văn bản | Tên hiển thị trong bảng quản trị Tailscale. |

## Khắc phục sự cố

| Triệu chứng | Kiểm tra |
| --- | --- |
| ZeroTier hiển thị **ACCESS_DENIED** | Cấp quyền cho thành viên trong bộ điều khiển ZeroTier. |
| Đã kết nối, nhưng không có telemetry tại trạm mặt đất | Đích vẫn dùng IP LAN. Hãy dùng địa chỉ IP VPN của trạm mặt đất, và cho phép UDP 14550 và 5600 trong tường lửa của trạm. |
| *No VPN Information Available* | VPN đang tắt hoặc dịch vụ không chạy. Kiểm tra **Bật VPN** và **Nhật ký thao tác**. |
| Đăng nhập web Tailscale hiển thị *Không có URL xác thực* | Chuyển sang tab **Khóa xác thực**. |

Các giao diện xuất hiện trên trang [Mạng](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/networks/) với tên `zt…` (ZeroTier) hoặc `tailscale0`, được đánh dấu **VPN**.

Vẫn chưa được? Xem [VPN đã kết nối nhưng không truy cập được drone](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/
