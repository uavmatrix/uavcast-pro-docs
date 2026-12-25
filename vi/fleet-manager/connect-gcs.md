# Kết nối trạm mặt đất

> Đưa laptop hoặc PC chạy QGroundControl hay Mission Planner vào VPN của tổ chức bằng một lệnh Tailscale để nhận video và telemetry của drone.

Trạm mặt đất (GCS) là laptop hoặc PC mà phi công dùng để chạy QGroundControl, Mission Planner hoặc phần mềm tương tự. Để nhận video và telemetry của drone qua Fleet Manager, trạm mặt đất tham gia VPN riêng của tổ chức bạn. Sau đó, bạn quyết định drone nào sẽ truyền luồng về trạm bằng [liên kết luồng](https://docs.uavmatrix.com/vi/fleet-manager/network/stream-bindings/).

Mỗi trạm mặt đất mất khoảng năm phút để thiết lập.

## Trước khi bắt đầu

- **Vai trò Chủ sở hữu hoặc Quản trị viên.** Người xem chỉ thấy trang **Mạng** chứ không thấy khóa xác thực hay lệnh kết nối, và không thể bật VPN hoặc cấu hình thiết bị. Họ sẽ thấy dòng *Nhờ Chủ sở hữu hoặc Quản trị viên của tổ chức này kết nối thiết bị mới vào VPN.*
- **Đã bật VPN** cho tổ chức. Nếu **Mạng** hiển thị **Bật mạng VPN**, hãy chọn nó trước. Xem [Mạng và VPN](https://docs.uavmatrix.com/vi/fleet-manager/network/).
- **Quyền quản trị trên máy trạm mặt đất**, để cài Tailscale và chạy một lệnh.
- Ít nhất một drone đã [ghép nối](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/) và tham gia VPN.

> **Fleet Manager tự vận hành máy chủ VPN**
>
> Mạng của tổ chức dùng ứng dụng khách Tailscale, nhưng máy chủ điều khiển là của Fleet Manager, không phải tài khoản tailscale.com. Bạn không cần đăng ký Tailscale. Nếu máy tính đã ở trong một mạng Tailscale khác, lệnh bên dưới sẽ chuyển nó sang mạng của tổ chức bạn.

## Đưa trạm mặt đất vào VPN

1. **Cài Tailscale** trên trạm mặt đất từ [tailscale.com/download](https://tailscale.com/download) (Windows, macOS hoặc Linux).

2. **Sao chép lệnh kết nối.** Trong Fleet Manager, mở **Mạng**, ở lại tab **Thiết bị** và tìm **Kết nối thiết bị**. Dưới **Lệnh kết nối GCS**, sao chép lệnh. Lệnh có dạng như sau:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Thẻ Kết nối thiết bị với cảnh báo Chỉ dành cho máy trạm GCS và lệnh tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Mạng → Thiết bị → Kết nối thiết bị, với cảnh báo Chỉ dành cho máy trạm GCS và nút sao chép bên cạnh lệnh (khóa xác thực đã được làm mờ).*

   > **Chỉ dành cho trạm mặt đất**
   >
   > Đừng dán lệnh này vào UAVcast-Pro hoặc chạy nó trên drone. Drone tham gia VPN khi ghép nối, hoặc bằng **Đẩy lên drone** trên cùng trang.

3. **Chạy lệnh với quyền quản trị viên.**

   - Windows: mở **Terminal** hoặc **PowerShell** rồi chọn **Run as administrator**, sau đó dán lệnh vào.
   - macOS và Linux: dán lệnh vào terminal và thêm `sudo` vào đầu lệnh.

   Khi lệnh chạy xong mà không có lỗi, máy tính đã nằm trong mạng. `tailscale status` liệt kê các drone và thiết bị khác mà máy nhìn thấy.

4. **Tìm máy tính trong Thiết bị đã kết nối.** Quay lại Fleet Manager, máy tính sẽ xuất hiện trong **Thiết bị đã kết nối** cùng tên máy và địa chỉ `100.x.y.z`. Chọn **Đồng bộ** nếu nó chưa hiện sau vài giây. Thiết bị mới có loại **Không rõ**, và một biểu ngữ cho biết có bao nhiêu thiết bị cần cấu hình.

5. **Đánh dấu đây là trạm mặt đất.** Ở cột **Loại**, chọn **Cấu hình**. Chọn **Trạm điều khiển mặt đất (GCS)**, chọn **Tiếp tục**, rồi chọn **Hoàn tất thiết lập**.

   ![Hộp thoại thiết lập thiết bị hỏi Đây là loại thiết bị nào, với Trạm điều khiển mặt đất được chọn](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Hộp thoại Cấu hình: Đây là loại thiết bị nào? với Trạm điều khiển mặt đất (GCS) được chọn cho một laptop tên ops-laptop-03.*

Máy tính giờ có huy hiệu **GCS** và xuất hiện trong danh sách **Trạm mặt đất** khi bạn thêm liên kết luồng.

> **Đặt tên trạm mặt đất theo người hoặc vị trí phụ trách**
>
> Dùng **Đổi tên** trong menu thao tác của thiết bị (nút **⋯**) để đặt một tên như “Laptop hiện trường – Nhóm Bắc”. Danh sách liên kết sẽ dễ đọc hơn nhiều khi đội bay lớn.

## Bắt đầu nhận luồng từ một drone

1. Vào **Mạng → Liên kết luồng** rồi chọn **Thêm liên kết**.

2. Chọn **Drone** và **Trạm mặt đất**, rồi chọn **Tạo liên kết**. Drone phải đang trực tuyến.

3. Xem các cổng trong cột **Cổng**, ví dụ `5600 / 14550`.

4. Trong phần mềm điều khiển mặt đất, lắng nghe các cổng đó:

   - **QGroundControl:** telemetry trên UDP 14550 tự kết nối. Với video, mở **Application Settings → Video** (trong **General** ở các phiên bản cũ), đặt **Source** thành **UDP h.264 Video Stream** và đặt cổng UDP thành cổng video của liên kết (**UDP URL** `0.0.0.0:<port>` ở các phiên bản hiện tại). Với các drone khác, thêm một kết nối UDP trên cổng telemetry của mỗi liên kết trong **Application Settings → Comm Links**.
   - **Mission Planner:** chọn **UDP** trong ô chọn kết nối, chọn **Connect** rồi nhập cổng telemetry.

Chi tiết hơn, gồm cả nhiều drone trên một trạm mặt đất: [Liên kết luồng](https://docs.uavmatrix.com/vi/fleet-manager/network/stream-bindings/) và [Truyền luồng tới nhiều trạm mặt đất](https://docs.uavmatrix.com/vi/guides/multiple-ground-stations/).

## Khóa xác thực

Lệnh chứa một khóa dùng lại được cho mạng của tổ chức bạn. Khóa có giá trị 90 ngày và có thể dùng cho bất kỳ số lượng trạm mặt đất nào. Chủ sở hữu và Quản trị viên có thể chọn nút làm mới trong **Kết nối thiết bị** để tạo khóa mới. Các trạm mặt đất đã tham gia sẽ vẫn được kết nối. Nếu thẻ hiển thị **Không có khóa xác thực hợp lệ. Tạo khóa mới để kết nối thiết bị.**, nghĩa là khóa đã hết hạn. Hãy tạo khóa mới.

## Xóa trạm mặt đất

Trong **Mạng → Thiết bị**, mở menu thao tác của thiết bị rồi chọn **Xóa thiết bị**. Thao tác này gỡ thiết bị khỏi VPN và xóa các liên kết luồng của nó. Để kết nối lại sau này, hãy chạy lại lệnh kết nối.

## Khắc phục sự cố

- **Lệnh bị lỗi hoặc hết thời gian chờ:** kiểm tra máy tính có truy cập được `https://vpn-connect.uavmatrix.com` và khóa chưa hết hạn.
- **Trạm mặt đất đã kết nối nhưng không có telemetry hoặc video:** kiểm tra đã có liên kết, **Video** và **Telemetry** đã được bật, và phần mềm trạm mặt đất đang lắng nghe đúng cổng của liên kết. Tường lửa Windows thường chặn UDP đến đối với ứng dụng mới. Xem [Không có telemetry trong trạm mặt đất](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/) và [Không có video trong trạm mặt đất](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/).
- **Không truy cập được drone qua VPN:** xem [Đã kết nối VPN nhưng không truy cập được drone](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/
