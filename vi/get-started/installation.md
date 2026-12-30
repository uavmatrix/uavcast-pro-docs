# Cài đặt UAVcast-Pro

> Cài đặt UAVcast-Pro bằng một lệnh trên Raspberry Pi OS, Debian hoặc Ubuntu 64-bit (arm64 hoặc amd64), rồi mở giao diện web và tạo người dùng quản trị.

Cài đặt bằng một lệnh

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Chạy lệnh trên máy tính đồng hành (Raspberry Pi OS 64-bit, Debian hoặc Ubuntu, có internet). Các bước bên dưới giải thích lệnh làm gì và cách chuẩn bị thiết bị.

> Bạn cần giấy phép UAVcast-Pro để kích hoạt drone. Hãy mua giấy phép tại cửa hàng UAVmatrix.
>
> [Mua UAVcast-Pro](https://uavmatrix.com/vi/checkout) · [Xem gói và giá](https://uavmatrix.com/vi/products)

UAVcast-Pro được cài bằng một lệnh trên mọi hệ thống Linux 64-bit dựa trên Debian: Raspberry Pi OS, Debian hoặc Ubuntu, chạy arm64 hoặc amd64. Trình cài đặt tải bản phát hành mới nhất, cài các gói phụ thuộc và dịch vụ, rồi hiển thị địa chỉ giao diện web khi xong. Quá trình mất khoảng 10 phút, hoặc khoảng 30 phút trên Raspberry Pi Zero 2 W, 2 hoặc 3.

## Trước khi bắt đầu

- Hệ điều hành 64-bit trên máy tính đồng hành. Kiểm tra bằng `uname -m`: kết quả phải là `aarch64` hoặc `x86_64`.
- Tối thiểu 500 MB trống trên ổ gốc (`df -h /`).
- Thiết bị có kết nối internet trong suốt quá trình cài đặt.
- SSH hoặc bàn phím và màn hình kết nối với thiết bị, cùng một người dùng có quyền `sudo`.

## Bước 1: Ghi hệ điều hành

**Raspberry Pi**

1. Mở [Raspberry Pi Imager](https://www.raspberrypi.com/software/) rồi chọn model Pi của bạn.
2. Chọn **Raspberry Pi OS (64-bit)**. Bản **Lite** là đủ và để lại nhiều CPU hơn cho video.
3. Mở phần tùy chỉnh hệ điều hành. Đặt tên máy chủ, tên người dùng và mật khẩu, mạng Wi-Fi và quốc gia của bạn, rồi bật SSH.
4. Ghi thẻ, lắp vào Pi rồi cấp nguồn.

Ubuntu Server 64-bit cho Raspberry Pi cũng chạy được.

**Các board arm64 khác**

Ghi image Ubuntu hoặc Debian 64-bit của nhà sản xuất (ví dụ Ubuntu của JetPack trên NVIDIA Jetson), hoàn tất cài đặt lần khởi động đầu tiên và bật SSH.

Board arm64 không phải Raspberry Pi cần UAVcast-Pro 6.5.3 trở lên; các bộ cài cũ hơn sẽ dừng với *Device is not a Raspberry Pi*.

**PC x86-64**

Cài Debian hoặc Ubuntu 64-bit (Server hoặc Desktop). Trình cài đặt không kiểm tra phiên bản phát hành, nên hãy dùng bản hiện hành và còn được hỗ trợ, ví dụ Ubuntu 22.04 LTS trở lên.

Sau đó đăng nhập qua SSH và cập nhật hệ thống:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Bước 2: Chạy trình cài đặt

Trên drone:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Trình cài đặt sẽ:

1. Nhận diện kiến trúc và tải bản phát hành tương ứng về `/opt/uavcast-pro`.
2. Cài các gói hệ thống cần thiết: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python và các gói khác.
3. Trên Raspberry Pi, giải phóng UART GPIO cho bộ điều khiển bay (gỡ màn hình serial khỏi `cmdline.txt`, chuyển Bluetooth khỏi UART) và tăng vùng nhớ camera cho cấu hình hai camera. `config.txt` và `cmdline.txt` gốc của bạn được sao lưu trước.
4. Cài ZeroTier, Tailscale, mavlink-router và MediaMTX.
5. Cài và khởi động các dịch vụ của UAVcast-Pro.
6. Kiểm tra các công cụ chính đã có đủ, rồi hiển thị địa chỉ web.

Khi kết thúc, bạn sẽ thấy:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Khởi động lại để các thay đổi về UART và camera có hiệu lực:

```bash
sudo reboot
```

> **Hãy để board chậm chạy xong**
>
> Trên Pi Zero 2 W, thanh tiến trình có thể đứng yên trong vài phút khi apt đang làm việc. Đừng bắt đầu cài đặt lần thứ hai: trình cài đặt từ chối chạy hai lần, và bản sao thứ hai chỉ làm chậm bản đầu tiên. Nhật ký đầy đủ nằm trong `/opt/uavcast-pro/installer.log`.

### Cài đặt một phiên bản cụ thể

Liệt kê các phiên bản có sẵn cho kiến trúc của bạn:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Cài một trong số đó bằng `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Bạn cũng có thể đổi phiên bản sau này từ giao diện web. Xem [Cập nhật UAVcast-Pro](https://docs.uavmatrix.com/vi/get-started/updating/).

## Bước 3: Mở giao diện web

Trên máy tính cùng mạng, mở trình duyệt và vào địa chỉ mà trình cài đặt đã hiển thị, ví dụ `http://192.168.1.50`. Giao diện web chạy trên cổng **80**.

Nếu bạn chưa biết địa chỉ:

- Thử tên máy chủ bạn đã đặt trong Raspberry Pi Imager, ví dụ `http://raspberrypi.local`. Cách này cần mDNS, hoạt động trên hầu hết mạng gia đình và trên macOS, Linux, Windows 10 trở lên.
- Tìm thiết bị trong danh sách thiết bị đã kết nối trên router.
- Trên thiết bị, chạy `hostname -I`.

Trang đầu tiên bạn thấy là **Ứng dụng**, vì UAVcast-Pro chưa có giấy phép. Thanh bên sẽ bị mờ (*Tính năng cần giấy phép*) cho đến khi thiết bị được cấp phép.

## Bước 4: Kích hoạt giấy phép

Trong **Ứng dụng → Quản lý giấy phép**, dán khóa vào **Nhập khóa giấy phép** rồi chọn **Xác thực**. Thiết bị cần kết nối internet cho bước này. Quy trình đầy đủ, suất thiết bị và cách chuyển giấy phép được trình bày trong [Giấy phép và kích hoạt](https://docs.uavmatrix.com/vi/get-started/license-activation/).

## Bước 5: Tạo người dùng quản trị

Bản cài mới không có **người dùng nào và không có đăng nhập**: ai truy cập được giao diện web đều có toàn quyền quản trị. Hãy tạo tài khoản quản trị trước khi drone được kết nối vào mạng dùng chung hoặc internet.

1. Vào **Người dùng** trên thanh bên (trong mục **Quản lý**).
2. Chọn **Thêm người dùng**.
3. Nhập **Tên người dùng** (ít nhất 3 ký tự) và **Mật khẩu** (ít nhất 6 ký tự). Người dùng đầu tiên luôn là **Quản trị viên**.
4. Chọn **Tạo người dùng**.

Từ đó, giao diện web sẽ yêu cầu đăng nhập. Phiên đăng nhập kéo dài 7 ngày. Xem [Người dùng và quyền truy cập](https://docs.uavmatrix.com/vi/uavcast-pro/users/) để biết tài khoản chỉ đọc.

## Những gì được cài đặt

| Mục | Vị trí |
| --- | --- |
| Ứng dụng, tệp chạy, cơ sở dữ liệu (`uavcast.db`), nhật ký | `/opt/uavcast-pro` |
| Nhật ký trình cài đặt | `/opt/uavcast-pro/installer.log` |
| Dịch vụ systemd | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Cấu hình bộ định tuyến MAVLink | `/etc/mavlink-router/main.conf` (do UAVcast-Pro tạo, đừng sửa) |

Kiểm tra dịch vụ web đang chạy:

```bash
sudo systemctl status uavcast-web
```

## Gỡ cài đặt

Tệp trình cài đặt có chế độ gỡ cài đặt. Chế độ này dừng và xóa mọi dịch vụ UAVcast-Pro, cơ sở dữ liệu cài đặt và các tệp chương trình trong `/opt/uavcast-pro`, đồng thời gỡ sạch ZeroTier, Tailscale và Redis nếu UAVcast-Pro đã cài chúng. Các gói chung như NetworkManager, ModemManager và GStreamer được giữ lại.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Từ UAVcast-Pro 6.5.3, bản ghi chuyến bay trong `/opt/uavcast-pro/recordings` được giữ lại. Thêm `--delete-recordings` để xóa luôn các bản ghi này, hoặc `--purge-deps` để xóa thêm ZeroTier, Tailscale và Redis đã được cài trước khi cài UAVcast-Pro. Ở các phiên bản cũ hơn, gỡ cài đặt sẽ xóa toàn bộ thư mục `/opt/uavcast-pro`, kể cả bản ghi, nên hãy sao chép các bản ghi cần giữ trước.

> **Hãy hủy đăng ký giấy phép trước**
>
> Gỡ cài đặt không giải phóng suất giấy phép. Hãy hủy đăng ký thiết bị trong **Ứng dụng → Quản lý giấy phép** trước khi xóa sạch, nếu không bạn chỉ có thể giải phóng suất đó bằng một thiết bị khác. Xem [Giấy phép và kích hoạt](https://docs.uavmatrix.com/vi/get-started/license-activation/#unregister-a-device).

## Nâng cấp từ UAVcast-Pro 4.x hoặc 5.x

Phiên bản 6 được viết lại hoàn toàn và không thể nhập cài đặt từ 4.x hoặc 5.x. Hãy ghi lại cài đặt trạm mặt đất, camera và modem, ghi một hệ điều hành 64-bit mới rồi cài phiên bản 6.

Nếu trình cài đặt báo *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, hãy gỡ bản cũ trước. Thao tác này xóa cài đặt cũ:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Khi cài đặt thất bại

| Thông báo hoặc triệu chứng | Cách khắc phục |
| --- | --- |
| *No installation candidate for … found!* | Hệ điều hành là 32-bit hoặc kiến trúc không được hỗ trợ. Kiểm tra `uname -m` rồi ghi lại bằng image 64-bit. |
| *Not enough free space. … need 500MB* | Giải phóng dung lượng hoặc dùng thẻ lớn hơn. |
| *Another process is currently using the system package manager* | Đang có một bản cập nhật tự động chạy. Hãy đợi vài phút rồi chạy lại trình cài đặt. |
| *Another installer is already running* | Hãy đợi bản đầu tiên chạy xong. |
| *Installation completed with errors* kèm dấu ✗ đỏ | Chạy lại trình cài đặt. Nếu lỗi lặp lại, hãy gửi `/opt/uavcast-pro/installer.log` tới [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Trang web không mở | Kiểm tra `sudo systemctl status uavcast-web`, thử dùng IP thay cho tên máy chủ, và đảm bảo không có gì khác dùng cổng 80. |

Thêm cách khắc phục: [Cài đặt thất bại](https://docs.uavmatrix.com/vi/troubleshooting/installation-fails/) và [Không mở được giao diện web](https://docs.uavmatrix.com/vi/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/vi/get-started/installation/
