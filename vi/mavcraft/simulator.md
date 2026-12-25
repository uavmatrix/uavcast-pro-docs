# Trình mô phỏng

> Khởi động bộ điều khiển bay ArduPilot hoặc PX4 thật cùng copter, máy bay, VTOL, rover hoặc tàu ngầm mô phỏng trên máy tính của bạn từ MavCraft GCS, và thử nhiệm vụ trước khi bay.

Ngăn **Trình mô phỏng** chạy mã ArduPilot hoặc PX4 thật trên máy tính của bạn với một phương tiện mô phỏng. Dùng nó để học, và để thử một nhiệm vụ hoặc cài đặt an toàn trước khi bay thật.

Nhấn **Trình mô phỏng** trên thanh trên cùng khi chưa kết nối phương tiện nào, hoặc nhấp chuột phải vào bản đồ Bay rồi chọn **Mô phỏng tại đây**.

## Khởi động phương tiện mô phỏng

![Ngăn Trình mô phỏng: vị trí home, ArduPilot hoặc PX4, các loại phương tiện, Mẫu, Firmware, hướng, Tốc độ mô phỏng, số phương tiện, và nút Bắt đầu và kết nối](https://docs.uavmatrix.com/vi/img/mavcraft/settings/sim-drawer.webp)

1. **Home:** kéo ghim màu cam trên bản đồ tới nơi phương tiện nên bắt đầu.
2. Chọn **ArduPilot** hoặc **PX4**, loại phương tiện và **Mẫu**.
3. Chọn phiên bản **Firmware**. **Ổn định** là bản thường dùng.
4. Nhấn **Bắt đầu và kết nối**.

Trình mô phỏng được tải về lần đầu, khoảng vài MB. Sau đó nó hoạt động ngoại tuyến. Phương tiện khi đó hoạt động như phương tiện thật: arm, đổi chế độ, tải nhiệm vụ lên.

- **Tốc độ mô phỏng** làm thời gian trôi nhanh hơn, ví dụ để thử một nhiệm vụ dài.
- **Phương tiện** khởi động một bầy đàn. Mỗi phương tiện có ID riêng, cách nhau 5 m.
- **Xóa tham số** khởi động từ cài đặt mặc định thay vì cài đặt của lần trước.
- **Đang chạy** liệt kê các phương tiện, với **Khởi động lại** và **Dừng**.

Để thử một kế hoạch, mở [Kế hoạch](https://docs.uavmatrix.com/vi/mavcraft/plan/) và chọn **Bay trong trình mô phỏng**. Kế hoạch sẽ được tải lên giúp bạn.

> **Windows và PX4**
>
> Trên Windows, PX4 chạy trong WSL. Nếu chưa có WSL, hãy chạy lệnh này một lần trong PowerShell với quyền quản trị viên, rồi khởi động lại Windows:
>
> ```powershell
> wsl --install
> ```

## Nâng cao

![Mục Nâng cao: một ô cho dòng lệnh bổ sung, với --rate 400 làm ví dụ, và Dùng bản SITL tự build](https://docs.uavmatrix.com/vi/img/mavcraft/settings/sim-advanced.webp)

- **Dòng lệnh bổ sung:** các tùy chọn truyền cho trình mô phỏng. Với PX4, nhập tham số dưới dạng `NAME=VALUE`.
- **Dùng bản SITL tự build:** chạy chương trình do chính bạn build. Bạn cần tùy chọn này trên macOS, hoặc với firmware bạn đã thay đổi.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# rồi chọn build/sitl/bin/arducopter
```

Để xem nhanh mà không cần cài đặt gì, hãy dùng [chế độ demo](https://docs.uavmatrix.com/vi/mavcraft/connections/#demo) thay thế.

Source: https://docs.uavmatrix.com/vi/mavcraft/simulator/
