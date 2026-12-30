# Bay ngoài tầm nhìn qua 4G

> Bay drone qua 4G/LTE với UAVcast-Pro, modem di động và VPN Tailscale hoặc ZeroTier riêng của bạn, có telemetry và video trực tiếp trong QGroundControl hoặc Mission Planner.

Hướng dẫn này đưa drone từ bàn thử nghiệm đến chuyến bay qua mạng di động: telemetry và video trực tiếp trong QGroundControl hoặc Mission Planner, ở bất cứ đâu cả hai đầu đều có sóng di động. Qua 4G, drone không có địa chỉ công khai mà laptop của bạn truy cập được, nên drone và laptop cùng tham gia một VPN — tailnet Tailscale hoặc mạng ZeroTier riêng của bạn — và cả hai bên đều không cần IP công khai hay chuyển tiếp cổng.

[Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/) hiển thị và điều khiển drone mà hoàn toàn không cần VPN; hướng dẫn này dành cho khi bạn muốn thêm một trạm mặt đất riêng bên cạnh.

**Thời gian:** khoảng một giờ. **Bạn cần:**

- Máy tính đồng hành (Raspberry Pi 4 hoặc 5, hoặc [board được hỗ trợ](https://docs.uavmatrix.com/vi/reference/supported-hardware/) khác) đã [cài đặt](https://docs.uavmatrix.com/vi/get-started/installation/) UAVcast-Pro và đã [kích hoạt giấy phép](https://docs.uavmatrix.com/vi/get-started/license-activation/).
- Bộ điều khiển bay MAVLink (ArduPilot hoặc PX4), cáp dữ liệu USB hoặc dây nối cổng TELEM.
- Modem USB 4G/LTE và thẻ SIM có gói dữ liệu. Hãy tắt mã PIN của SIM trên điện thoại trước, như vậy đỡ rắc rối.
- Một camera, nếu bạn muốn có video.
- Laptop có QGroundControl hoặc Mission Planner, và [ứng dụng Tailscale](https://tailscale.com/download) hoặc ZeroTier.
- Tailnet Tailscale hoặc mạng ZeroTier riêng của bạn, với tài khoản mà bạn có thể đăng nhập thiết bị vào.

> **Quy định khi bay ngoài tầm nhìn trực tiếp**
>
> Bay ngoài tầm nhìn trực tiếp (BVLOS) cần có giấy phép ở hầu hết các quốc gia. UAVcast-Pro chỉ cung cấp kết nối; phê duyệt vận hành, đánh giá rủi ro và các biện pháp failsafe là trách nhiệm của bạn.

## Cách các phần kết nối với nhau

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Drone gửi MAVLink và video H.264 tới địa chỉ VPN của laptop. VPN giúp laptop truy cập được qua 4G như thể cả hai cùng nằm trong một mạng nội bộ.

## 1. Kết nối bộ điều khiển bay

1. Cắm bộ điều khiển bay vào máy tính đồng hành qua USB, hoặc đấu dây cổng TELEM (TX→RX, RX→TX, GND→GND) rồi bật MAVLink trên cổng đó (`SERIALx_PROTOCOL = 2` trên ArduPilot, `MAV_x_CONFIG` trên PX4).
2. Trong UAVcast-Pro, mở **Bộ điều khiển bay → Kết nối**. Chọn **USB** hoặc **UART / Serial** ở **Loại kết nối**, và để **Cổng** cùng **Tốc độ baud** ở **Tự động**.
3. Chờ trạng thái **Đã kết nối** và có phương tiện trong **Phương tiện**. Nếu vẫn ở **Không có heartbeat**, xem [Không có heartbeat MAVLink](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/).

## 2. Thiết lập modem

1. Cắm modem vào và mở **Modem**.
2. Đặt **Bật modem di động?** thành **Có** rồi chọn **Loại modem**: **HiLink** cho modem hoạt động như card mạng USB (ví dụ Huawei E3372h), **Truyền thống (PPP)** cho các loại còn lại.
3. Với modem Truyền thống, để trống **Tên điểm truy cập APN (tùy chọn)**. UAVcast-Pro sẽ tự tìm APN cho SIM của bạn và ghi nhớ lại.
4. Trong **Thông tin modem**, chờ đến khi có nhà mạng và địa chỉ IPv4.
5. Vào **Mạng** và chọn **Ưu tiên modem (chế độ ngoài trời)**, để dữ liệu đi qua modem ngay cả khi có Wi-Fi gần đó.

Chi tiết: [Modem di động](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/cellular-modem/). Nếu modem đã kết nối nhưng không tải được gì: [Modem đã kết nối nhưng không có internet](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/).

## 3. Đưa drone vào VPN

1. Trong UAVcast-Pro, mở cài đặt **VPN** và đặt **Bật VPN** thành **Có**.
2. Chọn **Tailscale** hoặc **ZeroTier** rồi đăng nhập drone: với Tailscale, dùng **Đăng nhập web → Tạo URL đăng nhập** hoặc một **Khóa xác thực**; với ZeroTier, nhập **Network ID** của bạn và cấp quyền cho drone trong bộ điều khiển ZeroTier.
3. Chờ đến khi **Thông tin VPN** hiện **Đã kết nối** với địa chỉ `100.x.y.z` (Tailscale) hoặc `10.x` (ZeroTier).

Chi tiết: [Kết nối drone qua 4G bằng VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/) và [Truy cập từ xa bằng Tailscale](https://docs.uavmatrix.com/vi/guides/remote-access-tailscale/).

## 4. Đưa laptop vào cùng VPN

1. Cài ứng dụng Tailscale hoặc ZeroTier trên laptop và tham gia cùng tailnet hoặc mạng đó.
2. Ghi lại địa chỉ VPN của laptop: chạy `tailscale ip` (hoặc xem trong ứng dụng Tailscale), hoặc xem địa chỉ của adapter ZeroTier.
3. Kiểm tra: chạy `ping <drone VPN IP>` trên laptop. Lúc này bạn có thể mở giao diện web của drone tại `http://<drone VPN IP>/`.

## 5. Gửi telemetry và video tới laptop

1. Trong UAVcast-Pro, mở **Ground Control Stations** và nhấn **Thêm đích**.
2. Trong **IP hoặc máy chủ đích**, nhập địa chỉ **VPN** của laptop, không phải địa chỉ Wi-Fi.
3. Đặt cổng telemetry và video. Mặc định là `14550` và `5600`. Bật công tắc **Telemetry** và **Video**.
4. Trên laptop, cho phép UDP đến các cổng đó trong tường lửa (lệnh xem trong [Không có video, kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Bật camera

1. Mở **Camera → Cài đặt camera**, đặt **Bật camera?** thành **Có** và chọn camera trong **Chọn camera**.
2. Với LTE, bắt đầu với **Độ phân giải** 1280×720, **Chọn FPS** 15–20 và **Tốc độ bit:** khoảng 1000–1500 kbps.
3. Cài đặt được lưu ngay khi bạn thay đổi. Nhấn **Bắt đầu** nếu camera chưa chạy.

## 7. Mở trạm mặt đất

- **QGroundControl** tự kết nối tới UDP 14550. Để xem video, đặt **Source** thành **UDP h.264 Video Stream** tại cổng video của đích trong cài đặt video.
- **Mission Planner**: chọn **UDP**, nhấn **Connect**, nhập cổng telemetry của đích. Để xem video, đặt nguồn GStreamer theo hướng dẫn ở trang [Mission Planner](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/mission-planner/).

## 8. Thử nghiệm qua 4G trước khi bay

1. Tắt Wi-Fi trên máy tính đồng hành, hoặc đưa drone ra xa Wi-Fi, để đường truyền duy nhất là modem.
2. Kiểm tra bảng điều khiển: **Di động** đã kết nối, **VPN** đã kết nối, **Trạm mặt đất** *Đang gửi*, **Video** đang chạy.
3. Theo dõi đường truyền 10 phút trên mặt đất, tốt nhất ở điểm cất cánh. Chú ý các lúc video bị đứng hình hoặc telemetry bị mất quãng.
4. Trong **Bộ điều khiển bay → Kết nối**, kiểm tra **Thông tin failsafe GCS**. Nếu hiện **Cảnh báo - Failsafe đã tắt**, hãy bật failsafe GCS trên bộ điều khiển bay (ArduPilot: `FS_GCS_ENABL` trên Plane, `FS_GCS_ENABLE` trên Copter; PX4: `NAV_DLL_ACT`) và chọn hành động cho nó, để drone tự phản ứng khi mất kết nối.

> **Ghi lại mọi chuyến bay**
>
> Bật **Tự động ghi khi arm** trong **Camera → Bản ghi → Cài đặt**. Bạn sẽ có video và nhật ký telemetry của mỗi chuyến bay để xem lại sau: [Ghi lại chuyến bay và xem lại](https://docs.uavmatrix.com/vi/guides/recording-flight-review/).

> **UAVnet sắp ngừng hoạt động**
>
> UAVnet, bộ điều khiển ZeroTier do UAVmatrix lưu trữ, đang được ngừng. Nếu drone của bạn đang dùng mạng UAVnet hôm nay, hãy chuyển chúng sang mạng Tailscale hoặc ZeroTier riêng của bạn như đã mô tả ở trên.

## Bước tiếp theo

- [Phát tới nhiều trạm mặt đất](https://docs.uavmatrix.com/vi/guides/multiple-ground-stations/)
- [Thêm dữ liệu hiệu chỉnh RTK từ máy chủ NTRIP](https://docs.uavmatrix.com/vi/guides/rtk-ntrip-caster/)
- Quản lý nhiều drone? [Đưa đội bay lên Fleet Manager](https://docs.uavmatrix.com/vi/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/vi/guides/bvlos-4g/
