# Không nhận camera

> UAVcast-Pro báo Không có camera nào? Kiểm tra cáp ribbon CSI, rpicam-hello, hỗ trợ camera trên Ubuntu và v4l2-ctl cho camera USB.

**Camera → Cài đặt camera** hiển thị **Không có camera nào** trong **Chọn camera**, camera bạn cần không có trong danh sách, hoặc **Nhật ký hoạt động** ghi *No camera detected*.

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| Camera CSI của Raspberry Pi (cáp ribbon) không xuất hiện | Cáp, đầu nối hoặc phần mềm camera | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/camera-not-detected/#check-1) |
| Camera CSI trên Ubuntu | Ubuntu không có sẵn phần mềm camera của Raspberry Pi | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/camera-not-detected/#check-2) |
| Camera USB không xuất hiện | Linux không thấy, hoặc thiết bị không phải thiết bị thu video | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/camera-not-detected/#check-3) |
| Camera có trong danh sách nhưng video không bao giờ chạy | Độ phân giải không được hỗ trợ, hoặc chương trình khác đang giữ camera | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/camera-not-detected/#check-4) |

## Kiểm tra 1: Camera CSI của Raspberry Pi

1. Tắt nguồn Pi. Cắm lại cáp ribbon ở cả hai đầu, các tiếp điểm hướng đúng chiều, rồi đóng chốt đầu nối. Pi 5 và Pi Zero 2 W cần cáp 22 chân, loại hẹp hơn.

2. Khởi động Pi và chạy lệnh này trên Pi:

   ```bash
   rpicam-hello --list-cameras
   ```

   Trên các image Raspberry Pi OS cũ, lệnh là `libcamera-hello --list-cameras`.

3. Nếu camera không có trong danh sách này, Linux không thấy nó. Hãy thử cáp hoặc camera khác trước khi thay đổi gì trong UAVcast-Pro.

4. Nếu camera có trong danh sách, khởi động lại camera từ trang Camera (**Khởi động lại**, hoặc **Dừng** rồi **Bắt đầu**) và mở lại **Chọn camera**. Mỗi camera CSI xuất hiện thành một mục riêng, ví dụ *CSI Camera 0 - imx708 (libcamera)*.

> **Hai camera CSI**
>
> Với hai camera, driver cần thêm bộ nhớ. Từ v6.2.2, trình cài tự tăng bộ nhớ CMA trong `config.txt` cho cấu hình nhiều camera. Nếu bạn thêm camera thứ hai sau khi cài, hãy khởi động lại sau khi cài.

## Kiểm tra 2: Camera CSI trên Ubuntu hoặc Debian

UAVcast-Pro dùng `rpicam-vid` cho camera CSI. Trình cài đặt `rpicam-apps` (hoặc `rpicam-apps-core`) trên Raspberry Pi OS và Debian. Trên Ubuntu, ngăn xếp camera Raspberry Pi không có gói sẵn, và log ghi *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Hãy dùng Raspberry Pi OS 64-bit nếu bạn cần camera CSI, hoặc dùng camera USB trên Ubuntu.

## Kiểm tra 3: Camera USB

1. Cắm camera thẳng vào máy tính đồng hành, không qua hub USB không có nguồn.

2. Chạy:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Nếu camera không có trong danh sách, Linux không thấy nó. Kiểm tra `lsusb` rồi thử cổng và cáp khác.

4. Nếu camera có trong danh sách, khởi động lại camera bằng **Khởi động lại** trên trang Camera rồi mở lại **Chọn camera**.

Hầu hết webcam UVC đều hoạt động, ví dụ Logitech C920 và C615. Camera chỉ xuất ra định dạng mà bộ mã hóa không xử lý được, hoặc thiết bị không phải thiết bị thu video (một số card capture), sẽ không được liệt kê.

## Kiểm tra 4: Có trong danh sách nhưng video không chạy

- Nếu log ghi *Camera … does not support …x… - streaming at …x… instead*, hãy chọn một độ phân giải mà camera hỗ trợ trong **Độ phân giải**.
- Đóng mọi chương trình khác đang dùng camera. Chỉ một chương trình có thể mở camera tại một thời điểm.
- Nếu **Bật camera?** báo *Insufficient permissions*, hãy cập nhật lên v6.5.2 trở lên, bản đã sửa lỗi này.

## Vẫn không phát hiện?

[Tải log về](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) với **Tất cả nhật ký** được chọn, thêm kết quả của `rpicam-hello --list-cameras` hoặc `v4l2-ctl --list-devices`, rồi gửi tất cả tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Xem thêm: [Cài đặt camera](https://docs.uavmatrix.com/vi/uavcast-pro/camera/) · [Phần cứng được hỗ trợ](https://docs.uavmatrix.com/vi/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/camera-not-detected/
