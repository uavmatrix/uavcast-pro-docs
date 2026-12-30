# Chế độ xem Bay

> Dùng chế độ xem Bay của MavCraft GCS: HUD và các tùy chọn, trình chỉnh bố cục HUD, menu chuột phải trên bản đồ, HUD và phương tiện, cùng các đường hướng, nhãn và vùng trời trên bản đồ.

Chế độ xem Bay là nơi bạn theo dõi và điều khiển phương tiện. Bản đồ chiếm toàn màn hình. HUD nằm trong một bảng ở góc trên bên trái, và thanh thông báo chạy dọc phía dưới. Thanh trên cùng hiển thị tên phương tiện, firmware, trạng thái arm, chế độ bay, GPS fix, pin và kết nối.

![Chế độ xem Bay khi đã kết nối copter: HUD ở góc trên bên trái, bản đồ, thanh telemetry ở dưới bên trái và các tab ngăn ở bên phải](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Thanh bên trái:** chuyển giữa Bay, Kế hoạch, Thiết lập, Params và Công cụ. Nhật ký, Ứng dụng và Trợ giúp nằm ở dưới cùng.
- **Thanh bên phải:** mở các ngăn cài đặt phương tiện. Xem [Các ngăn cài đặt](https://docs.uavmatrix.com/vi/mavcraft/settings/).
- **Thanh telemetry:** độ cao, tốc độ mặt đất, tốc độ leo, hướng, khoảng cách tới home, điểm đường bay, ga và dòng điện. Tắt nó trong **Bản đồ › Thanh telemetry** nếu bạn muốn bản đồ rõ hơn.
- **Điều khiển bay** và **+ Tiện ích** (góc trên bên phải) thêm các thiết bị hiển thị của riêng bạn. Xem [Tiện ích](https://docs.uavmatrix.com/vi/mavcraft/gadgets/).
- **Bản đồ hoặc video ở khung chính:** nhấp đúp vào bảng HUD hoặc video để đổi nó với khung chính.

## HUD

HUD là màn hình kiểu buồng lái: đường chân trời giả, thang pitch, thước hướng, thước tốc độ và độ cao, và các mục trạng thái. Kéo để di chuyển, kéo một góc để đổi kích thước. Nhấp chuột phải để mở menu.

Ghim HUD vào một phương tiện bằng **Giữ HUD trên phương tiện này** (trong menu chuột phải của phương tiện) để khi chọn phương tiện khác, HUD không chuyển theo.

### Tùy chọn HUD

Nhấp chuột phải vào HUD (hoặc video) để mở menu:

| Tùy chọn | Chức năng |
| --- | --- |
| **Lớp phủ HUD: Đầy đủ, Tối giản, Tắt** | Mức HUD được vẽ lên video. |
| **Khung chính: Bản đồ hoặc Video** | Chế độ xem nào lấp đầy màn hình. |
| **Chỉnh bố cục HUD…** | Di chuyển, đổi kích thước, ẩn hoặc đổi kiểu từng phần tử. Xem bên dưới. |
| **Mục người dùng** | Thêm các giá trị telemetry bổ sung vào HUD. |
| **Màu bầu trời và mặt đất** | Đổi hai màu của đường chân trời, hoặc đặt lại. |
| **Điện áp cell pin** | Hiện vôn cho mỗi cell: tắt, tự động theo điện áp, hoặc số cell đặt sẵn. |
| **Tầm nhìn tổng hợp** | Hiện địa hình phía sau HUD, với bản đồ phủ lên trên. |
| **Hiện biểu tượng** | Hiện hoặc ẩn các thanh kết nối và các dấu home, điểm đường bay. |
| **Thước tốc độ và độ cao** | Tốc độ theo mặt đất hoặc tốc độ không khí, và độ cao trên home hoặc trên mực nước biển. |
| **Mục HUD** | Hiện hoặc ẩn từng mục: hướng, tốc độ, độ cao, kết nối, sai số cross-track, roll và pitch, GPS, pin, pin 2, EKF, rung, trạng thái pre-arm, góc tấn, gió, đồng hồ và thông báo autopilot. |
| **Đổi bản đồ và video** | Đổi chế độ xem (nhấn **V**). |
| **Toàn màn hình** | Lấp đầy cửa sổ bằng HUD hoặc video. |

Menu còn có **Video** (chọn luồng, ghi lại, hoặc mở trong cửa sổ riêng), **Thống kê luồng** và **Chạm để hướng gimbal**. Các mục này được đề cập ở tab Video trong [Các ngăn cài đặt](https://docs.uavmatrix.com/vi/mavcraft/settings/#video).

### Trình chỉnh bố cục HUD

Chọn **Chỉnh bố cục HUD…** để đổi HUD. Mỗi loại phương tiện có bố cục riêng: multicopter, trực thăng, máy bay, máy bay VTOL, rover, thuyền, tàu ngầm và loại khác. Lần chỉnh sửa đầu tiên sẽ tạo bố cục riêng cho loại đó. Khi chưa kết nối phương tiện, trình chỉnh sửa hiển thị giá trị mẫu.

- **Di chuyển** một phần tử bằng cách kéo. **Đổi kích thước** từ một góc. Giữ **Alt** để đặt mà không bắt vào lưới.
- **Ẩn** một phần tử bằng **Del** hoặc biểu tượng con mắt trong danh sách **Thành phần**.
- **Hoàn tác** và **làm lại** bằng **Ctrl+Z** và **Ctrl+Shift+Z**.
- Với mỗi phần tử, bạn có thể đặt màu, độ đục, nền, kích thước, độ dày đường, viền, cỡ và độ đậm chữ. Thang pitch có các cài đặt khoảng cách, dải giá trị, cung roll và vạch chia.
- **Sao chép sang…** áp bố cục này cho loại phương tiện khác. **Xuất** lưu bố cục ra tệp, và **Nhập** tải một bố cục.
- **Đặt lại mặc định** đưa mọi phần tử về mặc định cho loại phương tiện đó.
- **Thêm giá trị** đặt bất kỳ giá trị telemetry nào lên HUD.

Nhấn **Xong** để thoát trình chỉnh sửa.

![Trình chỉnh bố cục HUD cho multicopter, với danh sách Thành phần ở bên phải](https://docs.uavmatrix.com/vi/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Menu chuột phải của HUD](https://docs.uavmatrix.com/vi/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Nhấp chuột phải vào bản đồ

Nhấp chuột phải vào bất kỳ đâu trên bản đồ. Phần đầu menu hiển thị tọa độ, độ cao và góc phương vị so với phương tiện. Các mục cần phương tiện đang bay sẽ bị làm mờ cho tới khi có phương tiện được kết nối.

| Tùy chọn | Chức năng |
| --- | --- |
| **Bay tới đây** | Gửi phương tiện tới điểm này, giữ nguyên độ cao. Xem trước trước khi gửi. |
| **Bay tới đây ở độ cao…** | Tương tự, ở độ cao bạn chọn. |
| **Bay tới tọa độ…** | Nhập vị trí cần bay tới. |
| **Bay vòng quanh đây…** | Bay vòng quanh điểm này: bán kính, chiều, tốc độ và độ cao. Kéo tay cầm trên bản đồ để đổi bán kính. |
| **Cất cánh…** | Cất cánh và chọn độ cao. Xem trước trước khi gửi. |
| **Hướng camera tới đây** | Hướng phương tiện và gimbal về điểm này. **Hướng camera tới tọa độ…** làm việc tương tự với vị trí đã nhập. |
| **Chụp ảnh ngay** và **Gimbal** | Kích hoạt camera, hoặc nhìn thẳng xuống hoặc về phía trước. **Ngừng hướng** xóa mục tiêu. |
| **Vùng ảnh của camera** | Vẽ phần camera nhìn thấy, và một vùng cho mỗi ảnh để kiểm tra độ chồng lấn. |
| **Đặt home** | Đặt home tại đây, hoặc đặt gốc EKF để bay không cần GPS. |
| **Nhảy tới mục nhiệm vụ** | Tiếp tục nhiệm vụ từ một mục trong đó. |
| **Điểm quan tâm** | Thêm một điểm tại đây, xóa điểm, hoặc lưu và tải chúng thành tệp. |
| **Đo khoảng cách từ đây** | Nhấn để đặt điểm cuối. Nhấn lại hoặc nhấn **Esc** để xóa. |
| **Sao chép tọa độ** | Sao chép vị trí dưới dạng độ thập phân hoặc độ, phút và giây. |
| **Khoảng cách hàng rào** | Vẽ một vòng tròn theo bán kính hàng rào địa lý quanh home. |
| **Mô phỏng tại đây** | Khởi động trình mô phỏng ArduPilot với home ở vị trí này. |

![Menu chuột phải trên bản đồ khi chưa kết nối phương tiện](https://docs.uavmatrix.com/vi/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Nhấp chuột phải vào phương tiện

Nhấp chuột phải vào một phương tiện trong danh sách đội bay để mở menu. Các mục gồm **Hiện trên bản đồ**, **Đặt làm đang hoạt động**, **Ghim HUD**, **Thiết lập**, **Tham số**, **Video**, **Tên và màu**, kiểu và kích thước biểu tượng, **Nhãn phương tiện** và nhóm.

## Lớp phủ bản đồ

Tab **Bản đồ** ở mép phải điều khiển những gì được vẽ trên bản đồ. Xem [Các ngăn cài đặt › Bản đồ](https://docs.uavmatrix.com/vi/mavcraft/settings/#map) để biết đầy đủ danh sách. Các lớp phủ dùng nhiều nhất là:

- **Đường hướng:** mỗi đường có màu riêng và chỉ hiện khi hữu ích.

  - **Hướng** (đỏ): mũi phương tiện đang hướng về đâu.
  - **Dẫn đường** (xanh lá, khi đã arm): hướng mà autopilot muốn.
  - **Điểm đường bay** (cam, khi đã arm): góc phương vị tới điểm đường bay hiện tại.
  - **Hướng đi** (đen, khi trên 1 m/s): hướng phương tiện thực sự đang di chuyển.
  - **Bán kính quay** (xanh lam): cung mà phương tiện bay theo tốc độ và độ nghiêng hiện tại.

- **Chú giải:** bảng nhỏ ghi tên từng màu đường. Bạn có thể ẩn chú giải mà vẫn giữ các đường.

- **Mũi tên gió:** hướng và tốc độ gió cạnh phương tiện, theo ước tính gió của chính nó.

- **Phương tiện khác:** vẽ đường cho các phương tiện khác trong đội bay: tắt, đã chọn hoặc tất cả.

- **Nhãn phương tiện:** hiện nhãn trên mỗi phương tiện với tên, chế độ, độ cao, tốc độ, pin hoặc kết nối. Chọn **Tắt**, **Đội bay** hoặc **Luôn luôn**.

- **Vùng trời và sân bay:** hiện sân bay và các vòng của chúng, và kiểm tra nhiệm vụ với chúng. Dữ liệu vùng trời cần khóa openAIP, còn danh sách sân bay được tải về khi dùng lần đầu.

- **Bản đồ nền:** chọn nhà cung cấp, kiểu đường phố hoặc vệ tinh, và kiểu tối nếu nhà cung cấp có.

> **Ô bản đồ**
>
> Bản đồ nền tải các ô bản đồ từ nhà cung cấp bạn chọn. Nếu không có kết nối internet, hãy tải một khu vực ngoại tuyến trong **Bản đồ › Bản đồ ngoại tuyến** trước khi ra ngoài, hoặc dùng máy chủ ô bản đồ của riêng bạn.

Source: https://docs.uavmatrix.com/vi/mavcraft/fly/
