# Bản đồ trực tiếp

> Theo dõi mọi drone trong đội bay trên một bản đồ trực tiếp, với vòng trạng thái, đường chỉ hướng, vệt bay 5 phút, chế độ theo dõi và lớp vùng trời OpenAIP.

**Bản đồ đội bay** (trên thanh bên, **Tổng quan → Bản đồ đội bay**) hiển thị mọi drone trong tổ chức đang chọn trên một bản đồ, cập nhật trực tiếp khi telemetry về. Bản đồ này dành cho phòng điều khiển: để mở là bạn thấy ngay chiếc nào đang bay, đang hướng về đâu và chiếc nào cần chú ý.

![Bản đồ đội bay với nhiều điểm đánh dấu drone màu, đường chỉ hướng và vệt bay trên một khu vực](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Bản đồ đội bay ở kiểu Tối trên Cảng Rotterdam: mỗi drone một màu với đường chỉ hướng và vệt bay, cùng các điểm đánh dấu ngoại tuyến màu xám ghi thời gian kể từ lần thấy cuối.*

## Đọc điểm đánh dấu

Mỗi drone được vẽ bằng màu riêng, kèm biểu tượng theo loại phương tiện: quadcopter, hexacopter, máy bay, VTOL, rover, tàu thuyền hoặc tàu ngầm. Các vòng và nhãn quanh điểm đánh dấu báo hiệu sự cố:

| Trên điểm đánh dấu | Ý nghĩa |
| --- | --- |
| Màu riêng của drone, không có vòng | Trực tuyến và bình thường. |
| Điểm đánh dấu màu xám, vòng nét đứt màu xám và nhãn đồng hồ | **Ngoại tuyến**: không nhận được gì trong 20 giây. |
| Vòng màu cam với nhãn **!** | **KHÔNG MAVLINK**: UAVcast-Pro đang trực tuyến nhưng không nhận được telemetry từ bộ điều khiển bay trong 10 giây. Hãy kiểm tra kết nối với bộ điều khiển bay. |
| Vòng nét đứt màu đỏ | **Mất GPS**: không có vệ tinh hoặc không định vị được. |
| Vòng nét đứt màu vàng | **GPS YẾU**: ít hơn 6 vệ tinh hoặc chỉ định vị 2D. |
| Điểm đánh dấu **H** | Vị trí home của drone, được đặt khi drone arm. Đưa chuột vào để xem độ cao (AMSL). |

Bản thân điểm đánh dấu không cho biết drone đã arm hay chưa. Hãy mở cửa sổ bật lên, hoặc dùng [bảng điều khiển](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remote-control/), để xem **Đã arm**.

Nhãn cạnh điểm đánh dấu có dạng `Name • FLIGHTMODE`, thêm **KHÔNG MAVLINK**, **KHÔNG GPS** hoặc **GPS YẾU** khi có, hoặc `Name • OFFLINE • 5 mins ago` với drone ngoại tuyến.

### Đường chỉ hướng và vệt bay

- **Đường chỉ hướng** là một nét đứt có màu của drone, chỉ về phía mũi drone. Đường này bị ẩn khi drone ngoại tuyến.
- **Vệt bay** hiển thị **5 phút** gần nhất của đường bay, dưới dạng nét đứt có màu của drone (màu xám khi ngoại tuyến). Cứ khoảng 11 m di chuyển thì thêm một điểm mới.

## Cửa sổ bật lên của drone

Chọn một điểm đánh dấu để mở cửa sổ bật lên: tên, tổ chức và trạng thái, rồi **Pin**, **Độ cao**, **Chế độ**, **Đã arm**, **GPS** (số vệ tinh và loại định vị: Không định vị, 2D, 3D, DGPS hoặc RTK), **Tín hiệu** và khi drone ngoại tuyến thì là **Lần cuối thấy**. Thông báo trạng thái mới nhất từ bộ điều khiển bay cũng hiện ra, và thường là cách nhanh nhất để đọc lỗi kiểm tra trước khi arm.

**Tín hiệu** là thời gian khứ hồi giữa Fleet Manager và drone, đo mỗi 10 giây: Rất tốt khi dưới 100 ms, Tốt khi dưới 300 ms, Khá khi dưới 600 ms, Kém khi cao hơn hoặc sau ba lần ping không phản hồi.

![Cửa sổ bật lên của drone trên bản đồ với các dòng pin, độ cao, chế độ, đã arm, GPS và tín hiệu, cùng các nút Theo dõi, Lịch sử và Điều khiển](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Cửa sổ bật lên của một drone khảo sát đã arm ở AUTO: Pin 71%, Độ cao 85.5 m, GPS 20 vệ tinh (3D), Tín hiệu 61 ms (Rất tốt), với các nút Theo dõi, Lịch sử và Điều khiển.*

Ba nút:

- **Theo dõi** giữ drone trong khung hình. Xem bên dưới.
- **Lịch sử** mở [lịch sử bay](https://docs.uavmatrix.com/vi/fleet-manager/map/flight-history/) của drone này.
- **Điều khiển** mở [Bảng điều khiển UAV](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remote-control/).

## Theo dõi một drone

Chọn **Theo dõi** trong cửa sổ bật lên. Bản đồ phóng to (ít nhất mức zoom 14) và đưa drone vào giữa, sau đó chỉ di chuyển khi drone đến gần mép màn hình, để bản đồ không bị giật. Một banner **Đang theo dõi *tên*** sẽ hiện ra; chọn **X** trên banner, hoặc **Hủy theo dõi**, để dừng. Mở **Lịch sử** cũng sẽ dừng việc theo dõi.

![Bản đồ đang theo dõi một drone với banner Đang theo dõi ở trên cùng](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Chế độ theo dõi trên một máy bay cánh cố định đang khảo sát một hành lang, với banner Đang theo dõi và vệt bay phía sau.*

## Drone không có GPS

Drone đang trực tuyến nhưng chưa có vị trí sẽ được liệt kê trong hộp **drone không có GPS** trên bản đồ. Chọn một drone để mở bảng điều khiển của nó. Bộ đếm **n drone trên bản đồ** cho bạn biết có bao nhiêu drone đang được hiển thị.

## Cài đặt bản đồ

Chọn nút bánh răng ở góc trên bên phải để mở **Cài đặt bản đồ**. Lựa chọn của bạn được lưu trong trình duyệt này.

| Mục | Tùy chọn | Mặc định |
| --- | --- | --- |
| **Lớp phủ** | **Lớp vùng trời**: vùng trời hạn chế, sân bay, bãi trực thăng | Tắt |
| **Lọc drone** | **Tất cả drone**, **Chỉ trực tuyến** hoặc **Chỉ ngoại tuyến** | Tất cả drone |
| **Tùy chọn điểm đánh dấu** | **Đường chỉ hướng** | Bật |
|  | **Chú thích điểm đánh dấu**: nhãn tên trên điểm đánh dấu | Bật |
|  | **Luôn hiển thị**: hiện nhãn cố định thay vì khi rê chuột | Bật |
|  | **Vệt bay**: đường bay gần đây (5 phút cuối) | Bật |
| **Kiểu bản đồ** | **Vệ tinh**, **Sáng** hoặc **Tối** | Tối |

![Bảng Cài đặt bản đồ với lớp phủ, bộ lọc drone, tùy chọn điểm đánh dấu và kiểu bản đồ](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Bảng Cài đặt bản đồ với Lớp vùng trời bật, Lọc drone đặt ở Chỉ trực tuyến và Kiểu bản đồ là Vệ tinh.*

> **Cho bản đồ đông drone**
>
> Khi có từ 20 drone trở lên trong một khu vực, hãy tắt **Luôn hiển thị** để nhãn chỉ hiện khi rê chuột, và dùng **Chỉ trực tuyến** để ẩn các máy bay đang đỗ.

## Lớp vùng trời

**Lớp vùng trời** vẽ vùng trời hạn chế, sân bay và bãi trực thăng lấy từ OpenAIP lên trên bản đồ. Lớp này xuất hiện từ mức zoom 7 trở lên (gần hơn). Đây là một lớp gộp chung; bạn không thể bật tắt từng nhóm riêng.

> **Không thay thế việc kiểm tra vùng trời chính thức**
>
> Lớp vùng trời chỉ để nắm tình hình. Trước mỗi chuyến bay, hãy kiểm tra NOTAM và bản đồ drone quốc gia hoặc dịch vụ UTM của bạn.

Source: https://docs.uavmatrix.com/vi/fleet-manager/map/
