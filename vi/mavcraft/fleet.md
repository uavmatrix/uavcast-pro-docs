# Đội bay

> Dùng bảng Đội bay trong chế độ xem Bay của MavCraft GCS để chọn, điều khiển và bay nhiều drone, dẫn đầu đội hình và gửi một kế hoạch tới cả đội bay.

MavCraft GCS đang ở bản alpha. Có thể gặp lỗi, nên hãy thử kỹ mọi quy trình mới trước khi bạn dựa vào nó.

Bảng **Đội bay** liệt kê mọi phương tiện bạn đã ghép nối với MavCraft GCS. Chọn một hoặc nhiều phương tiện trong bảng, rồi gửi lệnh, bay chúng theo đội hình hoặc giao cùng một kế hoạch.

## Bảng Đội bay

![Bảng Đội bay trong chế độ xem Bay với bốn phương tiện: Copter 1 đang hoạt động và đã arm ở 42 m, pin 76 phần trăm; Copter 2 cũng đã arm và được chọn; Copter 3 đã disarm ở chế độ Loiter, có cảnh báo pin; Copter 4 đã arm với kết nối cũ. Thanh lệnh nằm ở dưới cùng bảng](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Mỗi dòng hiển thị một phương tiện:

- Tên phương tiện, với **Đang hoạt động** và biểu tượng vương miện trên phương tiện đang hoạt động.
- Chế độ bay, độ cao trên home và khoảng cách tới home, hoặc một cảnh báo như *Pin còn 31%*.
- **Đã arm** hoặc **Đã disarm**, mức pin, và một chấm cho kết nối: xanh lá khi dữ liệu còn mới, hổ phách khi dữ liệu cũ, đỏ khi mất kết nối.

Đầu bảng hiển thị số phương tiện đã chọn trên tổng số.

## Chọn và đặt phương tiện làm đang hoạt động

- Nhấn vào một dòng để chọn phương tiện đó. Nhấp chuột có giữ Shift hoặc Ctrl để thêm một phương tiện vào vùng chọn.
- Nhấp đúp vào một dòng, hoặc nhấn Enter trên dòng đó, để đặt phương tiện đó làm **đang hoạt động**. HUD, Thiết lập và Tham số theo phương tiện đang hoạt động, trừ khi bạn giữ HUD trên một phương tiện bằng **Giữ HUD trên phương tiện này**.
- **Chọn tất cả** chọn mọi phương tiện. **Xóa** làm trống vùng chọn.
- Khi chọn từ hai phương tiện trở lên, **Lưu thành nhóm** đặt tên cho vùng chọn. Các nhóm đã lưu hiện thành nhãn phía trên các dòng: nhấn một nhãn để chọn các thành viên của nhóm, và dùng nút xóa trên nhãn để xóa nhóm.
- Nhấp chuột phải vào một dòng để mở menu.

![Menu chuột phải của Copter 2 trong bảng Đội bay: Hiện trên bản đồ, Đặt làm đang hoạt động, Giữ HUD trên phương tiện này, Theo tôi, Dẫn đầu đội hình, Thiết lập, Tham số, Video, Tên và màu, Biểu tượng phương tiện, Nhãn phương tiện, Nhóm, Chế độ, Quay về điểm cất cánh, Hạ cánh, Dừng và giữ, Ngắt kết nối và Hủy ghép nối](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Menu có các thao tác sau cho một phương tiện:

- **Hiện trên bản đồ** đặt bản đồ vào giữa phương tiện và bám theo nó.
- **Đặt làm đang hoạt động**, **Giữ HUD trên phương tiện này**, **Thiết lập**, **Tham số** và **Video**.
- **Theo tôi…** và **Dẫn đầu đội hình**.
- **Tên và màu**, **Biểu tượng phương tiện**, **Nhãn phương tiện** và **Nhóm**.
- **Chế độ**, **Quay về điểm cất cánh**, **Hạ cánh** và **Dừng và giữ**, chỉ tác động tới phương tiện này.
- **Ngắt kết nối** ngừng nhận dữ liệu từ phương tiện nhưng vẫn giữ ghép nối. **Hủy ghép nối** gỡ phương tiện khỏi đội bay.

## Điều khiển vùng đã chọn

Thanh lệnh ở dưới cùng bảng gửi lệnh tới các phương tiện đã chọn. Khi chưa chọn gì, lệnh gửi tới toàn bộ đội bay, và nhãn sẽ ghi rõ điều đó (*Lệnh, tất cả 4 phương tiện*).

![Thanh lệnh Đội bay cho hai phương tiện đã chọn: các nút Arm, Cất cánh, Nhiệm vụ, Chế độ, RTL, Hạ cánh và Disarm trên một hàng; bên dưới là nút Đội hình và thanh đỏ Giữ để dừng tất cả](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Các nút là **Arm**, **Cất cánh**, **Nhiệm vụ**, **Chế độ**, **RTL**, **Hạ cánh** và **Disarm**. **Chế độ** liệt kê các chế độ bay mà tất cả mục tiêu cùng có, sau đó là các chế độ chỉ một số mục tiêu có.

Mỗi lệnh mở phần xem trước trước khi gửi bất cứ thứ gì. Phần xem trước cho biết điều gì xảy ra với từng phương tiện, ví dụ *Hạ cánh tại đây từ 40 m*, và liệt kê mọi phương tiện bị bỏ qua cùng lý do, như *Đã disarm*. Bạn có thể so le độ cao, để mỗi phương tiện bay cao hơn phương tiện trước một bậc, và đặt khoảng cách khởi động tính bằng giây, để các phương tiện khởi động lần lượt. Trượt để gửi.

**Giữ để dừng tất cả** dừng mọi phương tiện đã arm tại chỗ. Nhấn và giữ trong một giây.

## Bay theo đội hình

Một đội hình có một leader và các wingman. Leader bay như bình thường, còn các wingman giữ vị trí quanh nó.

![Hộp thoại Bay theo đội hình với Copter 1 làm leader, hình chữ V được chọn, khoảng cách 15 m và các tầng độ cao 5 m. Copter 2 được đánh dấu làm wingman ở tầng 1, cao hơn 5 m; Copter 3 được đánh dấu nhưng chưa bay; Copter 4 chưa được đánh dấu. Thanh trượt ở dưới ghi Trượt để bắt đầu với 1 wingman](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Để bắt đầu đội hình:

1. Chọn các phương tiện, từ hai trở lên, rồi chọn **Đội hình** trên thanh lệnh. Hoặc nhấp chuột phải vào một phương tiện và chọn **Dẫn đầu đội hình**.
2. Chọn **Leader**. Phương tiện đang hoạt động được chọn trước tiên.
3. Chọn hình dạng: Chữ V, Hàng ngang, Cột, Bậc thang bên phải, Bậc thang bên trái, Hình thoi, Hình vuông hoặc Hình tròn.
4. Đặt **Khoảng cách**, từ 5 đến 200 m giữa các vị trí liền kề, và **Các tầng độ cao**, từ 0 đến 20 m, để không có hai wingman nào bay cùng độ cao.
5. Đánh dấu các wingman. Một wingman phải đã arm, đang bay và có vị trí thì mới tham gia được. Phương tiện chưa sẵn sàng sẽ cho biết lý do, như *Không bay*.
6. Trượt để bắt đầu.

Từ đó trở đi, các wingman chuyển sang Guided và bám theo vị trí và hướng của leader. Bay tới, Nhiệm vụ, Hold, độ cao và tốc độ gửi cho nhóm sẽ đi tới leader, và các wingman bám theo. Quay về điểm cất cánh, Hạ cánh và đổi chế độ được gửi tới mọi phương tiện. Một wingman rời đội hình khi chế độ của nó thay đổi hoặc khi bạn gửi cho nó một lệnh riêng. Máy bay bay ở một điểm phía trước vị trí của mình và tăng hoặc giảm tốc để giữ vị trí đó.

**Dừng** trên thanh đội hình, trong bảng Đội bay, sẽ kết thúc đội hình, và các wingman giữ vị trí cho tới khi bạn gửi lệnh. Nếu mất leader hoặc leader bị disarm, mọi wingman sẽ giữ vị trí.

## Gửi một kế hoạch tới đội bay

Trong chế độ xem Kế hoạch, nút **Tới đội bay** trên thanh công cụ gửi một kế hoạch tới nhiều phương tiện, mỗi phương tiện đi theo tuyến riêng. Cần từ hai phương tiện trở lên trong đội bay.

![Thanh công cụ chế độ xem Kế hoạch với các tab Nhiệm vụ, Hàng rào và Điểm tập kết, nút Đọc và Ghi, nút Tới đội bay có biểu tượng nhóm, và nút Bay bị che một phần](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Mỗi phương tiện nhận một bản sao riêng của kế hoạch. Bạn chọn cách chia tuyến bay:

- **Song song** giao cho mỗi phương tiện toàn bộ kế hoạch, dịch ngang so với phương tiện kế bên, có khoảng cách giữa các tuyến.
- **Chia đường bay** phân chia các điểm đường bay, để mỗi phương tiện bay một đoạn đường khảo sát riêng.

Bạn cũng có thể đặt bước độ cao giữa các phương tiện, khoảng cách khởi động tính bằng giây, và khoảng cách tối thiểu giữa các tuyến. Trước khi gửi, MavCraft kiểm tra các tuyến với nhau theo thời gian và cảnh báo nếu hai phương tiện đến gần hơn khoảng cách tối thiểu.

## Thêm drone

![Đầu bảng Đội bay: tiêu đề Đội bay, số lượng 2 trên 4 đã chọn, liên kết Xóa và Chọn tất cả, nút + Thêm, và các biểu tượng thu nhỏ và mở trong cửa sổ riêng](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Nhấn **+ Thêm** ở đầu bảng Đội bay để kết nối thêm một phương tiện bên cạnh những phương tiện đã kết nối. Nhập Connect ID, cổng UDP, địa chỉ TCP hoặc cổng USB của nó. Biểu mẫu tương tự được mở bằng **Thêm phương tiện** trong ngăn Kết nối.

Các phương tiện mà MavCraft nghe thấy qua kết nối nhưng không có trong đội bay sẽ hiện dưới **Phương tiện mới phát hiện**. Chỉ phương tiện bạn thêm mới nhận được lệnh. Phương tiện có cùng ID hệ thống với phương tiện khác sẽ yêu cầu bạn đặt ID mới cho nó.

## Thu nhỏ và tách ra

Đầu bảng Đội bay cũng có hai nút:

- **Thu nhỏ** chuyển đội bay vào thanh điều hướng.
- **Mở đội bay trong cửa sổ riêng** hiển thị bảng trong một cửa sổ riêng. Lựa chọn và cài đặt bám theo luôn đồng bộ giữa cửa sổ chính và cửa sổ Đội bay.

Để xem các điều khiển khi bay tác động tới phương tiện đã chọn, xem [Điều khiển bay](https://docs.uavmatrix.com/vi/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/vi/mavcraft/fleet/
