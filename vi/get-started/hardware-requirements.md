# Yêu cầu phần cứng

> Raspberry Pi hoặc máy tính Linux, bộ điều khiển bay, camera và modem 4G/LTE nào chạy được với UAVcast-Pro, cùng yêu cầu về đấu dây, nguồn và bộ nhớ.

UAVcast-Pro chạy trên máy tính đồng hành Linux 64-bit, nối với bộ điều khiển bay MAVLink bất kỳ (ArduPilot hoặc PX4). Thêm camera để có video, và thêm modem 4G/LTE cho chuyến bay ngoài tầm Wi-Fi. Cấu hình phổ biến nhất là Raspberry Pi 4 hoặc 5 với camera Pi và modem USB.

## Máy tính đồng hành

UAVcast-Pro cài được trên mọi board hoặc PC Linux **64-bit** có CPU **arm64** hoặc **amd64 (x86-64)**, chạy Raspberry Pi OS, Debian hoặc Ubuntu. Hệ thống 32-bit (`armv7l`, `i686`) không được hỗ trợ.

| Board | Trạng thái | Ghi chú |
| --- | --- | --- |
| Raspberry Pi 5 | Được hỗ trợ | Không có bộ mã hóa H.264 phần cứng. Video được mã hóa bằng phần mềm, nên hãy theo dõi chỉ báo **Tải hệ thống** trên trang Camera khi dùng độ phân giải cao hoặc hai luồng. |
| Raspberry Pi 4 | Được hỗ trợ, khuyên dùng | Cân bằng tốt giữa CPU, mức tiêu thụ điện và giá. RAM từ 2 GB trở lên. |
| Raspberry Pi 3 / 3B+ | Được hỗ trợ | Đủ dùng cho telemetry và một luồng 720p. Cài đặt mất khoảng 30 phút. |
| Raspberry Pi Zero 2 W | Được hỗ trợ | Nhỏ và nhẹ nhất. Cài đặt mất khoảng 30 phút; hãy giữ video ở mức vừa phải. |
| Raspberry Pi Compute Module 3+/4 | Được hỗ trợ | Giống model Pi tương ứng. |
| NVIDIA Jetson, Orange Pi, Banana Pi và các board arm64 khác | Được hỗ trợ | Dùng image Ubuntu hoặc Debian 64-bit của nhà sản xuất. UAVcast-Pro nhận diện các board này và gợi ý cổng serial của chúng cho bộ điều khiển bay. Hãy dùng camera USB (camera CSI của Raspberry Pi chỉ dùng được trên Pi). |
| PC x86-64 (Intel NUC, mini PC, laptop) | Được hỗ trợ | Dùng bản build amd64. Bộ chuyển USB serial xuất hiện là `/dev/ttyUSB*` hoặc `/dev/ttyACM*`. |

Chạy `uname -m` trên board để kiểm tra kiến trúc. Kết quả phải là `aarch64` hoặc `x86_64`.

> **Board arm64 không phải Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi và các board arm64 khác không phải Raspberry Pi cần UAVcast-Pro 6.5.3 trở lên. Các bộ cài đặt cũ hơn sẽ dừng lại với thông báo *Device is not a Raspberry Pi*.

### Bộ nhớ lưu trữ

