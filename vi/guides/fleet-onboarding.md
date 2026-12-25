# Đưa đội bay drone lên Fleet Manager

> Lập kế hoạch giấy phép, rồi đặt tên, ghép nối và kết nối hơn 20 drone UAVcast-Pro với UAVmatrix Fleet Manager, kèm vai trò nhóm, VPN của tổ chức và liên kết luồng.

Hướng dẫn này đưa một đội bay, giả sử 20 drone, vào [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/vi/fleet-manager/) trong một lượt: giấy phép, đặt tên, ghép nối, VPN của tổ chức, và kết nối trạm mặt đất với drone. Hướng dẫn giả định mỗi drone đã chạy UAVcast-Pro với bộ điều khiển bay đã kết nối và có truy cập internet.

## 1. Lập kế hoạch giấy phép

Hai quy tắc quyết định một drone có ghép nối được hay không:

- **Mỗi drone cần một giấy phép UAVcast-Pro còn hiệu lực** trên thiết bị. Một giấy phép có thể dùng cho nhiều drone: số **Thiết bị được phép** chính là số suất. Với 20 drone, bạn cần tổng cộng 20 suất, từ một hoặc nhiều giấy phép.
- **Giấy phép phải thuộc về một thành viên của tổ chức** mà bạn ghép nối vào. Fleet Manager đối chiếu địa chỉ e-mail của tài khoản cửa hàng đã mua giấy phép với địa chỉ e-mail của thành viên. Nếu việc mua được thực hiện bằng tài khoản khác, hãy mời tài khoản đó vào tổ chức, hoặc nhờ bộ phận hỗ trợ thêm e-mail dùng để mua vào tài khoản của bạn.

Hãy kiểm tra điều này trước ngày ghép nối: drone có giấy phép thuộc về người ngoài tổ chức sẽ bị từ chối với thông báo **Không thành viên nào của tổ chức này sở hữu giấy phép**.

## 2. Thiết lập tổ chức và nhóm

