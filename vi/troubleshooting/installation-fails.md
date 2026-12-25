# Cài đặt bị lỗi

> Sửa lỗi của trình cài UAVcast-Pro như No installation candidate hoặc failed dependencies: kiểm tra OS 64-bit, internet, dung lượng đĩa và log của trình cài.

Bạn đã chạy `curl -fsSL https://install.uavmatrix.com | sudo bash` và nó dừng với lỗi, bị treo, hoặc kết thúc mà không có giao diện web hoạt động.

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| No installation candidate for … found! | OS 32-bit hoặc kiến trúc không được hỗ trợ | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | Không có internet, hoặc cấu hình apt bị lỗi | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/installation-fails/#check-2) |
| Treo rất lâu trên Pi Zero 2 W | Ít bộ nhớ và thẻ nhớ chậm | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/installation-fails/#check-3) |
| Service failed to start | Một thành phần không khởi động được sau khi cài | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/installation-fails/#check-4) |

## Kiểm tra 1: Hệ điều hành 64-bit

UAVcast-Pro v6 cần OS 64-bit: arm64 hoặc amd64 (PC x86). Trên arm64, các board không phải Raspberry Pi (Jetson và các board ARM khác) cần UAVcast-Pro 6.5.3 trở lên; trình cài cũ sẽ dừng với *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # phải in ra arm64 hoặc amd64
uname -m                    # aarch64 hoặc x86_64
```

Nếu bạn thấy `armhf`, `armv7l` hoặc `i686`, bạn đang dùng OS 32-bit. Hãy ghi **Raspberry Pi OS (64-bit)** bằng Raspberry Pi Imager rồi cài lại. Các hệ thống được hỗ trợ là Raspberry Pi OS, Debian và Ubuntu; xem [Phần cứng được hỗ trợ](https://docs.uavmatrix.com/vi/reference/supported-hardware/).

## Kiểm tra 2: Internet và apt

Trình cài tải UAVcast-Pro và các gói hệ thống, đồng thời cài ZeroTier và Tailscale.

1. Kiểm tra truy cập internet: `curl -I https://install.uavmatrix.com`.
2. Chạy `sudo apt update` bằng tay và sửa mọi lỗi hiển thị, ví dụ một kho bên thứ ba có khóa đã hết hạn.
3. Chạy lại trình cài. Chạy nhiều lần vẫn an toàn.

## Kiểm tra 3: Board công suất thấp

Trên Raspberry Pi Zero 2 W, việc cài đặt lâu hơn nhiều so với Pi 4 hoặc 5, và trình cài hiển thị ước tính thời gian. Hãy để nó chạy xong. Dùng thẻ SD nhanh và nguồn cấp ổn định: một lần reset do thiếu điện áp khi cài sẽ để lại bản cài dang dở.

## Kiểm tra 4: Đọc log của trình cài

Trình cài ghi mọi thứ vào `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Xem các dòng lỗi cuối cùng. Nếu trình cài lỗi trước khi kịp tạo `/opt/uavcast-pro`, log nằm ở `/tmp/uavcast-installer.log`.

## Cài một phiên bản cụ thể

Để liệt kê các phiên bản có sẵn cho kiến trúc của bạn, hoặc cài một trong số đó:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # liệt kê phiên bản
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # cài 6.5.2
```

## Vẫn lỗi?

Gửi `/opt/uavcast-pro/installer.log`, kết quả của `cat /etc/os-release` và `dpkg --print-architecture`, cùng model board của bạn tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Xem thêm: [Cài đặt UAVcast-Pro](https://docs.uavmatrix.com/vi/get-started/installation/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/installation-fails/
