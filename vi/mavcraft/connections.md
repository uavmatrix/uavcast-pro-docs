# Kết nối

> Kết nối MavCraft GCS qua USB, UDP hoặc TCP, hoặc tới drone UAVcast qua 4G hoặc 5G bằng Connect ID của drone. Thêm phương tiện, lưu đội bay và thử chế độ demo.

Mở ngăn **Kết nối** bằng cách nhấn vào nhãn kết nối trên thanh trên cùng. Ngăn này hiển thị những gì bạn đang kết nối tới, và là nơi bạn kết nối, thêm phương tiện và thử chế độ demo.

![Ngăn Kết nối, đã kết nối với một liên kết UDP](https://docs.uavmatrix.com/vi/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Hai cách kết nối

Mục **Kết nối** có hai tab:

- **Cục bộ:** một phương tiện ở gần, qua USB, radio telemetry, Wi-Fi hoặc cổng mạng trên máy tính này.
- **UAVcast 4G/5G:** một drone đang chạy UAVcast-Pro ở bất kỳ đâu trên internet, qua 4G hoặc 5G, không cần chuyển tiếp cổng và không cần VPN.

## Kết nối qua kết nối cục bộ

![Bảng Kết nối ở tab Cục bộ: nút Tìm phương tiện, ô chọn Kết nối khi khởi động, và các lựa chọn Kết nối thủ công là Serial, UDP và TCP với cổng lắng nghe và nút Kết nối](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Mở **Kết nối** và giữ ở tab **Cục bộ**.

2. Nhấn **Tìm phương tiện**. MavCraft tìm phương tiện trên UDP 14550, trên TCP 5760 và trên các autopilot USB hoặc radio telemetry. Bật **Kết nối khi khởi động** nếu bạn muốn việc này diễn ra mỗi khi mở ứng dụng.

3. Hoặc chọn một kết nối trong mục **Gần đây**, hoặc mở **Kết nối thủ công** và chọn loại:

   - **Serial:** chọn cổng và tốc độ baud (từ 9600 đến 921600).
   - **UDP:** cổng lắng nghe (14550 là cổng thường dùng).
   - **TCP:** máy chủ và cổng. Trình mô phỏng lắng nghe trên TCP 5760.

## Kết nối tới drone UAVcast (4G/5G)

Trước tiên, trên drone:

![Trang Trạm mặt đất của UAVcast-Pro: công tắc Liên kết trực tiếp đang bật, và ô Connect ID có nút Sao chép](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. Trong UAVcast-Pro, mở **Trạm mặt đất**.
2. Bật **Liên kết trực tiếp**, rồi sao chép **Connect ID** của drone. ID dài 64 ký tự, gồm các chữ số 0 đến 9 và các chữ cái a đến f.

Sau đó, trong MavCraft:

![Bảng Chuyển kết nối với tab UAVcast 4G/5G được chọn: ô Connect ID, ô Tên, nút Thêm phương tiện bị vô hiệu, và liên kết Hiện Connect ID của máy tính này](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Mở **Kết nối** và chọn tab **UAVcast 4G/5G**.
2. Dán Connect ID. Đặt tên cho drone nếu bạn muốn, rồi chọn **Kết nối**.
3. MavCraft hiện **Đang chờ phê duyệt** và một mã phê duyệt. Trong UAVcast-Pro, ở **Trạm mặt đất › Liên kết trực tiếp**, nhập mã này vào yêu cầu rồi cho phép.

![Hộp thoại phê duyệt của UAVcast-Pro: yêu cầu từ MavCraft xin kết nối, với sáu ô mã cho mã 6 chữ số, và các nút Từ chối, Chỉ cho phép xem và Cho phép](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Sau khi bạn cho phép, telemetry và video tự động bắt đầu. Nhãn cho biết đường kết nối là **Trực tiếp** hay **Relay**. Relay chỉ được dùng khi đường trực tiếp bị chặn, và kết nối vẫn được mã hóa trong cả hai trường hợp.

Nếu cần mã, bạn cũng có thể sao chép Connect ID của chính máy tính này bằng **Hiện Connect ID của máy tính này**. Chỉ cho phép yêu cầu có mã đúng như bạn mong đợi, vì tên có thể bị giả mạo.

> **ghi chú**
>
> Bật Liên kết trực tiếp trên drone cần tài khoản quản trị trong UAVcast-Pro. Liên kết này vẫn tắt trên drone không có tài khoản đó.

## Thêm phương tiện

Nhấn **Thêm phương tiện** để bay nhiều phương tiện cùng lúc. Các phương tiện đã kết nối vẫn giữ kết nối. Phương tiện mới tự tham gia đội bay qua kết nối riêng của nó: một Connect ID ở tab UAVcast, hoặc cổng UDP, địa chỉ TCP hoặc cổng USB ở tab Cục bộ.

Mỗi phương tiện cần kết nối riêng. Nếu hai phương tiện có chung ID hệ thống, MavCraft sẽ đề nghị đặt ID mới cho một trong số đó, việc này sẽ khởi động lại autopilot của drone đó. Drone phải được disarm trước.

## Thẻ trạng thái

![Thẻ trạng thái khi đã kết nối: nhãn Đã kết nối với nút Ngắt kết nối, nút lưu và Thêm phương tiện, và một dòng liên kết UDP với menu ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Thẻ trạng thái ở trên cùng cho biết có bao nhiêu kết nối đang mở và bao nhiêu phương tiện đang ổn, đang chờ hoặc đã mất. Mỗi kết nối là một dòng:

- **Lọc phương tiện** tìm phương tiện theo tên hoặc kết nối.
- Menu **⋯** trên một dòng chứa các thao tác của kết nối đó, như sao chép Connect ID hoặc đóng kết nối.
- **Nhấp đúp** vào tên để đổi tên.
- **Ngắt tất cả** đóng mọi kết nối.

## Đội đã lưu

![Mục Đội đã lưu với một đội tên Survey team, ba kết nối, và các nút lưu ra tệp, xóa và mở, cùng Mở tệp đội bay](https://docs.uavmatrix.com/vi/img/mavcraft/settings/link-fleets.webp)

**Đội đã lưu** giữ một nhóm kết nối dưới một tên, để bạn có thể mở nhiều phương tiện cùng lúc. Kết nối các drone, rồi nhấn nút lưu bên cạnh **Thêm phương tiện**. Nhấn **Mở** để kết nối lại tất cả, hoặc lưu đội bay ra tệp và mở nó trên máy tính khác.

## Vị trí của bạn

![Mục Vị trí của bạn: nguồn GPS qua serial/USB, cổng serial, baud 9600, Chưa có fix, và Mất vị trí sau 3 giây](https://docs.uavmatrix.com/vi/img/mavcraft/settings/link-position.webp)

Cho MavCraft biết **bạn** đang ở đâu. Chế độ Theo tôi và bộ theo dõi ăng-ten cần thông tin này. Chọn **Nguồn**:

- **GPS qua serial/USB:** một thiết bị thu GPS cắm vào máy tính này.
- **NMEA qua TCP** hoặc **UDP:** một ứng dụng trên điện thoại chia sẻ GPS của nó qua Wi-Fi.
- **Vị trí của máy tính này:** dễ dùng, nhưng thường chỉ chính xác đến vài chục mét.

**Mất vị trí sau** là khoảng thời gian chế độ Theo tôi chờ vị trí mới trước khi phương tiện dừng và giữ vị trí.

## Demo

![Mục Demo trong ngăn Kết nối: nút Bắt đầu chế độ demo và nút mở thêm trình mô phỏng, kèm mô tả ngắn](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** khởi động bốn drone mô phỏng tự bay một nhiệm vụ, có video, cảnh báo và giao thông hàng không mô phỏng. Không có gì ở đây tác động tới phần cứng thật. Bạn có thể tiếp quản bất cứ lúc nào: đổi chế độ, arm hoặc tải nhiệm vụ lên. Kết nối với phương tiện thật sẽ kết thúc demo.

- **Bắt đầu chế độ demo** khởi động demo bốn drone.
- Trong **Thêm trình mô phỏng**, bạn có thể khởi động một trình mô phỏng ArduCopter hoặc PX4, một bầy 2 đến 20 copter, hoặc một chuyến bay khinh khí cầu hoặc tên lửa.
- Với bầy đàn, chọn số copter, cách bố trí trên mặt đất (hàng, lưới hoặc vòng tròn) và khoảng cách giữa chúng, từ 3 đến 50 m.

Demo tự gắn nhãn ở mọi nơi nó chạy. Dừng nó từ cùng chỗ đó.

## Nâng cao

**Nâng cao** chứa các cài đặt mà hầu hết mọi người không bao giờ thay đổi.

### Trạm mặt đất

![Cài đặt Trạm mặt đất: ID hệ thống MAVLink 255, Phát heartbeat bật, Chỉ xem trên thiết bị này tắt](https://docs.uavmatrix.com/vi/img/mavcraft/settings/link-ground-station.webp)

- **ID hệ thống MAVLink:** ID mà ứng dụng này gửi kèm, từ 1 đến 255. 255 là ID trạm mặt đất thường dùng. Hãy dùng ID khác khi hai trạm mặt đất cùng điều khiển một phương tiện.
- **Phát heartbeat:** cho phương tiện biết có trạm mặt đất. [Failsafe GCS](https://docs.uavmatrix.com/vi/mavcraft/settings/safety/#gcs-link) cần tính năng này.
- **Chỉ xem trên thiết bị này:** ngăn ứng dụng này gửi bất cứ thứ gì làm thay đổi phương tiện. Trên kết nối UDP hoặc TCP thông thường, chỉ MavCraft thực thi điều này, không phải phương tiện.

### Chuyển tiếp MAVLink

![Cài đặt chuyển tiếp MAVLink: Bật tắt và tên máy chủ localhost:14445](https://docs.uavmatrix.com/vi/img/mavcraft/settings/link-forwarding.webp)

Gửi tiếp mọi dữ liệu mà phương tiện gửi tới một chương trình khác, ví dụ QGroundControl hoặc script của riêng bạn. Nhập địa chỉ và cổng của chương trình vào **Tên máy chủ**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Gửi tới TAK (Cursor-on-Target)

![Cài đặt Cursor-on-Target: Gửi phương tiện tắt, địa chỉ 239.2.3.1:6969, ký hiệu gọi UAV và Hiện là Thân thiện](https://docs.uavmatrix.com/vi/img/mavcraft/settings/link-cot.webp)

Hiện phương tiện của bạn trên bản đồ trong ATAK, WinTAK và iTAK.

1. Bật **Gửi phương tiện**.
2. Giữ địa chỉ `239.2.3.1:6969` nếu các thiết bị TAK ở cùng mạng. Nếu không, nhập địa chỉ của một thiết bị TAK, hoặc của cổng UDP đầu vào của máy chủ TAK.
3. Chọn **Ký hiệu gọi**. ID của phương tiện được thêm vào sau, ví dụ UAV-1.

### Tốc độ telemetry

![Cài đặt tốc độ telemetry: Tốc độ Tự động, khoảng 3.7 kB/s từ phương tiện](https://docs.uavmatrix.com/vi/img/mavcraft/settings/link-rates.webp)

Phương tiện gửi dữ liệu thường xuyên đến mức nào. **Tự động** phù hợp với đa số kết nối. Chọn **Tùy chỉnh** cho radio chậm, rồi giảm tốc độ cho tới khi ước tính vừa khớp. Radio ở 57600 baud truyền khoảng 5 kB/s. **Phương tiện** giữ nguyên tốc độ đã đặt trên phương tiện.

### Ký thông điệp

![Cài đặt Ký thông điệp: ô cụm mật khẩu với Tạo khóa và Khóa ngẫu nhiên, khóa, Gửi khóa tới phương tiện, Xóa khóa khỏi phương tiện, Ký các kết nối của tôi và Chấp nhận thông điệp chưa ký](https://docs.uavmatrix.com/vi/img/mavcraft/settings/link-signing.webp)

Khi bật ký, chỉ trạm mặt đất có cùng khóa mới có thể điều khiển phương tiện.

1. Kết nối qua một kết nối bạn tin cậy, chẳng hạn USB.
2. Nhập cụm mật khẩu rồi nhấn **Tạo khóa**, hoặc nhấn **Khóa ngẫu nhiên**.
3. Nhấn **Gửi khóa tới phương tiện**.
4. Bật **Ký các kết nối của tôi** và kết nối lại.

Cùng một cụm mật khẩu sẽ cho cùng một khóa trong Mission Planner. Hãy giữ một bản sao của nó. Nếu mất khóa, hãy kết nối tới phương tiện ArduPilot qua USB (cách kết nối này không cần khóa) rồi xóa khóa ở đó.

Source: https://docs.uavmatrix.com/vi/mavcraft/connections/
