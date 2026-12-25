# Phát trực tiếp

> Lấy khóa luồng YouTube ở đâu, dán vào MavCraft GCS ở đâu, và cách phát trực tiếp kèm HUD trên video. Cũng có Twitch, Facebook, mọi máy chủ RTMP và SRT.

**Phát trực tiếp** gửi video của drone, có HUD vẽ đè lên, thẳng từ MavCraft tới YouTube, Twitch, Facebook, máy chủ riêng của bạn hoặc máy thu phát sóng. Bạn không cần OBS hay chương trình nào khác.

Mở thẻ **Video** ở mép phải và mở mục **Phát trực tiếp**.

## Phát lên YouTube

Bạn cần một thứ từ YouTube: **khóa luồng** của bạn. Khóa này cho YouTube biết video thuộc kênh nào.

### 1. Sao chép khóa luồng

*Minh họa YouTube Studio: 1 nút Tạo ở góc trên bên phải với Go live trong menu, 2 Stream trong menu bên trái, 3 trường Stream key với nút Sao chép bên cạnh.*

*Minh họa Vị trí khóa luồng trong YouTube Studio.*

1. Trong MavCraft, nhấp **Mở YouTube Studio** ở mục Phát trực tiếp, rồi đăng nhập vào kênh của bạn.
2. Nhấp **Tạo** ở góc trên bên phải, rồi **Phát trực tiếp**.
3. Nhấp **Luồng** trong menu bên trái. Lần đầu, nhấp **Tạo luồng** và đặt tiêu đề cho luồng.
4. Bên cạnh **Khóa luồng**, nhấp **Sao chép**.

Bạn không cần URL luồng trên trang đó. MavCraft đã biết địa chỉ của YouTube và gửi video được mã hóa.

