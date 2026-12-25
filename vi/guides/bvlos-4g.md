# Bay ngoài tầm nhìn qua 4G

> Bay drone qua 4G/LTE với UAVcast-Pro, modem di động và VPN của Fleet Manager, có telemetry và video trực tiếp trong QGroundControl hoặc Mission Planner.

Hướng dẫn này đưa drone từ bàn thử nghiệm đến chuyến bay qua mạng di động: telemetry và video trực tiếp trong QGroundControl hoặc Mission Planner, ở bất cứ đâu cả hai đầu đều có sóng di động. Hướng dẫn dùng VPN đi kèm [Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/), được cấp kèm giấy phép UAVcast-Pro của bạn, nên hai đầu đều không cần IP công khai hay chuyển tiếp cổng.

**Thời gian:** khoảng một giờ. **Bạn cần:**

- Máy tính đồng hành (Raspberry Pi 4 hoặc 5, hoặc [board được hỗ trợ](https://docs.uavmatrix.com/vi/reference/supported-hardware/) khác) đã [cài đặt](https://docs.uavmatrix.com/vi/get-started/installation/) UAVcast-Pro và đã [kích hoạt giấy phép](https://docs.uavmatrix.com/vi/get-started/license-activation/).
- Bộ điều khiển bay MAVLink (ArduPilot hoặc PX4), cáp dữ liệu USB hoặc dây nối cổng TELEM.
- Modem USB 4G/LTE và thẻ SIM có gói dữ liệu. Hãy tắt mã PIN của SIM trên điện thoại trước, như vậy đỡ rắc rối.
- Một camera, nếu bạn muốn có video.
- Laptop có QGroundControl hoặc Mission Planner, và [ứng dụng Tailscale](https://tailscale.com/download).
- Một [tổ chức trên Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/set-up-organization/) mà bạn là Owner hoặc Admin.

> **Quy định khi bay ngoài tầm nhìn trực tiếp**
>
> Bay ngoài tầm nhìn trực tiếp (BVLOS) cần có giấy phép ở hầu hết các quốc gia. UAVcast-Pro chỉ cung cấp kết nối; phê duyệt vận hành, đánh giá rủi ro và các biện pháp failsafe là trách nhiệm của bạn.

## Cách các phần kết nối với nhau

```text
Bộ điều khiển bay ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── VPN Fleet Manager ────────┘
                  telemetry và video trên các cổng của liên kết luồng
```

Drone gửi MAVLink và video H.264 tới địa chỉ VPN của laptop. VPN giúp laptop truy cập được qua 4G như thể cả hai cùng nằm trong một mạng nội bộ.

> **Muốn tự chạy VPN?**
>
> Bạn có thể dùng mạng ZeroTier hoặc tailnet Tailscale của riêng mình thay cho Fleet Manager: xem [VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/) và [Truy cập từ xa bằng Tailscale](https://docs.uavmatrix.com/vi/guides/remote-access-tailscale/). Các bước 1, 2 và 7 đến 9 bên dưới vẫn giữ nguyên.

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

## 3. Bật VPN trong Fleet Manager

Trong Fleet Manager, mở **Mạng**. Nếu có nút **Bật mạng VPN**, hãy chọn nó. Thao tác này tạo mạng riêng của tổ chức bạn. Xem [Mạng và VPN](https://docs.uavmatrix.com/vi/fleet-manager/network/).

## 4. Ghép nối drone và đưa vào VPN

1. Trong UAVcast-Pro, vào **Quản lý → Quản lý đội bay** và chọn **Kết nối tới Fleet Manager**. Ghi lại mã 8 chữ số.
2. Trong Fleet Manager, vào **Đội bay → Ghép nối thiết bị**, nhập mã và xác nhận thiết bị.
3. Ở bước **Kết nối VPN**, giữ **Bật VPN cho UAV này** được đánh dấu và chọn **Hoàn tất ghép nối**.
4. Drone sẽ hiện trong **Mạng → Thiết bị đã kết nối**, với loại **UAV** và địa chỉ `100.x.y.z`.

Hướng dẫn đầy đủ: [Thêm drone đầu tiên vào Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/).

## 5. Đưa laptop vào VPN

1. Cài Tailscale trên laptop. Bạn không cần tài khoản Tailscale: Fleet Manager có sẵn máy chủ VPN riêng.
2. Trong Fleet Manager, ở **Mạng → Thiết bị**, sao chép **Lệnh kết nối GCS** trong mục **Kết nối thiết bị**, rồi chạy lệnh đó trên laptop với quyền quản trị viên (`sudo` trên macOS và Linux).
3. Laptop sẽ hiện trong **Thiết bị đã kết nối**. Ở cột **Loại**, chọn **Cấu hình**, chọn **Trạm điều khiển mặt đất (GCS)** và chọn **Hoàn tất thiết lập**.
4. Kiểm tra: chạy `ping <drone VPN IP>` trên laptop. Lúc này bạn có thể mở giao diện web của drone tại `http://<drone VPN IP>/`.

Chi tiết và ảnh chụp màn hình: [Kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/).

## 6. Gửi telemetry và video tới laptop

1. Trong Fleet Manager, vào **Mạng → Liên kết luồng** và chọn **Thêm liên kết**.
2. Chọn drone và laptop, rồi chọn **Tạo liên kết**. Fleet Manager gửi địa chỉ đích tới drone; địa chỉ này sẽ hiện ở trang **Trạm mặt đất** của drone, kèm biểu tượng đám mây.
3. Xem cổng video và telemetry của liên kết ở cột **Cổng**. Với drone đầu tiên trên một laptop, đó là mặc định `5600` và `14550`.
4. Trên laptop, cho phép UDP đến các cổng đó trong tường lửa (lệnh xem trong [Không có video, kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Bật camera

1. Mở **Camera → Cài đặt camera**, đặt **Bật camera?** thành **Có** và chọn camera trong **Chọn camera**.
2. Với LTE, bắt đầu với **Độ phân giải** 1280×720, **Chọn FPS** 15–20 và **Tốc độ bit:** khoảng 1000–1500 kbps.
3. Cài đặt được lưu ngay khi bạn thay đổi. Nhấn **Bắt đầu** nếu camera chưa chạy.

## 8. Mở trạm mặt đất

- **QGroundControl** tự kết nối tới UDP 14550. Để nhận video, đặt **Nguồn** thành **UDP h.264 Video Stream** tại cổng video của liên kết trong phần cài đặt video.
- **Mission Planner**: chọn **UDP**, nhấn **Kết nối**, nhập cổng telemetry của liên kết. Để nhận video, đặt nguồn GStreamer theo hướng dẫn ở trang [Mission Planner](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/mission-planner/).

## 9. Thử nghiệm qua 4G trước khi bay

1. Tắt Wi-Fi trên máy tính đồng hành, hoặc đưa drone ra xa Wi-Fi, để đường truyền duy nhất là modem.
2. Kiểm tra bảng điều khiển: **Di động** đã kết nối, **VPN** đã kết nối, **Trạm mặt đất** *Đang gửi*, **Video** đang chạy.
3. Theo dõi đường truyền 10 phút trên mặt đất, tốt nhất ở điểm cất cánh. Chú ý các lúc video bị đứng hình hoặc telemetry bị mất quãng.
4. Trong **Bộ điều khiển bay → Kết nối**, kiểm tra **Thông tin failsafe GCS**. Nếu hiện **Cảnh báo - Failsafe đã tắt**, hãy bật failsafe GCS trên bộ điều khiển bay (ArduPilot: `FS_GCS_ENABL` trên Plane, `FS_GCS_ENABLE` trên Copter; PX4: `NAV_DLL_ACT`) và chọn hành động cho nó, để drone tự phản ứng khi mất kết nối.

> **Ghi lại mọi chuyến bay**
>
> Bật **Tự động ghi khi arm** trong **Camera → Bản ghi → Cài đặt**. Bạn sẽ có video và nhật ký telemetry của mỗi chuyến bay để xem lại sau: [Ghi lại chuyến bay và xem lại](https://docs.uavmatrix.com/vi/guides/recording-flight-review/).

> **UAVnet sắp ngừng hoạt động**
>
> UAVnet, bộ điều khiển ZeroTier do UAVmatrix lưu trữ, đang được ngừng và thay bằng Fleet Manager. Nếu drone của bạn đang dùng mạng UAVnet, hãy chuyển chúng sang VPN của Fleet Manager như mô tả ở trên.

## Bước tiếp theo

- [Phát tới nhiều trạm mặt đất](https://docs.uavmatrix.com/vi/guides/multiple-ground-stations/)
- [Thêm dữ liệu hiệu chỉnh RTK từ máy chủ NTRIP](https://docs.uavmatrix.com/vi/guides/rtk-ntrip-caster/)
- Quản lý nhiều drone? [Đưa đội bay lên Fleet Manager](https://docs.uavmatrix.com/vi/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/vi/guides/bvlos-4g/
