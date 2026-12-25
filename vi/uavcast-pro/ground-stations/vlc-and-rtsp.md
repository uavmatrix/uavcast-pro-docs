# VLC và RTSP

> Phát video H.264 RTP của UAVcast-Pro trong VLC bằng tệp SDP, hoặc kéo camera từ drone qua RTSP cổng 8554 cho máy ghi hình, tường video hoặc phần mềm bên thứ ba.

VLC có thể phát luồng của UAVcast-Pro bằng một tệp SDP nhỏ mô tả luồng đó. Nếu bạn muốn kéo video từ drone thay vì để drone đẩy về, máy chủ đa phương tiện trên drone cũng cung cấp từng camera qua RTSP. Cả hai cách đều tạo thêm độ trễ so với QGroundControl, Mission Planner hoặc GStreamer, nên hãy dùng chúng để xem và ghi hình, không dùng để bay.

## Phát luồng UDP trong VLC

1. Trên drone, thêm một đích trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) với IP của máy tính này và bật **Bật video**.

2. Lưu nội dung sau thành `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Mở tệp trong VLC bằng **Media → Open File**.

Với camera 2 trong luồng kép, tạo một bản sao với `m=video 5601`. Để thêm kênh âm thanh, nối thêm:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Khi **Định dạng** âm thanh được đặt là [AAC](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/#aac), hãy nối thêm đoạn này thay thế:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Để giảm độ trễ, hạ **Network caching** trong VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Dù sao thì độ trễ vẫn sẽ cao hơn GStreamer.

## Kéo video từ drone qua RTSP

Khi camera đang chạy với **Bật xem trước trực tiếp?** được đánh dấu, hoặc khi bật ghi hình camera, máy chủ đa phương tiện trên drone sẽ phát từng camera qua RTSP (chỉ TCP) ở cổng 8554:

```text
rtsp://<drone-ip>:8554/camera     # camera 1
rtsp://<drone-ip>:8554/camera2    # camera 2 (luồng kép)
```

Khi **Âm thanh** được bật, âm thanh nằm trong cùng luồng đó, theo [định dạng bạn đã chọn](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/#aac).

Mở luồng trong VLC (**Media → Open Network Stream**), trong một hệ thống quản lý video, hoặc bằng GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Chỉ dùng trong mạng cục bộ hoặc qua VPN. Đừng chuyển tiếp cổng 8554 ra internet: luồng này không có mật khẩu.

## Nên dùng cách nào?

| Bạn muốn | Dùng |
| --- | --- |
| Bay có video | [QGroundControl](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/qgroundcontrol/) hoặc [Mission Planner](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/mission-planner/) |
| Thử nhanh, một cửa sổ camera thứ hai, hoặc âm thanh | GStreamer trên [Windows](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-linux/) hoặc [macOS](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC vì đã được cài sẵn | Tệp SDP ở trên |
| Một PC hoặc hệ thống tự kéo video về | RTSP |

Source: https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/vlc-and-rtsp/
