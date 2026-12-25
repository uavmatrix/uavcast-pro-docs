# GStreamer trên macOS

> Cài GStreamer trên Mac bằng Homebrew hoặc gói chính thức và phát video H.264 cùng âm thanh Opus của UAVcast-Pro bằng gst-launch-1.0, kèm hộp thoại tường lửa của macOS.

GStreamer phát luồng video của UAVcast-Pro trong một cửa sổ từ Terminal. Dùng nó để kiểm tra đường truyền video, xem camera thứ hai cạnh QGroundControl, hoặc nghe âm thanh. Hoạt động trên Mac chip Apple và Mac Intel.

## Trước khi bắt đầu

Trên drone, thêm một đích trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) với địa chỉ IP của Mac này (**Cài đặt hệ thống → Mạng**; khi dùng 4G thì dùng địa chỉ VPN) và bật **Bật video**.

## Cài đặt GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Công thức Homebrew bao gồm các bộ plugin base, good, bad, ugly và libav, nên `avdec_h264` có sẵn.

**Gói chính thức**

1. Tải gói **runtime** cho macOS từ [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) và cài đặt.

2. Thêm nó vào PATH trong Terminal:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Kiểm tra cài đặt bằng `gst-launch-1.0 --version`, và kiểm tra bộ giải mã H.264 bằng `gst-inspect-1.0 avdec_h264` (lệnh in ra thông tin chi tiết của thành phần; *No such element or plugin* nghĩa là thiếu).

## Phát video

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Lần đầu, macOS hỏi xem `gst-launch-1.0` có được phép nhận kết nối mạng đến hay không. Chọn **Cho phép**. Cửa sổ mở ra khi khung hình khóa đầu tiên đến; nhấn **Ctrl+C** trong Terminal để dừng.

> **Bạn sẽ thấy gì**
>
> 1. Terminal in ra `Setting pipeline to PLAYING ...` và chờ video.
> 2. Khi gói tin đầu tiên đến, `-v` in ra các dòng có chứa `caps = application/x-rtp`.
> 3. Một cửa sổ video mở ra với hình ảnh camera.
>
> Nếu dừng ở bước 1, nghĩa là không có video nào đến máy tính này: xem bảng khắc phục sự cố bên dưới.

- **Camera 2** trong [luồng kép](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/): chạy lại với `port=5601`.
- **Giảm độ trễ** khi đường truyền tốt: thay `rtpjitterbuffer` bằng `rtpjitterbuffer latency=0`.
- Nếu không có cửa sổ nào xuất hiện dù gói tin đã đến, thay `autovideosink` bằng `osxvideosink`.

## Nghe âm thanh

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Khi **Định dạng** âm thanh được đặt là [AAC](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Âm thanh cần bật **Âm thanh** và **Gửi âm thanh tới các trạm mặt đất** trên trang **Camera** của drone.

## Khắc phục sự cố

| Thông báo hoặc triệu chứng | Cách khắc phục |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: chạy `brew doctor`. Gói chính thức: thêm thư mục `bin` của framework vào PATH như trên. |
| *no element "avdec_h264"* | Thiếu plugin libav. Cài lại bằng Homebrew, hoặc cài toàn bộ gói runtime chính thức. |
| Chạy được, nhưng không có cửa sổ | Không có gì đến. Kiểm tra địa chỉ IP đích, **Bật video**, và việc bạn đã cho phép kết nối đến (**Cài đặt hệ thống → Mạng → Tường lửa → Tùy chọn**). |
| Lỗi bind khi khởi động | QGroundControl hoặc một GStreamer khác đang dùng cổng này. Hãy đóng nó. |

Source: https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-macos/
