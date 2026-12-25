# Vai trò và quyền hạn

> Bảng quyền đầy đủ cho các vai trò Owner, Admin và Viewer trong Fleet Manager: ghép nối, lệnh bay, terminal, nhiệm vụ, VPN và nhóm.

Fleet Manager có ba vai trò, được đặt riêng cho từng tổ chức. Một người có thể là Admin ở tổ chức này và là Viewer ở tổ chức khác.

| Vai trò | Tóm tắt |
| --- | --- |
| **Owner** | Làm được mọi việc của Admin, cộng thêm xóa tổ chức và chuyển quyền sở hữu. Mỗi tổ chức chỉ có đúng một Owner: người đã tạo tổ chức, hoặc người được chuyển quyền sở hữu. |
| **Admin** | Điều hành đội bay: ghép nối và xóa drone, gửi lệnh, mở terminal, lập và tải lên nhiệm vụ, quản lý VPN và liên kết luồng, và quản lý nhóm. |
| **Viewer** | Chỉ xem. Thấy bảng điều khiển, đội bay, bản đồ trực tiếp, lịch sử bay, nhiệm vụ, mạng và nhóm, nhưng không thể thay đổi hay ra lệnh gì. |

Thành viên mới được mời với vai trò Admin hoặc Viewer. Vai trò Owner chỉ đổi chủ thông qua [Chuyển quyền sở hữu](https://docs.uavmatrix.com/vi/fleet-manager/team/#transfer-ownership).

## Ma trận quyền

Ma trận này lấy từ các quy tắc phân quyền mà Fleet Manager áp dụng trên máy chủ, nên nút bị ẩn không bao giờ là rào cản duy nhất.

| Thao tác | Owner | Admin | Viewer |
| --- | --- | --- | --- |
| **Đội bay và drone** |  |  |  |
| Xem bảng điều khiển, danh sách đội bay, trang UAV và bản đồ trực tiếp | ✓ | ✓ | ✓ |
| Xem phát lại lịch sử bay | ✓ | ✓ | ✓ |
| Lưu, đổi tên và xóa chuyến bay có tên | ✓ | ✓ | – |
| Ghép nối drone (**Ghép nối thiết bị**) | ✓ | ✓ | – |
| Đổi tên drone, đổi màu trên bản đồ | ✓ | ✓ | – |
| Xóa drone | ✓ | ✓ | – |
| **Lệnh** |  |  |  |
| Đổi chế độ bay, RTL, Loiter, Circle | ✓ | ✓ | – |
| Arm, disarm, buộc arm | ✓ | ✓ | – |
| Hiệu chuẩn trước bay | ✓ | ✓ | – |
| Bắt đầu, dừng và đọc nhiệm vụ trên drone | ✓ | ✓ | – |
| Khởi động lại hoặc tắt máy tính đồng hành | ✓ | ✓ | – |
| **Terminal** SSH trên trang UAV | ✓ | ✓ | – |
| **Mở qua Proxy** (giao diện web UAVcast-Pro qua Fleet Manager) | ✓ | ✓ | – |
| **Nhiệm vụ** |  |  |  |
| Xem nhiệm vụ đã lưu | ✓ | ✓ | ✓ |
| Tạo, sửa và xóa nhiệm vụ | ✓ | ✓ | – |
| **Tải lên drone** | ✓ | ✓ | – |
| **Mạng và VPN** |  |  |  |
| Xem trang Mạng, thiết bị và liên kết luồng | ✓ | ✓ | ✓ |
| Xem khóa xác thực VPN và **Lệnh kết nối GCS** | ✓ | ✓ | – |
| Bật VPN, tạo khóa xác thực, **Đẩy lên drone** | ✓ | ✓ | – |
| Đổi tên, đổi loại hoặc xóa thiết bị VPN | ✓ | ✓ | – |
| Thêm, tạm dừng hoặc xóa liên kết luồng | ✓ | ✓ | – |
| Xóa mạng VPN | ✓ | ✓ | – |
| **Nhóm** |  |  |  |
| Xem thành viên và vai trò | ✓ | ✓ | ✓ |
| Mời thành viên (với vai trò Admin hoặc Viewer) | ✓ | ✓ | – |
| Đổi vai trò thành viên (trừ Owner) | ✓ | ✓ | – |
| Xóa thành viên (trừ Owner), thu hồi lời mời | ✓ | ✓ | – |
| Chuyển quyền sở hữu | ✓ | – | – |
| **Tổ chức và cài đặt** |  |  |  |
| Đổi tên tổ chức, sửa mô tả | ✓ | ✓ | – |
| Đổi thời gian lưu telemetry, dọn hoặc xóa lịch sử | ✓ | ✓ | – |
| Xóa tổ chức | ✓ | – | – |
| **Mọi người** |  |  |  |
| Dùng FleetBot, tạo và đóng phiếu hỗ trợ của mình | ✓ | ✓ | ✓ |
| Sửa hồ sơ của mình (trong tài khoản UAVmatrix) | ✓ | ✓ | ✓ |

> **Admin có thể quản lý Admin khác**
>
> Admin có thể mời Admin mới, hạ một Admin khác xuống Viewer và xóa các Admin khác. Chỉ trao vai trò Admin cho những người bạn tin tưởng giao toàn bộ đội bay. Owner là thành viên duy nhất mà Admin không thể thay đổi.

> **Viewer thấy gì**
>
> Viewer thấy các trang giống như vậy, nhưng không có các điều khiển. Bảng điều khiển UAV hiển thị cho Viewer trạng thái trực tiếp và nhật ký, nhưng không có nút chế độ bay, nhiệm vụ hay arm và không có tab Terminal. Ở **Mạng**, Viewer không thấy khóa xác thực VPN: *Chỉ Chủ sở hữu và Quản trị viên mới xem được khóa xác thực VPN.* Fleet Manager cũng kiểm tra mọi lệnh trên máy chủ, nên Viewer không thể gửi lệnh bằng cách nào khác.

## Chọn vai trò cho đội bay doanh nghiệp

| Người | Vai trò gợi ý |
| --- | --- |
| Quản lý đội bay hoặc vận hành | Owner (một người) |
| Phi công, kỹ thuật viên, người ghép nối các khung bay mới | Admin |
| Khách hàng theo dõi công việc của họ trực tiếp, ban quản lý, kiểm toán viên | Viewer |
| Nhà thầu cần bay drone của bạn | Admin, xóa khi công việc kết thúc |

## Không phải vai trò: super admin

Nhân viên UAVmatrix có một vai trò hỗ trợ riêng trên mọi tổ chức. Vai trò này dùng cho các việc hỗ trợ như [thêm email giấy phép bổ sung](https://docs.uavmatrix.com/vi/fleet-manager/licenses/#licenses-bought-with-another-email) vào một tài khoản. Vai trò này không thuộc tổ chức của bạn và không thể được gán.

Source: https://docs.uavmatrix.com/vi/fleet-manager/team/roles-and-permissions/
