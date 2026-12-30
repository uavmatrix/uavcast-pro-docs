# Ghi lại chuyến bay và xem lại

> Tự động ghi video camera và telemetry trên drone khi arm, lưu vào USB hoặc SSD, rồi phát lại video, bản đồ và dữ liệu bay trên cùng một dòng thời gian.

Từ v6.5.1, UAVcast-Pro ghi ngay trên drone: video camera cùng nhật ký telemetry, bằng một cú nhấn trên bản đồ bay hoặc tự động mỗi lần arm. Việc ghi dùng lại luồng đã được mã hóa, nên không tốn thêm CPU và không bao giờ làm gián đoạn video trực tiếp gửi về trạm mặt đất. Sau đó, trình phát xem lại chuyến bay hiển thị video, đường bay trên bản đồ, góc nhìn buồng lái và dữ liệu bay trên cùng một dòng thời gian.

## 1. Chọn nơi lưu bản ghi

1. Cắm ổ USB hoặc SSD nếu bạn muốn ghi vào đó. Bản ghi đầy bộ nhớ rất nhanh, và SSD USB bền hơn thẻ SD.
2. Mở **Camera → Bản ghi** rồi tab **Cài đặt**.
3. Trong **Vị trí lưu trữ**, chọn ổ đĩa, hoặc **Bộ nhớ trong**. Nhấn **Tìm lại ổ đĩa** nếu ổ được cắm sau khi trang đã mở. **Hoặc thư mục khác** cho phép bạn nhập đường dẫn và xác nhận bằng **Dùng thư mục này**.
4. Đặt **Giữ trống** (mặc định 2 GB). Việc ghi không bao giờ làm đầy đĩa vượt quá mức này.

![Tab Cài đặt của Bản ghi với vị trí lưu trữ, giữ trống, xóa bản ghi cũ nhất, xóa bản ghi cũ hơn và tự động ghi khi arm](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Camera → Bản ghi → Cài đặt, với Bộ nhớ trong được chọn và Tự động ghi khi arm đang bật.*

## 2. Chọn thời điểm ghi

| Cài đặt | Mặc định | Tác dụng |
| --- | --- | --- |
| **Tự động ghi khi arm** | Bật | Bắt đầu khi động cơ arm và dừng khi disarm. Nếu kết nối bị rớt trong chuyến bay, việc ghi vẫn tiếp tục. |
| **Ghi camera 1** / **Ghi camera 2** | Bật | Camera 2 chỉ ghi khi bật luồng kép. |
| **Xóa bản ghi cũ nhất khi sắp hết dung lượng** | Bật | Hoạt động như camera hành trình: việc ghi không bao giờ dừng vì thiếu chỗ. Khi tắt, việc ghi sẽ dừng thay vì vậy. |
| **Xóa bản ghi cũ hơn** | 0 ngày | 0 giữ bản ghi cho đến khi cần dung lượng. |
| **Độ dài tệp** | 1 phút | Bản ghi được lưu thành từng đoạn 1–30 phút. Đoạn ngắn hơn sẽ ít mất dữ liệu hơn khi mất điện. |
| **Ghi telemetry** | **Khi đã arm** | **Luôn khi đang kết nối** cũng ghi khi ở dưới đất, bắt đầu một tệp mới mỗi lần arm, disarm và mỗi giờ. **Tắt** chỉ ghi video. |

## 3. Ghi bằng tay

Trên **Bản đồ bay**, các nút **Ghi hình** bật và tắt từng camera (**Ghi camera 1**, **Dừng ghi camera 1**) và nhật ký telemetry. Người dùng chỉ đọc có thể xem nhưng không thể bắt đầu ghi.

## 4. Tìm một chuyến bay

Mở **Camera → Bản ghi → Thư viện**. Mỗi chuyến bay được liệt kê cùng video, ảnh thu nhỏ và telemetry. Bản ghi đang diễn ra hiện huy hiệu **REC**.

![Thư viện bản ghi với thanh dung lượng và hai chuyến bay đã ghi, mỗi chuyến có huy hiệu CAM 1 và Telemetry cùng nút Phát](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Camera → Bản ghi → Thư viện với hai chuyến bay đã ghi, mỗi chuyến có video camera và telemetry.*

Từ thư viện, bạn có thể:

- **Phát** một chuyến bay trong trình phát xem lại chuyến bay,
- **Tải xuống** các đoạn video dạng MP4,
- **Xóa** một bản ghi: **Chỉ xóa video**, hoặc **Xóa video và telemetry**.

## 5. Xem lại chuyến bay

Trình phát xem lại chuyến bay phát video cạnh đường bay trên bản đồ, góc nhìn buồng lái và dữ liệu bay (**Độ cao**, **Tốc độ**, **Pin**, **Vệ tinh**, **Chế độ**) trên cùng một dòng thời gian.

![Trình phát xem lại chuyến bay với khung video, bản đồ, góc nhìn buồng lái và dòng thời gian có nút điều khiển phát](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Trình phát xem lại chuyến bay: video, bản đồ và góc nhìn buồng lái nằm trên cùng một dòng thời gian.*

- Dòng thời gian đánh dấu các thời điểm arm, disarm và đổi chế độ bay, để bạn nhảy tới đúng khoảnh khắc cần xem.
- Dùng **Lùi 10 giây** và **Tua tới 10 giây**, và **Tốc độ phát** từ 0,5× đến 4×.
- Với hai camera, **Đổi bố cục video** chuyển giữa **Hình trong hình** và **Song song**; **Hiện camera này lớn** đổi vị trí hai camera.
- Nếu bản ghi không có telemetry, trình phát sẽ báo *Không có nhật ký telemetry cho bản ghi này. Telemetry được ghi khi drone đang arm.*

## Điều cần biết

- Bản ghi được lưu trên drone. Hãy tải về những gì bạn cần giữ trước khi **Xóa bản ghi cũ nhất khi sắp hết dung lượng** xóa chúng.
- Thẻ **Bộ nhớ** trên bảng điều khiển và phần tóm tắt **Bộ nhớ ghi hình** hiển thị dung lượng trống.
- Việc ghi vẫn tiếp tục khi **Bật xem trước trực tiếp?** được tắt.
- Nếu dịch vụ ghi hình ngừng phản hồi, trang sẽ báo *Dịch vụ ghi hình không phản hồi.* Hãy khởi động lại dịch vụ camera từ **Camera → Cài đặt camera** và [thu thập nhật ký](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) nếu lỗi này xảy ra lại.

Source: https://docs.uavmatrix.com/vi/guides/recording-flight-review/
