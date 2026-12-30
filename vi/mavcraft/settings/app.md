# Ứng dụng, Nhật ký và Trợ giúp

> Đổi chủ đề, ngôn ngữ và đơn vị của MavCraft GCS, quản lý plugin và cập nhật, tìm và phát lại nhật ký bay, và gửi chẩn đoán cho bộ phận hỗ trợ.

Các ngăn này nằm ở **thanh bên trái**. Chúng nói về chính MavCraft, không phải về một phương tiện cụ thể.

## Giao diện

![Mục Giao diện: chủ đề Tối hoặc Sáng, kích thước giao diện từ 80 đến 150, ngôn ngữ, và Màn hình bắt đầu được bật](https://docs.uavmatrix.com/vi/img/mavcraft/settings/app-appearance.webp)

- **Chủ đề:** tối, hoặc sáng cho ánh sáng ban ngày.
- **Kích thước giao diện:** làm mọi thứ lớn hơn hoặc nhỏ hơn. **Ctrl +**, **Ctrl −** và **Ctrl 0** cũng làm như vậy.
- **Ngôn ngữ:** MavCraft có 36 ngôn ngữ. Thay đổi có hiệu lực ngay.
- **Màn hình bắt đầu:** hiện trên màn hình Bay khi chưa kết nối drone nào, kèm các drone của bạn và việc bạn làm gần đây nhất.

## Đơn vị

![Mục Đơn vị: hệ Metric, Imperial và Hàng không, và lựa chọn cho khoảng cách, độ cao, tốc độ, tốc độ leo và nhiệt độ](https://docs.uavmatrix.com/vi/img/mavcraft/settings/app-units.webp)

Chọn một **Hệ thống**, hoặc tự đặt từng đơn vị. **Hàng không** dùng feet cho độ cao, knot và feet mỗi phút, và mét cho khoảng cách.

Đơn vị chỉ thay đổi những gì bạn thấy. Tham số trên phương tiện giữ nguyên đơn vị của chúng.

## Plugin

![Mục Plugin: Tắt mọi plugin, đặt ở Tắt, và nút Mở Plugin](https://docs.uavmatrix.com/vi/img/mavcraft/settings/app-plugins.webp)

**Tắt mọi plugin** dừng mọi plugin cùng lúc. Dùng nó để xem có plugin nào gây sự cố không. **Mở Plugin** hiển thị danh sách plugin bạn có thể cài. Xem [Plugin](https://docs.uavmatrix.com/vi/mavcraft/plugins/).

### Giới hạn cho plugin điều khiển bay

![Mục Giới hạn cho plugin điều khiển bay: độ cao tối đa 120 m, khoảng cách tối đa tới home 500 m, tốc độ tối đa 15 m/s, pin thấp nhất 25 %, góc nghiêng tối đa 60° và công việc dài nhất 30 phút](https://docs.uavmatrix.com/vi/img/mavcraft/settings/app-limits.webp)

Không plugin nào điều khiển bay drone được vượt quá các giới hạn này, kể cả các agent AI. Bạn cũng chọn, cho từng drone và từng plugin, plugin đó có được phép bay hay không. Xem [Điều khiển agent (MCP)](https://docs.uavmatrix.com/vi/mavcraft/plugins/agent-control/).

## Cập nhật

- **Kiểm tra cập nhật** tìm phiên bản mới khi ứng dụng khởi động và mỗi vài giờ. Không có gì được tải xuống hay cài đặt cho tới khi bạn chọn.
- **Kênh:** **Ổn định** dành cho mọi người. **Beta** nhận tính năng mới sớm hơn.
- **Kiểm tra ngay** tìm ngay lập tức.

Không bao giờ cài bản cập nhật khi có phương tiện đang arm.

## Mở tệp

MavCraft mở nhật ký telemetry (`.tlog`), nhật ký bay (`.bin`, `.ulg`) và nhiệm vụ (`.plan`, `.waypoints`) khi bạn nhấp đúp vào chúng. Để đặt làm ứng dụng mặc định:

**Windows**

Nhấp chuột phải vào một nhật ký rồi chọn **Open with › Choose another app**. Chọn MavCraft GCS và đánh dấu **Always**.

**macOS**

Chọn một nhật ký trong Finder rồi nhấn **⌘I**. Ở mục **Open with**, chọn MavCraft GCS, rồi nhấp **Change All**.

**Linux**

Nhấp chuột phải vào một nhật ký rồi chọn **Open With**. Chọn MavCraft GCS và đặt làm mặc định. Cách này cần gói `.deb` hoặc `.rpm`.

## Nhật ký

Ngăn **Nhật ký** ghi lại mọi chuyến bay và phát lại.

### Ghi nhật ký

![Mục Ghi nhật ký: nhật ký telemetry Luôn luôn, thư mục, lưu nhật ký sau mỗi chuyến bay bật, xóa nhật ký cũ Không bao giờ và lưu nhật ký CSV tắt](https://docs.uavmatrix.com/vi/img/mavcraft/settings/logs-recording.webp)

- **Nhật ký telemetry:** **Luôn luôn** ghi mọi thứ từ lúc bạn kết nối. **Chỉ khi đã arm** chỉ giữ các phiên mà phương tiện đã được arm.
- **Thư mục:** nơi lưu nhật ký. Biểu tượng thư mục sẽ mở thư mục đó.
- **Lưu nhật ký sau mỗi chuyến bay:** tạo một tệp cho mỗi chuyến bay.
- **Xóa nhật ký cũ:** xóa các nhật ký telemetry cũ hơn mức này. Nhật ký tải về từ phương tiện vẫn được giữ lại.
- **Lưu nhật ký CSV:** đồng thời ghi một tệp mà bạn có thể mở bằng bảng tính.
- **Thêm dấu trang:** đánh dấu thời điểm này trong nhật ký. Nhấn **B** khi đang bay.

### Nhật ký thao tác

![Mục Nhật ký thao tác, còn trống: lệnh, thay đổi chế độ, ghi tham số và dấu trang sẽ hiện ở đây](https://docs.uavmatrix.com/vi/img/mavcraft/settings/logs-operator.webp)

Danh sách những gì bạn đã làm: lệnh, thay đổi chế độ, tham số đã đổi và dấu trang, kèm thời gian và phản hồi của phương tiện.

### Tệp nhật ký

![Mục Nhật ký với nút Mở một nhật ký để phát lại](https://docs.uavmatrix.com/vi/img/mavcraft/settings/logs-files.webp)

Các nhật ký của bạn, mới nhất trước. **Phát lại** chạy lại chuyến bay trên bản đồ và HUD. **Xuất** lưu nhật ký dưới dạng CSV, KML cho Google Earth hoặc GPX.

## Trợ giúp

Ngăn **Trợ giúp** có số phiên bản, các liên kết và phím tắt, và giúp bạn khi có sự cố.

### Chẩn đoán

![Mục Chẩn đoán: Tải chẩn đoán, Sao chép chẩn đoán, Mở trang issue, ghi nhật ký chi tiết tắt, và nhật ký ứng dụng với nút Hiện](https://docs.uavmatrix.com/vi/img/mavcraft/settings/help-diagnostics.webp)

Nếu có gì đó không hoạt động:

1. Bật **Ghi nhật ký chi tiết**.
2. Làm cho sự cố xảy ra lại.
3. Nhấp **Tải chẩn đoán** rồi gửi tệp cho bộ phận hỗ trợ, hoặc đính kèm tệp vào một issue trên GitHub.

Khóa, token và mật khẩu được xóa khỏi tệp. Không có gì tự động được gửi đi. Chỉ đánh dấu **Đưa nhật ký bay mới nhất vào** nếu bạn muốn chia sẻ nơi bạn đã bay.

Source: https://docs.uavmatrix.com/vi/mavcraft/settings/app/
