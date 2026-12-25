# Âm thanh

> Thêm âm thanh từ micro USB hoặc micro tích hợp của webcam vào xem trước trực tiếp UAVcast-Pro, rồi gửi tới trạm mặt đất dưới dạng Opus hoặc AAC qua RTP trên Cổng video + 2.

UAVcast-Pro có thể thêm âm thanh từ micro USB hoặc micro tích hợp của camera USB. Âm thanh được mã hóa bằng Opus hoặc AAC, hai cách này tốn ít CPU và băng thông. Âm thanh luôn phát trong phần xem trước trực tiếp, và bạn cũng có thể gửi nó tới các trạm mặt đất dưới dạng luồng RTP riêng. Tìm nó trong thẻ **Âm thanh** ở **Camera → Cài đặt camera**.

## Bật âm thanh

1. Cắm micro USB, hoặc dùng webcam có micro tích hợp.
2. Ở **Camera → Cài đặt camera**, bật **Âm thanh**.
3. Để **Thiết bị âm thanh** ở **Tự động (micro của camera nếu có)**, hoặc chọn một thiết bị. Dùng **Âm kiểm tra (không cần micro)** để kiểm tra đường truyền mà không cần micro.
4. Quan sát chỉ báo. **Âm thanh trực tiếp** kèm thanh đo mức đang chạy nghĩa là âm thanh đã được thu.
5. Trong **Xem trước trực tiếp**, bỏ tắt tiếng trình phát. Trình duyệt khởi động phần xem trước ở chế độ tắt tiếng.

![Thẻ Âm thanh trên trang Camera với công tắc Âm thanh đang tắt và trạng thái Âm thanh đang tắt](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Camera → Âm thanh, đang tắt. Bật lên để chọn micro và tốc độ bit.*

Micro bị lỗi sẽ không bao giờ làm gián đoạn video. Thay vào đó, chỉ báo hiện **Lỗi âm thanh** kèm lý do.

## Gửi âm thanh tới trạm mặt đất

Bật **Gửi âm thanh tới các trạm mặt đất**. Khi đó UAVcast-Pro gửi một luồng RTP riêng tới mỗi trạm mặt đất nhận video, trên **Cổng video + 2** của đích đó. Với cổng video mặc định, đó là `5602`. Vì vậy, hai đích trên cùng một máy tính cần cổng video cách nhau ít nhất 3, ví dụ `5600` và `5603`.

QGroundControl và Mission Planner bỏ qua âm thanh. Dùng GStreamer để phát:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Luồng là Opus ở 48 kHz, RTP payload type 97. VLC có thể phát luồng này bằng một tệp SDP mô tả đúng các giá trị đó.

## Chọn Opus hoặc AAC

> **ghi chú**
>
> Cài đặt **Định dạng** cần UAVcast-Pro v6.6.5 trở lên.

**Định dạng** quyết định cách âm thanh được mã hóa. Giữ **Opus** trừ khi thiết bị nhận không hỗ trợ Opus. Nhiều máy chủ streaming không hỗ trợ, khi đó hãy chọn **AAC**. AAC làm tăng một chút độ trễ.

Máy chủ streaming và thiết bị ghi hình nhận được hình và tiếng trong cùng một luồng khi chúng [kéo luồng qua RTSP](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Lệnh này chuyển tiếp video H.264 và âm thanh AAC tới máy chủ RTMP mà không mã hóa lại:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Khi bật **Gửi âm thanh tới các trạm mặt đất**, AAC được gửi tới cùng cổng với Opus, với payload type 98. Dùng GStreamer để phát:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Đây là AAC-LC ở 48 kHz, âm thanh nổi, gửi dưới dạng `mpeg4-generic` (RFC 3640). Các dòng [SDP](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/vlc-and-rtsp/) tương ứng nằm trên trang VLC.

- MavCraft phát được cả hai định dạng. Hãy cập nhật trước: các phiên bản cũ không nhận diện được AAC qua UDP hoặc kết nối trực tiếp.
- **Xem trước trực tiếp** trên trang Camera có âm thanh với cả hai định dạng. Trình duyệt không phát được AAC qua WebRTC, vì vậy trang riêng của máy chủ media ở cổng 8889 sẽ không có tiếng khi dùng AAC.

## Tham chiếu cài đặt

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Âm thanh** | Tắt | Bật, tắt | Thay đổi bất kỳ cài đặt âm thanh nào sẽ khởi động lại dịch vụ camera. |
| **Thiết bị âm thanh** | **Tự động (micro của camera nếu có)** | Tự động, các thiết bị thu âm được phát hiện, **Âm kiểm tra (không cần micro)** | Thiết bị đã lưu nhưng đã rút ra sẽ hiện là *(chưa kết nối)*. |
| **Định dạng** | **Opus** | Opus, AAC | AAC dành cho máy chủ streaming và trình phát không hỗ trợ Opus. Cần v6.6.5 trở lên. |
| **Tốc độ bit** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps là đủ cho giọng nói và tiếng động cơ. |
| **Gửi âm thanh tới các trạm mặt đất** | Tắt | Bật, tắt | RTP (Opus hoặc AAC) tới Cổng video + 2 trên mọi đích có bật video. |

## Khắc phục sự cố

- *Không tìm thấy thiết bị thu âm*: cắm micro USB hoặc camera có micro tích hợp. Trên drone, `arecord -l` liệt kê các thiết bị thu âm.
- **Không có tín hiệu**: thiết bị đã mở nhưng không có tiếng. Kiểm tra công tắc tắt tiếng của micro, hoặc thử **Âm kiểm tra**.
- Có âm thanh trong xem trước nhưng không có trên trạm mặt đất: hãy đảm bảo **Gửi âm thanh tới các trạm mặt đất** đang bật, đích có **Bật video**, và thiết bị nhận của bạn đang nghe trên Cổng video + 2 và đúng **Định dạng** đã chọn.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/
