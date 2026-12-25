# Điều khiển bay

> Dùng tiện ích Điều khiển bay trên chế độ xem Bay của MavCraft GCS để tạm dừng hoặc tiếp tục phương tiện, đổi độ cao hoặc tốc độ, hủy hạ cánh và tiếp tục nhiệm vụ đã dừng.

MavCraft GCS đang ở bản alpha. Có thể gặp lỗi, và hãy thử kỹ các lệnh khi đang bay trước khi tin cậy vào chúng.

Tiện ích **Điều khiển bay** là một hàng nút nhỏ khi bay trên chế độ xem Bay. Nó tác động tới các phương tiện bạn đã chọn trong bảng [Đội bay](https://docs.uavmatrix.com/vi/mavcraft/fleet/), hoặc tới phương tiện đang hoạt động khi chưa chọn phương tiện nào.

## Tiện ích Điều khiển bay

![Hàng Điều khiển bay: nút Tạm dừng màu cam, nút độ cao hiện 42 m với mũi tên lên xuống, và nút tốc độ hiện 6.5 m/s kèm đồng hồ. Hàng có nền tối bo tròn](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Hàng này là một tiện ích trên chế độ xem Bay. Nó nằm ở góc trên bên phải, ngay bên trái **+ Tiện ích**, và chế độ xem Bay mặc định có sẵn một hàng này. Các nút hiển thị giá trị trực tiếp: độ cao và tốc độ của phương tiện bạn đang điều khiển.

- Xóa như mọi tiện ích khác. Để thêm lại, chọn **+ Tiện ích**, rồi **Điều khiển bay**. Mỗi chế độ xem Bay chỉ có một hàng.
- Di chuyển, đổi kiểu hoặc khóa như mọi tiện ích khác. Độ rộng hàng lấy theo các nút và không thể đổi kích thước.
- Nhấp chuột phải vào hàng và chọn **Chỉnh sửa điều khiển bay** để thêm, xóa hoặc kéo các nút. Bạn cũng có thể thêm nút hành động của riêng mình, và các nút này có xác nhận giống như trong bảng điều khiển.
- Mỗi loại phương tiện có danh sách riêng: copter, máy bay, máy bay VTOL, rover và thuyền, tàu ngầm, và các phương tiện khác. **Đặt lại cho ...** đưa một danh sách về mặc định.

Hàng hiển thị các điều khiển có sẵn dưới đây. Một điều khiển chỉ xuất hiện khi các phương tiện đã chọn có thể dùng nó.

| Điều khiển | Hiện khi | Dùng được khi |
| --- | --- | --- |
| Tạm dừng, rồi Tiếp tục | Phương tiện có chế độ Hold | Tạm dừng: phương tiện đã arm và chưa tạm dừng. Tiếp tục: phương tiện đang tạm dừng |
| Độ cao | Phương tiện có thể đổi độ cao | Đã arm và đang bay |
| Tốc độ | Phương tiện có thể đổi tốc độ | Đã arm |
| Bán kính | Phương tiện là máy bay | Luôn luôn |
| Hủy hạ cánh | Phương tiện đang hoạt động đang bay phần hạ cánh trong nhiệm vụ | Luôn luôn |

## Tạm dừng và tiếp tục

![Hàng Điều khiển bay khi phương tiện đang tạm dừng: nút Tạm dừng đã đổi thành nút Tiếp tục màu cam có biểu tượng phát, tiếp theo là nút độ cao hiện 42 m và nút tốc độ hiện 6.5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Tạm dừng** dừng các phương tiện đã chọn tại vị trí hiện tại. Trong nhiệm vụ, **Tiếp tục** cho nhiệm vụ chạy lại. Khi phương tiện đang tạm dừng, nút Tạm dừng đổi thành **Tiếp tục**, và nút này vẫn được làm nổi bật.

Nếu chế độ bay của phương tiện có thể dừng tại chỗ, Tạm dừng sẽ giữ phương tiện ở chế độ đó. Ở các chế độ khác, Tạm dừng chuyển phương tiện sang chế độ Hold của nó. Tiếp tục yêu cầu xem trước và thao tác trượt để xác nhận, giống các lệnh gửi tới phương tiện khác.

Mặc định, Tạm dừng yêu cầu nhấp lần thứ hai. Bạn có thể đổi điều này trong **Chỉnh sửa điều khiển bay**.

## Đổi độ cao

![Bảng Đổi độ cao: ô Hiện tại 42 m, nút trừ, ô nhập có 42 và đơn vị m, nút cộng, dòng Trên home, và nút màu cam ghi Đi tới 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Nhấn nút độ cao để mở **Đổi độ cao**. Bảng hiển thị độ cao hiện tại là **Hiện tại**, và độ cao mục tiêu trên home theo đơn vị bạn đang dùng. Đặt giá trị bằng nút **−** và **+** hoặc nhập trực tiếp, rồi nhấn **Đi tới** độ cao mới. Khi mục tiêu bằng độ cao hiện tại, bảng sẽ báo như vậy và nút bị vô hiệu.

Khi chọn nhiều phương tiện, bảng bắt đầu từ phương tiện cao nhất. Lệnh đi qua cùng bước xem trước như các lệnh đội bay khác, nên bạn có thể kiểm tra từng phương tiện trước khi trượt để gửi.

Độ cao cũng có thể được đặt để thay đổi một lượng cố định mỗi lần nhấn, thay vì mở bảng. Chọn **Bước** cho nó trong **Chỉnh sửa điều khiển bay**.

## Đổi tốc độ

![Bảng Tốc độ mặt đất: ô Hiện tại 6.5 m/s, nút trừ, ô nhập có 7 và đơn vị m/s, nút cộng, và nút màu cam ghi Đặt 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Nhấn nút tốc độ để mở bảng tốc độ. Bảng có tiêu đề **Tốc độ mặt đất** với đa số phương tiện, hoặc **Tốc độ không khí** với máy bay, và hiển thị giá trị hiện tại là **Hiện tại**. Đặt mục tiêu bằng **−** và **+**, hoặc nhập trực tiếp, rồi nhấn **Đặt** với tốc độ mới.

Thay đổi tốc độ chỉ được áp dụng ở chế độ Auto hoặc Guided. Ở chế độ khác, phần xem trước sẽ cảnh báo *Không được áp dụng ở ...*, vì vậy hãy đổi chế độ trước.

## Bán kính (máy bay)

Nút **Bán kính** chỉ hiện với máy bay. Nút này đặt bán kính vòng tròn mà máy bay bay khi lượn, trong các chế độ Loiter, Guided, Return và các lượn trong nhiệm vụ. Cũng hãy đặt nó trước khi cất cánh.

## Bay vòng quanh đây

**Bay vòng quanh đây** không nằm trên hàng. Nhấp chuột phải vào một điểm trên bản đồ và chọn **Bay vòng quanh đây…**. Một thẻ sẽ hỏi bán kính, chiều, tốc độ và độ cao, và một vòng tròn trên bản đồ hiển thị quỹ đạo. Bạn có thể kéo vòng tròn để đổi kích thước.

Chỉ các phương tiện có thể bay vòng quanh một điểm mới có tùy chọn này. Với copter, cần ga vẫn lên và xuống ở chế độ Circle, nên hãy giữ cần ga ở giữa khi phương tiện đang bay vòng. Phần xem trước cho biết khi nào phương tiện bay tới tâm ở chế độ Guided trước, rồi mới ra vòng tròn.

## Hủy hạ cánh

**Hủy hạ cánh** chỉ hiện khi phương tiện đang hoạt động bay phần hạ cánh của nhiệm vụ. Đó là một lần bay lại vòng tiếp cận: phương tiện bay lên tới độ cao hủy hạ cánh rồi thực hiện lại việc hạ cánh. Mặc định, nút yêu cầu nhấp lần thứ hai.

Nút chỉ hiện với các phương tiện có thể bay lại vòng tiếp cận, như ArduPlane và QuadPlane.

## Tiếp tục nhiệm vụ

**Tiếp tục nhiệm vụ** là một thẻ trên chế độ xem Bay. Thẻ hiện ra sau khi nhiệm vụ đã dừng, ví dụ sau Quay về điểm cất cánh, Hạ cánh hoặc khi disarm, và nó ghi nhận vị trí phương tiện đã dừng:

- Khi phương tiện vẫn đang arm, thẻ hiện **Tiếp tục nhiệm vụ tại WP** và một số điểm đường bay.
- Khi phương tiện đã disarm, bạn chọn **Tiếp tục từ** một điểm đường bay bằng bộ tăng giảm. Sau đó thẻ có thể **Tải nhiệm vụ lên từ WP** và hiện dòng *Hãy arm phương tiện, rồi bắt đầu nhiệm vụ*.
- Khi phương tiện đã hạ cánh sau điểm đường bay cuối, thẻ hiện *Đã hạ cánh sau điểm đường bay cuối* và hỏi có xóa nhiệm vụ khỏi phương tiện không. **Giữ** sẽ để nhiệm vụ lại trên phương tiện.

Khi tiếp tục, các điểm đường bay đã bay sẽ được bỏ qua, và cài đặt cất cánh, tốc độ và camera của kế hoạch được giữ nguyên.

Source: https://docs.uavmatrix.com/vi/mavcraft/flight-controls/