- **Tối thiểu 500 MB trống** trên ổ gốc, nếu không trình cài đặt sẽ dừng. Thẻ 8 GB trở lên là mức tối thiểu thực tế; nên dùng 32 GB trở lên nếu bạn ghi video trên drone.
- Hãy dùng thẻ microSD chuẩn A1/A2 tốt, hoặc khởi động từ SSD. Bản ghi cũng có thể lưu vào ổ USB hoặc SSD (xem [Bản ghi hình](https://docs.uavmatrix.com/vi/uavcast-pro/camera/recordings/)).

> **Giấy phép gắn với thiết bị lưu trữ**
>
> UAVcast-Pro nhận diện thiết bị bằng số serial CPU cộng với số serial của ổ khởi động (thẻ SD hoặc SSD). Chuyển sang thẻ SD mới được tính là một thiết bị mới. Hãy hủy đăng ký thiết bị cũ trước. Xem [Chuyển giấy phép sang phần cứng mới](https://docs.uavmatrix.com/vi/get-started/license-activation/#move-to-new-hardware).

### Nguồn điện

Raspberry Pi cần nguồn **5.1 V** ổn định, đủ sức cấp cho Pi cùng mọi thiết bị cắm vào cổng USB. Modem 4G có thể lấy hơn 500 mA khi phát, và camera USB còn làm tăng thêm mức tải.

- Hãy cấp nguồn cho Pi từ một mạch BEC 5 V hoặc bộ ổn áp riêng, có công suất đủ cho toàn bộ tải. Cổng TELEM hoặc USB của bộ điều khiển bay không thể cấp nguồn cho Pi.
- Nếu modem làm Pi sụt áp, hãy cấp nguồn cho modem qua hub USB có nguồn riêng hoặc một nguồn 5 V riêng.
- Kiểm tra dòng **Nguồn cấp** trên [Bảng điều khiển](https://docs.uavmatrix.com/vi/uavcast-pro/dashboard/). *Điện áp quá thấp - hãy dùng nguồn cấp mạnh hơn* nghĩa là Pi đang thiếu điện áp. *Bị giảm tốc (do nhiệt hoặc nguồn)* nghĩa là CPU đang bị giảm xung.

## Bộ điều khiển bay

UAVcast-Pro hoạt động với **mọi bộ điều khiển bay MAVLink**: ArduPilot (Copter, Plane, Rover, Sub) và PX4, trên các dòng Pixhawk và Cube, Matek, Holybro, CUAV, mRo và phần lớn các board khác. Nên dùng MAVLink 2.

Tên chế độ bay và các nút chế độ (trong Bản đồ bay và trong Fleet Manager) dùng chế độ của ArduPilot cho Copter, Plane, Rover và Sub. Với bộ điều khiển bay PX4, telemetry, video, định tuyến tới trạm mặt đất, bản đồ và HUD hoạt động giống nhau; hãy dùng trạm mặt đất để đổi chế độ bay PX4.

Kết nối theo một trong hai cách:

| Kết nối | Cách đấu dây | Khi nào dùng |
| --- | --- | --- |
| **USB** | Cáp USB từ cổng USB của bộ điều khiển bay tới máy tính đồng hành. | Dễ nhất. Không cần đặt tốc độ baud. Hãy dùng cáp dữ liệu ngắn, chất lượng tốt. |
| **UART / Serial** | TX của cổng TELEM nối tới RX của máy tính, RX nối tới TX của máy tính, GND nối tới GND. Hoặc dùng cáp USB-serial (FTDI). | Khi cổng USB đang dùng cho việc khác, hoặc muốn cài đặt gọn hơn. Bật MAVLink trên cổng đó: `SERIALx_PROTOCOL = 2` (MAVLink2) trên ArduPilot, `MAV_x_CONFIG` trên PX4. |

**Chỉ với Raspberry Pi:** UART GPIO là `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Trình cài đặt giải phóng nó cho bộ điều khiển bay: tắt màn hình đăng nhập serial và, trên Pi 3, 4 và Zero 2 W, chuyển Bluetooth khỏi UART. Không bao giờ nối chân 5 V của bộ điều khiển bay vào Pi khi cả hai đều có nguồn riêng.

Trên các board khác, hãy dùng UART của board (ví dụ `ttyTHS*` trên Jetson, `ttyS*` trên Orange Pi) hoặc bộ chuyển USB-serial.

| Cổng TELEM của bộ điều khiển bay | Chân GPIO của Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), chân 10 |
| RX | GPIO 14 (TXD), chân 8 |
| GND | GND, ví dụ chân 6 |

TX luôn nối với RX. Để trống chân 5 V của cổng TELEM.

UAVcast-Pro tự tìm cổng và tốc độ baud. Xem [Kết nối bộ điều khiển bay](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/).

## Camera

| Camera | Ghi chú |
| --- | --- |
| Module camera Raspberry Pi (v1, v2, v3, HQ, Global Shutter) và các camera CSI libcamera khác | Độ trễ thấp nhất. Raspberry Pi 5 và Compute Module có thể chạy hai camera CSI. |
| Webcam USB (UVC) như Logitech C920 hoặc C615 | Cắm là dùng. Được nhận dạng là `/dev/video*`. |
| Nguồn HDMI (GoPro, gimbal camera) | Qua cầu nối HDMI sang CSI (được nhận như camera CSI) hoặc thiết bị bắt hình HDMI qua USB (được nhận như camera USB). |
| Camera IP và gimbal dùng RTSP | Thêm dưới dạng [camera mạng](https://docs.uavmatrix.com/vi/uavcast-pro/camera/network-camera/). |
| Mọi nguồn khác mà GStreamer đọc được | Qua một [pipeline tùy chỉnh](https://docs.uavmatrix.com/vi/uavcast-pro/camera/custom-pipeline/). |

Hai camera có thể chạy cùng lúc, hoặc chuyển bằng kênh RC, hoặc phát luồng cùng nhau. Xem [Hai camera và chuyển bằng kênh RC](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/). Về âm thanh, mọi micro USB hoặc webcam có micro tích hợp đều dùng được. Xem [Âm thanh](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/).

## Modem 4G/LTE

UAVcast-Pro hỗ trợ hai loại modem USB:

| Loại | Cách hoạt động | Ví dụ |
| --- | --- | --- |
| **HiLink** | Modem là một bộ định tuyến nhỏ. Nó xuất hiện như một card mạng (thường là `eth1` hoặc `usb0`) và tự kết nối. Không cần cấu hình gì trong UAVcast-Pro. | Huawei E3372**h** (firmware HiLink), E8372, hầu hết các USB LTE có “giao diện web” |
| **Truyền thống (PPP)** | Được quản lý bởi ModemManager và NetworkManager. UAVcast-Pro kết nối, tự tìm APN và kết nối lại sau khi bị rớt. | Huawei E3372**s** (firmware stick), Quectel EC25 / EG25 / EM06 và module Sierra Wireless trong bộ chuyển USB |

Modem nào có trong [danh sách thiết bị được ModemManager hỗ trợ](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) đều nên hoạt động ở chế độ Truyền thống. Hãy dùng SIM có gói dữ liệu tại khu vực của bạn, và kiểm tra xem nhà mạng có chặn lưu lượng đến hay không (VPN giúp khắc phục việc này). Xem [Modem di động](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/cellular-modem/).

## Máy tính trạm mặt đất

Mọi máy tính chạy Mission Planner, QGroundControl hoặc trạm mặt đất MAVLink khác. Mặc định, máy nhận telemetry trên UDP 14550 và video trên UDP 5600. Để xem video trong Mission Planner, bạn cần cài GStreamer; QGroundControl đã tích hợp sẵn.

Source: https://docs.uavmatrix.com/vi/get-started/hardware-requirements/
