# Kết nối trạm mặt đất

> Sau khi ghép nối, Fleet Manager hiển thị drone của bạn mà không cần VPN và không cần thiết lập gì. Bay bằng MavCraft qua Direct link của drone, hoặc bằng QGroundControl hay Mission Planner qua VPN riêng của drone.

Khi drone đã [ghép nối](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/), Fleet Manager đã hiển thị drone trên bản đồ trực tiếp, truyền telemetry và cho phép bạn điều khiển — không cần VPN và không cần thiết lập gì. Kết nối đó chạy qua liên kết mã hóa riêng của drone, nên với hầu hết đội bay **không còn gì phải làm thêm ở đây**: Fleet Manager chính là trạm mặt đất của bạn, ngay trong trình duyệt.

Bạn chỉ cần phần còn lại của trang này nếu muốn bay drone từ phần mềm điều khiển mặt đất riêng trên máy tính của mình.

> **Fleet Manager VPN đã ngừng hoạt động**
>
> Fleet Manager không còn chạy VPN riêng cho tổ chức của bạn. Drone kết nối tới Fleet Manager qua liên kết mã hóa riêng của chúng, và trạm mặt đất kết nối hoặc qua Direct link của drone, hoặc qua VPN riêng của drone, như bên dưới. VPN Tailscale hoặc ZeroTier riêng của drone, thiết lập trong UAVcast-Pro, vẫn hoạt động.

## Bay bằng MavCraft

[MavCraft](https://docs.uavmatrix.com/vi/mavcraft/) là ứng dụng điều khiển mặt đất của UAVmatrix cho Windows, macOS và Linux. Ứng dụng kết nối trực tiếp tới drone qua **Direct link** của drone — không cần VPN, không cần chuyển tiếp cổng, và không cần mở cổng nào trên router.

1. **Sao chép Connect ID của drone.** Trong Fleet Manager, mở **Connect GCS** ở thanh bên. Mỗi drone của bạn hiển thị một **Connect ID**, mã nhận diện Direct link của nó. Sao chép Connect ID của drone bạn muốn bay.
2. **Thêm kết nối trong MavCraft.** Trong MavCraft, thêm một kết nối và dán Connect ID vào. (Mở thẻ **Open in MavCraft** của drone trong Fleet Manager sẽ tự điền Connect ID cho bạn.)
3. **Duyệt trạm mặt đất trên drone.** Mở UAVcast-Pro, vào **Ground Control Stations**, rồi trong mục **Direct link** chọn **Allow** cho trạm đang chờ. Xác nhận mã 6 chữ số mà MavCraft hiển thị.

MavCraft giờ nhận video và telemetry của drone qua Direct link. Mỗi trạm mặt đất được duyệt riêng cho từng drone, nên không ai có thể kết nối tới drone của người vận hành khác.

## Bay bằng QGroundControl hoặc Mission Planner

QGroundControl và Mission Planner kết nối tới drone qua một mạng riêng thay vì Direct link. Fleet Manager không còn cung cấp mạng đó, nên hãy dùng **VPN riêng** của drone:

1. **Bật VPN trong UAVcast-Pro.** Trên drone, mở UAVcast-Pro và bật **Tailscale** hoặc **ZeroTier** trong cài đặt VPN. Xem [Kết nối drone qua 4G bằng VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/).

2. **Đưa trạm mặt đất vào cùng mạng.** Tham gia laptop chạy QGroundControl hoặc Mission Planner vào cùng tailnet Tailscale hoặc mạng ZeroTier, để nó có địa chỉ riêng chung với drone.

3. **Gửi luồng tới trạm đó.** Trong UAVcast-Pro, mở **Ground Control Stations** và thêm địa chỉ VPN của laptop làm một đích, cùng cổng telemetry và video. Xem [Gửi telemetry và video tới trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/).

4. **Kết nối phần mềm điều khiển mặt đất.**

   - **QGroundControl:** telemetry trên UDP 14550 tự kết nối. Với video, mở **Application Settings → Video**, đặt **Source** thành **UDP h.264 Video Stream** và đặt cổng UDP thành cổng bạn đã đặt trong UAVcast-Pro.
   - **Mission Planner:** chọn **UDP** trong danh sách kết nối, chọn **Connect** và nhập cổng telemetry.

Với nhiều drone về cùng một laptop, và bố cục cổng, xem [Phát MAVLink và video tới nhiều trạm mặt đất](https://docs.uavmatrix.com/vi/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/
