# Tiện ích

> Thêm tiện ích vào chế độ xem Bay của MavCraft GCS, dùng Giá trị nhanh, đổi giao diện tiện ích và tạo bảng điều khiển với các nút hành động của riêng bạn.

Tiện ích là các thiết bị hiển thị bạn đặt trên chế độ xem Bay: một đồng hồ, một số, một thanh, một đồ thị, một nhóm Giá trị nhanh, hoặc một bảng điều khiển với các nút của riêng bạn. Bạn có thể di chuyển, đổi kích thước, khóa và tách riêng bất kỳ tiện ích nào ra cửa sổ riêng.

## Thêm tiện ích

![Menu Tiện ích: các bảng có sẵn như Bảng điều khiển và Pin, Bảng đã lưu và Bảng điều khiển, danh sách Gợi ý các giá trị kèm loại, và biểu mẫu Tùy chỉnh với các loại Đồng hồ, Số, Thanh và Đồ thị](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Nhấn **+ Tiện ích** ở góc trên bên phải của chế độ xem Bay.

2. Chọn trong menu:

   - **Bảng điều khiển**, **Điều khiển bay**, **Điều khiển tải trọng**, **Tiệm cận** và **Pin** là các bảng có sẵn.
   - **Bảng đã lưu** và **Bảng điều khiển** chứa các bảng bạn đã lưu trước đó.
   - **Gợi ý** liệt kê các giá trị thường dùng, như Tốc độ không khí, Tốc độ mặt đất, Độ cao, Tốc độ leo và Điện áp pin. Chọn một giá trị để thêm.
   - **Tùy chỉnh** thêm bất kỳ giá trị nào. Tìm kiếm, ví dụ `servo3` hoặc `ekf vel`, rồi chọn loại: **Đồng hồ**, **Số**, **Thanh** hoặc **Đồ thị**, và chọn **Thêm tiện ích**.

Nhấp chuột phải vào một tiện ích để mở menu:

- **Sửa…** đổi những gì tiện ích hiển thị, dải giá trị và mức cảnh báo.
- **Kiểu** và **Giao diện…** đổi cách tiện ích trông (xem bên dưới).
- **Nhân bản**, **Khóa vị trí**, **Mở trong cửa sổ riêng** và **Xóa**.

Kéo tiện ích để di chuyển. Tiện ích đã khóa không thể di chuyển cho tới khi bạn mở khóa.

## Giá trị nhanh

**Giá trị nhanh** là một danh sách nhỏ các giá trị, mỗi giá trị một dòng, do bạn tự chọn. Dùng nó để theo dõi vài con số bạn quan tâm nhất.

- Thêm giá trị bằng **Thêm giá trị…**, hoặc đánh dấu sao một giá trị trong ngăn **Trạng thái**. Giá trị được đánh dấu sao trong Trạng thái sẽ hiện ở đây.
- Xóa một giá trị bằng **Xóa giá trị**, và xóa cả tiện ích bằng **Xóa tiện ích**.
- Tiện ích trống sẽ hiện *Thêm một giá trị, hoặc đánh dấu sao một giá trị trong ngăn Trạng thái*.

## Giao diện

Nhấp chuột phải vào một tiện ích và chọn **Giao diện…** để đổi diện mạo. Bảng có các cài đặt sau:

![Bảng Giao diện của tiện ích đồng hồ, với các cài đặt Nền, Chữ, Màu và Thang đo, và các nút Đặt lại và Áp dụng cho mọi tiện ích ở phía dưới](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Nền:** độ đục, độ làm mờ, viền và bóng đổ.
- **Chữ:** hiện tên, viền chữ, độ sáng tên, độ sáng giá trị và cỡ giá trị.
- **Màu:** màu nhấn, chọn từ mười màu trên bảng (cam là màu chủ đề).
- **Thang đo:** số trên thang, độ sáng và cỡ chữ trục, và rãnh.

Nhấn **Đặt lại** để quay về giao diện chuẩn. Nhấn **Áp dụng cho mọi tiện ích** để mọi tiện ích, và cả tiện ích mới, có giao diện này.

## Bảng điều khiển

![Tiện ích bảng điều khiển với các nút mặc định: Quay về điểm cất cánh, Hạ cánh, Giữ, Bắt đầu nhiệm vụ, Arm và Disarm](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Bảng điều khiển là một nhóm nút gửi lệnh tới phương tiện. Dùng nó cho các thao tác bạn lặp lại: quay về, hạ cánh, giữ, bắt đầu nhiệm vụ, arm, đổi chế độ hoặc đặt một đầu ra.

### Thêm và sửa nút

Nhấp chuột phải vào bảng và chọn **Thêm nút**. Nhấp chuột phải vào một nút để sửa, nhân bản, di chuyển hoặc xóa nút đó. Mỗi nút có:

- **Hành động:** quay về, hạ cánh, giữ, bắt đầu nhiệm vụ, cất cánh, arm, disarm, chế độ bay, đặt servo, relay, chức năng aux, chụp ảnh hoặc đổi tốc độ.
- **Nhãn, biểu tượng và màu**, và tiêu đề cho bảng.
- **Xác nhận:** cách nút hỏi trước khi gửi. Chọn **Tức thì**, **Nhấp hai lần** (nhấp, rồi nhấp lại trong vòng 3 giây), **Giữ** (nhấn và giữ cho đến khi nút đầy) hoặc **Trượt** (trượt để gửi).

Một số hành động luôn cần xác nhận. Khi phương tiện đang arm, một nút có thể yêu cầu xác nhận thêm.

Mỗi nút cho biết lý do khi không dùng được, ví dụ *Chưa kết nối phương tiện*, *Phương tiện chưa arm*, hoặc *Phương tiện này không có lệnh như vậy*.

### Nút và thay đổi phương tiện

Một nút được thiết lập cho phương tiện mà nó được tạo ra. Nếu bạn chọn loại phương tiện khác, nút sẽ hiện **Thiết lập cho ..., không phải ...** và chờ. Nhấn vào nút để gán lại, kiểm tra cài đặt, rồi nhấn **Xong** để dùng nó trên phương tiện này.

Các bảng bạn tạo được lưu trong **Bảng đã lưu**, nên bạn có thể thêm lại sau khi đóng.

## Điều khiển bay

**Điều khiển bay** là bảng có sẵn với các nút bay thường dùng: Tạm dừng, Độ cao, Tốc độ, và các nút của riêng bạn. Đây là chỗ tốt để bắt đầu trước khi bạn tự tạo bảng điều khiển.

Source: https://docs.uavmatrix.com/vi/mavcraft/gadgets/
