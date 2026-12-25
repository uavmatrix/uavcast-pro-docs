# Hiệu chỉnh RTK NTRIP không đến nơi

> NTRIP kẹt ở Đang kết nối, không có RTCM được chuyển tiếp hoặc không đạt RTK fixed? Kiểm tra host caster, cổng, mountpoint, thông tin đăng nhập, GGA upstream và bộ thu GPS.

Trong **Bộ điều khiển bay → NTRIP / RTK**, trạng thái không đạt **Đang truyền hiệu chỉnh**, **Thông điệp RTCM đã chuyển tiếp** vẫn bằng không, hoặc hiệu chỉnh đã chạy nhưng bộ điều khiển bay không bao giờ vượt qua **Fix 3D** hoặc **RTK float**.

Chuỗi này có bốn mắt xích: internet → caster → UAVcast-Pro → bộ điều khiển bay → bộ thu GPS. Hãy tìm mắt xích đầu tiên bị hỏng.

![Tab NTRIP / RTK với bảng trạng thái, các bộ đếm và dòng phản hồi caster, cùng thẻ chất lượng GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Bộ điều khiển bay → NTRIP / RTK trên thiết bị chưa cấu hình caster: trạng thái Đã tắt, bộ đếm bằng không và Phản hồi caster trống. Trạng thái khỏe mạnh là Đang truyền hiệu chỉnh, phản hồi caster 200 và bộ đếm tăng dần.*

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| Trạng thái Đang kết nối hoặc Lỗi, không có phản hồi từ caster | Sai host hoặc cổng, lệch TLS, hoặc không có internet | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Phản hồi caster 401 Unauthorized | Sai tên người dùng, mật khẩu hoặc mountpoint | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Log báo caster trả về sourcetable | Tên mountpoint sai | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Đã kết nối, nhưng không có dữ liệu RTCM và tự kết nối lại vài giây một lần | Caster cần vị trí GGA trước | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM đã chuyển tiếp, fix dừng ở Fix 3D | Kết nối bộ điều khiển bay bị đứt, hoặc bộ thu không hỗ trợ RTK | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, không bao giờ RTK fixed | Tầm nhìn bầu trời, khoảng cách tới trạm gốc, hoặc thời gian | [Kiểm tra 5](https://docs.uavmatrix.com/vi/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Kiểm tra 1: Kết nối tới caster

1. Kiểm tra **Địa chỉ caster** và **Cổng**. Hầu hết caster công cộng dùng TCP thường trên cổng `2101`.
2. **Dùng TLS (HTTPS)** phải khớp với caster. Các caster thương mại (Trimble, Hexagon, Topcon và những hãng khác) thường cần TLS, thường vẫn dùng cổng 2101, đôi khi là 2102 hoặc 443. Caster công cộng thường không dùng TLS.
3. Đảm bảo drone có internet. **Bảng điều khiển → Di động** phải đã kết nối. Nếu chưa, xem [Modem không có internet](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/).
4. Một số gói di động chặn các cổng đi ra lạ. Nếu caster có cổng 443, hãy thử cổng đó.

## Kiểm tra 2: Thông tin đăng nhập và mountpoint

1. Nhấn **Kiểm tra kết nối**. **Máy chủ đã chấp nhận thông tin đăng nhập.** nghĩa là tên người dùng và mật khẩu đúng.
2. Với rtk2go.com, dùng một địa chỉ e-mail thật làm **Tên người dùng** và để trống **Mật khẩu**.
3. Nhấn **Xem các điểm gắn** và chọn một mountpoint trong danh sách thay vì tự gõ tên. Ưu tiên mountpoint gần nơi bạn bay.

Nếu caster trả về sourcetable thay vì dữ liệu, log NTRIP ghi *caster returned sourcetable — check mountpoint*. Tên mountpoint sai hoặc không còn tồn tại.

## Kiểm tra 3: Gửi GGA lên

Caster VRS và caster chọn điểm gần nhất chỉ gửi hiệu chỉnh sau khi biết bạn đang ở đâu. Cột **NMEA** trong trình xem mountpoint ghi **Bắt buộc** với các mountpoint đó.

1. Bật **Gửi GGA lên** (mặc định đã bật). **Chu kỳ gửi (giây)** mặc định là 10.
2. **Nguồn vị trí**: **Vị trí trực tiếp từ bộ điều khiển bay** là đúng khi bay. Cho tới khi bộ điều khiển bay báo có GPS fix, UAVcast-Pro dùng **Vị trí cố định nhập tay**, nên khi thử trên bàn, hãy nhập vĩ độ và kinh độ gần bạn.
3. Theo dõi **GGA gửi gần nhất** cập nhật.

UAVcast-Pro tự kết nối lại khi caster im lặng, và log ghi *no data from caster for …s — reconnecting*. Sau khi internet rớt ngắn, hiệu chỉnh tiếp tục trong vài giây.

## Kiểm tra 4: Từ UAVcast-Pro tới bộ thu

Hiệu chỉnh tới GPS qua kết nối bộ điều khiển bay, dưới dạng MAVLink `GPS_RTCM_DATA`.

1. Bộ điều khiển bay phải **Đã kết nối** ở **Bộ điều khiển bay → Kết nối**. Nếu không, xem [Không có heartbeat MAVLink](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/).
2. Xem thẻ **Chất lượng GPS**. **Thu không báo trạng thái RTK** nghĩa là bộ điều khiển bay chưa từng báo trạng thái RTK. GPS đang kết nối thường không hỗ trợ RTK: RTK cần bộ thu carrier-phase như u-blox F9P, Here3+ hoặc Septentrio Mosaic. Một module định vị chuẩn M8N hoặc M10 không làm được RTK.
3. **Loại thông điệp gần đây** nên có các chòm vệ tinh mà bộ thu của bạn dùng (ví dụ 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) và một thông điệp vị trí trạm gốc (1005 hoặc 1006).

## Kiểm tra 5: Float nhưng không bao giờ Fixed

- Cho ăng-ten có tầm nhìn bầu trời thoáng. Cây, tòa nhà và chính thiết bị điện tử của drone gây đa đường và nhiễu.
- Hãy đợi. Khởi động nguội có thể mất một đến hai phút, ngay cả trong điều kiện tốt.
- Chọn trạm gốc gần hơn. Độ chính xác và khả năng đạt fix giảm khi khoảng cách tới trạm gốc tăng.
- **Hiệu chỉnh gần nhất** trong **Chất lượng GPS** phải giữ ở mức vài giây. Nếu nó tăng lên, hiệu chỉnh đang bị mất trên đường truyền.

## Vẫn không hoạt động?

[Tải log về](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) với **Máy khách NTRIP** được chọn, rồi gửi cùng nhà cung cấp caster và model GPS của bạn tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Hướng dẫn thiết lập đầy đủ có trong [Thiết lập RTK với caster NTRIP](https://docs.uavmatrix.com/vi/guides/rtk-ntrip-caster/).

Xem thêm: [Cài đặt NTRIP / RTK](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/rtk-corrections-not-arriving/
