# Mission Planner

> Kết nối Mission Planner với drone UAVcast-Pro: MAVLink qua UDP 14550, video H.264 trực tiếp trong HUD với nguồn GStreamer chính xác, tường lửa Windows, camera thứ hai và các lỗi thường gặp.

Mission Planner nhận telemetry của UAVcast-Pro qua cổng UDP 14550 và hiển thị video trực tiếp trong HUD thông qua một nguồn GStreamer ở cổng 5600. Telemetry chỉ cần một lần nhấn; video cần dán một pipeline một lần, và Mission Planner sẽ ghi nhớ nó.

## Trước khi bắt đầu

- Trên drone, thêm một đích trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/) với địa chỉ IP của PC này (địa chỉ VPN khi dùng 4G), bật **Bật telemetry**, và bật **Bật video** nếu muốn xem video.
- Camera đang phát luồng ở **Camera → Cài đặt camera**.
- Mission Planner bản hiện tại trên Windows. Tìm địa chỉ IP của PC này bằng `ipconfig` trong Command Prompt.

## Kết nối telemetry

1. Ở góc trên bên phải của Mission Planner, chọn **UDP** trong danh sách kết nối. Tốc độ baud sẽ bị bỏ qua.
2. Chọn **Connect**.
3. Khi được hỏi cổng lắng nghe, giữ `14550` (hoặc **Cổng telemetry** bạn đã đặt trên drone) và chọn **OK**.
4. Mission Planner tải các tham số, và phương tiện xuất hiện trên bản đồ.

![Mission Planner ở chế độ Flight Data, đã kết nối qua UDP: hộp kết nối phía trên bên phải hiển thị UDP, liên kết UDP14550-1-QUADRO và nút DISCONNECT; HUD hiển thị DISARMED, Unhealthy AHRS và GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Đã kết nối. Hộp phía trên bên phải hiển thị UDP và kết nối UDP14550-1-QUADRO, còn nút giờ là DISCONNECT. Đây là thiết lập thử nghiệm không có GPS, nên HUD hiển thị DISARMED, Unhealthy AHRS và GPS: No Fix.*

## Hiển thị video trong HUD

1. Nhấn chuột phải vào HUD (đường chân trời nhân tạo) và chọn **Video → Set GStreamer Source**.

2. Dán pipeline này và chọn **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Video thay thế nền HUD trong vài giây. Dữ liệu bay vẫn nằm trên video.

*Minh họa Mission Planner: menu chuột phải trên HUD với Video được chọn và mục con Set GStreamer Source.*

*Minh họa Mission Planner, đơn giản hóa. (1) Nhấn chuột phải vào HUD, (2) Video, (3) Set GStreamer Source, rồi dán pipeline.*

Mission Planner dùng bản GStreamer riêng cho HUD, nên bạn không cần cài riêng từ [GStreamer trên Windows](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-windows/) cho việc này. Nếu Mission Planner đề nghị tải GStreamer, hãy để nó tải.

Giữ nguyên phần cuối của pipeline như đã hiển thị: Mission Planner cần `video/x-raw,format=BGRA ! appsink name=outsink` để vẽ hình ảnh. Chỉ đổi cổng.

### Độ trễ thấp

`rtpjitterbuffer` làm mượt các gói tin đến muộn, đổi lại là độ trễ khoảng 200 ms. Khi đường truyền tốt, bạn có thể giảm độ trễ này:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Qua 4G yếu, hãy giữ jitter buffer mặc định; hình ảnh sẽ ít bị vỡ hơn.

## Cho phép Mission Planner qua tường lửa Windows

Windows sẽ hỏi lần đầu Mission Planner lắng nghe trên mạng. Hãy cho phép trên mạng **Private** và **Public**. Bộ điều hợp ZeroTier hoặc Tailscale thường được xếp vào **Public**, nên chỉ đánh dấu Private sẽ chặn VPN.

Nếu bạn đã bỏ qua hộp thoại, hãy mở cổng trong PowerShell với quyền quản trị viên:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Camera thứ hai (luồng kép)

Khi bật [luồng kép](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/), camera 2 được gửi tới **Cổng video (Camera 2)**, mặc định là `5601`. HUD của Mission Planner chỉ hiển thị một nguồn. Khi cần camera 2, hãy đổi nguồn HUD sang cổng 5601, hoặc xem camera 2 trong một cửa sổ GStreamer riêng: xem [GStreamer trên Windows](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-windows/).

Mission Planner bỏ qua âm thanh (Cổng video + 2). Hãy phát nó bằng GStreamer.

## Các sự cố thường gặp

| Triệu chứng | Nguyên nhân và cách khắc phục |
| --- | --- |
| Kết nối được qua Wi-Fi, nhưng không có gì qua 4G | Đích đang dùng IP LAN. Hãy dùng địa chỉ IP VPN của PC này. |
| *No heartbeat packets received* | Drone không gửi tới PC này: sai IP, **Bật telemetry** đang tắt, hoặc tường lửa chặn UDP 14550. |
| Có telemetry nhưng HUD vẫn đen | **Bật video** đang tắt cho đích này, camera không chạy, hoặc UDP 5600 bị chặn. Thử với [GStreamer trên Windows](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video đứng hình hoặc nhòe xám | Mất gói tin. Giảm tốc độ bit trên drone và đặt **Tốc độ phục hồi luồng** là 15–30 khung hình. |
| Video dừng khi một chương trình khác mở ra | Chỉ một chương trình có thể lắng nghe trên một cổng UDP. Đóng cửa sổ GStreamer hoặc QGroundControl đang dùng 5600. |

Thêm các kiểm tra khác: [Không có video trong QGroundControl hoặc Mission Planner](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/) và [Không có telemetry trong trạm mặt đất](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/mission-planner/
