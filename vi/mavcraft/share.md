# Liên kết chia sẻ và quyền riêng tư

> Cách liên kết chia sẻ MavCraft GCS hoạt động: mã hóa đầu cuối trên máy tính của bạn, máy chuyển tiếp UAVmatrix tại view.uavmatrix.com không đọc được dữ liệu, người xem chỉ được xem, liên kết hết hạn, và những gì được lưu hoặc không được lưu (GDPR).

Ngăn **Chia sẻ** tạo một liên kết web riêng tư tới bản đồ và các phương tiện bạn chọn. Bất kỳ ai bạn gửi liên kết cho đều có thể xem trực tiếp trên trình duyệt, điện thoại hoặc máy tính mà không cần cài đặt gì. Người xem không thể điều khiển bất cứ thứ gì.

Trang này giải thích liên kết hoạt động thế nào, ai vận hành máy chủ mà liên kết đi qua, và chính xác những gì được lưu và không được lưu.

## Tạo liên kết

Mở tab **Chia sẻ** ở mép phải của chế độ xem Bay và chọn:

- **Tiêu đề:** hiển thị ở đầu trang.
- **Phương tiện:** tất cả phương tiện, kể cả những phương tiện kết nối sau này, hoặc chỉ những phương tiện bạn chọn.
- **Nội dung chia sẻ:** vị trí và đường bay, độ cao và tốc độ, trạng thái, nhiệm vụ và hàng rào, video, và vị trí home. Home mặc định là tắt. Mọi thứ bạn bỏ chọn sẽ không bao giờ được gửi đi.
- **Chất lượng video:** Tự động, Thấp, Trung bình hoặc Cao.
- **Liên kết hết hạn sau:** 1, 4, 8 hoặc 24 giờ. Bạn có thể thêm một giờ khi đang chia sẻ, tối đa 24 giờ tổng cộng.
- **Số người xem cùng lúc:** mặc định 25, tối đa 100.
- **Tiếp tục chia sẻ sau khi MavCraft khởi động lại:** liên kết được giữ trong keychain của máy tính và sẽ quay lại khi MavCraft khởi động lần nữa. Nếu không bật, liên kết sẽ hết hạn khoảng 10 phút sau khi MavCraft đóng. Nếu bật, khoảng 1 giờ.

Nhấn **Bắt đầu chia sẻ**, rồi sao chép liên kết hoặc hiện mã QR của nó. **Dừng chia sẻ** kết thúc liên kết ngay lập tức với mọi người.

## Cách hoạt động

