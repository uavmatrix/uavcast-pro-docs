# Nhật ký thay đổi

> Những thay đổi trong từng bản phát hành UAVcast-Pro v6, từ bản viết lại bằng Rust ở v6.0.0 đến ghi hình, xem lại chuyến bay, âm thanh, RTK qua NTRIP và Fleet Manager.

Tất cả các bản phát hành UAVcast-Pro v6, mới nhất trước. Cập nhật từ **Ứng dụng → Cập nhật ứng dụng**, hoặc chạy lại trình cài đặt.

## v6.6.7 (30 tháng 12 năm 2026)

**Mới**

- **Camera mạng (IP)**: camera IP hoặc gimbal gửi RTSP, nối vào cổng Ethernet của drone hoặc qua switch, nay có thể thêm như mọi camera khác. Trong **Camera → Cài đặt camera**, cả hai khe camera đều có **Camera mạng (RTSP)…**. Hộp thoại tự điền địa chỉ cho camera SIYI, ViewPro, Hikvision, Dahua, Axis và các loại khác, còn **Kiểm tra kết nối** cho biết camera đang gửi gì, hoặc điều gì sai và cần kiểm tra gì. Camera mạng dùng danh sách trạm mặt đất, kết nối trực tiếp, xem trước trực tiếp, ghi hình, luồng kép và chuyển đổi camera bằng công tắc trên RC, và chạy cùng camera USB hoặc CSI. Video H.264 và H.265 được chuyển tiếp nguyên trạng, không mã hóa trên drone. Các cài đặt hình ảnh không áp dụng sẽ bị ẩn, còn **Mã hóa lại trên drone** sẽ hiện lại chúng. Drone đợi camera khi khởi động và tự kết nối lại, còn trang Camera hiển thị trạng thái của từng camera mạng và lý do camera không gửi hình. Mật khẩu của camera được lưu trên drone và không bao giờ hiển thị lại. Âm thanh từ camera mạng hiện chưa được chuyển tiếp. Xem [Camera mạng (IP)](https://docs.uavmatrix.com/vi/uavcast-pro/camera/network-camera/).

**Cải thiện**

- **Trang Quản lý đội bay**: trang được làm lại quanh một việc duy nhất là kết nối drone với Fleet Manager. Mã vẫn còn sau khi tải lại trang, cho biết khi nào đã hết hạn, và mở Fleet Manager với mã đã điền sẵn. **Đã kết nối** giờ có nghĩa là Fleet Manager thực sự nhận được tín hiệu từ drone, chứ không chỉ là drone đã được ghép nối. Xem [Ghép nối Quản lý đội bay](https://docs.uavmatrix.com/vi/uavcast-pro/fleet-pairing/).

**Đã sửa**

- Sau khi mất internet, drone có thể ngừng báo cáo lên Fleet Manager cho đến khi được khởi động lại. Giờ khi internet trở lại, drone tự động báo cáo lại.

## v6.6.6 (25 tháng 12 năm 2026)

**Mới**

- **36 ngôn ngữ**: UAVcast-Pro nay có 36 ngôn ngữ thay vì 10. Các ngôn ngữ mới là tiếng Ả Rập, Bulgaria, Croatia, Đan Mạch, Do Thái, Đức, Filipino, Hàn, Hindi, Hungary, Hy Lạp, Indonesia, Litva, Mã Lai, Na Uy, Nhật, Phần Lan, Pháp, Romania, Séc, Serbia, Slovakia, Thái, Thụy Điển, Ukraina và Việt. Những nội dung còn là tiếng Anh trong các ngôn ngữ khác, chẳng hạn ở trang Quản lý đội bay, cũng đã được dịch. Ngày tháng và số hiển thị theo ngôn ngữ bạn chọn, còn tiếng Ả Rập và tiếng Do Thái được bố trí từ phải sang trái. Một số thông báo do chính drone gửi, ví dụ vì sao kết nối với bộ điều khiển bay thất bại, vẫn bằng tiếng Anh.
- **Menu ngôn ngữ mới**: trang đăng nhập, menu người dùng và trang Ứng dụng nay dùng chung một menu, có lá cờ bên cạnh mỗi ngôn ngữ và ô tìm kiếm. Ngôn ngữ bạn đã chọn trước đó được giữ nguyên.

**Cải thiện**

- Văn bản dài không còn đẩy nút và ô nhập ra khỏi vùng nhìn thấy trên các trang camera, bộ điều khiển bay, NTRIP, quản lý đội bay, trạm mặt đất và bản đồ bay. Trên điện thoại, các công cụ của bản đồ bay từng nằm ngoài màn hình nay đã dùng được.
- Trang Ứng dụng chỉ đề nghị cập nhật khi bản đó mới hơn phiên bản bạn đang có. Drone dùng bản beta không còn được đề nghị một bản ổn định cũ hơn dưới dạng bản cập nhật.

**Đã sửa**

- **Mất micrô chỉ làm mất tiếng camera của chính nó**: khi dùng luồng kép, rút một camera từng làm mất tiếng cả hai và làm gián đoạn hình của camera kia, và âm thanh không trở lại cho đến lần khởi động lại tiếp theo. Giờ camera kia vẫn giữ hình và tiếng, còn micrô bị mất tự hoạt động lại khi được cắm lại. Trang Camera chỉ báo lỗi âm thanh cho camera bị mất micrô.
- Khi drone không kết nối được với máy chủ cập nhật, trang Ứng dụng từng báo rằng bạn đang dùng phiên bản mới nhất. Giờ trang này hiển thị **Không kiểm tra được bản cập nhật** cùng nút **Thử lại**.

## v6.6.5 (22 tháng 12 năm 2026)

**Mới**

- **Âm thanh AAC**: mục Âm thanh trên trang Camera có cài đặt **Định dạng** mới, **Opus** (mặc định) hoặc **AAC**, cho camera 1 và camera 2. Chọn AAC khi máy chủ phát luồng hoặc trình phát không hỗ trợ Opus. Khi đó, máy chủ RTMP có thể nhận hình và tiếng RTSP của drone mà không cần mã hóa lại. AAC cũng được dùng trong bản ghi và âm thanh gửi tới trạm mặt đất, và có độ trễ cao hơn Opus một chút. Xem trước trực tiếp có âm thanh với cả hai định dạng. MavCraft phải được cập nhật để phát được AAC. Xem [Chọn Opus hoặc AAC](https://docs.uavmatrix.com/vi/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 tháng 12 năm 2026)

**Mới**

- **Âm thanh camera qua kết nối trực tiếp**: khi âm thanh của camera được bật và **Kết nối trực tiếp** được bật, MavCraft giờ cũng nhận được âm thanh, kể cả khi **Gửi âm thanh tới các trạm mặt đất** đang tắt. MavCraft phát âm thanh khi bạn bật tiếng cho video đó. Chỉ các trạm mặt đất đã được phê duyệt nhận video mới nhận được âm thanh.
- **Âm thanh cho camera 2**: khi bật luồng kép, mục Âm thanh giờ có **Âm thanh với camera 1** và **Âm thanh với camera 2**. Camera 2 có thể dùng micrô riêng, thiết bị thu âm khác, âm thử nghiệm, hoặc **Cùng âm thanh với camera 1**. Âm thanh của nó phát trong phần xem trước của camera 2 và được gửi tới từng trạm mặt đất ở cổng video + 2 của camera 2 (mặc định 5603). Mỗi phần xem trước hiển thị mức âm thanh riêng.
- **Lật và xoay cho cả hai camera** ở chế độ đổi camera (hai camera, mỗi lần chỉ gửi một camera): trang Camera liệt kê cài đặt của cả hai camera, với nhãn **LIVE** ở camera đang được gửi, nên bạn có thể lật camera 2 mà không cần chuyển sang nó trước.
- **Mọi trang bằng ngôn ngữ của bạn**: khoảng 530 đoạn văn bản mỗi ngôn ngữ vẫn còn bằng tiếng Anh (các trang camera, bảng điều khiển, bộ điều khiển bay, trạm mặt đất, VPN, Ứng dụng và đăng nhập). Giờ chúng đã được dịch sang cả mười ngôn ngữ, và các tên chế độ bay, mô tả và hộp thoại xác nhận trên bản đồ bay cũng vậy. Sau khi cập nhật, trình duyệt tải ngay bản dịch mới.

**Cải thiện**

- **Cập nhật không còn làm treo trang**: màn hình cập nhật dừng ở "Stopping UAVcast services..." (14%) cho đến khi cài xong, và một lần cài lỗi làm trang web và kết nối bộ điều khiển bay bị ngắt. Giờ mọi thứ vẫn chạy trong lúc bản cập nhật được cài, và mỗi dịch vụ khởi động lại một lần trên phiên bản mới ở cuối, nên telemetry và video chỉ tạm dừng vài giây. Tiến trình sẽ bắt kịp nếu trang đã bỏ lỡ một phần.
- **Không có camera**: giờ camera chờ có camera thay vì khởi động lại mỗi 10 giây, nên trang Camera và bảng điều khiển không còn nhảy giữa **LIVE** và dừng. Trang Camera hiện **Đang chờ camera**, bảng điều khiển hiện **Không tìm thấy camera**, và việc truyền sẽ tự bắt đầu khi cắm camera vào.
- **Bảng điều khiển**: không còn hiện sai **Kết nối đã dừng** và **1 vấn đề** trong vài giây đầu sau khi mở, khi bộ điều khiển bay đã kết nối. Thời gian hoạt động hiển thị theo ngôn ngữ của bạn, ghi "1 h 44 min" thay vì "0 days 1 hours 44 minutes". Tên CPU không còn lặp lại tên hãng ("Intel Intel(R) …").
- **Chế độ bay**: ArduPlane giờ liệt kê **Manual** và **Training**, ArduSub liệt kê **Manual**, và decacopter có danh sách chế độ.
- **Mạng**: khi **Giao diện cho luồng truyền** trống, trang sẽ giải thích lý do: NetworkManager không điều khiển giao diện nào trên bo mạch này, nên video và telemetry dùng tuyến mặc định của hệ thống.
- **Nhật ký thao tác** trên trang Bộ điều khiển bay không còn bị lấp đầy bởi thông báo tệp nhiệm vụ mỗi lần mở bản đồ bay.
- Trình cài đặt không còn dừng ở bước đầu trên hệ thống không có lệnh `ping`.

**Đã sửa**

- ArduPilot hiện "No ap_message for mavlink id (252)" mỗi lần kết nối, và thông báo này được chuyển tiếp tới mọi trạm mặt đất. UAVcast-Pro không còn yêu cầu các luồng mà ArduPilot không có.
- **RTL** trên sub luôn bị từ chối; giờ nó chuyển sang chế độ Surface. **Loiter Unl** trên rover luôn bị từ chối; giờ nó chuyển sang chế độ Loiter.
- HDOP và VDOP hiển thị lớn gấp 100 lần (ví dụ 121.00 thay vì 1.21), và thẻ trên bản đồ ghi HDOP bằng mét.
- Độ cao và tốc độ leo khi ở dưới đất có thể hiện "-0.0".
- Trên máy bay cánh cố định, khung tốc độ không khí trên HUD bị lệch khỏi đường tâm và "GS" bị vẽ đè lên thang đo.
- Kiểm tra kết nối bộ điều khiển bay hiển thị tên cổng hai lần, ví dụ "Hardware UART (ttyS0) (ttyS0)".
- Liên kết **supported devices** trên trang Modem không làm gì cả, và các trường PPP bị chật.

## v6.6.3 (17 tháng 12 năm 2026)

**Cải thiện**

- **Luồng kép vẫn chạy khi một camera mất kết nối**: với hai camera USB, rút một camera (hoặc một đầu nối lỏng bị rung trong chuyến bay) làm dừng cả hai, và camera thứ nhất chỉ hoạt động lại sau khi camera thứ hai được tháo bằng tay. Giờ chỉ camera bị mất mới dừng. Camera còn lại vẫn tiếp tục gửi tới mọi trạm mặt đất và phần xem trước của nó, và âm thanh không bị tạm dừng. Camera bị mất tự quay lại khi được cắm lại, kể cả khi nó xuất hiện dưới một thiết bị `/dev/video` khác. Một camera bị thiếu hoặc không mở được khi khởi động không còn ngăn camera kia bắt đầu.
- **Danh sách camera luôn được cập nhật**: danh sách camera trên trang Camera được làm mới khi bạn mở menu camera và mỗi 15 giây, nên camera cắm sau đó sẽ hiện trong **Thêm camera**.
- **Lật cho camera USB**: **Lật ngang** và **Lật dọc** giờ có trên trang Camera (và trong cài đặt luồng kép) cho cả camera USB, không chỉ camera Raspberry Pi. Nếu hình bị soi gương và chữ bị ngược, hãy bật **Lật ngang**.
- **Xoay rõ ràng hơn**: các nút **Xoay** giờ cho biết camera được gắn thế nào, nhìn từ phía sau camera: **Thẳng đứng**, **Xoay phải**, **Úp ngược** hoặc **Xoay trái**, kèm một hình nhỏ. Video được xoay lại cho thẳng.

**Đã sửa**

- Khi xử lý video bằng phần cứng (GPU), phép xoay bị bỏ khi có lật đi kèm, nên 180° cộng **Lật ngang** chỉ cho ra phép lật. Giờ cả xoay và lật đều được áp dụng, giống như khi xử lý bằng phần mềm.

## v6.6.2 (14 tháng 12 năm 2026)

**Đã sửa**

- **Xem trước trực tiếp trên Raspberry Pi**: phần xem trước trên trang Camera của Raspberry Pi và các bo arm64 khác hiện "could not load reader.js" và không phát gì. Giờ đã hoạt động lại, và phần xem trước tự thử lại nếu trình phát không tải được ngay từ đầu, kể cả trong cửa sổ đã lưu lỗi cũ.
- **Video mượt từ camera USB khi Tốc độ khung hình ở Tự động**: chế độ Tự động có thể chọn một chế độ thô mà camera chỉ chạy được ở 5 fps (thường gặp ở 1080p qua USB 2.0), nên video bị giật và đứng hình vài giây sau mỗi gói tin bị mất. Giờ Tự động dùng MJPEG ở cùng kích thước, với tốc độ tốt nhất lên tới 30 fps, và gửi một khung hình khóa mỗi giây để hình phục hồi nhanh.
- **Chẩn đoán trực tiếp** trên trang Camera hiển thị tốc độ bit thực và trạng thái gửi cho từng trạm mặt đất. Trước đây, các trạm có thể hiện khoảng 1 kbit/s và **Không gửi** trong khi video vẫn đang đi ra.

## v6.6.1 (13 tháng 12 năm 2026)

**Mới**

- **Cập nhật có chữ ký**: mọi bản cập nhật UAVcast-Pro giờ đều được UAVmatrix ký, và drone kiểm tra chữ ký trước khi xóa hoặc giải nén bất cứ thứ gì. Bản cập nhật không qua được kiểm tra, hoặc được làm cho kênh, loại bo mạch hoặc phiên bản khác, sẽ bị từ chối, và drone tiếp tục chạy phiên bản đang có. Lệnh cài đặt cũng kiểm tra chữ ký.

**Cải thiện**

- Khi cập nhật lỗi, trang Ứng dụng giờ cho biết lý do: tải xuống thất bại, gói không qua kiểm tra chữ ký, hoặc quá trình cài bị dừng giữa chừng.

## v6.6.0 (11 tháng 12 năm 2026)

**Mới**

- **Kết nối trực tiếp**: bay với MavCraft qua 4G/5G ở bất cứ đâu, không cần thiết lập VPN. Bật trong **Trạm mặt đất → Kết nối trực tiếp**, dán **Connect ID** của drone vào MavCraft, rồi phê duyệt trạm mặt đất bằng cách nhập mã sáu chữ số mà trạm hiển thị. Kết nối được mã hóa đầu cuối (với trao đổi khóa kháng lượng tử) và đi trực tiếp giữa hai bên; máy chủ UAVmatrix chỉ giới thiệu hai đầu, và chuyển tiếp dữ liệu khi đường trực tiếp bị chặn. Bật tính năng này cần tài khoản quản trị viên, và kết nối sẽ tắt trên drone không có tài khoản như vậy.
- **Trạm mặt đất** được thiết kế lại: các đích IP nằm trong một bảng, mỗi dòng có công tắc bật/tắt, và một ngăn bên để thêm hoặc sửa một đích, có cài sẵn cho Mission Planner, QGroundControl và MavCraft. **Tôi cần cái nào?** mở một sơ đồ động giải thích đích IP và Kết nối trực tiếp.
- **Bảng điều khiển** được thiết kế lại thành đường kết nối trực tiếp: bộ điều khiển bay và camera, thiết bị này, từng mạng (di động, Ethernet, Wi-Fi, VPN), rồi trạm mặt đất và RTK, kèm trạng thái của từng cái và dữ liệu chạy giữa chúng. Lưu lượng mạng theo từng giao diện, bộ nhớ và dung lượng lưu trữ nằm ở dưới.
- **Giao diện cho luồng truyền** trên trang Mạng: chọn thứ tự Ethernet, Wi-Fi và di động, tắt một giao diện, và dùng **Chuyển đổi dự phòng tự động** để bỏ qua giao diện không có internet. Khi chưa lưu thứ tự, Ethernet và modem giờ đứng trước Wi-Fi, nên luồng truyền không còn bám vào Wi-Fi nhà khi cắm modem.
- **VPN** có trang riêng trong **Mạng → VPN**, với các bước thiết lập 1-2-3 cho ZeroTier hoặc Tailscale và địa chỉ VPN của drone kèm nút sao chép.
- Trang **Camera** được thiết kế lại: mọi cài đặt nằm trong một danh sách, còn xem trước trực tiếp, trạng thái luồng và nơi video được gửi đi được ghim ở bên phải.
- **Mã hóa video bằng phần cứng**: camera mã hóa H.264 trên GPU hoặc bộ mã hóa video của bo mạch khi có (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, camera USB của Raspberry Pi 4 và các bộ mã hóa V4L2 khác), giúp tốn ít CPU hơn nhiều. UAVcast-Pro kiểm tra xem bộ mã hóa có theo kịp tốc độ khung hình hay không, nếu không sẽ chuyển sang phần mềm. Chọn bằng cài đặt mới **Bộ mã hóa**; trang Camera cho biết đang dùng bộ nào và vì sao.
- **Chẩn đoán trực tiếp** trên trang Camera: CPU của camera, tốc độ khung hình và tốc độ bit so với cài đặt, dữ liệu camera gửi đi, số khung hình bị rơi, bộ mã hóa đang dùng, và trạng thái gửi của từng trạm mặt đất.
- Trình phát **Xem trước trực tiếp** có độ trễ thấp hơn: nó hiển thị độ trễ hiện tại và tự bắt kịp khi bị tụt lại.
- **Tên bo mạch**: đặt tên cho từng drone trong **Ứng dụng → Tên bo mạch**. Tên hiện trên thanh trên cùng và tab trình duyệt, và được gửi tới Fleet Manager và MavCraft.
- Trang **Ứng dụng** được thiết kế lại, với thông báo giấy phép rõ ràng: mỗi vấn đề (khóa không rõ, đã dùng hết drone, hết hạn, không có internet) cho biết chuyện gì đã xảy ra và có nút để khắc phục. **Đổi khóa** bắt đầu từ toàn bộ khóa hiện tại (chỉ dành cho quản trị viên).
- **Trang đăng nhập** mới: Tab chuyển thẳng từ tên người dùng sang mật khẩu, **Alt+F8** hiện hoặc ẩn mật khẩu, và khi cài mới thì được yêu cầu tạo tài khoản quản trị.
- **Bản đồ bay**: mỗi phương tiện có biểu tượng cho loại khung (quad, hexa, octo, heli, plane, VTOL, rover, boat, sub và nhiều loại khác), và phương tiện mất kết nối sẽ bị làm mờ tại vị trí cuối cùng và đánh dấu **Không có kết nối**.

**Cải thiện**

- **Camera tự khởi động** sau khi khởi động lại hoặc cập nhật. **Dừng** được ghi nhớ cho đến khi bạn nhấn **Bắt đầu**, và thay đổi cài đặt camera được áp dụng mà không cần khởi động lại thủ công.
- Một trạm mặt đất chậm không còn làm nghẽn video của các trạm khác hay phần xem trước trực tiếp.
- **Camera USB**: các chế độ mà camera chỉ cung cấp dưới dạng MJPEG giờ đã hoạt động, và có thể chọn 5, 10 và 15 fps.
- **Bộ điều khiển bay qua cáp USB-to-serial** (FTDI, CP210x, CH340, PL2303) hoạt động ổn định hơn: trình cài đặt ngăn trình quản lý modem và driver braille chiếm các cổng này, và đặt độ trễ FTDI thấp hơn. Trên máy tính x86, **Serial tự động** thử cáp USB-serial trước, và các cổng serial trống không còn được đề xuất nữa.
- UAVcast-Pro giờ chạy **hoàn toàn bằng Rust** trên drone (không còn Node.js, Redis hay Python), và gói tải về nhỏ hơn khoảng 25 MB.
- Giao diện trình cài đặt mới trong terminal: danh sách bước kèm tiến trình, phần tóm tắt với địa chỉ web ở cuối, và một thẻ lỗi rõ ràng nếu có gì hỏng.
- Quay lại phiên bản cũ hơn, từ trang Ứng dụng hoặc bằng trình cài đặt, đã hoạt động trở lại.
- Các nút **Sao chép** hoạt động khi mở UAVcast-Pro qua `http://` thường. Nếu trình duyệt vẫn chặn việc sao chép, văn bản sẽ được chọn sẵn cho bạn.
- Cài đặt **Ngôn ngữ** không còn bị trống khi cài mới và ngôn ngữ trình duyệt không thuộc mười ngôn ngữ được hỗ trợ.
- Tệp chẩn đoán trong bản tải nhật ký có thêm chi tiết về hệ thống, USB, thiết bị video và SSH để hỗ trợ.
- Các trang được thiết kế lại có nhãn **Mới** ở thanh bên cho tới khi bạn mở chúng.
- Đã gỡ bỏ phần hướng dẫn tham quan.

## v6.5.3 (4 tháng 12 năm 2026)

**Mới**

- Công tắc **Luồng RTSP** trên trang Camera, với tên người dùng và mật khẩu tùy chọn. Các thiết bị khác chỉ kéo được video qua RTSP (cổng 8554) khi công tắc đang bật, và nếu đã đặt tên người dùng thì chúng phải đăng nhập. Phần xem trước trực tiếp trên trình duyệt không bị ảnh hưởng. **RTSP tắt sau khi cập nhật**: nếu máy tính ghi hình, trình phát video hoặc trạm mặt đất kéo video qua RTSP, hãy bật **Luồng RTSP**.
- **Cảnh báo failsafe trong Fleet Manager**: khi bộ điều khiển bay kích hoạt failsafe, drone báo lại và Fleet Manager hiện **Failsafe đang kích hoạt** kèm lý do, ví dụ *Failsafe radio*. Cảnh báo được xóa khi bộ điều khiển bay xóa failsafe.
- **Tốc độ không khí cho máy bay cánh cố định và VTOL**: góc nhìn buồng lái và trình phát xem lại chuyến bay hiển thị tốc độ không khí trước, tốc độ mặt đất ở dưới. Tốc độ mặt đất được đánh dấu là không đáng tin khi không có định vị GPS 3D.

**Cải thiện**

- Các trạm mặt đất **Chỉ đọc** không còn thay đổi được gì trên phương tiện: ghi tham số, tải nhiệm vụ lên, lệnh và ghi đè RC từ các trạm này đều bị chặn. Trước đây, Chỉ đọc không chặn việc ghi tham số.
- Trình cài đặt giờ hoạt động trên **mọi bo arm64** (Jetson, Orange Pi, Banana Pi và các loại khác), không chỉ trên Raspberry Pi. Gói camera Raspberry Pi và thiết lập cổng serial chỉ được áp dụng trên Pi.
- **Cổng máy chủ** tùy chỉnh trên trang Ứng dụng được giữ lại khi bạn cập nhật (các phiên bản trước đặt lại thành 80). Chỉ chấp nhận số cổng nguyên từ 80 đến 65535.
- **Gỡ cài đặt** hoạt động trở lại. Lệnh sẽ hỏi xác nhận, và giữ lại các bản ghi chuyến bay của bạn trừ khi bạn thêm `--delete-recordings`.
- **RTK**: các thông điệp hiệu chỉnh lớn (như MSM7 với nhiều vệ tinh) giờ được chuyển cho GPS thay vì bị bỏ.
- Khi phiên đăng nhập của bạn hết hạn, UAVcast-Pro giờ hiện **bạn đã bị đăng xuất** và mở trang đăng nhập, rồi đưa bạn quay lại trang đang xem. Trước đây, việc này hiện các lỗi không liên quan như *Insufficient permissions*.
- Cổng video của Camera 2 được đặt bằng tay sẽ được giữ lại khi Fleet Manager cập nhật các đích trạm mặt đất.
- Sửa các liên kết tới tài liệu.

## v6.5.2 (21 tháng 11 năm 2026)

- Đã sửa: bật camera có thể hiện **"Insufficient permissions"**.
- Đã sửa: camera dừng khi tắt **xem trước trực tiếp** trong lúc đang ghi. Video gửi tới trạm mặt đất giờ vẫn chạy tiếp, và phần xem trước cùng việc ghi tự quay lại khi máy chủ video sẵn sàng trở lại.
- Đã sửa: dịch vụ camera có thể bị treo sau khi video tự khởi động lại, cho đến khi dịch vụ được khởi động lại.

## v6.5.1 (16 tháng 11 năm 2026)

**Mới**

- **Ghi hình camera**: ghi camera 1 và camera 2 chỉ bằng một cú nhấn từ bản đồ bay, hoặc tự động khi drone đã arm. Việc ghi dùng luồng đã được mã hóa, nên không tốn thêm CPU và không bao giờ làm gián đoạn video trực tiếp gửi về trạm mặt đất.
- **Quản lý bộ nhớ**: ghi vào ổ trong hoặc ổ USB hay SSD, giữ một khoảng dung lượng trống dự trữ, và tự động xóa các bản ghi cũ nhất trước khi đĩa đầy (hoặc dừng ghi thay vì vậy).
- Trang **Camera → Bản ghi**: mỗi chuyến bay kèm video và telemetry, ảnh thu nhỏ, huy hiệu trực tiếp khi đang ghi, tải xuống MP4, và xóa (chỉ video, hoặc video và telemetry).
- **Trình phát xem lại chuyến bay**: video của một chuyến bay cùng đường bay trên bản đồ, góc nhìn buồng lái và dữ liệu bay trên một dòng thời gian, với các dấu arm/disarm và chế độ bay, tốc độ 0,5×–4× và bố cục hai camera.
- Cài đặt **Ghi telemetry**: khi đã arm (mặc định), luôn khi đang kết nối, hoặc tắt.
- Nút **ARM / DISARM** trên bản đồ bay, luôn có bước xác nhận. Các kiểm tra an toàn của bộ điều khiển bay vẫn là yếu tố quyết định.
- Danh sách **Thông báo** trên bản đồ bay: mọi thông báo của bộ điều khiển bay, với các vấn đề pre-arm hiện tại được hiển thị riêng. Các thông báo đến dồn dập không còn bị mất.
- **APN tự động**: để trống APN và UAVcast-Pro sẽ tìm đúng APN cho SIM của bạn rồi ghi nhớ lại.

**Cải thiện**

- **Xóa nhiệm vụ** giờ xóa nhiệm vụ khỏi bộ điều khiển bay và chờ xác nhận; trước đây nó chỉ ẩn nhiệm vụ trên bản đồ.
- Độ cao **AGL** giờ hiển thị độ cao so với điểm cất cánh (trước đây hiển thị độ cao so với mực nước biển).
- **Góc nhìn buồng lái** được thiết kế lại để không có chữ nào chồng lên nhau ở mọi kích thước bảng; ngăn bên có tay cầm rõ ràng để đổi kích thước.
- **Cửa sổ camera** được thiết kế lại: giữ đúng hình dạng của camera (không có viền đen), với các nút điều khiển hiện khi rê chuột.
- **Giảm độ trễ video trên Raspberry Pi 5**: tốn khoảng một nửa CPU, không đệm khung hình, và đạt đủ tốc độ khung hình trên camera CSI.
- Phần xem trước trực tiếp tự phục hồi nếu máy chủ video khởi động lại.
- Người dùng **chỉ đọc** có thể xem mọi thứ nhưng không còn điều khiển được drone hay bản ghi.
- Đã sửa tự động kết nối modem trên Ubuntu và các hệ thống netplan khác; modem cắm vào giờ mặc định tự kết nối.
- Kết nối modem ổn định hơn, kể cả với các modem đã kết nối nhưng không nhận được địa chỉ internet.
- Trang modem hiển thị thông tin ngay khi mở.
- Phiên bản đã cài được hiển thị ở thanh bên.

## v6.5.0 (9 tháng 11 năm 2026)

- **Âm thanh camera** mới: âm thanh từ micrô USB hoặc micrô tích hợp của camera USB, được mã hóa bằng Opus. Micrô của chính camera sẽ được chọn tự động khi camera có micrô.
- Âm thanh được gửi trong **xem trước trực tiếp** (bật tiếng trình phát để nghe) và có thể gửi tới mọi trạm mặt đất dưới dạng luồng RTP/Opus riêng trên **Cổng video + 2** cho các trình nhận GStreamer hoặc VLC.
- **Chỉ báo âm thanh** mới trên trang Camera: đồng hồ mức âm trực tiếp, thiết bị đang dùng, và lý do dễ hiểu nếu âm thanh không thể bắt đầu. Micrô bị lỗi không bao giờ làm gián đoạn video.
- Chọn một camera không thể cho ra độ phân giải đã cấu hình sẽ không còn làm dừng video: luồng chuyển về kích thước lớn nhất được hỗ trợ và nhật ký cho biết nên chọn độ phân giải nào.
- Lỗi video nghiêm trọng giờ tự khởi động lại pipeline.
- **Phục hồi NTRIP/RTK nhanh hơn**: sau khi internet rớt thoáng qua, hiệu chỉnh tiếp tục trong vài giây thay vì tới khoảng 18 phút. Kết nối máy chủ im lặng được phát hiện trong vòng 15 s và kết nối lại.
- **Công tắc telemetry giờ kiểm soát hoàn toàn quyền truy cập**: bộ định tuyến telemetry không còn nhận kết nối TCP trên cổng 5760, nên trạm mặt đất có telemetry bị tắt sẽ không nhận được dữ liệu. Nếu bạn đã kết nối qua TCP 5760, hãy thêm máy tính của bạn làm trạm mặt đất và kết nối qua UDP.
- Tắt **Bật điểm cuối** trên một trạm mặt đất giờ cũng dừng video và âm thanh của trạm đó, chứ không chỉ telemetry.
- Các lớp Sáng và Tối của bản đồ bay không còn hiện "API key required".
- Đổi tên nhãn độ cao theo thuật ngữ hàng không: **REL → AGL** và **MSL → AMSL**.
- Đã sửa các thao tác dịch vụ (bật/tắt xem trước trực tiếp, bật/dừng camera) bị lỗi trên bản cài đặt phát triển.

## v6.4.3 (2 tháng 10 năm 2026)

- **Kết nối bộ điều khiển bay được làm lại để ổn định hơn**: kết nối tự kết nối lại sau khi bộ điều khiển bay khởi động lại, USB trục trặc hoặc bật nguồn muộn.
- **Cổng và tốc độ baud tự động** mới (mặc định, kể cả sau khi nâng cấp): UAVcast-Pro tìm bộ điều khiển bay, ghi nhớ cấu hình đã hoạt động và bám theo nó nếu tên thiết bị thay đổi.
- Nút **Tự động dò** mới và **Kiểm tra kết nối** trực tiếp trên trang Bộ điều khiển bay, hiển thị từng bước xem thiết bị có được tìm thấy không, dữ liệu có đang đến không và telemetry có tới từng trạm mặt đất không, kèm cách khắc phục dễ hiểu cho vấn đề đầu tiên tìm thấy.
- Telemetry và video **khởi động ngay khi bật nguồn mà không chờ internet** và bắt đầu truyền ngay khi kết nối sẵn sàng, bất kể modem mất bao lâu.
- **Thẻ trạng thái bảng điều khiển** được thiết kế lại với tóm tắt tình trạng chung, loại định vị GPS, pin, tín hiệu di động, lưu lượng trạm mặt đất và cảnh báo nguồn điện (thiếu áp).
- **Tải nhật ký** giờ bao gồm bản chụp `diagnostics.txt` (cài đặt, cổng serial, sự kiện nguồn điện và USB).
- Đã bỏ lựa chọn loại bộ điều khiển (chỉ còn ArduPilot); cài đặt kết nối được áp dụng ngay lập tức mà không cần khởi động lại.

## v6.4.2 (26 tháng 7 năm 2026)

- Cài đặt ổn định hơn trên các bo công suất thấp (Pi Zero 2 W), với ước tính thời gian thực tế hơn.
- Ghi nhật ký đầy đủ và bền vững trên mọi dịch vụ, được gộp vào tệp nhật ký có thể tải về, và nhật ký kết nối bộ điều khiển bay rõ ràng hơn.
- Đã sửa: địa chỉ IP đích bị thiếu hoặc không hợp lệ có thể làm hỏng kết nối bộ điều khiển bay. Giờ các địa chỉ như vậy bị từ chối trên giao diện và bị bộ định tuyến telemetry bỏ qua.

## v6.4.1 (9 tháng 7 năm 2026)

- **Truyền luồng hai camera** mới: phát hai camera cùng lúc, mỗi camera có độ phân giải, FPS và tốc độ bit riêng.
- **Chỉ báo tải CPU** mới trên trang Camera, cảnh báo khi mã hóa H.264 bằng phần mềm gần đến giới hạn.
- **Bản đồ bay** hiển thị một cửa sổ video cho mỗi luồng đang hoạt động, bạn có thể ẩn chúng dưới dạng thẻ ở cuối bản đồ.
- Trình cài đặt xử lý các gói camera đã đổi tên (`rpicam-apps` → `rpicam-apps-core`) và các plugin GStreamer, sửa lỗi cài đặt trên Raspberry Pi OS và Debian mới hơn.
- Truyền CSI chuyển sang pipeline GStreamer x264 khi rpicam-apps không hỗ trợ H.264 (Raspberry Pi OS Lite / Debian trixie trên Pi 5).
- Chế độ nhiều camera và luồng kép khởi động ổn định trên mọi hệ điều hành được hỗ trợ, và tự phục hồi nếu luồng bị đứng.
- Độ phân giải không được hỗ trợ không còn ngăn camera khởi động (kể cả **Khớp độ phân giải Camera 1**): việc thu hình chuyển về mức dự phòng và đầu ra được chia tỷ lệ.

## v6.4.0 (20 tháng 5 năm 2026)

- Trang **Luồng dữ liệu** mới: bảng điều khiển telemetry tùy chỉnh với biểu đồ, đồng hồ đo, sparkline và ô số, gắn với bất kỳ giá trị MAVLink hay tín hiệu `NAMED_VALUE_FLOAT` nào. Nhiều bảng, bố cục kéo và đổi kích thước, lịch sử được giữ lại khi tải lại trang.
- **Telemetry Injector** mới (Bộ điều khiển bay → Injector): đưa dữ liệu cảm biến bên ngoài vào luồng MAVLink qua HTTP, UDP hoặc serial dưới dạng `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Bộ lắng nghe khởi động khi bật máy mà không cần mở giao diện web.
- Tab **NTRIP / RTK** mới: kết nối tới máy chủ NTRIP, xem các điểm gắn và truyền hiệu chỉnh RTCM tới bộ điều khiển bay, kể cả máy chủ dùng TLS.
- Cảm ơn Bobby Russell đã đề xuất tính năng và phản hồi từ các chuyến bay khinh khí cầu ở độ cao lớn, những điều đã truyền cảm hứng cho Luồng dữ liệu và injector.

## v6.3.2 (13 tháng 4 năm 2026)

- Cập nhật thư viện phụ thuộc để tăng cường bảo mật và hiệu năng (Vite, Axios, các thư viện backend và frontend, Rust crate).

## v6.3.1 (20 tháng 3 năm 2026)

- Đã sửa trình cài đặt trên Raspberry Pi Compute Module.
- Thêm nhiều tùy chọn tốc độ baud cho telemetry serial.
- Xử lý lỗi và phản hồi tốt hơn.
- Cập nhật thư viện phụ thuộc.

## v6.3.0 (19 tháng 2 năm 2026)

- **Quản lý đội bay** mới: kết nối thiết bị UAVcast-Pro với Fleet Manager để theo dõi và quản lý toàn bộ đội bay từ một nơi.
- Giao diện thống nhất giữa UAVcast-Pro, Fleet Manager và cửa hàng.
- Xem trước trực tiếp cho pipeline tùy chỉnh với luồng RTSP trên trang Camera.

## v6.2.3 (12 tháng 1 năm 2026)

- Nhiều camera CSI mỗi cái xuất hiện như một thiết bị riêng (ví dụ "Raspberry Pi Camera 0 - imx219" và "Raspberry Pi Camera 1 - imx708").
- Độ phân giải và FPS tối đa của camera CSI được nhận diện từ cảm biến đang kết nối.

## v6.2.2 (5 tháng 1 năm 2026)

- Phân loại thanh bên.
- Đã sửa khôi phục ứng dụng từ bản sao lưu cơ sở dữ liệu.
- Cải thiện biểu tượng bản đồ bay.
- Liên kết tới nhật ký thay đổi trong thẻ cập nhật.
- Đã sửa lỗi bản ghi được lưu sai thư mục.
- Trình cài đặt thêm `rpicam-apps` trên Ubuntu và Debian trên Raspberry Pi cho camera CSI, và tăng bộ nhớ CMA (128 MB → 512 MB) trong `config.txt` cho cấu hình nhiều camera.
- Đã sửa đổi camera bằng tay sau khi tắt đổi camera qua kênh RC.
- Đã sửa dữ liệu MAVLink không tải trên tab Radio và Kiểm tra MAVLink nếu không tải lại trang.

## v6.2.1 (29 tháng 12 năm 2025)

- Ngôn ngữ tiếng Trung (phồn thể).
- Cải thiện kiểm tra giấy phép; một số người dùng không thể hủy đăng ký thiết bị cũ.

## v6.2.0 (20 tháng 12 năm 2025)

- **Hỗ trợ arm64 và amd64**: UAVcast-Pro không còn giới hạn ở Raspberry Pi và chạy được trên NVIDIA Jetson, máy tính x86/x64 và các thiết bị arm64/amd64 khác.

## v6.1.0 (7 tháng 12 năm 2025)

- **Hỗ trợ hai camera** với chuyển đổi tức thì từ giao diện hoặc kênh RC (kênh 1–18).

## v6.0.5

- Đã sửa lỗi cổng telemetry không được lưu khi khác 14550.
- Đã sửa xung đột tên điểm cuối khi có nhiều đích trên cùng IP nhưng khác cổng.

## v6.0.4

- Hỗ trợ mọi loại phương tiện ArduPilot, kể cả VTOL.
- Xử lý kết nối MAVLink ổn định hơn.

## v6.0.3

- Trang **Phân tích chuyến bay** mới với dữ liệu MAVLink dạng biểu đồ.
- Ghi MAVLink ra tệp để phân tích.
- Quyền của người dùng chỉ đọc được siết chặt hơn.

## v6.0.2

- ID hệ thống MAVLink và phiên bản MAVLink được nhận diện từ bộ điều khiển bay.

## v6.0.1

- Trình cài đặt ổn định hơn trên các thiết bị ít tài nguyên như Raspberry Pi Zero 2 W.
- Cải thiện thiết lập UART trên Pi Zero 2 W.

## v6.0.0

- Bản phát hành lớn: phần backend được viết lại bằng Rust để tăng hiệu năng và giảm tài nguyên sử dụng, và gói cài nhỏ hơn khoảng 70%.
- Các trang **Bản đồ bay**, **Mission Planner**, **Kiểm tra MAVLink** và **Radio** mới.
- Cài đặt **Ưu tiên mạng** mới để chọn giữa Wi-Fi và modem.
- **Quản lý người dùng** mới với các vai trò.
- Xử lý camera và xem trước trực tiếp mới dựa trên MediaMTX.
- v6 dùng cơ sở dữ liệu mới: cài đặt từ v4 và v5 không thể nhập vào.

Source: https://docs.uavmatrix.com/vi/reference/changelog/
