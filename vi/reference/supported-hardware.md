# Phần cứng được hỗ trợ

> Board, hệ điều hành, bộ điều khiển bay, camera, modem LTE và thiết bị RTK chạy được với UAVcast-Pro v6: Raspberry Pi, Jetson và các board arm64 khác, PC x86.

UAVcast-Pro v6 chạy trên mọi máy tính Linux 64-bit chạy Raspberry Pi OS, Debian hoặc Ubuntu, trên **arm64** hoặc **amd64** (board arm64 không phải Raspberry Pi từ UAVcast-Pro 6.5.3). Các bảng dưới đây liệt kê những gì được nhận diện và đã kiểm thử. Về nguồn điện, đấu dây và lời khuyên mua hàng, xem [Yêu cầu phần cứng](https://docs.uavmatrix.com/vi/get-started/hardware-requirements/).

## Máy tính đồng hành

| Board | Kiến trúc | Cổng serial cho TELEM | Ghi chú |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | Hiệu năng video tốt nhất. Cần tản nhiệt chủ động khi mã hóa liên tục. |
| Raspberry Pi 4 | arm64 | GPIO UART | Lựa chọn đa năng được khuyên dùng. |
| Raspberry Pi 3 | arm64 | GPIO UART | Đủ dùng cho telemetry và một camera ở cài đặt vừa phải. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Chạy được, nhưng cài đặt chậm và hạn chế về video. Một camera, độ phân giải thấp. |
| Raspberry Pi Compute Module | arm64 | Phụ thuộc board mang | Hỗ trợ cài đặt được sửa từ v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` trên header 40 chân | Camera USB. Camera CSI của Jetson không do máy chủ camera xử lý; cần tự viết **Pipeline tùy chỉnh**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, tùy model | Camera USB. Có thể cần bật UART trong device tree. |
| Banana Pi và các board arm64 khác | arm64 | Tùy model | Camera USB. |
| Mini PC x86, Intel NUC, laptop | amd64 | Bộ chuyển USB-serial | Camera USB. |

> **Board arm64 không phải Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi và các board arm64 khác không phải Raspberry Pi cần UAVcast-Pro 6.5.3 trở lên. Các bộ cài cũ hơn sẽ dừng trên các board này với *Device is not a Raspberry Pi*.

**Chỉ với Raspberry Pi:** camera CSI (rpicam/libcamera) cần Raspberry Pi, và trên Pi, trình cài đặt bật UART, gỡ màn hình serial và, trên Pi 3/4/Zero 2 W, tắt Bluetooth để UART đầy đủ được giải phóng.

## Hệ điều hành

| Hệ điều hành | Trạng thái |
| --- | --- |
| Raspberry Pi OS (64-bit) | Khuyên dùng trên Raspberry Pi. Cần cho camera CSI. |
| Debian (64-bit) | Được hỗ trợ. |
| Ubuntu (64-bit), kể cả Ubuntu cho Raspberry Pi | Được hỗ trợ. Camera CSI trên Pi không chạy được trên Ubuntu, vì bộ phần mềm camera của Raspberry Pi không có gói cài đặt; camera USB thì chạy được. |
| Mọi hệ điều hành 32-bit | **Không được hỗ trợ.** Trình cài đặt dừng với *No installation candidate*. |

## Bộ điều khiển bay

UAVcast-Pro v6 hoạt động với mọi bộ điều khiển bay MAVLink qua USB hoặc cổng TELEM: ArduPilot (Copter, Plane, Rover, VTOL và các loại phương tiện khác) và PX4, trên các board dòng Pixhawk và Cube, Matek, Holybro, CUAV và nhiều hãng khác. Tên chế độ bay và nút chế độ trong Bản đồ bay và Fleet Manager theo ArduPilot; với PX4, hãy đổi chế độ từ trạm mặt đất của bạn.

## Camera

| Loại | Ví dụ | Ghi chú |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 và 3, HQ Camera, các cảm biến libcamera khác (imx219, imx708 …) | Raspberry Pi OS hoặc Debian. Hai camera CSI trên board có hai đầu nối (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 và hầu hết webcam UVC | Mọi hệ điều hành. |
| Camera mạng | Camera IP và gimbal dùng RTSP (H.264, H.265, MJPEG) | Thêm dưới dạng [camera mạng](https://docs.uavmatrix.com/vi/uavcast-pro/camera/network-camera/). |
| Nguồn khác | Thiết bị bắt hình HDMI | Qua **Pipeline tùy chỉnh**. |

Tối đa hai camera, chuyển hoặc phát cùng lúc. Âm thanh từ micro USB hoặc micro tích hợp của camera.

## Modem LTE / 4G

| Loại | Cách hoạt động | Ví dụ |
| --- | --- | --- |
| **HiLink** | Modem là một bộ định tuyến nhỏ và hiện như một card mạng (driver `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Truyền thống (PPP)** | Được quản lý bởi ModemManager; UAVcast-Pro kết nối, chọn APN và kết nối lại | Huawei E3372s, các module Quectel và Sierra Wireless trên bộ chuyển USB |

Modem kiểu truyền thống phải được ModemManager hỗ trợ: xem [danh sách thiết bị được ModemManager hỗ trợ](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Hãy chọn model có băng tần khớp với nhà mạng của bạn.

## Thiết bị thu GPS RTK

Hiệu chỉnh NTRIP cần một thiết bị thu hỗ trợ RTK (pha sóng mang) gắn trên bộ điều khiển bay, ví dụ các module dùng u-blox ZED-F9P, CubePilot Here3+ hoặc Septentrio Mosaic. Các module định vị thông thường như M8N, M9N hoặc M10 không dùng được hiệu chỉnh RTK.

Source: https://docs.uavmatrix.com/vi/reference/supported-hardware/
