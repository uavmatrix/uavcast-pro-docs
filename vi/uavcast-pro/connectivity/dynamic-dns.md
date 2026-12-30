# DNS động

> Giữ tên miền luôn trỏ tới IP công khai đang thay đổi của drone bằng DNS động của UAVcast-Pro (No-IP, DynDNS, DuckDNS hoặc URL chung), và khi nào VPN là lựa chọn tốt hơn.

DNS động giữ một tên máy chủ, chẳng hạn `mydrone.ddns.net`, luôn trỏ tới địa chỉ IP công khai hiện tại của drone. UAVcast-Pro kiểm tra IP công khai mỗi 5 phút và cập nhật nhà cung cấp DNS khi IP thay đổi. Mở **DNS động** trên thanh bên.

> **Phần lớn kết nối di động cần VPN thay thế**
>
> DNS động chỉ hữu ích khi IP công khai của drone có thể nhận kết nối từ bên ngoài. Hầu hết nhà mạng đặt SIM sau NAT cấp nhà mạng, nên IP công khai thuộc về nhà mạng chứ không thuộc drone của bạn. Hãy dùng [VPN](https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/vpn/), trừ khi SIM của bạn có địa chỉ IP công khai (thường gọi là “tĩnh” hoặc “M2M”).

DNS động không thay đổi nơi UAVcast-Pro gửi telemetry và video: dữ liệu đó luôn đi tới các địa chỉ IP trên [Trạm mặt đất](https://docs.uavmatrix.com/vi/uavcast-pro/ground-stations/). DNS động dùng để truy cập giao diện web hoặc SSH của drone từ bên ngoài.

## Thiết lập

1. Tạo một tên máy chủ với nhà cung cấp DNS của bạn (No-IP, DynDNS hoặc DuckDNS).
2. Trong UAVcast-Pro, mở **DNS động**. Đặt **Bật DNS động?** thành **Có**.
3. Chọn **Hệ thống DNS** của bạn.
4. Nhập tên tài khoản (ô có nhãn **Cấu hình DNS động**), **Mật khẩu** và tên máy chủ trong **Bí danh**. Với DuckDNS, nhập token vào ô tên người dùng và điền gì đó vào **Mật khẩu** (form bắt buộc phải có, DuckDNS bỏ qua). Các ô được lưu khi bạn rời khỏi từng ô.
5. Chọn **Kết nối** để khởi động trình cập nhật. Trình này gửi IP hiện tại ngay, rồi kiểm tra lại mỗi 5 phút. **Ngắt kết nối** sẽ dừng trình cập nhật.

![Trình quản lý DNS động với Bật DNS động đặt là Không, các ô tên người dùng, mật khẩu và bí danh còn trống, và Hệ thống DNS là noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Trình quản lý DNS động trước khi bật.*

## Tham khảo cài đặt

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Bật DNS động?** | **Không** | **Có**, **Không** |  |
| **Hệ thống DNS** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Chung** |  |
| **URL DNS** | trống | URL cập nhật | Chỉ dùng cho **Chung**. URL cập nhật tương thích DynDNS của nhà cung cấp. |
| **Cấu hình DNS động** (tên người dùng) | trống |  | Tên tài khoản DNS của bạn, hoặc token của bạn với DuckDNS. Giao diện đặt nhãn cho ô này hơi lạ; thực chất đây là tên người dùng. |
| **Mật khẩu** | trống |  | Mật khẩu tài khoản DNS của bạn. Form bắt buộc phải có; DuckDNS bỏ qua. |
| **Bí danh** | trống | tên máy chủ | Tên máy chủ cần cập nhật, ví dụ `mydrone.ddns.net`. |
| Khoảng cách cập nhật | 5 phút | cố định |  |

Dòng **DNS động** trên [Bảng điều khiển](https://docs.uavmatrix.com/vi/uavcast-pro/dashboard/) cho biết trình cập nhật có đang chạy hay không. **Nhật ký thao tác** ghi lại từng lần cập nhật và phản hồi của nhà cung cấp.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/connectivity/dynamic-dns/
