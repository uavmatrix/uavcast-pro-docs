# Phát MAVLink và video tới nhiều trạm mặt đất

> Gửi telemetry và video trực tiếp từ một drone tới nhiều trạm QGroundControl hoặc Mission Planner với UAVcast-Pro, kèm các người quan sát chỉ xem.

Một drone, nhiều màn hình: một phi công trên Mission Planner, một người điều khiển tải trọng trên QGroundControl, một người giám sát xem từ văn phòng. UAVcast-Pro gửi telemetry và video tới mọi đích bạn thêm vào, mỗi đích có công tắc riêng.

## Cách hoạt động

Mỗi mục trong **Trạm mặt đất** là một đích: một địa chỉ IPv4 cùng một cổng telemetry và một cổng video. UAVcast-Pro gửi:

- telemetry MAVLink qua UDP tới **Cổng telemetry** (mặc định 14550) khi bật **Bật telemetry**,
- video H.264 qua RTP/UDP tới **Cổng video** (mặc định 5600) khi bật **Bật video**,
- không gửi gì cả khi tắt **Bật điểm cuối**.

Lệnh từ mọi đích đều tới được bộ điều khiển bay, trừ khi đích đó được đặt **Chỉ đọc**.

## 1. Thêm một đích cho mỗi trạm

1. Mở **Trạm mặt đất** và nhấn **Thêm đích** một lần cho mỗi trạm.
2. Đặt cho mỗi đích một **Tên** dễ nhận ra, ví dụ *Phi công – Mission Planner* và *Tải trọng – QGC*.
3. Nhập địa chỉ IPv4 của mỗi máy tính vào **IP hoặc máy chủ đích**. Khi dùng 4G, hãy dùng địa chỉ VPN.
4. Bật **Bật telemetry** và **Bật video** ở những nơi cần. Trạm chỉ cần telemetry sẽ tiết kiệm băng thông nếu tắt video.

![Trang Trạm mặt đất với hai thẻ đích và nút Thêm đích](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Trạm mặt đất với hai thẻ đích. Thêm đích tạo thêm một thẻ cho mỗi trạm.*

## 2. Đặt người quan sát chỉ xem

Với ai chỉ nên quan sát chứ không bao giờ bay, hãy bật **Chỉ đọc** cho đích của họ. Trạm vẫn nhận telemetry trực tiếp, nhưng không thể thay đổi gì trên phương tiện: lệnh, đổi chế độ, arm, ghi tham số, ghi nhiệm vụ và ghi đè RC từ trạm đó đều bị chặn. Tính năng này áp dụng từ UAVcast-Pro 6.5.3; ở các phiên bản cũ hơn, Chỉ đọc không chặn việc ghi tham số. Phần mềm trạm mặt đất có thể hiện cảnh báo ở chế độ này, vì một số yêu cầu của nó (chẳng hạn tải tham số hoặc nhiệm vụ) sẽ không nhận được phản hồi.

> **Hai phi công, một drone**
>
> Nếu không bật Chỉ đọc, mọi trạm đều có thể điều khiển drone. Hãy thống nhất ai là người bay, và đặt mọi trạm còn lại ở chế độ chỉ đọc.

## 3. Hai trạm trên cùng một máy tính

Hai chương trình trên cùng một máy tính không thể lắng nghe cùng một cổng. Hãy thêm hai đích có cùng IP nhưng khác cổng, ví dụ:

| Đích | Cổng telemetry | Cổng video |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Sau đó, đặt chương trình thứ hai lắng nghe các cổng đó (trong QGroundControl, thêm một kết nối UDP trên cổng 14551 và đặt cổng UDP video là 5603).

Hãy cách các cổng video **3** (5600, 5603, 5606 …). Mỗi đích dùng cổng video của nó, cộng với cổng video + 1 cho camera thứ hai trong [luồng kép](https://docs.uavmatrix.com/vi/guides/dual-camera-rc-switching/) và cổng video + 2 cho [âm thanh](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/). Các cổng gần nhau hơn sẽ trùng nhau ngay khi bạn bật luồng kép hoặc âm thanh.

## 4. Lưu ý băng thông lên

Mỗi đích video là một bản sao riêng của luồng. Ba đích video ở 1500 kbps cần khoảng 4,5 Mbit/s băng thông lên từ drone. Qua 4G, chỉ gửi video tới những trạm cần, hoặc giảm tốc độ bit trong **Camera → Cài đặt camera**. **Bảng điều khiển → Lưu lượng mạng** cho biết modem thực tế gửi bao nhiêu.

## 5. Kiểm tra mọi trạm đều nhận dữ liệu

Trên **Bảng điều khiển**, dòng **Trạm mặt đất** hiện *Đang gửi tới n · x gói/s*. **Kiểm tra kết nối** trong **Bộ điều khiển bay → Kết nối** liệt kê từng đầu ra trạm mặt đất, và mọi đích bị bỏ qua vì địa chỉ không hợp lệ.

## Với Fleet Manager

Với Fleet Manager, kết nối từng drone với MavCraft bằng Connect ID của nó, không cần VPN. Với QGroundControl hoặc Mission Planner, thiết lập VPN riêng của drone trong UAVcast-Pro và thêm từng trạm mặt đất làm một đích với cổng riêng. Xem [Kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/).

Source: https://docs.uavmatrix.com/vi/guides/multiple-ground-stations/
