# Hỗ trợ và FleetBot

> Nhận trợ giúp trong Fleet Manager: hỏi trợ lý FleetBot, mở phiếu hỗ trợ kèm ảnh chụp màn hình, theo dõi trạng thái phiếu và kiểm tra trạng thái hệ thống.

Trợ giúp chỉ cách một cú nhấp trên mọi trang Fleet Manager: nút hỗ trợ tròn ở góc dưới bên phải mở một bảng có hai tab, **FleetBot** và **Phiếu**.

## Hỏi FleetBot

**FleetBot** là trợ lý AI hiểu các trang và tính năng của Fleet Manager. Bạn có thể hỏi những câu như “Làm sao để kết nối trạm mặt đất thứ hai?” và nó sẽ trả lời kèm liên kết tới đúng trang.

![Bảng hỗ trợ ở tab FleetBot với một câu hỏi và câu trả lời có liên kết tới trang Mạng](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Bảng hỗ trợ, tab FleetBot, trả lời cách thêm liên kết luồng kèm liên kết tới Mạng → Liên kết luồng.*

- Nhập câu hỏi vào ô **Hỏi FleetBot...** rồi gửi.
- Mỗi cuộc trò chuyện giữ tối đa 20 tin nhắn, mỗi tin tối đa 2,000 ký tự. Nếu đạt giới hạn, hãy bắt đầu cuộc trò chuyện mới.
- FleetBot có thể sai, nhất là với các con số. Khi nó khác với tài liệu này, hãy tin tài liệu.

> **FleetBot thấy những gì**
>
> FleetBot chỉ nhận những gì bạn gõ trong cuộc trò chuyện, không nhận dữ liệu drone của bạn. Tin nhắn được gửi tới mô hình AI Claude của Anthropic để tạo câu trả lời. Đừng dán khóa xác thực, mật khẩu hay khóa giấy phép.

## Mở phiếu hỗ trợ

1. Mở bảng hỗ trợ và chọn tab **Phiếu**.
2. Chọn **Danh mục**: **Báo lỗi**, **Đề xuất tính năng**, **Hỏi đáp chung** hoặc **Câu hỏi**.
3. Nhập **Tiêu đề** (từ 5 đến 200 ký tự) và **Nội dung** (từ 20 đến 5,000 ký tự). Hãy nêu rõ drone nào, bạn đã làm gì và bạn mong đợi điều gì.
4. Tùy chọn: thêm ảnh chụp màn hình. **Chụp** lấy ảnh màn hình qua trình duyệt (bạn chọn cửa sổ), **Tải lên** đính kèm tệp ảnh tối đa 5 MB.
5. Chọn **Gửi phiếu**.

![Bảng hỗ trợ ở tab Phiếu với các ô danh mục, tiêu đề, nội dung và ảnh chụp màn hình](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Tab Phiếu đã điền dưới dạng Báo lỗi về một drone bị kẹt ở ĐANG GHÉP NỐI, với Chụp và Tải lên cho ảnh chụp màn hình tùy chọn.*

Bạn sẽ nhận được số phiếu như `SUP-7KQ2XA`. Fleet Manager cũng ghi lại trang bạn đang mở và trình duyệt của bạn, để bộ phận hỗ trợ có thể tái hiện lỗi.

> **Kèm nhật ký khi có sự cố trên drone**
>
> Với sự cố phía drone, nhật ký giúp ích nhiều nhất. Phiếu chỉ nhận ảnh, nên hãy gửi email bộ nhật ký UAVcast-Pro (tệp ZIP, xem [Thu thập nhật ký](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/)) hoặc tệp **Tải nhật ký xuống** từ tab **Nhật ký** của drone tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, và ghi số phiếu (ví dụ `SUP-7KQ2XA`) vào tiêu đề email.

## Theo dõi phiếu

**Cài đặt → Hỗ trợ** liệt kê các phiếu của bạn kèm trạng thái: **Đang mở**, **Đang xử lý**, **Đã giải quyết** hoặc **Đã đóng**. Mở một phiếu để xem chi tiết và ảnh chụp màn hình đính kèm. Chọn **Đóng phiếu** khi sự cố đã được giải quyết. Bạn cũng có thể tạo phiếu tại đó bằng **Tạo phiếu hỗ trợ**.

## Ẩn nút hỗ trợ

Chọn biểu tượng ẩn (**Ẩn bong bóng hỗ trợ**) ở đầu bảng, hoặc tắt **Bong bóng trò chuyện hỗ trợ** trong **Cài đặt → Hỗ trợ**. Bật lại tại cùng vị trí đó. Bạn luôn có thể mở phiếu từ **Cài đặt → Hỗ trợ**.

## Cách khác để nhận trợ giúp

- **Trạng thái hệ thống:** **Hệ thống → Trạng thái** hiển thị các sự cố đang diễn ra và đã qua. Nếu nhiều drone cùng lúc ngoại tuyến, hãy kiểm tra mục này đầu tiên. Xem [Chỉ báo trạng thái và thông báo](https://docs.uavmatrix.com/vi/fleet-manager/alerts-and-status/#status-page).
- **Email:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Cộng đồng:** [Discord của UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/vi/fleet-manager/support/
