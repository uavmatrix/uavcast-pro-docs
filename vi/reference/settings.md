# Tham chiếu cài đặt

> Mọi cài đặt UAVcast-Pro trên một trang, với nhãn chính xác, giá trị mặc định và phạm vi: bộ điều khiển bay, NTRIP, trạm mặt đất, camera, ghi hình, modem, VPN.

Mọi cài đặt trong giao diện web UAVcast-Pro, nhóm theo trang, với nhãn đúng như ứng dụng hiển thị và giá trị mặc định khi cài mới. Các trang có thay đổi cài đặt sẽ áp dụng ngay, trừ khi có ghi chú khác. Các trang chức năng giải thích sâu từng khu vực; trang này dành để tra cứu.

## Bộ điều khiển bay → Kết nối

| Cài đặt | Mặc định | Giá trị và ghi chú |
| --- | --- | --- |
| **Kết nối đã bật** | Bật | Bật hoặc tắt kết nối bộ điều khiển bay. |
| **Loại kết nối** | **USB** | **USB** (cổng USB riêng của bộ điều khiển bay) hoặc **UART / Serial** (cổng TELEM qua chân GPIO hoặc cáp USB-serial). |
| **Cổng** | **Tự động** | Tự động tìm bộ điều khiển bay và theo dõi nó nếu số thiết bị thay đổi. **Đường dẫn tùy chỉnh…** nhận một thiết bị như `/dev/ttyAMA0`. |
| **Tốc độ baud** | **Tự động** | Phải khớp với `SERIALx_BAUD` trên bộ điều khiển bay. Chế độ Tự động thử 57600, 115200, 921600, 1500000, 460800, 230400 và 500000. Không dùng cho USB. |

Nút: **Tự động dò** (quét mọi cổng và tốc độ rồi lưu kết quả), **Kết nối**, **Khởi động lại kết nối**, **Dừng**. Thay đổi có hiệu lực ngay, không cần khởi động lại.

## Bộ điều khiển bay → NTRIP / RTK

| Cài đặt | Mặc định | Giá trị và ghi chú |
| --- | --- | --- |
| **Bật máy khách NTRIP** | Tắt |  |
| **Địa chỉ caster** | trống | Tên máy chủ của NTRIP caster. |
| **Cổng** | `2101` | Một số caster dùng TLS có cổng 2102 hoặc 443. |
| **Điểm gắn (mountpoint)** | trống | Chọn bằng **Xem các điểm gắn**. |
| **Dùng TLS (HTTPS)** | Tắt | Dành cho caster yêu cầu TLS. |
| **Tên người dùng** / **Mật khẩu** | trống | rtk2go.com: dùng địa chỉ email làm tên người dùng, không cần mật khẩu. |
| **Gửi GGA lên** | Bật | Cần cho VRS và các caster chọn điểm gắn gần nhất. |
| **Chu kỳ gửi (giây)** | `10` |  |
| **Nguồn vị trí** | **Vị trí trực tiếp từ bộ điều khiển bay** | Hoặc **Vị trí cố định nhập tay** (**Vĩ độ**, **Kinh độ**, **Độ cao (m)**), cũng được dùng làm phương án dự phòng trước lần định vị GPS đầu tiên. |

## Bộ điều khiển bay → Injector

| Cài đặt | Mặc định | Giá trị và ghi chú |
| --- | --- | --- |
| **Loại đầu vào** | (trống) | **HTTP**, **UDP** hoặc **Serial**. Không thể đổi sau khi tạo. |
| **MAVLink sysid** | `1` | Giống bộ điều khiển bay. |
| **MAVLink compid** | `194` | Payload của người dùng. |
| **Tiền tố tên** | trống | Tối đa 8 ký tự ASCII, thêm vào đầu tên mọi tín hiệu. |
| **Giới hạn tốc độ (Hz mỗi tín hiệu)** | (trống) | Số mẫu tối đa mỗi giây cho mỗi tên tín hiệu. |
| **Giao thức** (UDP, Serial) | (trống) | **Key=Value (theo dòng)** hoặc **JSON** (`{name, value}`). |
| **Cổng** / **Địa chỉ lắng nghe** (UDP) | (trống) | Chọn một cổng chưa dùng, ví dụ 14600. `0.0.0.0` = mọi giao diện, `127.0.0.1` = chỉ cục bộ. |
| **Đường dẫn thiết bị** / **Tốc độ baud** (Serial) | (trống) | Ví dụ `/dev/ttyUSB0`; tốc độ baud phải khớp với thiết bị gửi. |