1. Đăng nhập vào [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) bằng tài khoản uavmatrix.com rồi tạo tổ chức. Xem [Thiết lập tổ chức](https://docs.uavmatrix.com/vi/fleet-manager/set-up-organization/).
2. Trong **Nhóm**, mời các thành viên của bạn. Owner và Admin có thể ghép nối, điều khiển và xóa drone; Viewer chỉ được xem. Xem [Vai trò và quyền hạn](https://docs.uavmatrix.com/vi/fleet-manager/team/roles-and-permissions/).
3. Chia việc ghép nối cho hai hoặc ba Admin nếu bạn có nhiều drone. Mỗi người dùng có thể thực hiện 5 lần ghép nối mỗi phút; giới hạn này chặn việc dò mật mã bằng cách thử liên tục, và cũng làm chậm trường hợp một người ghép nối 20 drone liền nhau.

## 3. Đặt tên cho từng drone trước khi ghép nối

Tên của drone trong UAVcast-Pro sẽ trở thành tên của nó trong Fleet Manager. Hãy thống nhất một mẫu đặt tên, ví dụ `SURVEY-01` … `SURVEY-20`, và dán nhãn khung bay cho khớp.

Trên mỗi drone, mở UAVcast-Pro → **Quản lý đội bay** và điền **Tên thiết bị**. Nếu không đặt tên, drone sẽ hiện theo tên máy chủ của nó. Bạn có thể đổi tên trong Fleet Manager sau này.

## 4. Ghép nối từng drone

Lặp lại cho từng drone. Với hai cửa sổ trình duyệt đặt cạnh nhau (UAVcast-Pro của drone và Fleet Manager), mỗi drone mất khoảng một phút.

1. Trong UAVcast-Pro, mở **Quản lý đội bay** và nhấn **Kết nối tới Fleet Manager**. Một **Mã ghép cặp** gồm 8 chữ số sẽ hiện ra. Mã hết hạn sau 5 phút.
2. Trong Fleet Manager, vào **Đội bay → Ghép nối thiết bị**.
3. Chọn **Chọn tổ chức**, rồi **Nhập mã ghép nối**.
4. **Xác nhận thiết bị**: kiểm tra tên, tên máy chủ, kiến trúc và phiên bản UAVcast, để chắc chắn bạn đang ghép đúng drone mà bạn định ghép.
5. **Kết nối VPN**: đánh dấu **Bật VPN cho UAV này** nếu các trạm mặt đất cần truy cập drone qua VPN của tổ chức. Nếu drone đã dùng Tailscale, **Thay VPN hiện có bằng mạng Fleet Manager** sẽ chuyển nó sang mạng của tổ chức.
6. **Hoàn tất ghép nối**. Trong UAVcast-Pro, **Kết nối Fleet** sẽ đổi thành **Đã kết nối**.

![Trình hướng dẫn ghép nối của Fleet Manager ở bước Xác nhận thiết bị, hiện tên UAV, tên máy chủ, kiến trúc và phiên bản UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Đội bay → Ghép nối thiết bị, bước Xác nhận thiết bị.*

Lỗi và ý nghĩa của chúng: [Mã ghép cặp không hợp lệ hoặc đã hết hạn](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/). Trình hướng dẫn đầy đủ được mô tả tại [Ghép nối UAV đầu tiên](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/).

## 5. Kiểm tra đội bay

Mở **Đội bay**. Mọi drone đều phải được liệt kê là trực tuyến. Trên **Bản đồ đội bay**, mỗi drone xuất hiện tại vị trí GPS của nó khi bộ điều khiển bay đã định vị được. Drone hiện **Ngoại tuyến** nghĩa là 20 giây qua nó chưa báo trạng thái: xem [Drone ngoại tuyến trong Fleet Manager](https://docs.uavmatrix.com/vi/troubleshooting/drone-offline-fleet-manager/).

## 6. Kết nối các trạm mặt đất

1. Vào **Mạng** và nhấn **Bật mạng VPN** nếu VPN của tổ chức chưa được bật.
2. Nhấn **Kết nối thiết bị**, chọn **Trạm điều khiển mặt đất (GCS)** và sao chép **Lệnh kết nối GCS**. Chạy lệnh đó trong terminal **trên laptop của trạm mặt đất**, khi đã cài Tailscale. Đừng dán lệnh vào UAVcast-Pro.
3. Laptop sẽ hiện trong **Trạm mặt đất** khi đã kết nối.
4. Trong **Liên kết luồng**, nhấn **Thêm liên kết luồng** và liên kết từng drone với trạm mặt đất sẽ nhận video của nó. Drone phải đang trực tuyến, vì Fleet Manager đẩy địa chỉ đích tới drone.
5. Mỗi liên kết có một khối cổng riêng trên trạm mặt đất đó: drone đầu tiên dùng mặc định, 5600 (video) và 14550 (telemetry), và mỗi drone tiếp theo nhận khối trống kế tiếp. Thiết lập phần mềm trạm mặt đất với các cổng hiển thị ở từng liên kết.

![Trang Mạng của Fleet Manager với các liên kết luồng nối nhiều drone vào một trạm mặt đất, cổng được gán tự động](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Mạng → Liên kết luồng: mỗi liên kết hiển thị trạm mặt đất và các cổng video, telemetry của nó.*

Chi tiết: [Kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/) và [Liên kết luồng](https://docs.uavmatrix.com/vi/fleet-manager/network/stream-bindings/).

> **Luồng kép và âm thanh**
>
> Mỗi liên kết có một khối cổng riêng trên trạm mặt đất, có chỗ cho camera thứ hai và âm thanh của drone nằm sau cổng video, nhờ đó nhiều drone có thể dùng chung một trạm mặt đất.

## 7. Vận hành hằng ngày

- **Cần ghép nối lại**: khi Fleet Manager hiện huy hiệu này, hãy ghép nối lại drone một lần từ UAVcast-Pro. Drone giữ được tên và lịch sử của nó. Xem [Gỡ hoặc chuyển UAV](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/).
- **Thay thẻ SD hoặc bo mạch của drone** không tự giải phóng suất nào: hãy hủy đăng ký thiết bị cũ trong **Ứng dụng → Quản lý giấy phép → Thiết bị đã kích hoạt** trên bất kỳ drone nào dùng cùng giấy phép, rồi ghép nối thiết bị mới.
- **Làm việc từ xa trên drone**: trang chi tiết UAV trong Fleet Manager có terminal, nhật ký và các thao tác như khởi động lại. Xem [Chi tiết UAV](https://docs.uavmatrix.com/vi/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/vi/guides/fleet-onboarding/
