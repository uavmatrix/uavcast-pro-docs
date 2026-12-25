# Thiết lập tổ chức

> Đăng nhập Fleet Manager bằng tài khoản UAVmatrix, tạo tổ chức chứa drone và nhóm của bạn, rồi chuyển đổi, đổi tên hoặc xóa tổ chức.

Mọi thứ trong Fleet Manager đều thuộc về một tổ chức: drone, nhiệm vụ, mạng VPN, liên kết luồng và thành viên nhóm. Hãy tạo tổ chức trước khi ghép nối drone đầu tiên.

## Đăng nhập

Fleet Manager không có mật khẩu riêng. Ứng dụng đăng nhập bạn bằng tài khoản UAVmatrix, cũng chính là tài khoản bạn dùng tại [uavmatrix.com](https://uavmatrix.com/) để mua và quản lý giấy phép UAVcast-Pro.

1. Truy cập [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) và chọn **Đăng nhập** (hoặc **Bắt đầu**).
2. Đăng nhập trên trang UAVmatrix mà bạn được chuyển tới. Nếu chưa có tài khoản, hãy tạo tài khoản tại đó.
3. Bạn sẽ quay lại **Bảng điều khiển** của Fleet Manager.

> **Đăng nhập bằng email sở hữu giấy phép của bạn**
>
> Fleet Manager chỉ chấp nhận drone khi giấy phép UAVcast-Pro của nó thuộc về một thành viên của tổ chức, được so khớp theo email. Đăng nhập bằng tài khoản dùng để mua giấy phép sẽ giúp bạn tránh phải gửi yêu cầu hỗ trợ sau này. Xem [Giấy phép](https://docs.uavmatrix.com/vi/fleet-manager/licenses/).

Thông tin hồ sơ (tên, email, mật khẩu) được quản lý trong tài khoản UAVmatrix của bạn, không phải trong Fleet Manager. **Cài đặt → Hồ sơ** có liên kết tới đó.

## Tạo tổ chức

1. Mở bộ chuyển tổ chức ở đầu thanh bên và chọn **Tạo tổ chức**. Nếu bạn chưa có tổ chức nào, các trang như **Đội bay** và **Mạng** cũng hiển thị **Chưa có tổ chức** cùng nút **Tạo tổ chức**.
2. Nhập **Tên tổ chức** (từ 2 đến 50 ký tự), ví dụ tên công ty của bạn hoặc “Khảo sát Miền Bắc”. Thêm **Mô tả (không bắt buộc)** nếu bạn muốn.
3. Chọn **Tạo**.

![Hộp thoại Tạo tổ chức với các ô Tên tổ chức và Mô tả](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Hộp thoại Tạo tổ chức đã điền, với tên công ty như Nordic Aerial Survey AS.*

Bạn trở thành **Chủ sở hữu** của tổ chức. Fleet Manager cũng tạo một mạng VPN riêng cho tổ chức ở phía sau. Mạng này vẫn tắt cho đến khi bạn [bật VPN](https://docs.uavmatrix.com/vi/fleet-manager/network/).

> **Mỗi người sở hữu một tổ chức**
>
> Mỗi người dùng chỉ có thể tạo (sở hữu) một tổ chức. Nếu bạn thử tạo tổ chức thứ hai, Fleet Manager sẽ trả lời **Bạn đã sở hữu một tổ chức**. Bạn vẫn có thể là Quản trị viên hoặc Người xem trong bất kỳ số tổ chức khác nào, ví dụ của khách hàng hoặc đối tác.

## Chuyển đổi giữa các tổ chức

Nếu bạn thuộc nhiều tổ chức, bộ chuyển ở đầu thanh bên liệt kê chúng dưới mục **Tổ chức**. Tổ chức bạn chọn sẽ quyết định nội dung hiển thị ở **Đội bay**, **Bản đồ đội bay**, **Nhiệm vụ**, **Mạng** và bảng điều khiển. Fleet Manager ghi nhớ lựa chọn của bạn trong trình duyệt này.

![Bộ chuyển tổ chức ở thanh bên đang mở, liệt kê hai tổ chức](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Bộ chuyển tổ chức đang mở, liệt kê Nordwind Aerial Services và Nordwind R&D Sandbox.*

## Đổi tên hoặc xóa tổ chức

Vào **Cài đặt → Tổ chức**. Thẻ này liệt kê các tổ chức mà bạn là Chủ sở hữu hoặc Quản trị viên.

- **Đổi tên hoặc thay đổi mô tả:** Chủ sở hữu hoặc Quản trị viên. Sửa **Tên** hoặc **Mô tả** rồi chọn **Lưu thay đổi**.
- **Xóa:** chỉ Chủ sở hữu. Chọn **Xóa tổ chức** rồi xác nhận. Thao tác này xóa mọi drone, lịch sử telemetry, nhiệm vụ, liên kết luồng và tư cách thành viên nhóm, và không thể hoàn tác.

![Tab Tổ chức trong Cài đặt với ô tên, mô tả và nút Xóa tổ chức](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Cài đặt → Tổ chức dành cho Chủ sở hữu, với Lưu thay đổi và Xóa tổ chức.*

> **Gỡ ghép nối drone trước khi xóa tổ chức**
>
> Xóa tổ chức không thông báo cho drone. Chúng sẽ tiếp tục cố kết nối lại cho đến khi bạn chọn **Ngắt kết nối khỏi Fleet** trong UAVcast-Pro trên từng drone. Hãy xóa các drone trước từ trang UAV của chúng (xem [Xóa hoặc chuyển drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/)) để Fleet Manager tự gỡ ghép nối cho bạn.

Nếu muốn giao tổ chức cho người khác, hãy [chuyển quyền sở hữu](https://docs.uavmatrix.com/vi/fleet-manager/team/#transfer-ownership).

## Bước tiếp theo

- [Thêm drone đầu tiên](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/)
- [Mời nhóm của bạn](https://docs.uavmatrix.com/vi/fleet-manager/team/)

Source: https://docs.uavmatrix.com/vi/fleet-manager/set-up-organization/
