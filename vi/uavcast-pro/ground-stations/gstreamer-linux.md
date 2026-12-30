# GStreamer trên Linux

> Cài GStreamer trên Ubuntu, Debian hoặc Fedora và phát video H.264 cùng âm thanh Opus của drone UAVcast-Pro bằng gst-launch-1.0, kèm camera thứ hai, độ trễ thấp và ufw.

GStreamer phát luồng video của UAVcast-Pro trong một cửa sổ chỉ với một lệnh. Dùng nó để kiểm tra đường truyền video, xem camera thứ hai, hoặc nghe âm thanh. Hoạt động trên mọi Linux để bàn, kể cả Raspberry Pi dùng làm trạm mặt đất.

## Trước khi bắt đầu

Trên drone, thêm một đích trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) với địa chỉ IP của máy tính này (`ip -4 addr`; khi dùng 4G thì dùng địa chỉ VPN), và bật **Bật video**.

## Cài đặt GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` cung cấp bộ giải mã H.264 (`avdec_h264`). Thiếu gói này thì lệnh bên dưới sẽ lỗi.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Kho phần mềm chính thức của Fedora không kèm hầu hết hỗ trợ H.264 vì lý do bản quyền sáng chế, nên sau bước này `avdec_h264` vẫn có thể còn thiếu. Nếu kiểm tra bên dưới không đạt, hãy bật [RPM Fusion](https://rpmfusion.org/) và làm theo hướng dẫn đa phương tiện của kho này để lấy đầy đủ thư viện codec.

Kiểm tra bộ giải mã H.264 đã có sẵn:

```bash
gst-inspect-1.0 avdec_h264
```

Lệnh in ra thông tin chi tiết của thành phần. *No such element or plugin* nghĩa là thiếu bộ giải mã.

## Phát video

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Cửa sổ mở ra khi khung hình khóa đầu tiên đến. Nhấn **Ctrl+C** để dừng.

> **Bạn sẽ thấy gì**
>
> 1. Terminal in ra `Setting pipeline to PLAYING ...` và chờ video.
> 2. Khi gói tin đầu tiên đến, `-v` in ra các dòng có chứa `caps = application/x-rtp`.
> 3. Một cửa sổ video mở ra với hình ảnh camera.
>
> Nếu dừng ở bước 1, nghĩa là không có video nào đến máy tính này: xem bảng khắc phục sự cố bên dưới.

- **Camera 2** trong [luồng kép](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/): chạy lại với `port=5601`.
- **Giảm độ trễ** khi đường truyền tốt: thay `rtpjitterbuffer` bằng `rtpjitterbuffer latency=0`. Qua 4G thì giữ mặc định.

## Nghe âm thanh

Khi **Gửi âm thanh tới các trạm mặt đất** được bật, âm thanh đến ở Cổng video + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Khi **Định dạng** âm thanh được đặt là [AAC](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Tường lửa

Phần lớn các bản phân phối Linux để bàn không chặn UDP đến. Nếu `ufw` đang hoạt động:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Khắc phục sự cố

| Thông báo hoặc triệu chứng | Cách khắc phục |
| --- | --- |
| *no element "avdec_h264"* | Cài `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Cài `gstreamer1.0-plugins-good`. |
| Chạy được, nhưng không có cửa sổ | Không có gì đến. Kiểm tra địa chỉ IP đích trên drone, **Bật video**, và tường lửa. `sudo tcpdump -ni any udp port 5600` cho biết gói tin có đến máy tính không. |
| Lỗi bind khi khởi động | Một chương trình khác (QGroundControl, một GStreamer khác) đang dùng cổng này. Hãy đóng nó. |
| Cửa sổ mở ra, hình bị nhòe và xám | Mất gói tin. Giảm tốc độ bit trên drone và đặt **Tốc độ phục hồi luồng** là 15–30 khung hình. |

Source: https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-linux/
