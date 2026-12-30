# Mạng

> Xem mọi giao diện mạng trên drone và chọn Wi-Fi hay modem 4G/LTE sẽ truyền dữ liệu, để kết nối vẫn chạy qua mạng di động khi bạn bay ra ngoài vùng Wi-Fi.

Trang Mạng hiển thị mọi giao diện mạng trên drone (Ethernet, Wi-Fi, modem, VPN) và giao diện nào là tuyến mặc định. Đây cũng là nơi bạn chọn ưu tiên Wi-Fi hay modem di động khi cả hai đều đã kết nối. Mở **Mạng** trên thanh bên.

![Trang Mạng với các thẻ tóm tắt, Ưu tiên mạng đặt ở Tự động, và bảng giao diện liệt kê eth0 và wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Mạng với Tự động (mặc định hệ thống) đang bật và Wi-Fi là tuyến mặc định.*

## Chọn ưu tiên mạng

Khi cả Wi-Fi và modem đều đã kết nối, Linux gửi dữ liệu qua giao diện có chỉ số tuyến thấp nhất. **Ưu tiên mạng** đặt các chỉ số này giúp bạn:

| Tùy chọn | Dùng khi | Tác dụng |
| --- | --- | --- |
| **Ưu tiên WiFi (chế độ trong nhà)** | Trên bàn thử nghiệm hoặc ở nhà, để tiết kiệm dữ liệu di động. | Chỉ số Wi-Fi 100, chỉ số modem 600. |
| **Ưu tiên modem (chế độ ngoài trời)** | Trước mỗi chuyến bay qua mạng di động. | Chỉ số modem 100, chỉ số Wi-Fi 600. |
| **Tự động (mặc định hệ thống)** | Bạn không muốn UAVcast-Pro thay đổi gì. | Chỉ số riêng của NetworkManager. |

> **Chuyển sang Ưu tiên modem trước khi cất cánh**
>
> Nếu drone cất cánh khi đang ưu tiên Wi-Fi, kết nối sẽ ở trên Wi-Fi cho tới khi mất Wi-Fi, rồi phải chuyển sang modem ngay trên không. Việc đó gây gián đoạn telemetry và video. Hãy chọn **Ưu tiên modem (chế độ ngoài trời)** ngay trên mặt đất.

Thay đổi được áp dụng cho các kết nối đang hoạt động mà không cần khởi động lại chúng (*Đang áp dụng thay đổi...*).

> **Những kết nối nào bị thay đổi**
>
> Chỉ số Wi-Fi được đặt trên kết nối NetworkManager tên `preconfigured`, là tên Raspberry Pi Imager đặt cho Wi-Fi mà bạn nhập khi ghi image. Wi-Fi được thiết lập theo cách khác sẽ giữ chỉ số riêng của nó, còn Ethernet thì không bao giờ bị thay đổi.

## Thông tin giao diện

Các thẻ tóm tắt hiển thị **Giao diện đang hoạt động**, **Gateway mặc định** (và giao diện nó đi qua) và **Tổng số giao diện**. **Giao diện mạng** liệt kê từng giao diện với **Tên**, **Địa chỉ IP**, **Gateway**, **Trạng thái** (**Đang hoạt động**, **Không hoạt động**, **VPN**), **Tốc độ**, **Loại**, và cho biết giao diện nào là **Mặc định**.

Các tên giao diện thường gặp:

| Tên | Đó là gì |
| --- | --- |
| `eth0`, `end0` | Ethernet có dây |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Modem truyền thống |
| `usb0`, `eth1` | Modem HiLink |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/networks/
