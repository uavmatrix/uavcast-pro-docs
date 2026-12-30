# GStreamer trên Windows

> Cài GStreamer trên Windows (MSVC 64-bit, Complete), thêm vào PATH và phát video H.264 cùng âm thanh Opus của UAVcast-Pro bằng gst-launch-1.0 trong PowerShell hoặc cmd. Tường lửa và cách khắc phục.

GStreamer phát luồng video của UAVcast-Pro trong cửa sổ riêng, không cần chương trình trạm mặt đất. Dùng nó để kiểm tra xem video có đến được PC không, xem camera thứ hai cạnh Mission Planner hoặc QGroundControl, hoặc nghe kênh âm thanh. Việc cài đặt mất khoảng năm phút.

## Trước khi bắt đầu

Trên drone, thêm một đích trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) với địa chỉ IP của PC này (`ipconfig` hiển thị địa chỉ đó; khi dùng 4G thì dùng địa chỉ VPN) và bật **Bật video**.

## Bước 1: Cài GStreamer

1. Vào [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) và tải trình cài đặt **runtime** của Windows cho **MSVC 64-bit** (không phải trình cài đặt development, và không phải MinGW).
2. Chạy trình cài đặt và chọn **Complete** khi được hỏi kiểu cài đặt.
3. Ghi lại thư mục cài đặt. Trình cài đặt mới dùng `C:\Program Files\gstreamer\1.0\msvc_x86_64`, bản cũ dùng `C:\gstreamer\1.0\msvc_x86_64`.

> **Chọn Complete, không chọn Typical**
>
> Cài đặt **Typical** bỏ sót bộ giải mã H.264 (`avdec_h264`). Khi đó lệnh bên dưới sẽ lỗi với *no element "avdec_h264"*. Hãy chạy lại trình cài đặt và chọn **Complete**.

## Bước 2: Thêm GStreamer vào PATH

Để chạy `gst-launch-1.0` từ bất kỳ thư mục nào, hãy thêm thư mục `bin` của nó vào PATH người dùng. Trong PowerShell (không cần quyền quản trị viên), với thư mục cài đặt của bạn:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Đóng rồi mở lại terminal, sau đó kiểm tra:

```powershell
gst-launch-1.0 --version
```

Hoặc dùng cài đặt của Windows: tìm **Edit environment variables for your account**, chọn **Path** → **Edit** → **New**, rồi dán thư mục `bin`.

## Bước 3: Phát video

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Giữ dấu nháy đơn quanh `caps=…`: nếu thiếu, PowerShell sẽ tách giá trị tại các dấu phẩy.

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Cửa sổ mở ra ngay khi khung hình khóa đầu tiên đến. Đóng cửa sổ, hoặc nhấn **Ctrl+C** trong terminal, để dừng.

> **Bạn sẽ thấy gì**
>
> 1. Terminal in ra `Setting pipeline to PLAYING ...` và chờ video.
> 2. Khi gói tin đầu tiên đến, `-v` in ra các dòng có chứa `caps = application/x-rtp`.
> 3. Một cửa sổ video mở ra với hình ảnh camera.
>
> Nếu dừng ở bước 1, nghĩa là không có video nào đến máy tính này: xem bảng khắc phục sự cố bên dưới.

Với camera 2 trong [luồng kép](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/), chạy cùng lệnh trong một terminal thứ hai với `port=5601`.

### Biến thể độ trễ thấp

Khi đường truyền tốt, bỏ độ trễ của jitter buffer:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Qua 4G, giữ jitter buffer mặc định (lệnh đầu tiên); nó che giấu các gói tin đến muộn.

### Lối tắt nhấp đúp

Lưu nội dung này thành `uavcast-video.cmd` trên màn hình nền rồi nhấp đúp vào nó:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Nếu GStreamer chưa có trong PATH, hãy thêm `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` làm dòng thứ hai.

## Nghe âm thanh

Bật **Âm thanh** và **Gửi âm thanh tới các trạm mặt đất** trên trang **Camera** của drone. Âm thanh đến ở Cổng video + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Khi **Định dạng** âm thanh được đặt là [AAC](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Cho phép qua tường lửa

Lần đầu `gst-launch-1.0` lắng nghe, Windows sẽ hỏi có cho phép hay không. Đánh dấu **Private** và **Public** (bộ điều hợp VPN thường được xếp vào Public). Để mở cổng cho mọi chương trình, hãy chạy trong PowerShell với quyền quản trị viên:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Khắc phục sự cố

| Thông báo hoặc triệu chứng | Cách khắc phục |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer chưa có trong PATH. Làm bước 2 và mở terminal mới, hoặc chạy từ thư mục `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Đang cài kiểu Typical. Cài lại với **Complete**. |
| *no element "rtph264depay"* hoặc *"udpsrc"* | Cùng nguyên nhân: các bộ plugin chưa được cài. Cài lại với **Complete**. |
| Chạy được, nhưng không có cửa sổ nào mở ra | Không có gì đến. Kiểm tra địa chỉ IP đích trên drone (IP VPN khi dùng 4G), **Bật video**, camera, và tường lửa. Với `-v`, dòng chứa `caps = application/x-rtp` sẽ xuất hiện khi gói tin đến. |
| *Could not get/set settings from/on resource* hoặc lỗi bind | Một chương trình khác (Mission Planner, QGroundControl, một GStreamer khác) đã dùng cổng đó. Hãy đóng nó. |
| Hình bị nhòe xám hoặc đứng hình | Mất gói tin. Giảm tốc độ bit trên drone và đặt **Tốc độ phục hồi luồng** là 15–30 khung hình. |
| *erroneous pipeline: could not parse caps* trong PowerShell | Thiếu dấu nháy quanh `caps=…`, hoặc dùng dấu nháy kép có khoảng trắng. Hãy dùng đúng lệnh PowerShell như đã hiển thị. |

Dùng Linux hoặc Mac? Xem [GStreamer trên Linux](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-linux/) hoặc [GStreamer trên macOS](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-windows/
