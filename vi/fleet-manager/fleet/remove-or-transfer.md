# Ghép nối lại, xóa hoặc chuyển drone

> Ghép nối lại drone khi Fleet Manager yêu cầu, xóa khỏi tổ chức, chuyển sang tổ chức khác hoặc thay máy tính đồng hành.

Mỗi drone chỉ thuộc một tổ chức tại một thời điểm. Trang này hướng dẫn ba việc bạn làm với một drone đã có: ghép nối lại, xóa, và chuyển sang nơi khác.

## Ghép nối lại drone

Ghép nối lại sẽ làm mới chứng chỉ kết nối của drone. Drone vẫn giữ hồ sơ trong Fleet Manager: tên, lịch sử telemetry, các chuyến bay đã lưu và liên kết luồng được giữ nguyên.

Bạn cần làm việc này khi:

- Fleet Manager hiển thị **Cần ghép nối lại** trên drone, hoặc banner **UAV này phải được ghép nối lại** trên trang của drone. Fleet Manager đã chuyển sang chứng chỉ mới hơn, nghiêm ngặt hơn, còn drone này vẫn dùng chứng chỉ cũ.
- Ai đó đã chọn **Ngắt kết nối khỏi Fleet** trong UAVcast-Pro.

![Trang UAV với banner UAV này phải được ghép nối lại](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Trang UAV với banner UAV này phải được ghép nối lại, giải thích các bước Ngắt kết nối khỏi Fleet và Kết nối tới Fleet Manager.*

1. Mở **Quản lý đội bay** trong giao diện UAVcast-Pro của drone rồi chọn **Ngắt kết nối khỏi Fleet**. Xác nhận **Ngắt kết nối khỏi Fleet?** Nếu trang đã hiển thị **Kết nối tới Fleet Manager**, hãy bỏ qua bước này.
2. Chọn **Kết nối tới Fleet Manager** để lấy mã 8 chữ số mới.
3. Vào **Fleet → Ghép nối thiết bị** trong Fleet Manager, chọn **cùng tổ chức** rồi nhập mã. Làm theo trình hướng dẫn như trong [Thêm drone đầu tiên](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/).

Đừng xóa drone trong Fleet Manager trước. Xóa sẽ mất lịch sử của drone; ghép nối lại thì giữ nguyên lịch sử.

## Xóa drone

Dùng mục này khi drone đã ngừng sử dụng, được bán hoặc chuyển sang tổ chức khác. Chỉ Owner và Admin.

1. Mở [trang UAV](https://docs.uavmatrix.com/vi/fleet-manager/fleet/uav-details/) của drone rồi chọn **Xóa**.
2. Xác nhận **Xóa UAV**.

Nếu drone trực tuyến, Fleet Manager trước tiên yêu cầu UAVcast-Pro hủy ghép nối và chờ tối đa 5 giây để nhận phản hồi. Sau đó UAVcast-Pro hiển thị lại **Kết nối tới Fleet Manager** và rời VPN của tổ chức.

Nếu drone ngoại tuyến hoặc không phản hồi, **UAVcast không phản hồi** sẽ hỏi bạn có muốn tiếp tục không. **Vẫn xóa** chỉ xóa drone khỏi Fleet Manager. Sau đó, lần tới khi bạn truy cập được drone, hãy tự chọn **Ngắt kết nối khỏi Fleet** trong UAVcast-Pro. Cho đến khi đó, drone vẫn tưởng mình đang được ghép nối.

![Hộp thoại xác nhận Xóa UAV cảnh báo dữ liệu telemetry và lịch sử lệnh sẽ bị xóa](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Hộp thoại Xóa UAV cho một khung bay đã ngừng sử dụng, cảnh báo toàn bộ dữ liệu telemetry và lịch sử lệnh sẽ bị xóa vĩnh viễn.*

### Xóa sẽ mất những gì

| Bị xóa | Được giữ lại |
| --- | --- |
| Hồ sơ drone và tên của drone | Các mục trong **Hoạt động gần đây** |
| Toàn bộ telemetry và lịch sử bay đã lưu, kể cả các chuyến bay đã lưu | Nhiệm vụ đã lưu (chúng thuộc về tổ chức) |
| Lịch sử lệnh và liên kết luồng | Giấy phép UAVcast-Pro, vẫn được kích hoạt trên drone |
| Thiết bị VPN của drone |  |

> **Không thể hoàn tác**
>
> Không có cách xuất lịch sử bay trước khi xóa drone. Nếu bạn cần dữ liệu, hãy phát lại hoặc ghi lại phần cần thiết từ [Lịch sử bay](https://docs.uavmatrix.com/vi/fleet-manager/map/flight-history/) trước.

## Chuyển drone sang tổ chức khác

Fleet Manager không có nút “chuyển” cho từng drone, vì lịch sử gắn với tổ chức đã ghi lại nó. Để chuyển một drone:

1. Trong tổ chức hiện tại, [xóa drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Lịch sử của drone ở đó sẽ bị xóa.
2. Đảm bảo giấy phép UAVcast-Pro của drone thuộc về một thành viên của tổ chức mới. Xem [Giấy phép](https://docs.uavmatrix.com/vi/fleet-manager/licenses/).
3. Trong tổ chức mới, [ghép nối drone](https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/).

Nếu bạn thử ghép nối một drone vẫn thuộc tổ chức khác, Fleet Manager sẽ dừng lại với thông báo **UAV này đã được ghép nối với một tổ chức**. Chỉ Owner hoặc Admin của tổ chức đó mới có thể giải phóng drone.

Để bàn giao **toàn bộ đội bay** cùng lịch sử (ví dụ khi một công ty được bán), hãy giữ nguyên tổ chức và thay vào đó [chuyển quyền sở hữu](https://docs.uavmatrix.com/vi/fleet-manager/team/#transfer-ownership) cho chủ mới.

## Thay máy tính đồng hành

Fleet Manager nhận diện drone bằng mã thiết bị do UAVcast-Pro tính từ số serial CPU của máy tính đồng hành và đĩa khởi động của nó (thẻ SD hoặc SSD). Một máy tính đồng hành mới, hoặc thẻ SD hay SSD mới trên cùng máy, sẽ xuất hiện như một drone **mới**. Cài lại UAVcast-Pro trên cùng bo mạch và cùng đĩa sẽ giữ nguyên mã thiết bị.

1. Xóa drone cũ trong Fleet Manager (hoặc giữ lại cho đến khi bạn không cần lịch sử của nó nữa).
2. Cài UAVcast-Pro trên máy tính mới và kích hoạt giấy phép. Xem [Kích hoạt giấy phép](https://docs.uavmatrix.com/vi/get-started/license-activation/).
3. Ghép nối nó như một drone mới và tạo lại các liên kết luồng.

Source: https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/
