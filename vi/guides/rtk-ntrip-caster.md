# GPS RTK qua 4G với máy chủ NTRIP

> Truyền hiệu chỉnh RTCM3 từ máy chủ NTRIP qua LTE tới bộ điều khiển bay bằng UAVcast-Pro để đạt RTK Fixed, không cần trạm gốc tại chỗ.

UAVcast-Pro có thể lấy hiệu chỉnh RTCM3 từ máy chủ NTRIP qua chính kết nối internet của drone, rồi chuyển cho bộ điều khiển bay. Bạn đạt được định vị RTK Float hoặc RTK Fixed mà không cần mang theo trạm gốc hay bộ radio riêng. Mọi máy chủ NTRIP v1 hoặc v2 chuẩn đều hoạt động.

```text
Máy chủ NTRIP ──RTCM3 qua TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► bộ điều khiển bay ──► GPS RTK
      ▲                                    │
      └──────────── vị trí GGA (VRS) ──────┘
```

**Bạn cần:**

- Một GPS hỗ trợ RTK trên bộ điều khiển bay, như module u-blox F9P, Here3+ hoặc Septentrio Mosaic. Các module định vị M8N/M10 thông thường không làm được RTK.
- UAVcast-Pro với bộ điều khiển bay ở trạng thái **Đã kết nối** và có internet trên drone.
- Một tài khoản máy chủ: mạng CORS quốc gia, dịch vụ thương mại (Trimble, Hexagon, Topcon …) hoặc máy chủ cộng đồng miễn phí rtk2go.com.

## 1. Nhập thông tin máy chủ

1. Mở **Bộ điều khiển bay → NTRIP / RTK**.
2. Nhập **Địa chỉ caster** và **Cổng** (thường là `2101`).
3. Chỉ bật **Dùng TLS (HTTPS)** khi nhà cung cấp yêu cầu. Máy chủ thương mại thường có yêu cầu này, còn máy chủ công cộng hiếm khi có.
4. Nhập **Tên người dùng** và **Mật khẩu**. Với rtk2go.com, dùng địa chỉ e-mail của bạn làm tên người dùng và để trống mật khẩu.
5. Nhấn **Kiểm tra kết nối**. Chờ đến khi hiện **Máy chủ đã chấp nhận thông tin đăng nhập.**

## 2. Chọn điểm gắn

1. Nhấn **Xem các điểm gắn**. UAVcast-Pro tải danh sách của máy chủ.
2. Chọn điểm gắn gần nơi bạn bay nhất. Danh sách hiện **Định dạng**, **GNSS**, **Quốc gia**, **Vị trí** và có cần vị trí hay không (**NMEA**: **Bắt buộc**).
3. Nhấn **Chọn**. Tên điểm sẽ được điền vào **Điểm gắn**.

![Thẻ máy chủ với Bật máy khách NTRIP, địa chỉ máy chủ, cổng 2101, trường điểm gắn, nút Xem các điểm gắn và Dùng TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Thẻ Máy chủ. Nút Xem các điểm gắn, cạnh trường Điểm gắn, mở danh sách các điểm gắn.*

## 3. Gửi vị trí của bạn (VRS và máy chủ theo điểm gần nhất)

Máy chủ VRS và máy chủ theo điểm gần nhất tạo hiệu chỉnh cho đúng vị trí của bạn, nên cần nhận vị trí của bạn dưới dạng câu NMEA GGA.

1. Giữ **Gửi GGA lên** bật (mặc định) với **Chu kỳ gửi (giây)** là 10.
2. Giữ **Nguồn vị trí** ở **Vị trí trực tiếp từ bộ điều khiển bay**.
3. Nhập **Vĩ độ**, **Kinh độ** và **Độ cao (m)** trong phần vị trí thủ công. UAVcast-Pro sẽ dùng vị trí này cho đến khi bộ điều khiển bay có tín hiệu GPS.

Với một trạm gốc cố định, GGA không gây hại gì, nhưng bạn có thể tắt nó.

## 4. Bắt đầu truyền

Bật **Bật máy khách NTRIP**. Trong vài giây, bảng trạng thái sẽ hiện:

1. **Trạng thái**: **Đang truyền hiệu chỉnh**, với **Phản hồi từ máy chủ** như `ICY 200 OK`.
2. **Thông điệp RTCM đã chuyển tiếp** tăng dần và **Khung RTCM gần nhất** ở *vừa xong*.
3. **Loại thông điệp gần đây** với các hệ thống vệ tinh của bạn, ví dụ 1005, 1077, 1087, 1097.
4. Huy hiệu RTK chuyển từ **Fix 3D** sang **RTK float** rồi **RTK fixed** khi ở nơi trống trải.

![Tab NTRIP / RTK với bảng trạng thái hiện Tắt và các bộ đếm bằng 0, và thẻ Chất lượng GPS hiện Chưa có fix](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Bảng trạng thái và thẻ Chất lượng GPS, chụp trước khi thiết lập máy chủ (Tắt, không có tín hiệu GPS). Khi hiệu chỉnh bắt đầu chạy, đây là các trường cần theo dõi.*

Thẻ **Chất lượng GPS** hiển thị độ chính xác mà bộ thu báo cáo và **Độ ổn định vị trí (1σ)** được đo, không phụ thuộc vào ước lượng của chính bộ thu. Bảng điều khiển hiển thị trạng thái dưới **Hiệu chỉnh RTK** và loại định vị dưới **GPS**.

## Cài đặt sẵn

```text
Địa chỉ caster   rtk2go.com
Cổng             2101
TLS              tắt
Tên người dùng   you@example.com
Mật khẩu         (để trống)
Điểm gắn         điểm gần nhất trong Xem các điểm gắn
```

```text
Địa chỉ caster   tên máy chủ của nhà cung cấp
Cổng             2101 (đôi khi 2102 hoặc 443)
TLS              theo hướng dẫn của nhà cung cấp
Tên người dùng   tài khoản của nhà cung cấp
Mật khẩu         mật khẩu của nhà cung cấp
Điểm gắn         điểm gắn VRS của nhà cung cấp
Gửi GGA lên      bật, 10 s, vị trí trực tiếp từ bộ điều khiển bay
```

## Điều cần biết

- Hiệu chỉnh đi qua cùng một kết nối MAVLink với telemetry, nên kết nối tới bộ điều khiển bay phải đang hoạt động.
- Sau khi internet bị rớt thoáng qua, hiệu chỉnh sẽ tiếp tục trong vài giây. Nếu máy chủ im lặng, UAVcast-Pro sẽ tự kết nối lại.
- Độ chính xác giảm khi càng xa trạm gốc. Hãy chọn điểm gắn gần nhất, hoặc dùng dịch vụ VRS.

## Xử lý sự cố

Kẹt ở **Đang kết nối**, phản hồi `401`, không có dữ liệu RTCM hoặc không đạt định vị RTK: [Hiệu chỉnh RTK không đến nơi](https://docs.uavmatrix.com/vi/troubleshooting/rtk-corrections-not-arriving/). Mọi cài đặt trên trang này được mô tả tại [NTRIP / RTK](https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/vi/guides/rtk-ntrip-caster/
