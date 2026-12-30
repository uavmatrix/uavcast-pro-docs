# Camera mạng (IP)

> Thêm IP camera hoặc gimbal RTSP như SIYI, ViewPro, Hikvision, Dahua hoặc Axis vào UAVcast-Pro và gửi video H.264 hoặc H.265 của chúng tới trạm mặt đất mà không mã hóa lại.

Camera mạng là IP camera hoặc gimbal truyền video qua Ethernet bằng RTSP: gimbal SIYI và ViewPro, camera nhiệt, và camera an ninh của Hikvision, Dahua, Axis cùng nhiều hãng khác. UAVcast-Pro nhận video đó và chuyển tiếp như mọi camera khác: tới danh sách trạm mặt đất của bạn, qua kết nối trực tiếp, tới xem trước trực tiếp và tới bộ ghi hình. Camera này có thể dùng một mình, cùng [đổi camera qua RC và luồng kép](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/), hoặc cùng với camera USB hay CSI.

Video H.264 và H.265 được chuyển tiếp nguyên trạng. Drone không giải mã hay mã hóa lại, nên hầu như không thêm độ trễ và gần như không tốn thêm CPU.

Camera mạng cần UAVcast-Pro phiên bản v6.6.7 trở lên.

## Kết nối camera

Cắm camera vào cổng Ethernet của drone, hoặc vào switch đã nối với drone. Drone và camera phải có địa chỉ trong cùng một dải. Nếu camera có sẵn địa chỉ IP tĩnh, chẳng hạn gimbal SIYI tại `192.168.144.25`, bạn cần đặt cổng Ethernet của drone thành một địa chỉ trong dải đó, ví dụ `192.168.144.20`.

Trên mạch dùng NetworkManager (Raspberry Pi OS và phần lớn hệ thống khác), hãy đặt cấu hình một lần qua SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Lệnh đầu tiên liệt kê tên kết nối. Dùng tên ứng với `eth0` hoặc `end0` trong hai lệnh còn lại.

> **Chỉ dùng cho cổng Ethernet đang nối camera**
>
> Các lệnh này gán cho cổng Ethernet một địa chỉ cố định và không có gateway. Nếu hiện bạn đang kết nối tới drone hoặc internet qua cổng đó, kết nối ấy sẽ bị mất. Nếu internet đi qua modem 4G hoặc Wi-Fi, không có gì khác thay đổi.

Kiểm tra drone kết nối được tới camera bằng `ping 192.168.144.25`.

## Thêm camera

1. Vào **Camera → Cài đặt camera**.
2. Nhấn ô **CAM 1**, hoặc **Thêm camera** cho camera thứ hai, rồi chọn **Camera mạng (RTSP)…**.
3. Chọn camera của bạn trong **Mẫu camera**. Thao tác này sẽ điền **Địa chỉ camera**. Với IP camera, thay `CAMERA-IP` bằng địa chỉ IP của camera. Nếu camera không có trong danh sách, hãy nhập địa chỉ RTSP trong tài liệu hướng dẫn của camera.
4. Nếu camera yêu cầu đăng nhập, nhập **Tên người dùng** và **Mật khẩu**.
5. Chọn **Kiểm tra kết nối**. Sau vài giây bạn sẽ thấy **Camera phản hồi** cùng định dạng, kích thước và tốc độ khung hình, hoặc thông báo lỗi và việc cần kiểm tra.
6. Chọn **Thêm camera**.

