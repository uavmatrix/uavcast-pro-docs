# Lớp phủ bản đồ

> Hiện vùng trời, sân bay, radar mưa, gió và lưu lượng hàng không trên bản đồ MavCraft GCS, lấy khóa openAIP miễn phí, và chọn nhãn, đường hướng và giá trị mặc định khi lập kế hoạch.

Các mục này trong thẻ **Bản đồ** chọn những gì được vẽ đè lên bản đồ. Về bản đồ, xem [Bản đồ](https://docs.uavmatrix.com/vi/mavcraft/settings/map/).

## Vùng trời và sân bay

![Mục Vùng trời và sân bay: Vùng trời bật, các loại Cấm, Hạn chế, Nguy hiểm, Kiểm soát và Khác, Ẩn trên 1500 m, tô màu, Kiểm tra nhiệm vụ và một trường cho khóa openAIP](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-airspace.webp)

Vùng trời cần một khóa miễn phí từ openAIP:

1. Tạo tài khoản tại [openaip.net](https://www.openaip.net/) và đăng nhập.
2. Mở hồ sơ của bạn và vào **API clients**.
3. Tạo một client rồi sao chép **API key** của nó.
4. Dán vào **Khóa openAIP** rồi nhấp **Lưu**.

Sau đó chọn các loại cần hiện, và ẩn vùng trời bắt đầu cao hơn bạn rất nhiều bằng **Ẩn trên**. **Kiểm tra nhiệm vụ** cảnh báo trong Kế hoạch khi tuyến bay cắt qua vùng trời hoặc gần sân bay.

- **Tải khi bản đồ di chuyển** tải vùng trời của các quốc gia trong khung nhìn, và giữ lại để bay khi không có internet.
- **Tệp OpenAir** nhập tệp từ cơ quan quản lý hoặc câu lạc bộ của bạn. Không cần khóa.
- **Sân bay**, **Bãi đáp trực thăng** và **Vòng quanh sân bay** không cần khóa. Nhấp **Cập nhật** một lần để tải danh sách sân bay.

> **cảnh báo**
>
> Chỉ dùng để lập kế hoạch. Hãy luôn kiểm tra bản đồ chính thức và NOTAM trước khi bay.

## Thời tiết

![Phần đầu mục Thời tiết: radar mưa với nguồn, độ mờ và hoạt ảnh, và gió với độ cao, kiểu, mật độ, thanh thời tiết và dự báo](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-weather-radar.webp)

- **Hiển thị radar mưa:** lượng mưa trong hai giờ gần nhất, chuyển động. **Nguồn radar** cũng có thể là NEXRAD cho Hoa Kỳ, hoặc địa chỉ riêng của bạn.
- **Hiển thị gió:** gió dưới dạng đường hoặc mũi tên chuyển động. **Độ cao: Tự động** bám theo phương tiện của bạn.
- **Thanh thời tiết trên bản đồ:** thanh trượt cho thời gian và độ cao, ngay trên bản đồ.
- **Dự báo:** gió dự báo tới 12 giờ tới.

![Phần thứ hai của mục Thời tiết: vị trí cho bản tin khu vực cất cánh, Mở thông tin bay, Thêm tiện ích thời tiết, và Giới hạn của tôi cho gió, gió giật, mưa, dông, nhiệt độ và chỉ số Kp](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-weather-limits.webp)

**Mở thông tin bay** hiển thị thời tiết tại khu vực cất cánh theo từng giờ và cho biết **Đi**, **Thận trọng** hoặc **Không đi** bằng cách so với **Giới hạn của tôi**. Đặt các giới hạn theo sách hướng dẫn của drone.

Bản đồ gió miễn phí cho mục đích phi thương mại. Người dùng thương mại thêm khóa [Open-Meteo](https://open-meteo.com/en/pricing) của riêng mình ở cuối mục.

## Lớp plugin

Plugin có thể thêm các lớp bản đồ riêng, như NOTAM hoặc lưu lượng tàu thuyền. Khi bạn đã cài một plugin, các lớp đó được liệt kê ở đây, mỗi lớp có một công tắc. Xem [Plugin](https://docs.uavmatrix.com/vi/mavcraft/plugins/).

## Dải telemetry

![Mục Dải telemetry: Hiện trên màn hình Bay bật, cỡ chữ Bình thường, và một hộp kiểm cho mỗi giá trị](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-tele-strip.webp)

Một thẻ nhỏ trên màn hình Bay hiển thị các con số quan trọng nhất. Chọn cỡ chữ và đánh dấu các giá trị bạn muốn.

## Đường hướng

![Mục Đường hướng: công tắc cho các đường hướng mũi, dẫn đường, điểm đường bay, hướng đi và rẽ, cùng màu, độ dài đường, mũi tên gió, chi tiết khi rê chuột, biểu tượng phương tiện và cỡ biểu tượng](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-lines.webp)

Các đường màu cho biết phương tiện đang hướng về đâu và sẽ đi đâu. **Chú giải trên bản đồ** đặt tên các đường lên bản đồ.

Mục này cũng có **Mũi tên gió**, chướng ngại vật từ cảm biến **Tiệm cận**, chi tiết bạn thấy khi rê chuột qua một phương tiện, và kích thước cùng kiểu dáng của biểu tượng phương tiện.

| Đường | Màu | Hiển thị |
| --- | --- | --- |
| Hướng mũi | Đỏ | Mũi đang chỉ về đâu |
| Nav | Xanh lá | Hướng mà bộ điều khiển bay muốn |
| Điểm đường bay | Cam | Hướng tới điểm đường bay hiện tại |
| Hướng đi | Đen | Nơi phương tiện thực sự di chuyển tới |
| Rẽ | Xanh lơ | Đường cong mà nó đang bay |

## Nhãn phương tiện

![Mục Nhãn phương tiện: Hiển thị đặt là Đội bay, với Tên, Chế độ, Độ cao và Pin % được chọn](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-vehicle-label.webp)

Một nhãn phía trên mỗi phương tiện. **Đội bay** hiện nhãn khi có hơn một phương tiện. Nhấp các giá trị bạn muốn trong nhãn. Giá trị từ các script Lua của riêng bạn cũng hiện ở đây:

```lua
gcs:send_named_float("TANK", 7.5)
```

## Lưu lượng ADS-B

![Mục Lưu lượng ADS-B: Hiện lưu lượng bật, Hiện lưu lượng demo, tên gọi và độ cao, và nguồn lưu lượng Chỉ phương tiện](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-adsb.webp)

Hiển thị các máy bay có người lái ở gần bạn. **Nguồn lưu lượng** là nơi chúng đến từ:

- **Chỉ phương tiện:** một máy thu ADS-B trên drone.
- **Đầu thu cục bộ (SBS):** dump1090, readsb hoặc PiAware trong mạng của bạn. Gõ địa chỉ và cổng của nó, thường là `30003`.
- **Internet:** miễn phí, nhưng trễ vài giây và có khoảng trống. Không bao giờ dùng nó để tránh va chạm.

**Hiện lưu lượng demo** hiển thị các máy bay giả, để bạn thấy nó trông như thế nào.

### Tàu lượn và cảnh báo tiệm cận

![Tàu lượn (OGN) với Hiển thị tàu lượn và dù lượn tắt, và khoảng cách cảnh báo tiệm cận: Cảnh báo trong phạm vi 1000 m và 150 m theo độ cao, Khuyến cáo trong phạm vi 3000 m và 300 m theo độ cao](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-ogn.webp)

- **Hiển thị tàu lượn và dù lượn:** thêm các thiết bị theo dõi FLARM, FANET và OGN từ Open Glider Network, qua internet.
- **Cảnh báo trong phạm vi** và **Khuyến cáo trong phạm vi:** máy bay phải ở gần đến mức nào, theo phương ngang và theo độ cao, thì bạn mới được cảnh báo. Bạn cũng nhận được cảnh báo khi hướng đi của nó sẽ đưa nó đến gần như vậy trong vòng 30 giây.

## Lập kế hoạch

![Mục Lập kế hoạch: độ cao mặc định 30 m, độ cao cất cánh 10 m, hệ quy chiếu độ cao Tương đối, kiểm tra độ cao tắt, loại điểm đường bay Thẳng, Giữ, bán kính chấp nhận và tốc độ hành trình](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-planning.webp)

Giá trị khởi đầu cho các điểm đường bay mới trong [Kế hoạch](https://docs.uavmatrix.com/vi/mavcraft/plan/). Các điểm đường bay bạn đã có không thay đổi.

- **Hệ quy chiếu độ cao:** độ cao được tính từ đâu: home, mực nước biển hoặc mặt đất bên dưới.
- **Kiểm tra độ cao:** giữ các điểm đường bay mới ở cùng độ cao so với mặt đất, kể cả trên đồi.
- **Loại điểm đường bay:** **Thẳng** bay từ điểm này sang điểm khác. **Spline** bay theo một đường cong mượt (ArduCopter và Rover).
- **Bán kính chấp nhận:** 0 dùng cài đặt riêng của phương tiện.
- **Tốc độ bay hành trình (để tính thời gian):** chỉ dùng để tính thời gian bay.

## Thông tin con trỏ

![Mục Thông tin con trỏ: hộp thông tin con trỏ bật, vị trí Con trỏ và tọa độ Thập phân](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-cursor-info.webp)

Một hộp nhỏ trên bản đồ Kế hoạch hiển thị vị trí và độ cao mặt đất dưới con trỏ chuột, cùng khoảng cách tới điểm đường bay cuối và tới home. Hộp có thể bám theo chuột hoặc đứng yên ở một góc. **Tọa độ** có thể là thập phân, độ-phút-giây hoặc MGRS.

Source: https://docs.uavmatrix.com/vi/mavcraft/settings/map-overlays/