## Trạm mặt đất

Một thẻ cho mỗi đích.

| Cài đặt | Mặc định trên đích mới | Giá trị và ghi chú |
| --- | --- | --- |
| **Tên** | trống | Tối đa 50 ký tự. |
| **IP hoặc máy chủ đích** | trống | Một địa chỉ IPv4. Cần có trước khi bật video hoặc telemetry. |
| **Cổng telemetry** | `14550` | 1–65535. |
| **Cổng video** | `5600` | 1–65535. |
| **Cổng video (Camera 2)** | trống (= Cổng video + 1) | Chỉ hiện khi bật **Luồng kép**. |
| **Bật điểm cuối** | Bật | Tắt sẽ dừng mọi thứ gửi tới đích này: telemetry, video và âm thanh. |
| **Bật video** | **Tắt** |  |
| **Bật telemetry** | **Tắt** |  |
| **Chỉ đọc** | Tắt | Trạm mặt đất nhận telemetry nhưng không thể thay đổi gì trên phương tiện. Áp dụng từ UAVcast-Pro 6.5.3; ở các phiên bản cũ hơn, Chỉ đọc không chặn việc ghi tham số. |

## Camera → Cài đặt camera

| Cài đặt | Mặc định | Giá trị và ghi chú |
| --- | --- | --- |
| **Bật camera?** | Có |  |
| **Chọn camera** | Camera Raspberry Pi | Các camera CSI và USB đã được nhận diện. |
| **Độ phân giải** | 640×480 | Chỉ đưa ra các kích thước mà camera hỗ trợ. |
| **Chọn FPS** | **Tự động** | Camera tự thỏa thuận. |
| **Tốc độ bit:** | `0` (tự động) | 0–10000 kbps. |
| **Tốc độ phục hồi luồng** | **Tự động** | Khoảng cách khung hình khóa. Tự động = một khung hình khóa mỗi giây. Mức nhanh hơn phục hồi sớm hơn khi mất gói tin nhưng dùng nhiều băng thông hơn. |
| **Xoay:** / **Cài đặt lật** | 0°, không lật | **Lật ngang**, **Lật dọc**. |
| **Bật xem trước trực tiếp?** | Có | Xem trước trên trang này và trong Bản đồ bay. |
| **Pipeline tùy chỉnh** | pipeline thử nghiệm | Ghi đè các đích của Trạm mặt đất. Bỏ tiền tố `gst-launch-1.0`. |
| **Bật đổi camera qua kênh RC** | Tắt |  |
| **Kênh RC** | 7 | PWM nhỏ hơn 1500 = Camera 1, PWM lớn hơn 1500 = Camera 2. |
| **Khớp độ phân giải Camera 1** | Tắt | Camera 2 thu hình ở độ phân giải của camera 1. |
| **Luồng kép** | Tắt | Phát cả hai camera cùng lúc. |
| **Âm thanh** | Tắt | Âm thanh từ micro trong phần xem trước. |
| **Thiết bị âm thanh** | **Tự động (micro của camera nếu có)** | Hoặc một thiết bị thu âm, hoặc **Âm kiểm tra (không cần micro)**. |
| **Định dạng** (âm thanh) | **Opus** | Hoặc [AAC](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/#aac), dành cho máy chủ phát luồng và trình phát không hỗ trợ Opus. Cần v6.6.5 trở lên. |
| **Tốc độ bit** (âm thanh) | 64 kbps |  |
| **Gửi âm thanh tới các trạm mặt đất** | Tắt | RTP (Opus hoặc AAC) tới từng đích video trên Cổng video + 2. |

## Camera → Bản ghi hình → Cài đặt

| Cài đặt | Mặc định | Giá trị và ghi chú |
| --- | --- | --- |
| **Vị trí lưu trữ** | **Bộ nhớ trong** | Ổ USB hoặc SSD, hoặc **Hoặc thư mục khác**. |
| **Giữ trống** | 2 GB | 0.5–1000 GB. |
| **Xóa bản ghi cũ nhất khi sắp hết dung lượng** | Bật | Tắt = ghi hình dừng khi đĩa đầy. |
| **Xóa bản ghi cũ hơn** | 0 ngày | 0 nghĩa là giữ lại cho đến khi cần dung lượng. |
| **Tự động ghi khi arm** | Bật |  |
| **Ghi camera 1** / **Ghi camera 2** | Bật / Bật | Camera 2 chỉ có khi bật luồng kép. |
| **Độ dài tệp** | 1 phút | 1–30 phút mỗi tệp. |
| **Ghi telemetry** | **Khi đã arm** | **Luôn khi đang kết nối** hoặc **Tắt**. |

## Modem

| Cài đặt | Mặc định | Giá trị và ghi chú |
| --- | --- | --- |
| **Bật modem di động?** | Có |  |
| **Loại modem** | **Truyền thống (PPP)** | Hoặc **HiLink**. |
| **Tên điểm truy cập APN (tùy chọn)** | trống (**Tự động**) | Để trống để tự động nhận diện. |
| **Tên người dùng (tùy chọn)** / **Mật khẩu (tùy chọn)** | trống | Đa số nhà mạng không cần cả hai. |
| **Mã PIN (tùy chọn)** | trống | Mã PIN SIM, trừ khi đã tắt mã PIN. |

## Mạng riêng ảo (VPN)

| Cài đặt | Mặc định | Giá trị và ghi chú |
| --- | --- | --- |
| **Bật VPN** | Không |  |
| **Dịch vụ** | **ZeroTier** | **ZeroTier** hoặc **Tailscale**. |
| **Network ID** (ZeroTier) | trống | Lấy từ bộ điều khiển ZeroTier của bạn. |
| **Khóa xác thực** / **Tên máy chủ (tùy chọn)** (Tailscale) | trống | Hoặc đăng nhập bằng **Đăng nhập web**, hoặc tab **Fleet Manager** sau khi ghép nối. |

## DNS động

| Cài đặt | Mặc định | Giá trị và ghi chú |
| --- | --- | --- |
| **Bật DNS động?** | Không |  |
| **Hệ thống DNS** | `noip` | `generic` (kèm **URL DNS**), `noip`, `dyndns`, `duck`. |
| Tên người dùng, **Mật khẩu**, **Bí danh** | trống | Lấy từ nhà cung cấp DNS của bạn. |

## Mạng

| Cài đặt | Mặc định | Giá trị và ghi chú |
| --- | --- | --- |
| **Ưu tiên mạng** | định tuyến hệ thống | **Ưu tiên WiFi (chế độ trong nhà)**, **Ưu tiên modem (chế độ ngoài trời)** hoặc **Tự động (mặc định hệ thống)**. |

## Quản lý đội bay

| Cài đặt | Mặc định | Giá trị và ghi chú |
| --- | --- | --- |
| **Tên thiết bị** | trống | Hiển thị trong Fleet Manager. Nếu không có, sẽ dùng tên máy chủ. |

## Người dùng

| Cài đặt | Giá trị và ghi chú |
| --- | --- |
| **Vai trò** | **Quản trị viên - Toàn quyền truy cập** hoặc **Chỉ đọc - Chỉ xem**. Người dùng đầu tiên phải là quản trị viên. |

## Ứng dụng

| Cài đặt | Mặc định | Giá trị và ghi chú |
| --- | --- | --- |
| **Cổng máy chủ** | `80` | 80 trở lên. **Gửi và khởi động lại máy chủ** áp dụng cài đặt; địa chỉ trở thành `http://<device>:<port>/`. |
| **Ngôn ngữ** | Ngôn ngữ của trình duyệt | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Giao diện tối** |  |  |
| **Ghi nhật ký**: danh sách nhật ký / khoảng thời gian | **Tất cả nhật ký** / **2 giờ qua** | Xem [Thu thập nhật ký](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/). |

**Cơ sở dữ liệu** có **Sao lưu cơ sở dữ liệu**, **Khôi phục cơ sở dữ liệu** (tệp `.db`) và **Đặt lại cơ sở dữ liệu**, mục này xóa mọi cài đặt.

Source: https://docs.uavmatrix.com/vi/reference/settings/
