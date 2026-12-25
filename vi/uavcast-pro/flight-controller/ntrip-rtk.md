# Hiệu chỉnh NTRIP / RTK

> Truyền hiệu chỉnh RTCM3 từ máy chủ NTRIP qua 4G/LTE tới bộ điều khiển bay để định vị RTK Fixed. Cài đặt máy chủ, điểm gắn, VRS và GGA.

UAVcast-Pro có sẵn máy khách NTRIP. Nó kết nối tới máy chủ NTRIP v1 hoặc v2 qua kết nối Internet của drone, nhận hiệu chỉnh RTCM3 rồi chuyển cho bộ điều khiển bay dưới dạng MAVLink `GPS_RTCM_DATA`, giống cách “Inject GPS” của Mission Planner làm, nhưng ngay từ drone. Bạn không cần trạm mặt đất hay trạm gốc tại chỗ. Mở mục này ở **Bộ điều khiển bay → NTRIP / RTK**.

## Trước khi bắt đầu

- Một GPS hỗ trợ RTK trên bộ điều khiển bay: bộ thu đa tần, đo pha sóng mang như u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ hoặc Septentrio Mosaic. GPS M8/M10 thông thường sẽ bỏ qua hiệu chỉnh.
- Tài khoản trên một máy chủ NTRIP: mạng CORS quốc gia, dịch vụ thương mại (Trimble, Hexagon, Topcon và các hãng khác) hoặc [RTK2go](http://rtk2go.com/). Bạn cần địa chỉ máy chủ, cổng, điểm gắn, và thường là tên người dùng và mật khẩu.
- Drone có Internet và bộ điều khiển bay đã kết nối.

## Thiết lập máy khách NTRIP

1. Vào **Bộ điều khiển bay → NTRIP / RTK**.
2. Trong mục **Máy chủ**, nhập **Địa chỉ caster** (ví dụ `ntrip.example.com`) và **Cổng** (`2101` cho hầu hết máy chủ).
3. Nhập **Tên người dùng** và **Mật khẩu** trong **Xác thực**. Chọn **Kiểm tra kết nối** để kiểm tra: *Máy chủ đã chấp nhận thông tin đăng nhập.*
4. Chọn **Xem các điểm gắn**, chọn điểm gần nhất trong danh sách rồi chọn **Chọn**. Hoặc gõ vào **Điểm gắn**.
5. Nếu điểm gắn là luồng VRS hoặc “trạm gần nhất” (cột NMEA ghi **Bắt buộc**), hãy để **Gửi GGA lên** ở trạng thái bật.
6. Bật **Bật máy khách NTRIP**.

Thẻ **Trạng thái** chuyển sang **Đang truyền hiệu chỉnh** và hiện **Tổng đã nhận**, **Lưu lượng**, **Khung RTCM gần nhất** và **Loại thông điệp gần đây**. Khi trời quang, **Fix RTK** của bộ điều khiển bay chuyển từ **Fix 3D** sang **RTK float** rồi **RTK fixed**, thường trong một hai phút.

![Tab NTRIP / RTK với trạng thái Đã tắt, các bộ đếm bằng 0 và thẻ Chất lượng GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Bộ điều khiển bay → NTRIP / RTK trước khi thiết lập máy chủ: trạng thái Đã tắt, các bộ đếm bằng 0 và không có fix GPS.*

## Tham chiếu cài đặt

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Bật máy khách NTRIP** | Tắt | Bật, tắt |  |
| **Địa chỉ caster** | trống | tên máy chủ hoặc IP | Bắt buộc. |
| **Cổng** | `2101` | 1–65535 | Một số máy chủ TLS dùng 2102 hoặc 443. |
| **Điểm gắn** | trống | tên điểm gắn của máy chủ | Bắt buộc. Dùng **Xem các điểm gắn** để đọc bảng nguồn (sourcetable) của máy chủ. |
| **Dùng TLS (HTTPS)** | Tắt | Bật, tắt | Cho máy chủ yêu cầu TLS. Đa số máy chủ công cộng dùng TCP thường. |
| **Tên người dùng** / **Mật khẩu** | trống |  | Để trống với máy chủ ẩn danh. RTK2go yêu cầu địa chỉ email thật làm tên người dùng và không cần mật khẩu. |
| **Gửi GGA lên** | Bật | Bật, tắt | Gửi vị trí của bạn dưới dạng NMEA `$GPGGA` để máy chủ VRS và máy chủ điểm gắn gần nhất tạo hiệu chỉnh cho vị trí của bạn. |
| **Chu kỳ gửi (giây)** | `10` | giây | Tần suất gửi GGA. |
| **Nguồn vị trí** | **Vị trí trực tiếp từ bộ điều khiển bay** | **Vị trí trực tiếp từ bộ điều khiển bay**, **Vị trí cố định nhập tay** |  |
| **Vĩ độ** / **Kinh độ** / **Độ cao (m)** | `0` |  | Vị trí nhập tay. Cũng được dùng làm phương án dự phòng cho đến khi bộ điều khiển bay có fix GPS. |

## Đọc thẻ chất lượng GPS

**Chất lượng GPS** hiển thị fix trực tiếp từ bộ điều khiển bay cùng một phép đo không phụ thuộc vào ước tính của chính bộ thu:

- **Loại fix** và **Vệ tinh**.
- **Độ chính xác ngang** và **Độ chính xác đứng**: ước tính của chính bộ thu.
- **Độ ổn định vị trí (1σ)**: vị trí thực sự dịch chuyển bao nhiêu khi drone đứng yên, đo trong một khoảng thời gian ngắn. Khi đang bay, nó hiện **Đang di chuyển**.
- **Hiệu chỉnh gần nhất**: thời gian kể từ khung RTCM cuối cùng được chuyển tiếp. Nếu con số này cứ tăng, nghĩa là hiệu chỉnh đã dừng.

Nếu thấy **Thu không báo trạng thái RTK**, bộ điều khiển bay chưa từng báo trạng thái RTK. Thường là GPS không hỗ trợ RTK. Hiệu chỉnh vẫn được chuyển tiếp.

## Qua kết nối di động

Hiệu chỉnh có kích thước nhỏ (thường từ 1 đến 5 kbit/s), nên dễ dàng nằm cạnh telemetry và video. Sau khi Internet bị rớt một thời gian ngắn, máy khách sẽ kết nối lại trong vài giây. Kết nối tới máy chủ bị im lặng sẽ được phát hiện trong vòng 15 giây và mở lại.

[Bảng điều khiển](https://docs.uavmatrix.com/vi/uavcast-pro/dashboard/) hiển thị trạng thái máy khách ở dòng **Hiệu chỉnh RTK**.

## Khắc phục sự cố

| Triệu chứng | Kiểm tra |
| --- | --- |
| Trạng thái **Lỗi**, **Phản hồi từ máy chủ** hiện `401` | Sai tên người dùng hoặc mật khẩu, hoặc tài khoản không được phép dùng điểm gắn này. |
| **Đã kết nối**, nhưng không có khung RTCM | Điểm gắn cần GGA. Bật **Gửi GGA lên** và đảm bảo bộ điều khiển bay có fix 3D, hoặc đặt vị trí nhập tay. |
| RTCM đã về, fix vẫn ở **Fix 3D** | GPS không hỗ trợ RTK, hoặc các hệ GNSS của điểm gắn không khớp với bộ thu. Kiểm tra cột **GNSS** trong bảng nguồn. |
| **RTK float**, không bao giờ **RTK fixed** | Trạm gốc quá xa (nên dưới 20 đến 30 km), tầm nhìn bầu trời kém hoặc đa đường dẫn. Thử một điểm gắn gần hơn. |

**Nhật ký dịch vụ NTRIP** ở cuối trang hiển thị mọi lần kết nối, kết nối lại và phản hồi từ máy chủ.

Kiểm tra thêm: [Hiệu chỉnh RTK không đến](https://docs.uavmatrix.com/vi/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/ntrip-rtk/
