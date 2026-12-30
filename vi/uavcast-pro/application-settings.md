# Cài đặt ứng dụng, nhật ký và sao lưu

> Đổi cổng web và ngôn ngữ của UAVcast-Pro, tải nhật ký để gửi hỗ trợ khi bật chế độ gỡ lỗi, và sao lưu, khôi phục hoặc đặt lại cơ sở dữ liệu cài đặt trên trang Ứng dụng.

Trang **Ứng dụng** chứa mọi thứ về chính UAVcast-Pro: giấy phép, cập nhật, cài đặt giao diện, tải nhật ký và cơ sở dữ liệu cài đặt. Chỉ quản trị viên mới thấy trang này, và đây là trang duy nhất dùng được trước khi thiết bị được cấp phép. Mở **Quản lý → Ứng dụng**.

![Trang Ứng dụng với License Manager và Update Application ở bên trái, các thẻ Settings, Logging và Database ở bên phải](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Quản lý → Ứng dụng.*

| Thẻ | Nằm ở |
| --- | --- |
| **Quản lý giấy phép** | [Cấp phép và kích hoạt](https://docs.uavmatrix.com/vi/get-started/license-activation/) |
| **Cập nhật ứng dụng** | [Cập nhật UAVcast-Pro](https://docs.uavmatrix.com/vi/get-started/updating/) |
| **Cài đặt**, **Ghi nhật ký**, **Cơ sở dữ liệu** | Trang này |

## Cài đặt

| Mục | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Xem hướng dẫn** |  |  | Khởi động lại phần hướng dẫn giao diện. |
| **Giao diện tối** | Bật | Bật, tắt | Lưu theo từng trình duyệt. Cũng có trong nút chuyển giao diện trên thanh đầu trang. |
| **Cổng máy chủ** | `80` | 1–65535 | Cổng của giao diện web. Xem bên dưới. |
| **Ngôn ngữ** | Ngôn ngữ trình duyệt, nếu không thì English | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Cũng có trong menu người dùng ở cuối thanh bên. |

### Đổi cổng giao diện web

1. Nhập cổng mới vào **Cổng máy chủ**.
2. Chọn **Gửi và khởi động lại máy chủ**. Hộp thoại hiện **URL mới**, ví dụ `http://192.168.1.50:8080`.
3. Đợi vài giây rồi mở URL mới.

Dấu trang và liên kết tới địa chỉ cũ sẽ không còn hoạt động. Khi cổng đã đổi, giao diện hiện cảnh báo *Cổng máy chủ đã được đổi khỏi cổng mặc định 80.* Từ UAVcast-Pro 6.5.3, cổng được giữ lại khi bạn cập nhật; các phiên bản cũ hơn sẽ đặt lại về 80.

## Ghi nhật ký

UAVcast-Pro ghi nhật ký riêng cho từng dịch vụ. Khi có sự cố, hãy tải nhật ký về và gửi cho bộ phận hỗ trợ.

1. Bật **Chế độ gỡ lỗi** để xem chi tiết hơn. Tái hiện lại sự cố.
2. Trong **Chọn nhật ký cần tải**, giữ **Tất cả nhật ký** hoặc chọn một dịch vụ.
3. Trong **Chọn khoảng thời gian**, chọn khoảng bao quát sự cố (từ **10 phút qua** đến **Toàn bộ thời gian**).
4. Chọn **Tải xuống**. Bạn sẽ nhận được một tệp zip.
5. Gửi tệp qua email tới [support@uavmatrix.com](mailto:support@uavmatrix.com), kèm mô tả ngắn về sự việc xảy ra. Sau đó tắt lại **Chế độ gỡ lỗi**.

Tệp tải về có kèm một bản chụp `diagnostics.txt` (cài đặt, cổng serial, sự kiện nguồn và USB) giúp bộ phận hỗ trợ xử lý nhanh hơn.

| Nhật ký | Phạm vi |
| --- | --- |
| **Trình quản lý Mavlink**, **Trình phát Mavlink** | Kết nối bộ điều khiển bay, định tuyến tới trạm mặt đất |
| **Máy chủ camera**, **Bộ dò camera** | Đường xử lý video, phát hiện camera |
| **Trình quản lý modem**, **Bộ dò modem** | Kết nối modem, các lần thử APN |
| **Trình quản lý VPN** | ZeroTier và Tailscale |
| **Máy khách NTRIP** | Hiệu chỉnh RTK |
| **Trình quản lý DNS** | Cập nhật DNS động |
| **Quản lý giấy phép** | Kích hoạt và kiểm tra giấy phép mỗi 4 giờ |
| **Trình cập nhật ứng dụng**, **Trình cài đặt ứng dụng** | Cập nhật và cài đặt |
| **Máy chủ API nội bộ** | API nội bộ |

**Xóa tất cả nhật ký** xóa toàn bộ tệp nhật ký. Thao tác này không thể hoàn tác, vì vậy hãy làm trước khi tái hiện sự cố nếu bạn muốn có nhật ký sạch. Trên drone, nhật ký nằm trong `/opt/uavcast-pro/logs`.

Mỗi trang cũng có khung **Nhật ký thao tác** hiển thị nhật ký trực tiếp của dịch vụ tương ứng với trang đó.

## Cơ sở dữ liệu

Mọi cài đặt (trạm mặt đất, bộ điều khiển bay, camera, modem, VPN, NTRIP, người dùng, bảng điều khiển, injector, dữ liệu giấy phép) đều nằm trong một cơ sở dữ liệu SQLite duy nhất, `/opt/uavcast-pro/uavcast.db`.

| Thao tác | Tác dụng |
| --- | --- |
| **Sao lưu cơ sở dữ liệu** | Tải cơ sở dữ liệu về dưới dạng `uavcast_backup.db`. |
| **Khôi phục cơ sở dữ liệu** | Tải lên một bản sao lưu `.db` và thay thế cài đặt hiện tại, kể cả người dùng. |
| **Đặt lại cơ sở dữ liệu** | Đặt lại về mặc định các cài đặt trạm mặt đất, bộ điều khiển bay, camera, VPN và DNS động. Người dùng, giấy phép, modem, NTRIP, cài đặt ghi hình, bảng điều khiển, injector và ghép nối với Fleet Manager được giữ lại. Không thể hoàn tác. |

Dùng bản sao lưu để giữ một cấu hình đã biết là tốt trước khi thay đổi, hoặc để thiết lập drone thứ hai theo đúng cách đó. Sau khi khôi phục, hãy khởi động lại để mọi dịch vụ chạy với cài đặt đã khôi phục.

> **Khôi phục trên phần cứng khác**
>
> Dữ liệu giấy phép trong cơ sở dữ liệu gắn với thiết bị mà nó được lấy ra. Sau khi khôi phục bản sao lưu lên một Pi hoặc thẻ SD khác, hãy kích hoạt giấy phép trên thiết bị mới. Việc khôi phục cũng đưa người dùng và mật khẩu từ bản sao lưu sang.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/application-settings/