> **Lần đầu dùng kênh này?**
>
> YouTube có thể mất **tối đa 24 giờ** để bật phát trực tiếp, và kênh phải được xác minh. Hãy làm việc này trước ngày cần dùng một ngày. Xem [Bắt đầu phát trực tiếp](https://support.google.com/youtube/answer/2474026) trong Trợ giúp YouTube.

### 2. Dán vào MavCraft và phát trực tiếp

![Mục Phát trực tiếp với năm dấu số: Phát đến đặt là YouTube, trường Khóa luồng đã điền bằng dấu chấm, Gửi đặt là Video + HUD, bitrate, và nút Phát trực tiếp màu cam](https://docs.uavmatrix.com/vi/img/mavcraft/settings/golive-youtube.webp)

1. Đặt **Phát đến** thành **YouTube**.
2. Dán khóa vào **Khóa luồng** rồi nhấn **Enter**. Khóa được lưu trong keychain của máy tính này, nên bạn chỉ cần làm việc này một lần.
3. Chọn nội dung để **Gửi**. **Video + HUD** là lựa chọn thường dùng.
4. Lần đầu hãy giữ nguyên kích thước và bitrate. Xem [Chất lượng hình ảnh](https://docs.uavmatrix.com/vi/mavcraft/settings/go-live/#quality).
5. Nhấp **Phát trực tiếp**.

### 3. Kiểm tra bạn đang phát trực tiếp

![Phần dưới mục Phát trực tiếp khi đang phát: nút Dừng phát và một dòng có chấm đỏ, Trực tiếp, 1280×720, 30 fps, 4.1 Mbit/s, bộ mã hóa GPU, âm thanh bật](https://docs.uavmatrix.com/vi/img/mavcraft/settings/golive-live.webp)

Dòng dưới nút hiện **Trực tiếp** khi YouTube đã nhận video. Việc này mất vài giây.

Một chip đỏ **TRỰC TIẾP** kèm thời gian đang phát sẽ hiển thị trên thanh trên cùng ở mọi trang, để bạn không bao giờ quên rằng nó đang bật. Nhấp vào chip để quay lại các cài đặt này.

![Chip TRỰC TIẾP kèm thời gian đang phát trên thanh trên cùng](data:image/webp;base64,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)

YouTube Studio hiện hình sau vài giây. Nếu **auto-start** tắt đối với luồng của bạn, hãy nhấn thêm **Phát trực tiếp** trong YouTube Studio.

Khi xong, nhấp **Dừng phát** trong MavCraft.

> **Thử ở chế độ riêng tư trước**
>
> Trước khi thử, đặt luồng thành **Riêng tư** hoặc **Không công khai** trong YouTube Studio. Người xem sẽ thấy tất cả những gì HUD hiển thị.

> **Giữ bí mật khóa luồng**
>
> Ai có khóa của bạn đều có thể phát lên kênh của bạn. MavCraft không bao giờ hiển thị khóa đã lưu, và khóa không bao giờ được ghi vào tệp cài đặt hay nhật ký. Nếu khóa bị lộ, ví dụ trong ảnh chụp màn hình, nhấp **Đặt lại** bên cạnh khóa trong YouTube Studio rồi dán khóa mới vào MavCraft.

## Twitch, Facebook và các máy chủ RTMP khác

![Mục Phát trực tiếp với Phát đến đặt là RTMP, địa chỉ máy chủ bắt đầu bằng rtmps://live.example.com/app, và khóa luồng hiện dạng dấu chấm](https://docs.uavmatrix.com/vi/img/mavcraft/settings/golive-rtmp.webp)

1. Đặt **Phát đến** thành **RTMP**.
2. Gõ địa chỉ **Máy chủ** trong bảng bên dưới.
3. Dán **Khóa luồng** rồi nhấn **Enter**.
4. Nhấp **Phát trực tiếp**.

Nếu bạn được cấp một địa chỉ dài với khóa ở cuối, hãy dán toàn bộ vào **Máy chủ**. MavCraft sẽ chuyển khóa sang trường riêng của nó.

| Dịch vụ | Máy chủ | Lấy khóa ở đâu |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL** hiện bên cạnh khóa | Live Producer › Streaming software |
| Vimeo, Wowza và các dịch vụ khác | Địa chỉ RTMP hoặc RTMPS trong cài đặt sự kiện | Cùng trang đó |
| Máy chủ MediaMTX hoặc nginx-rtmp của riêng bạn | `rtmp://192.168.1.10/live` | Tên bất kỳ bạn muốn, ví dụ `drone` |

Chọn địa chỉ bắt đầu bằng `rtmps://` khi dịch vụ có sẵn. Khi đó video được mã hóa trên đường truyền.

## SRT, cho trung tâm chỉ huy hoặc đơn vị phát sóng

SRT gửi lại phần video bị mất, nên xử lý mạng kém tốt hơn RTMP. Dùng khi máy thu yêu cầu.

![Mục Phát trực tiếp với Phát đến đặt là SRT: máy chủ 203.0.113.5:9000, mã luồng và cụm mật khẩu hiện dạng dấu chấm, và độ trễ 200 ms](https://docs.uavmatrix.com/vi/img/mavcraft/settings/golive-srt.webp)

1. Đặt **Phát đến** thành **SRT**.
2. Trong **Máy chủ**, gõ host và cổng của máy thu, ví dụ `203.0.113.5:9000`.
3. Điền **Mã luồng** và **Cụm mật khẩu** nếu bạn được cấp. Cụm mật khẩu dài từ 10 đến 79 ký tự và dùng để mã hóa luồng.
4. Đặt **Độ trễ**. Dùng khoảng bốn lần thời gian khứ hồi (RTT) tới máy thu, và cao hơn khi mạng kém. 200 ms là điểm bắt đầu tốt.
5. Nhấp **Phát trực tiếp**.

Bạn cũng có thể dán cả địa chỉ SRT vào **Máy chủ**. MavCraft sẽ tự điền các trường khác từ địa chỉ đó:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Để thử với [MediaMTX](https://mediamtx.org/) trên mạng của bạn, dùng máy chủ `192.168.1.10:8890` và mã luồng `publish:drone`. Sau đó mở `http://192.168.1.10:8888/drone` trên trình duyệt để xem.

## Chất lượng hình ảnh

| Kết nối internet của bạn | Kích thước | Tốc độ khung hình | Bitrate |
| --- | --- | --- | --- |
| 4G yếu, khoảng 3 Mbit/s tải lên | 480p | 25 | 1500 kbit/s |
| 4G hoặc 5G thường, từ 6 Mbit/s tải lên trở lên | 720p | 30 | 4000 kbit/s (mặc định) |
| Nhanh, từ 12 Mbit/s tải lên trở lên | 1080p | 30 | 8000 kbit/s |

Đây là các điểm khởi đầu tốt. Tốc độ tải lên của bạn nên gấp khoảng một rưỡi bitrate, vì kết nối không bao giờ ổn định. YouTube có danh sách [bitrate khuyến nghị](https://support.google.com/youtube/answer/2853702) riêng.

- **Gửi:** **Video + HUD** vẽ các đồng hồ đo lên video. **Chỉ HUD** gửi các đồng hồ đo mà không có hình camera. **Chỉ video** chuyển tiếp luồng của chính camera như cũ, gần như không tốn CPU.
- **HUD:** **Đầy đủ** hoặc **Tối giản** các đồng hồ đo trong luồng. Việc này không đổi màn hình của bạn.
- **Âm thanh:** gửi âm thanh của video chính, ngay cả khi loa của bạn đang tắt. Bạn có thể bật tắt khi đang phát trực tiếp.

Các cài đặt khác bị khóa khi đang phát trực tiếp. Dừng luồng để đổi chúng.

## Khi không hoạt động

| Thông báo | Cách xử lý |
| --- | --- |
| **Đang chờ video** | Video chính chưa phát. Bật video trong [Video › Nguồn](https://docs.uavmatrix.com/vi/mavcraft/settings/video/#source). |
| **Máy chủ từ chối luồng. Hãy kiểm tra khóa luồng** | Sao chép lại khóa. Đảm bảo đó là khóa của kênh này và khóa chưa bị đặt lại. |
| **Máy chủ liên tục đóng kết nối** | Khóa sai, hoặc kênh chưa bật phát trực tiếp. |
| **Không tìm thấy tên máy chủ** hoặc **Không kết nối được tới máy chủ** | Kiểm tra địa chỉ máy chủ và kết nối internet của máy tính này. Một số mạng công ty chặn cổng 1935 (RTMP). Thử địa chỉ `rtmps://`. |
| **Kết nối internet không theo kịp** | Giảm **Bitrate**, rồi giảm **Kích thước**. |
| **Máy tính này không xử lý luồng đủ nhanh** | Giảm **Kích thước** hoặc **Tốc độ khung hình**, hoặc dùng **Chỉ video**. |
| **Máy thu không phản hồi** (SRT) | Kiểm tra địa chỉ, và kiểm tra máy thu đang chạy và lắng nghe trên cổng UDP đó. |
| **Sai cụm mật khẩu, hoặc chỉ một bên dùng cụm mật khẩu** (SRT) | Gõ cùng một cụm mật khẩu ở cả hai bên, hoặc để trống ở cả hai bên. |
| **Đang kết nối lại** | Kết nối đã bị mất. MavCraft tự động thử lại. |

Khi bạn phát [bản demo](https://docs.uavmatrix.com/vi/mavcraft/connections/#demo), HUD có đóng dấu **DEMO**, để không ai nhầm đó là chuyến bay thật.

Để gửi hình tới một chương trình trong mạng của bạn, xem [Đầu ra HUD](https://docs.uavmatrix.com/vi/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/vi/mavcraft/settings/go-live/
