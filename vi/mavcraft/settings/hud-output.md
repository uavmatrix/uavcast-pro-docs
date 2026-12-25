# Đầu ra HUD

> Dùng đầu ra HUD trong MavCraft GCS để chia sẻ video có HUD qua RTSP hoặc RTP/UDP, hoặc ghi lại. Ví dụ sao chép-dán cho OBS, VLC, ffplay và QGroundControl.

**Đầu ra HUD** gửi video có HUD tới các chương trình khác trên máy tính này hoặc trong mạng của bạn, và có thể ghi lại. Để phát lên YouTube hoặc dịch vụ khác trên internet, hãy dùng [Phát trực tiếp](https://docs.uavmatrix.com/vi/mavcraft/settings/go-live/).

Mở thẻ **Video** ở mép phải và mở mục **Đầu ra HUD**.

## Bắt đầu gửi

![Mục Đầu ra HUD: Gửi Video + HUD, máy chủ RTSP bật, cổng 8554, Ai có thể xem là Máy tính này, liên kết rtsp://127.0.0.1:8554/hud với nút sao chép, RTP/UDP tắt, Ghi hình tắt, kích thước, tốc độ khung hình, bitrate, kiểu HUD và nút Bắt đầu gửi HUD](https://docs.uavmatrix.com/vi/img/mavcraft/settings/video-hud-out.webp)

1. Chọn nội dung để **Gửi**: **Video + HUD**, **Chỉ HUD** hoặc **Chỉ video**.

2. Bật một hoặc nhiều cách gửi ra ngoài:

   - **Máy chủ RTSP:** các chương trình khác mở một liên kết. Đây là cách dễ nhất.
   - **RTP/UDP:** MavCraft gửi video tới một địa chỉ và cổng.
   - **Ghi hình:** lưu một tệp trong thư mục Videos của bạn.

3. Nhấp **Bắt đầu gửi HUD**.

4. Sao chép liên kết bằng nút bên cạnh rồi dán vào chương trình khác.

> **Ai có thể xem**
>
> **Máy tính này** giữ liên kết riêng cho các chương trình trên máy tính này. **Các máy tính khác** cũng hiện liên kết với địa chỉ mạng của máy tính này. Luồng không có mật khẩu, nên bất kỳ ai kết nối được tới máy tính này đều có thể xem.

## Mở trong chương trình khác

**OBS Studio**

1. Trong **Sources**, nhấp **+** và chọn **Media Source**.
2. Bỏ chọn **Local File**.
3. Dán liên kết vào **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Chọn **Media › Open Network Stream** rồi dán liên kết, hoặc khởi động VLC từ terminal với thời gian đệm mạng ngắn:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Bật **RTP/UDP** trong MavCraft và đặt **Gửi đến** là địa chỉ và cổng 5600 của máy tính kia, ví dụ `192.168.1.30:5600`. Trong QGroundControl, mở **Application Settings › Video**, đặt **Source** thành **UDP h.264 Video Stream** và dùng cổng 5600.

Trên máy tính khác, thay `127.0.0.1` bằng địa chỉ MavCraft hiện sau khi bạn bắt đầu đầu ra với **Các máy tính khác** được chọn.

## Chi tiết RTP/UDP

Luồng là H.264 qua RTP với payload type 96. VLC không mở được chỉ bằng địa chỉ. Nhấp **Sao chép SDP cho VLC** khi MavCraft đang gửi, lưu nội dung thành `hud.sdp` rồi mở tệp đó trong VLC.

Ví dụ GStreamer cho phía nhận:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Cần biết

- **Chỉ video** chuyển tiếp luồng của camera mà không mã hóa lại. Cần có luồng RTSP hoặc RTP/UDP trong khung chính.
- Đầu ra HUD và [Phát trực tiếp](https://docs.uavmatrix.com/vi/mavcraft/settings/go-live/) có thể chạy cùng lúc.
- Huy hiệu **XUẤT** trên video chính cho biết đầu ra đang bật.
- Các bản ghi dùng định dạng và giới hạn dung lượng trong [Video › Lưu trữ video cục bộ](https://docs.uavmatrix.com/vi/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/vi/mavcraft/settings/hud-output/
