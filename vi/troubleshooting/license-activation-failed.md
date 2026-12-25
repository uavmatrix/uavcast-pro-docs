# Giấy phép UAVcast-Pro không kích hoạt được

> Sửa lỗi Khóa giấy phép không hợp lệ, Đã đạt số lần kích hoạt tối đa và Kích hoạt giấy phép thất bại trong UAVcast-Pro: khóa, internet, suất thiết bị trống và phần cứng đã thay.

Bạn nhập khóa trong **Ứng dụng → Quản lý giấy phép**, nhấn **Xác thực**, và nhận lỗi thay vì **Đã kích hoạt giấy phép thành công**. Cho đến khi có giấy phép còn hiệu lực trên thiết bị này, mọi trang đều đưa bạn về **Ứng dụng**.

> Bạn cần giấy phép UAVcast-Pro để kích hoạt drone. Hãy mua giấy phép tại cửa hàng UAVmatrix.
>
> [Mua UAVcast-Pro](https://uavmatrix.com/vi/checkout) · [Xem gói và giá](https://uavmatrix.com/vi/products)

![Trang Ứng dụng, mục Quản lý giấy phép có ô khóa giấy phép, Chi tiết giấy phép và bảng Thiết bị đã kích hoạt](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Ứng dụng → Quản lý giấy phép trên thiết bị đã kích hoạt: Chi tiết giấy phép và bảng Thiết bị đã kích hoạt, với thiết bị này được đánh dấu Hiện tại.*

| Bạn thấy gì | Nguyên nhân có thể | Bắt đầu tại |
| --- | --- | --- |
| Khóa giấy phép không hợp lệ, hoặc Định dạng khóa không hợp lệ | Gõ sai, có khoảng trắng thừa, hoặc khóa của sản phẩm khác | [Kiểm tra 1](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/#check-1) |
| Đã đạt số lần kích hoạt tối đa | Tất cả suất thiết bị của khóa đang được dùng | [Kiểm tra 2](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/#check-2) |
| Từng hoạt động, nhưng hỏi lại sau khi thay thẻ SD hoặc board mới | Thiết bị được tính là thiết bị mới | [Kiểm tra 3](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/#check-3) |
| Kích hoạt giấy phép thất bại, hoặc không có gì xảy ra | Không có internet, hoặc giờ trên thiết bị sai | [Kiểm tra 4](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/#check-4) |
| Không kết nối được tới dịch vụ giấy phép | Dịch vụ nền của UAVcast-Pro chưa chạy | [Kiểm tra 5](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/#check-5) |
| Trạng thái giấy phép: Đã hết hạn | Giấy phép có thời hạn đã hết | [Kiểm tra 6](https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/#check-6) |

## Kiểm tra 1: Chính khóa

1. Sao chép khóa từ e-mail đặt hàng hoặc từ tài khoản của bạn trên [uavmatrix.com](https://uavmatrix.com/), rồi dán vào ô **Khóa giấy phép**. Gõ tay là nguyên nhân lỗi thường gặp nhất.
2. Đảm bảo không có khoảng trắng trước hoặc sau khóa.
3. Nhấn **Xác thực**.

## Kiểm tra 2: Giải phóng một suất thiết bị

Mỗi giấy phép cho phép một số thiết bị cố định (**Thiết bị được phép**). Khi **Thiết bị còn lại** là 0, việc kích hoạt sẽ thất bại với **Đã đạt số lần kích hoạt tối đa. Hãy hủy kích hoạt thiết bị khác trước, hoặc nâng cấp giấy phép.**

1. Trên bất kỳ thiết bị nào đang kích hoạt giấy phép, mở **Ứng dụng → Quản lý giấy phép → Thiết bị đã kích hoạt**.
2. Tìm thiết bị bạn không còn dùng và nhấn **Hủy đăng ký**. Suất đó được giải phóng ngay.
3. Kích hoạt thiết bị mới.

Nếu bạn không truy cập được thiết bị nào đã kích hoạt, hãy liên hệ **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kèm khóa giấy phép, họ có thể giải phóng một suất giúp bạn. Để thêm suất, hãy mua thêm thiết bị cho giấy phép trên [uavmatrix.com](https://uavmatrix.com/).

## Kiểm tra 3: Bạn đã thay thẻ SD hoặc board

Giấy phép gắn với phần cứng, kể cả thiết bị lưu trữ. Thẻ SD mới, SSD mới hoặc board mới được tính là thiết bị mới và chiếm một suất mới. Hủy đăng ký mục cũ trong **Thiết bị đã kích hoạt** trước hoặc sau khi chuyển, như ở kiểm tra 2. **Giấy phép đã được kích hoạt trên thiết bị này** không phải là lỗi: khóa đã được kích hoạt ở đây rồi.

## Kiểm tra 4: Truy cập internet và giờ

Kích hoạt kết nối tới máy chủ giấy phép của UAVmatrix qua HTTPS (cổng 443), nên thiết bị cần có internet đang hoạt động tại thời điểm đó.

1. Trên thiết bị, chạy `curl -I https://uavmatrix.com`. Bạn sẽ nhận được phản hồi HTTP, không phải timeout.
2. Nếu bạn dùng modem di động, kiểm tra modem thực sự có internet: [Modem không có internet](https://docs.uavmatrix.com/vi/troubleshooting/modem-no-internet/).
3. Kiểm tra ngày bằng `date`. Thiết bị có đồng hồ sai không mở được kết nối HTTPS. Các board không có đồng hồ thời gian thực sẽ lấy giờ từ internet sau khi khởi động, nên hãy đợi một phút sau khi khởi động rồi thử lại.

## Kiểm tra 5: Không kết nối được tới dịch vụ giấy phép

Thông báo này nghĩa là giao diện web không kết nối được với dịch vụ nền của UAVcast-Pro, không phải internet. Hãy khởi động lại dịch vụ và thử lại:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Nếu dịch vụ không giữ được trạng thái **active (running)**, [thu thập log](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) với **Quản lý giấy phép** được chọn.

## Kiểm tra 6: Giấy phép đã hết hạn

Chi tiết giấy phép hiển thị **Trạng thái giấy phép:** và **Ngày hết hạn:**. Giấy phép đã hết hạn phải được gia hạn trên [uavmatrix.com](https://uavmatrix.com/).

> **Hệ điều hành 64-bit**
>
> UAVcast-Pro v6 chỉ chạy trên OS 64-bit. Nếu bạn đã đi tới đây, OS đã ổn; trên OS 32-bit, trình cài đã dừng với *No installation candidate* rồi.

## Vẫn không kích hoạt được?

[Tải log về](https://docs.uavmatrix.com/vi/troubleshooting/collect-logs/) với **Quản lý giấy phép** được chọn. Log chứa mã phản hồi từ máy chủ giấy phép, ví dụ `code 550` khi hết suất. Gửi log cùng bốn ký tự đầu và bốn ký tự cuối của khóa tới **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Dùng Fleet Manager? Một giấy phép kích hoạt được vẫn có thể bị từ chối khi ghép nối. Xem [Mã ghép nối không hợp lệ hoặc đã hết hạn](https://docs.uavmatrix.com/vi/troubleshooting/pairing-code-invalid/).

Xem thêm: [Kích hoạt giấy phép](https://docs.uavmatrix.com/vi/get-started/license-activation/)

Source: https://docs.uavmatrix.com/vi/troubleshooting/license-activation-failed/
