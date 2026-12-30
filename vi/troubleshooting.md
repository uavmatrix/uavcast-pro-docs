# Khắc phục sự cố

> Sửa lỗi không có video, không có heartbeat MAVLink, sự cố modem và VPN, lỗi giấy phép và ghép nối Fleet Manager. Bắt đầu từ những gì bạn thấy rồi làm theo các bước kiểm tra.

Bắt đầu từ triệu chứng. Mỗi trang dưới đây liệt kê các nguyên nhân có thể theo thứ tự thường gặp ngoài thực tế, cùng các bước kiểm tra được đánh số, dùng đúng nhãn trên giao diện UAVcast-Pro và Fleet Manager.

> **Kiểm tra Bảng điều khiển trước**
>
> Mở **Bảng điều khiển** trong UAVcast-Pro. Thẻ trạng thái tóm tắt drone trong một dòng (**Mọi hệ thống bình thường**, hoặc số lượng sự cố và cảnh báo), và có một hàng cho mỗi mục **Bộ điều khiển bay**, **Trạm mặt đất**, **Di động**, **VPN**, **Hiệu chỉnh RTK**, **Video** và **Nguồn cấp**. Hàng màu đỏ đầu tiên thường là nơi nên bắt đầu.

![Bảng điều khiển UAVcast-Pro với thẻ trạng thái báo 2 sự cố: GPS chưa có fix và VPN chưa kết nối](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Bảng điều khiển → thẻ trạng thái. Các hàng có sự cố chuyển sang màu đỏ và được đếm trong huy hiệu sự cố, ở đây là GPS (chưa có fix) và VPN (chưa kết nối).*

## Tìm theo triệu chứng

| Bạn thấy | Nguyên nhân có thể | Xem |
| --- | --- | --- |
| Telemetry hoạt động, nhưng khu vực video trong QGroundControl hoặc Mission Planner bị đen | **Bật video** đang tắt cho trạm mặt đất đó, sai IP, hoặc tường lửa | [Trạm mặt đất không có video](https://docs.uavmatrix.com/vi/troubleshooting/no-video-in-gcs/) |
| Video đứng hình, có vệt xám hoặc chậm sau vài giây | Bitrate quá cao so với đường truyền, hoặc khung hình khóa quá xa nhau | [Video giật hoặc trễ](https://docs.uavmatrix.com/vi/troubleshooting/choppy-or-delayed-video/) |
| Trang Bộ điều khiển bay báo **Không có heartbeat**, **Đang chờ thiết bị** hoặc **Đang dò tốc độ baud** | Cáp, đấu dây, cổng hoặc tốc độ baud | [Không có heartbeat MAVLink](https://docs.uavmatrix.com/vi/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro hiển thị bộ điều khiển bay là **Đã kết nối**, nhưng trạm mặt đất vẫn chờ | Telemetry không được gửi tới trạm mặt đất, hoặc trạm mặt đất không lắng nghe | [Trạm mặt đất không có telemetry](https://docs.uavmatrix.com/vi/troubleshooting/no-telemetry-in-gcs/) |
| **Không có camera nào** trong **Chọn camera** | Thiếu phần mềm camera CSI, cáp ribbon, hoặc camera USB không được nhận | [Không nhận camera](https://docs.uavmatrix.com/vi/troubleshooting/camera-not-detected/) |
| **Khóa giấy phép không hợp lệ**, **Đã đạt số lần kích hoạt tối đa** hoặc **Kích hoạt giấy phép thất bại** | Khóa sai, hết suất thiết bị, hoặc không có internet | [Giấy phép không kích hoạt được](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/) |
| Modem hiển thị sóng và nhà mạng, nhưng không tải được gì | APN, ưu tiên mạng hoặc dữ liệu SIM | [Modem không có internet](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/) |
| Trình duyệt không mở được `http://<device-ip>/` sau khi cài | Địa chỉ sai, dịch vụ chưa chạy, hoặc cổng đã đổi | [Giao diện web không mở được](https://docs.uavmatrix.com/vi/troubleshooting/web-interface-wont-open/) |
| Trình cài đặt dừng với lỗi | OS 32-bit, không có internet, hoặc thiếu dung lượng đĩa | [Cài đặt bị lỗi](https://docs.uavmatrix.com/vi/troubleshooting/installation-fails/) |
| ZeroTier hoặc Tailscale báo đã kết nối, nhưng bạn không ping hoặc mở được drone | Thành viên chưa được cấp quyền, sai mạng, hoặc trạm mặt đất không ở trên VPN | [VPN đã kết nối nhưng không tới được drone](https://docs.uavmatrix.com/vi/troubleshooting/vpn-cant-reach-drone/) |
| Trạng thái NTRIP không phải **Đang truyền hiệu chỉnh**, hoặc fix không bao giờ đạt **RTK fixed** | Cài đặt caster, GGA, hoặc bộ thu không hỗ trợ RTK | [RTK không nhận hiệu chỉnh](https://docs.uavmatrix.com/vi/troubleshooting/rtk-corrections-not-arriving/) |
| **Điện áp quá thấp - hãy dùng nguồn cấp mạnh hơn** hoặc **Bị giảm tốc (do nhiệt hoặc nguồn)** | Nguồn hoặc cáp yếu, quá nhiệt | [Thiếu điện áp và giảm tốc](https://docs.uavmatrix.com/vi/troubleshooting/undervoltage-and-throttling/) |
| Drone hiện **Ngoại tuyến** trong Fleet Manager | Drone không có internet, cổng MQTT bị chặn, hoặc cần ghép nối lại | [Drone ngoại tuyến trong Fleet Manager](https://docs.uavmatrix.com/vi/troubleshooting/drone-offline-fleet-manager/) |
| **Mã ghép nối không hợp lệ**, **Mã ghép nối này đã hết hạn** hoặc **Không thành viên nào của tổ chức này sở hữu giấy phép** | Mã gõ sai hoặc quá cũ, hoặc giấy phép thuộc về người ngoài tổ chức | [Mã ghép nối không hợp lệ hoặc đã hết hạn](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/) |

## Vẫn chưa khắc phục được?

1. [Thu thập file log](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/). Bản tải về có ảnh chụp `diagnostics.txt` gồm cài đặt và phần cứng của bạn, nên bộ phận hỗ trợ không cần hỏi lại.
2. Gửi tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kèm phiên bản UAVcast-Pro, phần cứng bạn dùng và những gì bạn đã thử. Bạn cũng có thể hỏi trên [Discord UAVmatrix](https://discord.gg/xwqMTXh).

Câu trả lời ngắn cho các câu hỏi thường gặp có trong [Câu hỏi thường gặp](https://docs.uavmatrix.com/vi/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/vi/troubleshooting/
