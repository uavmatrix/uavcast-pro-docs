# Bản đồ

> Chọn nhà cung cấp bản đồ trong MavCraft GCS, bật địa hình 3D và tầm nhìn tổng hợp, tải bản đồ để bay không có internet, và thêm khóa Mapbox, Esri, MapTiler hoặc Google.

Thẻ **Bản đồ** ở mép phải đặt bản đồ bạn thấy. Về những gì được vẽ đè lên, xem [Lớp phủ bản đồ](https://docs.uavmatrix.com/vi/mavcraft/settings/map-overlays/). Mọi cài đặt áp dụng cho mọi bản đồ: Bay, Kế hoạch, 3D và các bản đồ ở cửa sổ riêng.

## Nhà cung cấp bản đồ

![Mục Bản đồ: nhà cung cấp OpenStreetMap, kiểu Đường phố, bản đồ tối tắt, độ cao Terrain Tiles và địa hình cho phương tiện bật](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-base.webp)

- **Nhà cung cấp:** OpenStreetMap dùng được ngay. Một số nhà cung cấp khác cần khóa. Xem [Khóa API](https://docs.uavmatrix.com/vi/mavcraft/settings/map/#api-keys).
- **Kiểu:** đường phố, vệ tinh, lai hoặc địa hình, tùy theo nhà cung cấp.
- **Bản đồ tối:** dễ nhìn hơn vào ban đêm.
- **Độ cao:** độ cao mặt đất lấy từ đâu. Chúng được dùng cho độ cao dưới con trỏ, mặt cắt địa hình trong Kế hoạch và chế độ xem 3D.
- **Địa hình cho phương tiện:** gửi độ cao mặt đất tới phương tiện khi nó yêu cầu, nên bay bám địa hình vẫn hoạt động mà không cần tệp địa hình trên thẻ SD của nó.

| Nhà cung cấp | Phạm vi | Cần khóa | Tải để dùng ngoại tuyến |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Toàn thế giới | Không | Không |
| Kartverket | Na Uy | Không | Có |
| USGS National Map | Hoa Kỳ | Không | Có |
| Esri, Mapbox, MapTiler | Toàn thế giới | Có | Không, nhưng các ô bản đồ bạn đã xem vẫn được lưu tạm |
| VWorld | Hàn Quốc | Có | Không |
| Máy chủ ô bản đồ tùy chỉnh | Tùy bạn chọn | Tùy máy chủ | Nếu máy chủ của bạn cho phép |

## Chế độ xem 3D

![Mục Chế độ xem 3D: địa hình từ AWS Terrain Tiles, Phóng đại, Tòa nhà: Không, OSM buildings hoặc Google Photorealistic 3D, và các ô cho token Cesium ion và khóa Google Maps Platform](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-3d.webp)

Chuyển giữa 2D và 3D bằng nút trên thanh trên cùng. Chế độ xem 3D miễn phí. Bản đồ của bạn được phủ lên mặt đất.

- **Địa hình:** AWS Terrain Tiles không cần khóa và hoạt động ngoại tuyến cho các khu vực bạn đã tải về.
- **Phóng đại:** vẽ đồi cao hơn, để mặt đất dễ đọc hơn. Các con số vẫn giữ nguyên giá trị thực.
- **Tòa nhà và bề mặt 3D:** tòa nhà đơn giản cần một token Cesium ion miễn phí. Google Photorealistic 3D cần khóa Google Maps Platform riêng của bạn, và Google sẽ tính phí sử dụng với bạn.
- **Ngân sách phiên Google hằng tháng của tôi:** MavCraft cảnh báo bạn khi bạn đã dùng 80 % ngân sách này.

Khóa được lưu trong keychain của máy tính này.

Để lấy token Cesium ion, tạo tài khoản tại [ion.cesium.com](https://ion.cesium.com/), mở **Access Tokens** và sao chép token mặc định.

## Tầm nhìn tổng hợp

![Mục Tầm nhìn tổng hợp: Địa hình phía sau HUD bật, Hiển thị chế độ xem địa hình, Góc nhìn khớp HUD, Độ nghiêng camera cố định, đường nhiệm vụ và phương tiện khác bật](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-synth.webp)

Hiển thị địa hình phía trước như nhìn từ phương tiện.

- **Địa hình phía sau HUD:** dùng khi không có video phía dưới HUD.
- **Hiển thị chế độ xem địa hình:** mở địa hình như thể nó là một camera.
- **Góc nhìn** và **Góc nghiêng camera:** đặt giống camera thật của bạn, để hai hình khớp nhau.
- **Đường nhiệm vụ** và **Phương tiện khác và giao thông:** vẽ chúng trong hình địa hình.

Tầm nhìn tổng hợp là công cụ hỗ trợ, không phải cảm biến. Nó không hiển thị cây, cần cẩu hay đường dây điện.

## Bản đồ ngoại tuyến

![Mục Bản đồ ngoại tuyến: bộ nhớ đệm khi duyệt, Tô bóng vùng chưa lưu, và các nút Thêm khu vực, Nhập và Xuất](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-offline.webp)

Tải một khu vực khi ở nhà, rồi bay mà không cần internet.

1. Chọn nhà cung cấp cho phép tải về, như Kartverket, USGS hoặc máy chủ ô bản đồ riêng của bạn.
2. Nhấp **Thêm khu vực** rồi vẽ khu vực đó trên bản đồ.
3. Đặt **Mức zoom**. Số cao hơn cho nhiều chi tiết hơn và tệp tải về lớn hơn. Nhấp **Tải xuống**.

**Tô bóng vùng chưa lưu** vẽ một họa tiết lên các phần bản đồ sẽ trống khi không có internet. **Nhập** mở tệp MBTiles hoặc gói ô bản đồ từ máy tính khác. **Xuất** lưu một gói như vậy.

## Khóa API

![Mục Khóa API với các trường trống cho Mapbox, Esri, MapTiler và VWorld](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-tokens.webp)

Dán khóa của nhà cung cấp bạn muốn dùng, rồi chọn nó trong **Nhà cung cấp**. Các khóa được giữ trên máy tính này.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Dùng public token bắt đầu bằng `pk.`
- **Esri:** một API key từ [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Kiểu Mapbox

![Mục Kiểu Mapbox với các trường Tài khoản và Kiểu](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-mapbox.webp)

Dùng một bản đồ bạn đã tạo trong Mapbox Studio. Trong Studio, mở menu **Share** của kiểu bản đồ và xem URL của kiểu. URL có cả hai giá trị:

```text
mapbox://styles/<account>/<style>
```

Sau đó chọn Mapbox làm nhà cung cấp và **Tùy chỉnh** làm kiểu.

## Máy chủ ô bản đồ tùy chỉnh

![Mục Máy chủ ô bản đồ tùy chỉnh với một trường URL, một trường ghi nguồn và nút Dùng ô bản đồ tùy chỉnh](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-custom.webp)

Gõ địa chỉ máy chủ ô bản đồ của bạn rồi nhấp **Dùng ô bản đồ tùy chỉnh**.

- `{z}`, `{x}` và `{y}` là mức zoom, cột và hàng.
- `{-y}` dành cho máy chủ đếm hàng từ dưới lên (TMS).
- `{s}` dành cho máy chủ có các subdomain a, b và c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Bộ nhớ đệm ô bản đồ

![Mục Bộ nhớ đệm ô bản đồ: Dung lượng đệm đĩa tối đa 1024 MB và dung lượng đệm bộ nhớ tối đa 128 MB](https://docs.uavmatrix.com/vi/img/mavcraft/settings/map-cache.webp)

Ô bản đồ được phép chiếm bao nhiêu dung lượng khi bạn duyệt. Các khu vực ngoại tuyến bạn đã tải về không được tính, và không bao giờ bị xóa bởi giới hạn này.

Source: https://docs.uavmatrix.com/vi/mavcraft/settings/map/