![Hộp thoại camera mạng với địa chỉ camera, tên người dùng, mật khẩu đã lưu và kiểm tra kết nối thành công cho thấy H.264, 1280×720 và 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Kiểm tra thành công cho thấy camera đang gửi gì. Video H.264 của camera này được chuyển tiếp nguyên trạng.*

Luồng tự động bắt đầu. Mỗi camera mạng có một dòng riêng dưới các ô camera, hiển thị địa chỉ, trạng thái và thông tin luồng nó gửi. **Sửa** mở lại phần cài đặt.

![Hai camera mạng, Gimbal và camera nhiệt, đều Trực tiếp, với địa chỉ, định dạng, kích thước và tốc độ khung hình](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Hai camera mạng trong luồng kép. Chấm xanh và chữ Trực tiếp nghĩa là camera đang gửi.*

### Địa chỉ camera

**Mẫu camera** biết các địa chỉ này. Nhiều camera có luồng chính kích thước đầy đủ và luồng phụ nhỏ hơn. Qua 4G, luồng phụ thường là lựa chọn tốt hơn.

| Camera | Địa chỉ |
| --- | --- |
| SIYI A8 mini, ZR10 và các loại khác | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (camera nhiệt), `/video2` (camera ánh sáng ban ngày) |
| ViewPro (dòng T) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (luồng phụ: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (luồng phụ: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (luồng phụ: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Đây là các địa chỉ mặc định của nhà sản xuất. Camera đã đổi cài đặt hoặc chạy firmware khác có thể dùng địa chỉ khác: tài liệu hướng dẫn hoặc trang cài đặt của camera sẽ ghi rõ.

## Chuyển tiếp nguyên trạng hoặc mã hóa lại

Trong mục **Video**, bạn chọn việc drone sẽ làm với video của camera:

| Lựa chọn | Điều gì xảy ra | Dùng khi |
| --- | --- | --- |
| **Chuyển tiếp nguyên trạng** (mặc định) | Video được gửi tới trạm mặt đất đúng như camera gửi. Độ trễ thấp nhất và hầu như không tốn CPU. | Gần như luôn luôn. Đặt kích thước, tốc độ khung hình và tốc độ bit trong chính camera. |
| **Mã hóa lại trên drone** | Drone giải mã video rồi mã hóa lại thành H.264 với **Độ phân giải**, **Tốc độ khung hình** và **Tốc độ bit** bạn chọn ở trang Camera. Bạn cũng có thể lật hoặc xoay hình. Tốn CPU và thêm một chút độ trễ. | Tốc độ bit của camera quá cao so với đường truyền và bạn không thể giảm nó trong camera, hoặc trạm mặt đất không phát được H.265. |

Khi camera đang được chuyển tiếp nguyên trạng, các mục **Độ phân giải**, **Tốc độ khung hình** và **Tốc độ bit**, cùng cài đặt lật và xoay, bị ẩn trên trang Camera, vì drone không thay đổi hình ảnh. Chúng sẽ hiện lại khi bạn chọn **Mã hóa lại trên drone**.

Video luôn được mã hóa lại trong hai trường hợp:

- Camera gửi MJPEG. Khi đó drone mã hóa thành H.264. Nếu camera có thể gửi H.264 hoặc H.265, hãy chọn định dạng đó trong camera để tiết kiệm CPU.
- Hai camera có [đổi camera qua RC](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/). Đổi camera cần chung một khung hình. Trong luồng kép, mỗi camera được chuyển tiếp nguyên trạng.

### Camera H.265

H.265 được chuyển tiếp dưới dạng H.265, nên bên nhận phải hỗ trợ:

- **MavCraft GCS** phát được cả H.264 và H.265 trên cùng một cổng. Không cần thay đổi gì.
- **QGroundControl**: đặt **Source** thành **UDP h.265 Video Stream** thay vì **UDP h.264 Video Stream**. Xem [QGroundControl](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: nhấn chuột phải vào HUD, chọn **Video → Set GStreamer Source** và nhập pipeline này. Xem [Mission Planner](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Một số trình duyệt không phát được H.265. Khi đó phần xem trước trực tiếp sẽ đen và trang Camera có thông báo. Trạm mặt đất vẫn nhận được video. Bản ghi của camera H.265 là tệp H.265: hãy mở bằng VLC nếu trình duyệt của bạn không phát được.

## Cài đặt khác

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Tên** | Trống | Văn bản tự do | Hiển thị trên ô camera và trong xem trước, ví dụ *Gimbal*. |
| **Kết nối** | **Tự động (UDP, rồi TCP)** | Tự động, **UDP (độ trễ thấp nhất)**, **TCP (không mất gói)** | Cách drone nhận video từ camera. Chọn TCP khi hình bị vỡ giữa camera và drone. |
| **Bộ đệm** | **Không có (độ trễ thấp nhất)** | Không có, 100 ms, 300 ms, 1000 ms | Làm mượt camera bị giật hình. Thời gian đó được cộng thêm vào độ trễ. |

## Khi camera không phản hồi

Drone chờ camera mạng chứ không dừng lại. Khi khởi động, drone bắt đầu luồng ngay khi camera phản hồi. Nếu camera ngừng gửi giữa chuyến bay, drone tự kết nối lại. Trong luồng kép và khi đổi camera qua RC, camera còn lại vẫn tiếp tục phát trong lúc đó. Dòng của camera hiển thị lý do:

| Thông báo | Cần kiểm tra |
| --- | --- |
| **Không có phản hồi từ** địa chỉ camera | Cáp, nguồn của camera, và drone có địa chỉ cùng dải với camera hay không. Xem [Kết nối camera](https://docs.uavmatrix.com/vi/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Camera từ chối đăng nhập** | Tên người dùng và mật khẩu. |
| **Camera phản hồi, nhưng không có video ở địa chỉ này** | Phần địa chỉ sau địa chỉ IP. Phần này khác nhau tùy mẫu camera. |
| **Camera đã phản hồi, nhưng video không đến kịp thời** | Thử lại. Nếu vẫn xảy ra, hãy đặt **Kết nối** thành TCP. |
| **Camera gửi định dạng video không dùng được** | Đặt camera sang H.264 hoặc H.265 trong cài đặt của chính camera. |
| **Camera đã ngừng gửi** | Cáp và nguồn của camera. |

## Mật khẩu

Mật khẩu camera chỉ được lưu trên drone. Mật khẩu không bao giờ được gửi lại cho trình duyệt và không bao giờ được ghi vào nhật ký, nên sau đó không thể đọc được từ giao diện web. Để đổi mật khẩu, mở **Sửa** và nhập mật khẩu mới. Ô trống sẽ giữ mật khẩu đã lưu, còn **Xóa** sẽ xóa mật khẩu.

## Giới hạn

- Âm thanh từ camera mạng không được chuyển tiếp. Để có âm thanh, hãy thêm micrô trên drone: xem [Âm thanh](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/).
- Camera không được tìm tự động. Bạn nhập địa chỉ hoặc chọn mẫu camera.
- Chỉ hỗ trợ camera RTSP. Với camera gửi dữ liệu khác, hãy dùng [pipeline tùy chỉnh](https://docs.uavmatrix.com/vi/uavcast-pro/camera/custom-pipeline/).

## Liên quan

- [Cài đặt camera](https://docs.uavmatrix.com/vi/uavcast-pro/camera/)
- [Hai camera: đổi camera qua RC và luồng kép](https://docs.uavmatrix.com/vi/uavcast-pro/camera/multi-camera/)
- [Bản ghi hình và xem lại chuyến bay](https://docs.uavmatrix.com/vi/uavcast-pro/camera/recordings/)
- [Khắc phục sự cố: không có video trên trạm mặt đất](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/vi/uavcast-pro/camera/network-camera/
