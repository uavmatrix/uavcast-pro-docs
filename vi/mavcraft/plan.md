# Chế độ xem Kế hoạch

> Lập nhiệm vụ trong chế độ xem Kế hoạch của MavCraft GCS, ghi lên phương tiện, bắt đầu hoặc tiếp tục, xem thống kê, thêm mẫu khảo sát và hàng rào, và lưu sẵn bản đồ để bay ngoại tuyến.

Chế độ xem Kế hoạch là nơi bạn lập nhiệm vụ: các điểm đường bay, cất cánh, hạ cánh và quay về mà phương tiện sẽ bay. Mở nó bằng nút **Kế hoạch** trên thanh bên trái.

> **Phần mềm alpha**
>
> MavCraft GCS đang ở bản alpha. Hãy kiểm tra mọi nhiệm vụ trên bản đồ và trong danh sách trước khi ghi, và thử trên trình mô phỏng trước.

## Tổng quan

![Chế độ xem Kế hoạch: bản đồ ở trên với một nhiệm vụ sáu mục vẽ trên ảnh vệ tinh của Mestia, Georgia, và danh sách nhiệm vụ trong bảng bên dưới, với nút Ghi và các tab Nhiệm vụ, Hàng rào và Điểm tập kết trên thanh công cụ](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Bản đồ chiếm phần trên của màn hình. **Danh sách nhiệm vụ** chạy dọc phía dưới: mỗi mục một dòng, gồm lệnh, các tham số, vị trí, độ cao và hệ quy chiếu, cùng khoảng cách, độ dốc, phương vị và thời gian ước tính từ mục trước đó. Dòng đầu tiên, **Home**, luôn có mặt.

Bạn có thể lập kế hoạch khi chưa có phương tiện. Thêm, di chuyển và lưu các điểm đường bay khi chưa kết nối gì. **Đọc** và **Ghi** cần một phương tiện mà MavCraft có thể thấy, nên chúng bị mờ cho tới khi có phương tiện kết nối. Kế hoạch đã thay đổi sẽ hiện dấu **Chưa lưu**.

## Tạo nhiệm vụ

- **Thêm điểm đường bay:** nhấn vào bản đồ. Điểm được đặt ở cuối nhiệm vụ, với độ cao và hệ quy chiếu mặc định đặt trên thanh công cụ.
- **Thêm các mục khác:** dùng **+Cất cánh**, **+Điểm đường bay**, **+Hạ cánh** hoặc **+RTL** trên thanh công cụ, hoặc dùng nút **+** trên một dòng để thêm mục sau dòng đó.
- **Sửa một dòng:** đổi lệnh trong danh sách, hoặc nhập giá trị ngay trên dòng.
- **Sắp xếp lại:** kéo một dòng bằng tay cầm tới vị trí mới trong danh sách. Bạn cũng có thể chọn một dòng rồi dùng mũi tên **Lên** và **Xuống**.
- **Xóa:** chọn một dòng rồi nhấn phím **Delete**, hoặc dùng nút xóa trên dòng.

Home luôn ở đầu tiên. Điểm đường bay tại 0° 0° không có vị trí: MavCraft đánh dấu như vậy, vì ArduPilot sẽ bay tới đó như thể là “nơi phương tiện đang ở”. Nhấn vào ghim của dòng đó, rồi kéo tới nơi bạn muốn.

## Ghi nhiệm vụ lên phương tiện

![Cận cảnh các dòng danh sách nhiệm vụ, với nhãn Đã ghi lên phương tiện 1, nút Đọc và Ghi phía trên, và các cột Lệnh, P1 đến P4, Lat, Lon và Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Nhấn **Ghi** trên thanh công cụ để gửi nhiệm vụ tới phương tiện đã kết nối. **Đọc** làm ngược lại: tải nhiệm vụ của phương tiện lên bản đồ.

![Thanh công cụ Kế hoạch với các tab Nhiệm vụ, Hàng rào và Điểm tập kết, nhãn xanh lá ghi Đã ghi lên phương tiện 1, 6 mục, 7:16 PM, và các nút Đọc và Ghi](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Nhãn cạnh các nút cho biết phương tiện đang có gì:

- **Đang ghi lên phương tiện, có thanh tiến trình:** các mục đang được gửi đi. Nhãn đếm từng mục khi gửi.
- **Đã ghi lên phương tiện, kèm số mục và thời gian:** phương tiện đã có kế hoạch này.
- **Chưa có trên phương tiện:** kế hoạch trên màn hình đã thay đổi kể từ lần ghi hoặc đọc. Nhấn **Ghi** để gửi.
- **Có kế hoạch khác:** kế hoạch của phương tiện đã bị thay thế từ một trạm mặt đất khác hoặc một script. Hãy đọc nó, hoặc ghi kế hoạch này.
- **Chưa ghi, kèm lý do:** phương tiện đã từ chối một mục. Lý do nêu điều gì sai, ví dụ “invalid item” hoặc “khung độ cao của nó không được hỗ trợ”. Nhấn vào thông báo để chọn mục liên quan, sửa nó, rồi ghi lại.

## Bắt đầu nhiệm vụ

Bắt đầu nhiệm vụ đã ghi từ mục **Hành động** trong ngăn **Phương tiện** trên chế độ xem Bay. **Bắt đầu nhiệm vụ** yêu cầu bạn xác nhận trước khi chạy. **Arm và bắt đầu nhiệm vụ** sẽ arm phương tiện trước nếu chưa arm.

- **Tiếp tục nhiệm vụ:** nếu phương tiện dừng giữa chừng, ví dụ sau RTL hoặc sau một lần hạ cánh, thẻ **Tiếp tục nhiệm vụ** trên chế độ xem Bay sẽ cho phép chạy tiếp từ một điểm đường bay bạn chọn. Dùng mũi tên để chọn điểm đường bay, rồi tiếp tục. Nếu chưa đến điểm đường bay nào, thẻ sẽ ghi rằng nhiệm vụ sẽ bắt đầu từ đầu.
- **Hủy hạ cánh:** khi phương tiện đã arm, ở chế độ AUTO và đang bay một mục hạ cánh, nút **Hủy hạ cánh** sẽ hiện. Nút làm phương tiện bay lên tới độ cao hủy hạ cánh rồi thực hiện lại việc hạ cánh. Chỉ dành cho ArduPlane và QuadPlane.
- **Đổi tốc độ:** chế độ xem Bay có thể đổi tốc độ hành trình khi đang bay. ArduPlane nhận lệnh này ở AUTO, GUIDED hoặc AVOID_ADSB. Copter nhận ở AUTO, GUIDED, RTL, FOLLOW hoặc AVOID_ADSB. Khi tăng tốc độ từ 5 m/s trở lên, phần mềm sẽ yêu cầu bạn xác nhận.
- **Bay vòng quanh đây:** nhấp chuột phải vào một điểm trên bản đồ và chọn **Bay vòng quanh đây…** để đặt bán kính, chiều, tốc độ và độ cao. Cần một phương tiện đang bay và có thể bay vòng.

## Thống kê nhiệm vụ

Số mục ở cuối thanh công cụ mở bảng thống kê nhiệm vụ (chú thích khi rê chuột ghi “Hiện thống kê nhiệm vụ”). Bảng này tính trước nhiệm vụ cần những gì trước khi bạn bay.

![Nhóm Thời gian bay của bảng thống kê nhiệm vụ: tổng 12:23, hành trình 11:18, leo 0:12, hạ 0:53, giữ và trễ 0:00 và quay về home 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Thời gian bay:** tổng thời gian, và phần dành cho hành trình, leo, hạ, giữ và trễ, cùng thời gian quay về home.
- **Tuyến bay:** quãng đường, phần đường bay về home, điểm xa home nhất, và độ cao trên home và trên mặt đất.
- **Pin:** dung lượng đã dùng và dung lượng còn lại khi hạ cánh. Cần đặt dung lượng pin trong **Thiết lập › Pin**. Dòng điện trung bình được tính từ các chuyến bay của phương tiện này kéo dài từ một phút trở lên, hoặc bạn có thể nhập giá trị riêng.
- **Khác:** số mục chụp ảnh, cách nhiệm vụ kết thúc, và tốc độ leo và hạ.

Độ cao trên mặt đất cần dữ liệu độ cao địa hình, đặt trong **Cài đặt bản đồ**. Nếu không có, MavCraft sẽ tính độ cao địa hình như độ cao trên home.

## Khảo sát, hàng rào và điểm tập kết

- **+Khảo sát:** thêm một mẫu khảo sát. **Lưới** bay các đường qua lại trên một khu vực. **Hành lang** bay các đường dọc theo đường bộ, sông hoặc đường dây điện. **Công trình** bay các vòng quanh tòa nhà hoặc tháp, từng tầng một. Loại phương tiện không bay được nhiệm vụ khảo sát sẽ hiện các tùy chọn này ở trạng thái không khả dụng.
- **Hàng rào:** tab **Hàng rào** vẽ các vùng và vòng tròn giữ trong và cấm vào. Vùng giữ trong là nơi phương tiện phải ở lại. Vùng cấm vào là nơi phương tiện không được đi tới. Đặt hành vi của phương tiện khi chạm hàng rào trong ngăn **An toàn**. Xem [Các ngăn cài đặt](https://docs.uavmatrix.com/vi/mavcraft/settings/).
- **Điểm tập kết:** tab **Điểm tập kết** thêm các điểm tập kết. Nhấn vào bản đồ để đặt từng điểm.

![Tab Hàng rào trên thanh công cụ Kế hoạch, với nút Đọc và Ghi, bốn nút Vùng giữ trong, Vòng giữ trong, Vùng cấm vào và Vòng cấm vào, và thông báo chưa đặt vùng nào](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Tab Hàng rào và Điểm tập kết có các nút **Đọc**, **Ghi**, **Mở** và **Lưu** riêng.

## Lưu sẵn nhiệm vụ này để dùng ngoại tuyến

**Lưu sẵn nhiệm vụ này** (biểu tượng đám mây trên thanh công cụ) tải các ô bản đồ và địa hình quanh nhiệm vụ, để bạn có thể bay mà không cần internet. Một chấm trên nút cho biết khu vực đã được lưu sẵn (xanh lá) hay mới lưu một phần (hổ phách). Mục kiểm tra ngoại tuyến trước chuyến bay, trong **Kế hoạch › Lưu sẵn nhiệm vụ này**, liệt kê những gì còn thiếu.

Source: https://docs.uavmatrix.com/vi/mavcraft/plan/
