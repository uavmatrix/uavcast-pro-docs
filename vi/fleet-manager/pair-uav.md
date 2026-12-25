# Thêm drone đầu tiên

> Ghép nối drone UAVcast-Pro vào tổ chức Fleet Manager bằng mã ghép nối 8 chữ số, chọn quyền truy cập VPN và xem drone trực tiếp trên bản đồ đội bay.

Ghép nối liên kết một drone chạy UAVcast-Pro với tổ chức của bạn. Sau khi ghép nối, drone giữ một kết nối xác thực bằng chứng chỉ tới Fleet Manager và tự kết nối lại sau khi khởi động lại hoặc đổi mạng. Mỗi drone chỉ cần ghép nối một lần, mất khoảng hai phút.

Bạn làm việc trên hai thẻ trình duyệt: giao diện web UAVcast-Pro của drone và Fleet Manager. Hãy mở sẵn cả hai.

## Trước khi bắt đầu

- **Đã cài UAVcast-Pro và kích hoạt giấy phép.** UAVcast-Pro sẽ không bắt đầu ghép nối nếu thiếu giấy phép và hiển thị **Không tìm thấy giấy phép hợp lệ. Vui lòng kích hoạt giấy phép trước.** Xem [Kích hoạt giấy phép](https://docs.uavmatrix.com/vi/get-started/license-activation/).
- **Giấy phép thuộc về một thành viên của tổ chức bạn.** Fleet Manager so sánh email của chủ giấy phép trong cửa hàng UAVmatrix với email của các thành viên. Xem [Giấy phép](https://docs.uavmatrix.com/vi/fleet-manager/licenses/).
- **Vai trò Chủ sở hữu hoặc Quản trị viên** trong tổ chức. Người xem không thấy **Ghép nối thiết bị**. Xem [Vai trò và quyền hạn](https://docs.uavmatrix.com/vi/fleet-manager/team/roles-and-permissions/).
- **Drone có internet** qua Ethernet, Wi-Fi hoặc modem di động, với HTTPS đi ra (TCP 443) và TCP **8883** được mở. Cổng 8883 mang kết nối MQTT được mã hóa tới Fleet Manager.
- **Phiên bản UAVcast-Pro 6 mới.** Ghép nối bắt đầu từ **Quản lý → Quản lý đội bay** trong UAVcast-Pro. Arm, disarm và hiệu chuẩn trước chuyến bay từ Fleet Manager cần UAVcast-Pro 6.3.0_rc13 trở lên; Fleet Manager đánh dấu chúng bằng huy hiệu phiên bản trên các drone cũ hơn.

## Ghép nối drone

1. **Lấy mã ghép nối trong UAVcast-Pro.** Mở giao diện web của drone. Trong thanh bên, dưới **Quản lý**, chọn **Quản lý đội bay**, rồi chọn **Kết nối tới Fleet Manager**. UAVcast-Pro sẽ hiển thị **Mã ghép nối** gồm 8 chữ số, bộ đếm **Hết hạn sau** và dòng **Đang chờ Manager xác nhận ghép cặp...**

   ![Thẻ Kết nối tới Fleet Manager trong UAVcast-Pro với nút Kết nối tới Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Quản lý đội bay trước khi ghép nối. Khi chọn Kết nối tới Fleet Manager, mã 8 chữ số, bộ đếm Hết hạn sau và dòng Đang chờ Manager xác nhận ghép cặp... sẽ hiện ra.*

   > **Mã có hiệu lực trong 5 phút**
   >
   > Nếu bộ đếm hết trước khi bạn nhập mã, hãy chọn lại **Kết nối tới Fleet Manager**. Luôn nhập mã đang hiển thị trên màn hình: UAVcast-Pro chỉ chờ mã mới nhất của nó.

2. **Mở Ghép nối thiết bị trong Fleet Manager.** Vào **Đội bay** và chọn **Ghép nối thiết bị**. Trình hướng dẫn **Ghép nối UAV** sẽ mở ra.

3. **Chọn tổ chức.** Ở bước **Tổ chức**, chọn tổ chức mà drone này sẽ thuộc về rồi chọn **Tiếp tục**. Danh sách chỉ hiển thị các tổ chức mà bạn là Chủ sở hữu hoặc Quản trị viên. Nếu bạn chỉ có một tổ chức, Fleet Manager sẽ tự chọn và bỏ qua bước này.

4. **Nhập mã.** Ở bước **Mã ghép nối**, nhập 8 chữ số rồi chọn **Tiếp tục**. Fleet Manager kiểm tra mã và chuyển sang **Xác nhận thiết bị**.

   ![Trình hướng dẫn Ghép nối UAV ở bước Mã ghép nối với mã 8 chữ số đã nhập](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Đội bay → Ghép nối thiết bị, bước Mã ghép nối, với thanh tiến trình cho thấy bước Tổ chức đã hoàn thành.*

5. **Xác nhận thiết bị.** Kiểm tra các thông tin mà UAVcast-Pro đã gửi: **Tên**, **Tên máy**, **Hệ điều hành**, **Kiến trúc** và **Phiên bản UAVcast**. Đảm bảo chúng khớp với drone trước mặt bạn, rồi chọn **Hoàn tất ghép nối**. Nếu tổ chức bạn đã bật VPN, nút sẽ hiển thị **Tiếp tục** và bước tiếp theo là VPN.

   ![Bước Xác nhận thiết bị hiển thị tên, tên máy, hệ điều hành, kiến trúc và phiên bản UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Bước Xác nhận thiết bị: kiểm tra tên, tên máy, hệ điều hành, kiến trúc và Phiên bản UAVcast khớp với drone trước mặt bạn.*

6. **Chọn quyền truy cập VPN (chỉ khi đã bật VPN).** Bước **Kết nối VPN** xuất hiện khi tổ chức đã [bật VPN](https://docs.uavmatrix.com/vi/fleet-manager/network/). Khi VPN bật, các trạm mặt đất trong mạng của tổ chức bạn nhận video và telemetry của drone này trực tiếp, qua 4G, Wi-Fi hoặc vệ tinh, mà không cần chuyển tiếp cổng.

   - **Bật VPN cho UAV này** được đánh dấu mặc định. UAVcast-Pro tham gia VPN của tổ chức bạn ngay sau khi ghép nối.
   - Nếu drone đã ở trong mạng Tailscale, Fleet Manager hiển thị **Phát hiện kết nối VPN sẵn có** cùng máy chủ và IP của mạng đó. Ô đánh dấu chuyển thành **Thay VPN hiện có bằng mạng Fleet Manager** và không được đánh dấu. Chỉ đánh dấu nếu bạn muốn drone rời khỏi mạng hiện tại.

   Chọn **Hoàn tất ghép nối**.

   ![Bước Kết nối VPN với ô Bật VPN cho UAV này được đánh dấu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Bước Kết nối VPN, với ba lợi ích được liệt kê và ô Bật VPN cho UAV này được đánh dấu.*

   > **Thay VPN có thể làm ngắt phiên SSH**
   >
   > Nếu bạn thay kết nối Tailscale hiện có, và phiên SSH hoặc trình duyệt của bạn tới drone đang chạy qua kết nối đó, phiên này sẽ bị ngắt. Hãy kết nối tới drone qua mạng nội bộ trước khi tiếp tục, hoặc dùng địa chỉ VPN mới của nó sau đó.

7. **Đặt tên cho drone.** **Đã ghép nối xong!** xuất hiện cùng ô **Tên UAV**. Nhập một tên mà nhóm bạn nhận ra trên bản đồ, chẳng hạn số hiệu đuôi của khung bay hoặc “Survey-14”, rồi chọn **Lưu**. Tên sẽ được đồng bộ sang UAVcast-Pro khi drone trực tuyến. Chọn **Xem UAV** để mở trang của drone.

   ![Màn hình Đã ghép nối xong với ô Tên UAV và nút Xem UAV](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Đã ghép nối xong! với ô Tên UAV đã được sửa thành một số hiệu đuôi.*

Trong lúc đó, UAVcast-Pro, kiểm tra lại mỗi 5 giây, nhận chứng chỉ và thiết lập kết nối của drone (và khóa VPN, nếu bạn đã chọn VPN). Trang Quản lý đội bay của nó chuyển sang **Đã kết nối**.

## Kiểm tra kết nối

Drone sẽ hiện trên **Đội bay** và **Bản đồ đội bay** sau vài giây. Huy hiệu của drone hiển thị:

| Huy hiệu | Ý nghĩa |
| --- | --- |
| **ĐANG GHÉP NỐI** | Fleet Manager đã cấp chứng chỉ và đang chờ heartbeat đầu tiên của drone. |
| **TRỰC TUYẾN** | Drone đã kết nối. UAVcast-Pro gửi heartbeat mỗi 5 giây. |
| **NGOẠI TUYẾN** | Không nhận được dữ liệu trong 20 giây. Thẻ hiển thị thời điểm drone được thấy lần cuối. |

Nếu huy hiệu vẫn ở **ĐANG GHÉP NỐI** hoặc chuyển sang **NGOẠI TUYẾN**, hãy kiểm tra từ drone xem nó có kết nối được tới Fleet Manager qua cổng 8883 không:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Dòng kết thúc bằng `succeeded!` nghĩa là cổng đã mở. Bất kỳ kết quả nào khác cho thấy tường lửa hoặc nhà mạng đang chặn cổng. Xem [Drone offline trong Fleet Manager](https://docs.uavmatrix.com/vi/troubleshooting/drone-offline-fleet-manager/).

## Gửi video và telemetry tới trạm mặt đất

Ghép nối không bắt đầu luồng nào. Để bay từ QGroundControl hoặc Mission Planner, hãy [kết nối trạm mặt đất](https://docs.uavmatrix.com/vi/fleet-manager/connect-gcs/) vào VPN và thêm một [liên kết luồng](https://docs.uavmatrix.com/vi/fleet-manager/network/stream-bindings/). Fleet Manager cấp cho mỗi liên kết một nhóm cổng riêng (video, chỗ cho camera 2 và âm thanh, cùng telemetry), nên nhiều drone có thể truyền luồng tới cùng một trạm mặt đất cùng lúc. Drone đầu tiên dùng mặc định, 5600 và 14550; hãy đọc các cổng của drone khác trong cột **Cổng** của liên kết.

## Nếu ghép nối thất bại

| Thông báo | Nguyên nhân và cách khắc phục |
| --- | --- |
| **Mã ghép nối không hợp lệ** | Không có mã này. Kiểm tra lại các chữ số, hoặc lấy mã mới trong UAVcast-Pro. |
| **Mã ghép nối này đã hết hạn** | Đã quá 5 phút. Chọn lại **Kết nối tới Fleet Manager** trong UAVcast-Pro. |
| **Mã ghép nối này đã được sử dụng** | Mã đã được dùng rồi, bởi bạn hoặc đồng nghiệp. Kiểm tra drone trong **Đội bay** trước khi ghép nối lại. |
| **Không có thành viên nào của tổ chức này sở hữu giấy phép** | Giấy phép trên drone thuộc về một email không phải là thành viên. Mời người đó vào tổ chức, hoặc nhờ bộ phận hỗ trợ thêm email vào tài khoản của bạn. Xem [Giấy phép](https://docs.uavmatrix.com/vi/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Giấy phép đã hết hạn** / **Giấy phép đã được hoàn tiền** | Giấy phép trên drone không còn hoạt động. Gia hạn giấy phép đó hoặc kích hoạt một giấy phép khác trong UAVcast-Pro. |
| **UAV này đã được ghép nối với một tổ chức** | Drone thuộc về một tổ chức khác. Phải xóa drone ở tổ chức đó trước. Xem [Xóa hoặc chuyển drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/). |
| **Quá nhiều lần thử. Vui lòng đợi một phút rồi thử lại.** | Có hơn 10 lần kiểm tra mã hoặc 5 lần ghép nối trong một phút. Hãy đợi một phút. |

Thêm nguyên nhân và cách kiểm tra: [Mã ghép nối không hợp lệ hoặc đã hết hạn](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/).

## Ghép nối lại cùng một drone

Ghép nối lại drone vào **cùng** một tổ chức sẽ giữ nguyên tên, lịch sử telemetry và liên kết luồng của nó, chỉ làm mới chứng chỉ. Bạn cần làm việc này sau khi chọn **Ngắt kết nối khỏi Fleet** trong UAVcast-Pro, hoặc khi Fleet Manager hiển thị **Cần ghép nối lại**. Xem [Ghép nối lại drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/vi/fleet-manager/pair-uav/