![MavCraft mã hóa chế độ xem trên máy tính của bạn và gửi dữ liệu đã khóa tới máy chuyển tiếp UAVmatrix tại view.uavmatrix.com. Máy chuyển tiếp chuyển dữ liệu tới các trình duyệt mở liên kết. Khóa chỉ đi bên trong liên kết mà chính bạn gửi đi.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft tạo một bí mật** trên máy tính của bạn: 22 ký tự ngẫu nhiên. Từ bí mật này, MavCraft suy ra hai thứ: một **channel id**, cho máy chuyển tiếp biết đây là liên kết nào, và một **khóa AES-256-GCM**, dùng để khóa dữ liệu.
2. **MavCraft mã hóa mọi thứ trên máy tính của bạn**, gồm phương tiện, nhiệm vụ, hàng rào và video, trước khi bất cứ thứ gì rời khỏi máy.
3. **Dữ liệu đã khóa được gửi tới máy chuyển tiếp UAVmatrix** tại `view.uavmatrix.com`, rồi chuyển tiếp cho mọi người đang xem liên kết đó. Máy chuyển tiếp chỉ có channel id. Nó không bao giờ có khóa, nên không thể đọc vị trí, tên, video hay bất kỳ thứ gì khác bạn chia sẻ.
4. **Bạn tự gửi liên kết**, qua chat, e-mail hoặc mã QR. Liên kết có dạng `https://view.uavmatrix.com/#…`. Khóa nằm ở phần sau `#`. Trình duyệt không bao giờ gửi phần đó lên máy chủ, nên khóa không bao giờ tới máy chuyển tiếp, Cloudflare hay bất kỳ bên nào ở giữa.
5. **Trình duyệt mở khóa dữ liệu** bằng khóa lấy từ liên kết, rồi hiển thị bản đồ, phương tiện và video.

### Chỉ xem

Trình duyệt của người xem chỉ gửi lại được một thứ: một tín hiệu keep-alive. Không có cách nào gửi lệnh, đổi cài đặt hay chạm tới phương tiện qua liên kết chia sẻ. Bản thân MavCraft chỉ biết có bao nhiêu người đang xem và khi nào liên kết kết thúc.

### Liên kết hết hạn

Liên kết kết thúc khi bạn nhấn **Dừng chia sẻ**, khi hết thời gian (tối đa 24 giờ), hoặc khi MavCraft đã vắng mặt 10 phút (1 giờ nếu bật **Tiếp tục chia sẻ sau khi MavCraft khởi động lại**). Sau đó trang sẽ báo liên kết đã kết thúc. Liên kết đã kết thúc không thể mở lại hay được khôi phục bởi bất kỳ ai, vì vậy hãy tạo liên kết mới nếu bạn muốn chia sẻ lần nữa.

### Ai vận hành máy chuyển tiếp

Máy chuyển tiếp do **UAVmatrix** vận hành, đơn vị này được điều hành bởi **Kodea Solutions Egeland ENK** (Na Uy, org. nr. 911 782 162). Máy chuyển tiếp chạy trên một máy chủ thuê từ **Hetzner Online GmbH**, với **Cloudflare** đặt phía trước để chống các cuộc tấn công. Cloudflare và Hetzner chỉ thấy dữ liệu chia sẻ đã mã hóa, giống như máy chuyển tiếp.

Máy chuyển tiếp là một phần của dịch vụ UAVmatrix. Bản thân MavCraft miễn phí và là mã nguồn mở, còn mã mã hóa nằm trong [kho MavCraft](https://github.com/uavmatrix/mavcraft) công khai (`crates/mavcraft-share`).

## Quyền riêng tư và GDPR

Chúng tôi xây dựng liên kết chia sẻ sao cho chúng tôi **không thể thấy những gì bạn chia sẻ**. Chúng tôi không lưu bất kỳ dữ liệu cá nhân nào về người chia sẻ hoặc người xem. Để vận hành dịch vụ và bảo vệ nó khỏi lạm dụng, máy chuyển tiếp có xử lý một lượng nhỏ dữ liệu kỹ thuật, được liệt kê đầy đủ dưới đây.

### Những gì máy chuyển tiếp không thấy

- Vị trí phương tiện, đường bay, độ cao, tên, nhiệm vụ, hàng rào, vị trí home hoặc video. Các dữ liệu này được mã hóa bằng một khóa mà chúng tôi không bao giờ có.
- Khóa của liên kết hoặc toàn bộ liên kết.
- Tiêu đề của phần chia sẻ.

### Những gì máy chuyển tiếp giữ khi liên kết đang mở

- **Channel id** của mỗi liên kết đang mở, một giá trị băm của mã bí mật mà MavCraft dùng để quản lý liên kết, thời điểm tạo, thời điểm kết thúc, và giới hạn người xem. Dữ liệu này được lưu vào đĩa của máy chủ (`shares.json`) chỉ để các liên kết đang mở vẫn hoạt động nếu máy chuyển tiếp khởi động lại. Nó không chứa khóa và không có thông tin nào về bạn. Dữ liệu bị xóa khi liên kết kết thúc.
- **Id của liên kết đã kết thúc** trong tối đa 25 giờ sau khi kết thúc, để không ai có thể mở một liên kết mới với cùng id. Sau đó id bị xóa.
- **Khung dữ liệu đã mã hóa mới nhất** của mỗi loại (phương tiện, nhiệm vụ, đường bay), chỉ lưu trong bộ nhớ, để người mở liên kết thấy bản đồ ngay lập tức. Dữ liệu vẫn được mã hóa, và biến mất khi liên kết kết thúc.
- **Địa chỉ IP, chỉ lưu trong bộ nhớ,** để giới hạn số liên kết một địa chỉ có thể tạo mỗi giờ và số lượt xem một địa chỉ có thể mở cùng lúc. Chúng không bao giờ được ghi vào đĩa hay nhật ký, và được xóa khi trang xem đóng hoặc sau một giờ.

### Số liệu sử dụng ẩn danh

Máy chuyển tiếp lưu **bộ đếm theo ngày**, không có thông tin nào nhận diện người, liên kết hay địa chỉ IP. Các số liệu này giúp chúng tôi biết tính năng có được dùng và hoạt động tốt không:

- Số liên kết đã tạo, số liên kết đã xem, số lần mở liên kết, số người xem cùng lúc cao nhất, và thời gian các liên kết tồn tại.
- Cách liên kết kết thúc (dừng, hết hạn, hoặc MavCraft đã đóng).
- Phiên bản MavCraft và hệ điều hành của người chia sẻ (ví dụ `0.2.30`, `windows`).
- **Quốc gia** của người chia sẻ và của từng người xem, dưới dạng hai chữ cái (ví dụ `NO`). Thông tin này lấy từ tiêu đề quốc gia của Cloudflare. Bản thân địa chỉ IP không được lưu.
- **Loại thiết bị** của người xem (điện thoại, máy tính bảng hoặc máy tính để bàn) và **trình duyệt** (Chrome, Edge, Safari, Firefox hoặc khác), đọc từ User-Agent của trình duyệt. Bản thân User-Agent không được lưu.
- Video có được chia sẻ và xem hay không, và lượng dữ liệu đã mã hóa được chuyển tiếp.

Các bộ đếm này được giữ trong **400 ngày**, rồi bị xóa. Vì chúng chỉ là tổng theo ngày, nên không thể truy ngược về bạn hay về một liên kết.

### Những gì không được lưu

- **Không có nhật ký truy cập.** Ghi nhật ký truy cập của máy chủ web đã được tắt cho `view.uavmatrix.com`.
- **Không có cookie và không có script theo dõi** trên trang xem. Trang chỉ ghi nhớ lựa chọn bản đồ sáng hoặc tối của bạn trong trình duyệt của chính bạn (local storage).
- **Không có tài khoản.** Bạn không cần đăng nhập để chia sẻ hay xem.

### Các dịch vụ khác liên quan

- **Cloudflare** xử lý kết nối tới `view.uavmatrix.com` và thấy địa chỉ IP của khách truy cập, như với mọi trang web đặt sau Cloudflare. Nó chỉ thấy dữ liệu chia sẻ đã mã hóa. Xem [chính sách quyền riêng tư của Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Ô bản đồ** trên trang xem được tải từ [OpenFreeMap](https://openfreemap.org/), trực tiếp bởi trình duyệt của người xem. Giống mọi dịch vụ bản đồ khác, dịch vụ này thấy địa chỉ IP của người xem và khu vực bản đồ nào đang được hiển thị.

### Quyền của bạn

Cơ sở pháp lý cho dữ liệu kỹ thuật nêu trên là lợi ích chính đáng của chúng tôi trong việc vận hành một dịch vụ hoạt động ổn định và an toàn (GDPR điều 6(1)(f)). Vì chúng tôi không lưu dữ liệu cá nhân về người chia sẻ hay người xem, thông thường sẽ không có gì về bạn mà chúng tôi có thể tra cứu, sửa hay xóa. Nếu có câu hỏi, hãy liên hệ [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) hoặc đọc [chính sách quyền riêng tư của UAVmatrix](https://uavmatrix.com/privacy-policy).

### Giữ liên kết của bạn riêng tư

Bất kỳ ai có liên kết đều có thể xem cho tới khi liên kết kết thúc, vì vậy chỉ chia sẻ với những người bạn tin tưởng. Nếu liên kết đến nhầm người, hãy nhấn **Dừng chia sẻ** rồi tạo liên kết mới.

Source: https://docs.uavmatrix.com/vi/mavcraft/share/
