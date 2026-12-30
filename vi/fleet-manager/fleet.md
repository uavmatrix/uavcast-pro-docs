# Fleet

> Trang Fleet liệt kê mọi UAV trong tổ chức của bạn, kèm trạng thái trực tiếp, pin và lần báo cáo cuối, và là nơi bạn ghép nối drone và mở điều khiển.

**Fleet** (trên thanh bên, **Quản lý đội bay → Đội bay**) hiển thị mọi UAV trong tổ chức đang chọn. Trang này cập nhật trực tiếp, nên bạn có thể để mở trên màn hình lớn cạnh [bản đồ](https://docs.uavmatrix.com/vi/fleet-manager/map/).

![Trang Fleet với lưới thẻ UAV hiển thị trạng thái trực tuyến và ngoại tuyến, pin và lần cuối thấy](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Trang Fleet có UAV (46): thẻ TRỰC TUYẾN kèm mức pin, và thẻ NGOẠI TUYẾN mờ kèm thời gian Lần cuối thấy.*

## Thẻ UAV

Đầu trang hiển thị **UAV (n)**. Mỗi thẻ hiển thị:

- **Tên** và nhãn trạng thái: **TRỰC TUYẾN**, **NGOẠI TUYẾN** hoặc **ĐANG GHÉP NỐI**.
- **Pin** tính theo phần trăm. Dưới 50 % thì chuyển màu vàng, dưới 20 % thì chuyển màu đỏ.
- **Lần cuối thấy**, tính theo thời gian tương đối. Thẻ ngoại tuyến sẽ bị làm mờ.
- **Cần ghép nối lại**, khi drone phải được ghép nối thêm một lần (xem [Ghép nối lại drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Drone được coi là ngoại tuyến sau **20 giây** không nhận được thông điệp nào từ UAVcast-Pro, vì phần mềm này gửi heartbeat mỗi 5 giây.

Mỗi thẻ có hai nút:

- **Vận hành** mở [bảng điều khiển](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remote-control/): chế độ bay, arm và disarm, nhiệm vụ.
- **Chi tiết** mở [trang UAV](https://docs.uavmatrix.com/vi/fleet-manager/fleet/uav-details/): telemetry trực tiếp, Terminal, Nhật ký, Thao tác hệ thống, Đổi tên và Xóa.

## Các nút trên trang

- **Ghép nối thiết bị** mở [trình hướng dẫn ghép nối](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/). Chỉ Owner và Admin.
- **Làm mới** tải lại danh sách.
- **Cần thêm thiết bị?** → **Xem các gói** mở cửa hàng UAVmatrix, nơi bạn mua thêm giấy phép UAVcast-Pro. Xem [Giấy phép](https://docs.uavmatrix.com/vi/fleet-manager/licenses/).

## Banner ghép nối lại

Khi một hoặc nhiều drone dùng chứng chỉ kết nối cũ, một banner ở đầu trang sẽ hiển thị **n UAV cần được ghép nối lại**. Ghép nối lại từng drone trong danh sách một lần; drone vẫn giữ tên và lịch sử. Xem [Ghép nối lại drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Trang Fleet với banner ghép nối lại và nhãn Cần ghép nối lại trên hai thẻ](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Trang Fleet với banner 2 UAV cần được ghép nối lại và nhãn Cần ghép nối lại trên hai thẻ bị ảnh hưởng.*

## Mẹo cho đội bay lớn

- **Đặt tên drone để dễ nhận trên bản đồ.** Tên hiển thị trên nhãn bản đồ và trong các danh sách liên kết. Số đăng ký hoặc vai trò (“Inspection-07”) dễ nhớ hơn tên máy mặc định. Đổi tên ở trang UAV.
- **Gán màu riêng cho từng drone.** Fleet Manager tự động gán màu từ bảng 24 màu. Đặt một màu cố định trong bảng điều khiển (**Đổi màu trên bản đồ**) cho những drone mà nhóm bạn cần nhận ra ngay.
- **Dùng tổ chức để tách khách hàng.** Mỗi drone chỉ thuộc đúng một tổ chức. Nếu bạn vận hành cho nhiều khách hàng và mỗi người chỉ được xem drone của mình, hãy tạo một tổ chức cho mỗi khách hàng.

Source: https://docs.uavmatrix.com/vi/fleet-manager/fleet/
