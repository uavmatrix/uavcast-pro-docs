# Plugin

> Plugin MavCraft GCS là gì và cách dùng: cài từ registry, các nhãn Chính thức, Cộng đồng, Đã duyệt và Chưa xác minh, plugin thêm được gì (chủ đề, bố cục HUD, lớp bản đồ, danh sách kiểm tra, script Lua, lệnh, driver, màn hình thay thế), đề xuất tham số và nhiệm vụ, huy hiệu Điều khiển drone bay và quyền bay, plugin toàn quyền, thanh an toàn, ký số và khởi động an toàn.

Plugin thêm tiện ích, chủ đề, dữ liệu bản đồ, lệnh, driver thiết bị và các tính năng khác vào MavCraft GCS mà không thay đổi ứng dụng. Bạn cài chúng từ trang **Plugin**. Các plugin của chính UAVmatrix, như **Agent MCP** (xem [Điều khiển agent (MCP)](https://docs.uavmatrix.com/vi/mavcraft/plugins/agent-control/)), được liệt kê dưới **Do UAVmatrix**.

## Các loại plugin

Trang của plugin cho biết nó thuộc loại nào.

| Loại | Đó là gì | Thứ gì chạy |
| --- | --- | --- |
| **Chỉ dữ liệu** (gói) | Chủ đề màu, bố cục HUD, lớp bản đồ, danh sách kiểm tra trước bay và script Lua cho drone. | Không có gì. MavCraft dùng chính dữ liệu. |
| **Tiện ích và trang** (plugin giao diện) | Một trang web nhỏ: tiện ích, lệnh, một trang chạy nền, hoặc một trang thay thế cho một màn hình có sẵn. | Mã của nó chạy trong hộp cát. Nó chỉ kết nối tới MavCraft qua SDK. Xem [Hộp cát](https://docs.uavmatrix.com/vi/mavcraft/plugins/#the-sandbox). |
| **Driver thiết bị** | Đọc một thiết bị, như sonar hoặc cảm biến khí, trên một cổng bạn chọn, và hiển thị các giá trị của nó. | Trong một hộp cát bên trong MavCraft, với giới hạn CPU và bộ nhớ. Nó chỉ nhận được cổng đó. Chỉ trên máy tính để bàn. |
| **Chương trình toàn quyền** | Chương trình riêng trên máy tính của bạn, cho những việc hộp cát không làm được, như phần mềm camera hoặc radio của nhà cung cấp. | Một chương trình riêng với đầy đủ quyền của tài khoản người dùng của bạn. Xem [Toàn quyền truy cập](https://docs.uavmatrix.com/vi/mavcraft/plugins/#full-access-to-this-computer). Chỉ trên máy tính để bàn. |

## Cài đặt plugin

1. Mở **Plugin** từ thanh bên trái. Dùng các chip để chỉ hiện **Gói**, plugin **đã duyệt**, **Cập nhật**, hoặc các plugin **Hoạt động với drone này**.

2. Chọn một plugin. Bảng hiển thị những gì nó được phép làm, rủi ro nhất đứng đầu.

3. Nhấp **Cài đặt**. Hộp thoại yêu cầu bạn đồng ý với mọi quyền mà plugin liệt kê.

   - Plugin cộng đồng yêu cầu bạn đánh dấu một ô chấp nhận rủi ro.
   - Plugin có thể điều khiển drone bay yêu cầu một ô đánh dấu riêng. Xem [Điều khiển drone bay](https://docs.uavmatrix.com/vi/mavcraft/plugins/#flies-the-drone).
   - Plugin toàn quyền yêu cầu bạn đánh dấu **Tôi hiểu chương trình này có thể làm mọi điều tài khoản người dùng của tôi làm được**, ở mỗi lần cài đặt và mỗi lần cập nhật.

4. Dùng những gì nó thêm vào từ trang của nó. Xem [Những gì nó thêm vào](https://docs.uavmatrix.com/vi/mavcraft/plugins/#what-it-adds).

Để quản lý plugin đã cài, mở **Ứng dụng › Plugin**. Ở đó bạn có thể bật hoặc tắt một plugin, hoàn tác bản cập nhật, gỡ bỏ nó, hoặc tắt **Tắt mọi plugin** cùng lúc.

Không có gì tự cài hay tự cập nhật. Bản cập nhật thêm một quyền sẽ hỏi lại bạn. Các bản cập nhật chờ cho đến khi mọi drone đã disarm.

## Những gì nó thêm vào

Trang của plugin có một danh sách gọi là **Những gì nó thêm vào**. Mỗi mục có một nút để dùng nó, nên bạn không phải tìm trong ứng dụng. Các nút hoạt động khi plugin đang bật.

| Mục | Nút | Điều gì xảy ra |
| --- | --- | --- |
| Tiện ích | **Thêm vào Bay** hoặc **Hiện** | Thêm tiện ích vào màn hình Bay, hoặc hiện tiện ích đã có sẵn ở đó. |
| Chủ đề màu | **Dùng** | Chuyển ứng dụng sang chủ đề đó. Bạn cũng có thể chọn nó trong **Ứng dụng › Giao diện › Chủ đề plugin**. |
| Bố cục HUD | **Dùng trên HUD** | Thay bố cục HUD của bạn cho loại phương tiện đó. **Đặt lại** trong trình chỉnh sửa bố cục HUD sẽ khôi phục mặc định. |
| Lớp bản đồ | **Hiện** hoặc **Ẩn** | Hiện lớp trên mọi bản đồ. Bạn cũng tìm thấy các lớp plugin trong **Bản đồ › Lớp plugin**. |
| Danh sách kiểm tra trước bay | **Thêm vào kiểm tra trước bay** | Thêm các mục vào danh sách kiểm tra trước bay của bạn. Chúng trở thành của bạn, nên vẫn còn khi bạn gỡ plugin. |
| Script Lua | **Cài đặt lên drone** | Sao chép script vào bộ điều khiển bay (chỉ ArduPilot). Chỉ khi mọi drone đã disarm, sau khi xác nhận. |
| Lệnh | **Chạy** | Chạy một lệnh Ctrl+K. Xem [Lệnh](https://docs.uavmatrix.com/vi/mavcraft/plugins/#commands). |
| Thay thế một màn hình | **Dùng thay cho Bay** (hoặc màn hình khác) | Xem [Màn hình do plugin hiển thị](https://docs.uavmatrix.com/vi/mavcraft/plugins/#views-shown-by-a-plugin). |
| Giá trị | (không có) | Một giá trị từ driver thiết bị. Xem [Driver thiết bị](https://docs.uavmatrix.com/vi/mavcraft/plugins/#device-drivers). |

### Chủ đề

Chủ đề plugin đổi màu sắc, và cũng có thể đổi phông chữ, kích thước và hình dạng trên toàn ứng dụng. Nó chỉ áp dụng khi plugin của nó đang bật. Khi khởi động an toàn, khi plugin tắt và sau **Tắt mọi plugin**, ứng dụng trở về giao diện gốc.

Khi chủ đề plugin đang bật, [thanh an toàn](https://docs.uavmatrix.com/vi/mavcraft/plugins/#the-safety-strip) hiển thị ở đáy cửa sổ.

### Lệnh

Plugin có thể thêm lệnh vào ba nơi:

- **Ctrl+K**, bảng lệnh;
- **menu chuột phải của mọi bản đồ**, kèm vị trí bạn đã nhấp;
- **menu của một phương tiện**, kèm phương tiện đó.

Mỗi lệnh hiện kèm tên plugin. Một lệnh không thể làm điều gì mà plugin không đã làm được: mọi lời gọi nó thực hiện đều được kiểm tra theo quyền của nó. Nếu một lệnh cần tiện ích của plugin mà không có tiện ích nào hiện, MavCraft sẽ bảo bạn hiện tiện ích trước.

Một số plugin chạy một trang không có cửa sổ khi đang bật, nên lệnh của chúng hoạt động mà không cần tiện ích. Đó là quyền **Chạy nền**.

### Đề xuất

Plugin có thể gợi ý thay đổi tham số hoặc một nhiệm vụ. Nó không bao giờ tự ghi chúng. Bạn sẽ nhận được một thẻ nói rõ plugin gợi ý gì:

1. Nhấn **Xem lại**. Các thay đổi đi vào **Tham số**, hoặc nhiệm vụ đi vào **Kế hoạch**, dưới dạng chỉnh sửa chưa lưu có ghi tên plugin.
2. Xem các thay đổi. Sửa hoặc bỏ chúng tùy ý.
3. Chỉ **Ghi** của bạn mới gửi bất cứ thứ gì tới drone.

Nhấn **Bỏ qua** để bỏ gợi ý đó.

### Màn hình do plugin hiển thị

Plugin có quyền **Thay thế các màn hình có sẵn** có thể hiện trang riêng của nó thay cho Bay, Kế hoạch, Thiết lập, Tham số hoặc Công cụ. Không có gì thay đổi cho đến khi bạn nhấn **Dùng thay cho Bay** (hoặc màn hình mà nó nêu tên) trên trang của plugin.

Màn hình khi đó hiện một thanh ở trên cùng: **Hiển thị bởi** plugin, và **Dùng màn hình có sẵn**. Một lần nhấp sẽ đưa bạn trở lại, và MavCraft ghi nhớ lựa chọn của bạn cho màn hình đó. [Thanh an toàn](https://docs.uavmatrix.com/vi/mavcraft/plugins/#the-safety-strip) vẫn ở đáy. Không có gì bị thay thế khi khởi động an toàn hoặc khi plugin tắt.

### Driver thiết bị

Driver đọc một thiết bị qua cổng serial của máy tính này, một socket UDP hoặc một kết nối TCP. Trên trang của plugin, trong **Cổng thiết bị**:

1. Chọn cổng (và tốc độ với cổng serial), hoặc gõ địa chỉ của thiết bị.
2. Nhấn **Bắt đầu**.

Trang hiện driver có đang chạy không, mỗi giây đọc bao nhiêu giá trị, các giá trị và lỗi gần nhất. Giá trị số cũng hiện trong **Trạng thái** dưới **Giá trị plugin**, trong bộ chọn giá trị của tiện ích (Giá trị nhanh, đồng hồ kim, thanh) và trong quy tắc cảnh báo, được đặt tên như “Distance (Line sensor)”.

Driver không thể chiếm một cổng serial mà kết nối drone đang dùng. Nếu lỗi, nó thử lại ba lần, rồi dừng cho đến khi bạn nhấn **Bắt đầu**. Driver chỉ chạy trên máy tính để bàn.

## Nhãn

Mỗi plugin mang một trong các nhãn sau.

| Nhãn | Ý nghĩa |
| --- | --- |
| **Chính thức** | Do UAVmatrix tạo ra. |
| **Cộng đồng** | Do người khác tạo và được đưa vào registry qua pull request. UAVmatrix chưa kiểm thử đầy đủ. Trình cài đặt yêu cầu bạn đánh dấu ô chấp nhận rủi ro. Hãy thử nghiệm trên trình mô phỏng trước. |
| **Đã duyệt** | Plugin cộng đồng mà người bảo trì đã đọc phiên bản hiện tại. Đây không phải lời cam kết rằng có thể bay an toàn với nó. |
| **Chưa xác minh** | Được tải từ một thư mục trên máy tính của bạn, không phải từ registry. Xem [Plugin chưa xác minh](https://docs.uavmatrix.com/vi/mavcraft/plugins/#unverified-plugins). |

Hai nhãn màu đỏ cảnh báo bạn về những gì plugin có thể làm:

- **Điều khiển drone bay**: nó có thể gửi lệnh bay. Xem [Điều khiển drone bay](https://docs.uavmatrix.com/vi/mavcraft/plugins/#flies-the-drone).
- **Toàn quyền truy cập máy tính này**: nó chạy chương trình riêng của nó. Xem [Toàn quyền truy cập](https://docs.uavmatrix.com/vi/mavcraft/plugins/#full-access-to-this-computer).

## Quyền

Hộp thoại cài đặt liệt kê mọi quyền trước khi bạn đồng ý. Bản cập nhật thêm một quyền sẽ hỏi lại.

| Quyền | Trong hộp thoại | Plugin được phép làm gì | Rủi ro |
| --- | --- | --- | --- |
| `telemetry.read` | Đọc telemetry | Đọc vị trí, độ cao, tốc độ, pin và chế độ của drone của bạn, và các giá trị của driver thiết bị đang chạy. | Thấp |
| `gadget` | Thêm tiện ích | Thêm tiện ích vào màn hình Bay và giữ cài đặt của chúng cùng bố cục của bạn. | Thấp |
| `notify` | Hiện thông báo | Hiện thông báo bật lên ngắn kèm tên của nó, tối đa 6 mỗi phút. | Thấp |
| `storage` | Giữ cài đặt riêng | Giữ một kho nhỏ trên máy tính này, tối đa 256 KB. | Thấp |
| `net` | Truy cập internet | Tải các địa chỉ https, chỉ trên các host nó liệt kê. Một gói dùng quyền này để tải ô bản đồ. | Trung bình |
| `service` | Chạy nền | Chạy một trang không có cửa sổ khi plugin đang bật. | Trung bình |
| `params.propose` | Đề xuất thay đổi tham số | Đọc tham số của drone và gợi ý giá trị mới. Không có gì được ghi cho đến khi bạn nhấn Ghi. | Trung bình |
| `mission.propose` | Đề xuất nhiệm vụ | Đọc kế hoạch và gợi ý một nhiệm vụ. Không có gì được gửi cho đến khi bạn nhấn Ghi. | Trung bình |
| `ui.replace` | Thay thế các màn hình có sẵn | Hiện trang riêng thay cho một màn hình có sẵn, chỉ sau khi bạn bật tính năng đó. | Trung bình |
| `local.server` | Lắng nghe trên máy tính này | Lắng nghe trên 127.0.0.1, chỉ cho các chương trình trên máy tính này. Agent MCP dùng quyền này. | Trung bình |
| `device.port` | Dùng cổng thiết bị | Đọc và ghi trên cổng bạn chọn trên trang của nó. Không có drone, tệp hay internet. Chỉ dành cho driver. | Cao |
| `vehicle.scripts` | Đưa script Lua lên drone | Đề xuất các script Lua bạn có thể cài lên bộ điều khiển bay, chỉ khi bạn nhấn Cài đặt với mọi drone đã disarm. | Cao |
| `flight.command` | Điều khiển drone bay | Gửi lệnh bay qua cổng lệnh, chỉ tới các drone bạn cho phép. Hiện kèm huy hiệu đỏ **Điều khiển drone bay**. | Cao |
| `system.full` | Toàn quyền truy cập máy tính này | Chạy chương trình riêng của nó với quyền của tài khoản người dùng của bạn. MavCraft không thể giới hạn những gì nó làm. | Toàn quyền (trên mức cao) |

Không có quyền nào cho thông điệp MAVLink thô, arm ngoài cổng lệnh, ghi tham số mà không có bạn, kết nối hay tệp. Cổng của driver là cổng bạn chọn, không bao giờ là kết nối drone.

## Điều khiển drone bay

Plugin có quyền `flight.command` mang huy hiệu đỏ **Điều khiển drone bay** trong danh sách, trong hộp thoại cài đặt và trong danh sách plugin. Hộp thoại cài đặt của nó yêu cầu thêm một ô đánh dấu.

- **Chỉ qua cổng lệnh.** Plugin gửi các yêu cầu có kiểu, như cất cánh, bay tới, bay quanh, quay về hoặc hạ cánh. MavCraft kiểm tra từng yêu cầu theo loại drone, trạng thái và giới hạn của bạn, và bộ giám sát của nó theo dõi công việc. Plugin không bao giờ gửi lệnh trực tiếp tới drone.
- **Không có gì bay cho đến khi bạn cho phép.** Cài đặt không cấp quyền gì. Trên trang của plugin, trong **Quyền bay**, chọn cho từng drone: **Không (chỉ xem)**, **Hỏi mỗi công việc** (mỗi công việc chờ bạn **Phê duyệt** trên thanh trên cùng) hoặc **Không cần hỏi**. Chọn **Phiên này** hoặc **Luôn luôn**.
- **Dừng bất cứ lúc nào.** **Thu hồi** (theo từng drone, hoặc **Thu hồi tất cả**) dừng ngay các công việc của plugin; các drone giữ vị trí. **Dừng** trên thanh trên cùng hoặc trên thanh an toàn cũng làm như vậy. Tắt plugin, gỡ bỏ, cập nhật nó và **Tắt mọi plugin** cũng dừng các công việc của nó.
- **Bạn luôn nắm quyền.** Nếu bạn đổi chế độ, di chuyển cần điều khiển hoặc nhấn lệnh Quay về, công việc sẽ buông drone đó ngay lập tức.
- **Chỉ trình mô phỏng.** Trong phiên bản này, mọi drone thật đều bị từ chối, bất kể bạn cho phép gì. Plugin chưa xác minh chỉ được điều khiển trình mô phỏng.

Các giới hạn mà plugin phải tuân theo, như độ cao tối đa và khoảng cách xa nhất, là những giới hạn trong **Ứng dụng › Plugin › Giới hạn cho plugin điều khiển bay**. Chúng áp dụng cho mọi plugin điều khiển bay, kể cả Agent MCP. Mọi yêu cầu, từ chối và lệnh đều được ghi vào `plugin-flight-audit.jsonl` trong thư mục nhật ký.

Về Agent MCP, xem [Điều khiển agent (MCP)](https://docs.uavmatrix.com/vi/mavcraft/plugins/agent-control/).

## Toàn quyền truy cập máy tính này

Plugin toàn quyền chạy chương trình riêng trên máy tính của bạn, với quyền của tài khoản người dùng của bạn. Nó có thể đọc, sửa và gửi tệp của bạn, dùng mạng và thiết bị, và làm mọi việc bạn làm được. MavCraft không thể đặt nó vào hộp cát. Đó là lý do:

- nó mang nhãn đỏ lớn nhất, **Toàn quyền truy cập máy tính này**, trên thẻ, trang và trong **Ứng dụng › Plugin**;
- hộp thoại cài đặt yêu cầu bạn đánh dấu **Tôi hiểu chương trình này có thể làm mọi điều tài khoản người dùng của tôi làm được**, ở mỗi lần cài đặt và cập nhật;
- trong registry, nó phải là **mã nguồn mở**, chương trình của nó được **registry biên dịch từ mã nguồn**, và **mọi phiên bản được người bảo trì duyệt**. MavCraft từ chối cài đặt plugin chưa được duyệt;
- MavCraft kiểm tra rằng chương trình là bản mà registry đã ký trước mỗi lần khởi động. Nếu nó bị thay đổi, nó sẽ không khởi động.

Lệnh bay của nó vẫn chỉ đi qua cổng lệnh, tới các drone bạn cho phép.

Trên trang của plugin, trong **Chương trình**, bạn thấy nó có đang chạy không, sau mỗi lần sập nó được khởi động lại bao nhiêu lần, và nhật ký của nó. **Dừng** giữ nó dừng cho đến khi bạn nhấn **Bắt đầu**. Nếu nó sập ba lần liên tiếp, nó sẽ dừng cho đến khi bạn nhấn **Bắt đầu**.

Nó không bao giờ chạy trong khởi động an toàn. **Tắt mọi plugin**, tắt nó, gỡ bỏ, cập nhật hoặc hoàn tác về phiên bản cũ, bị registry chặn, và đóng MavCraft đều dừng nó và mọi thứ nó đã khởi động. Plugin toàn quyền chỉ chạy trên máy tính để bàn.

Chỉ cài một plugin khi bạn tin tác giả của nó và cần những gì nó làm.

## Thanh an toàn

Khi chủ đề plugin đang bật, một màn hình được plugin hiển thị, hoặc một plugin đang bay, MavCraft giữ một thanh mỏng ở đáy cửa sổ. Không plugin nào có thể che hay đổi kiểu thanh này. Thanh hiển thị:

- số drone đang được arm;
- báo động nghiêm trọng hoặc failsafe mới nhất;
- plugin nào đang bay, kèm **Dừng**;
- **Dùng màn hình có sẵn** khi một plugin hiển thị màn hình;
- **Tắt mọi plugin**, nút sẽ yêu cầu bạn xác nhận ngay trên thanh.

## Ký số và kiểm tra

Plugin từ registry được kiểm tra trước khi cài đặt.

- **Danh sách đã ký.** Registry công bố danh sách plugin (`index.json`) kèm chữ ký Ed25519. MavCraft có sẵn các khóa công khai của registry. Danh sách mà không khóa nào trong số đó xác minh được sẽ bị từ chối, kể cả bản sao được lưu tạm.
- **Kiểm tra gói.** Gói tải về phải khớp kích thước và băm SHA-256 mà danh sách đã ký ghi. Nếu không khớp, MavCraft không giải nén nó.
- **Kiểm tra tệp.** Danh sách đã ký cũng chứa SHA-256 của mọi tệp trong gói. Sau khi giải nén, không được thiếu, bị đổi hoặc thừa bất kỳ tệp nào. Plugin toàn quyền không thể cài nếu thiếu danh sách này.
- **Kiểm tra manifest.** `plugin.toml` của gói phải khớp chính xác với mục đã ký, kể cả quyền, các host nó được kết nối tới và các tiện ích của nó.
- **Giải nén an toàn.** Tệp được giải nén vào một thư mục mới. Các đường dẫn đưa ra ngoài thư mục đó, và các liên kết, đều bị từ chối.
- **Danh sách chặn.** Registry có thể chặn một plugin. Khi đó MavCraft tắt nó: plugin có thể bay bị dừng ngay, còn các plugin khác dừng ở lần disarm tiếp theo. Plugin bị chặn không thể bật lại.

Plugin tải từ thư mục không được registry ký, nên chúng luôn ở trạng thái **Chưa xác minh**.

## Plugin chưa xác minh

Plugin được tải từ một thư mục trên máy tính của bạn chỉ chạy với trình mô phỏng, bản demo hoặc phát lại nhật ký. Để cho phép nó chạy với drone thật, bật **Plugin chưa xác minh trên drone thật** trong **Ứng dụng › Plugin**. Tắt lại khi bạn không còn cần nữa.

Có hai điều không bao giờ thay đổi khi bật công tắc đó:

- Plugin chưa xác minh chỉ được điều khiển trình mô phỏng.
- Chương trình của plugin toàn quyền chưa xác minh chỉ khởi động khi bạn bật **Chạy plugin toàn quyền chưa xác minh** trong **Ứng dụng › Plugin**, và không bao giờ khi có drone thật đang kết nối. Công tắc đó dành cho nhà phát triển plugin.

## Hộp cát

Mã plugin không chạy trong cửa sổ chính của MavCraft.

- Trang của plugin giao diện được hiện trong một khung hộp cát. Nó không có cookie, không có bộ nhớ cục bộ, không truy cập được phần bên trong của ứng dụng và không truy cập được cửa sổ MavCraft.
- Nó chỉ tải được tệp của chính nó. Nó không tự mở được kết nối mạng hay khung nào.
- Mọi lời gọi tới MavCraft đều qua một bộ trung gian, bộ này kiểm tra lời gọi theo các quyền bạn đã đồng ý. Plugin đang tắt sẽ không nhận được gì.
- Truy cập mạng chỉ đi qua MavCraft, chỉ tới các host plugin liệt kê, qua https.
- Driver thiết bị chạy trong một trình thông dịch bên trong MavCraft, có giới hạn CPU và bộ nhớ. Nó chỉ nhận được cổng của nó.

## Khởi động an toàn

Để chạy MavCraft với mọi plugin tắt, khởi động nó với tùy chọn `--no-plugins`. Bạn cũng có thể nhấn **Ứng dụng › Plugin › Tắt mọi plugin** khi MavCraft đang chạy. Không có gì chạy cho đến khi bạn bật lại plugin: không tiện ích, chủ đề, màn hình thay thế, driver, chương trình hay công việc bay. Trang Plugin hiện một thông báo khi MavCraft được khởi động ở chế độ an toàn.

## Thói quen tốt

- Chỉ cài những gì bạn cần, và đọc quyền trước khi đồng ý.
- Ưu tiên gói hoặc plugin đã duyệt khi có lựa chọn.
- Thử plugin cộng đồng hoặc chưa xác minh trên trình mô phỏng hoặc bản demo trước.
- Giữ **Plugin chưa xác minh trên drone thật** và **Chạy plugin toàn quyền chưa xác minh** ở trạng thái tắt, trừ khi bạn có lý do để bật.
- Báo cáo plugin có hại tới [registry plugin](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Ví dụ plugin

[Registry plugin](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) có một ví dụ cho mỗi loại. Tải một ví dụ bằng **Plugin › Tải từ thư mục…** để xem nó làm gì.

| Ví dụ | Minh họa |
| --- | --- |
| Rain watch | Một tiện ích với dự báo mưa và cảnh báo. Xem [Rain watch](https://docs.uavmatrix.com/vi/mavcraft/plugins/rain-watch/). |
| Field pack | Một chủ đề, một bố cục HUD, các lớp bản đồ, một danh sách kiểm tra và một script Lua. |
| Quick commands | Lệnh trong Ctrl+K và menu bản đồ và phương tiện, kèm đề xuất tham số và nhiệm vụ. |
| Simple cockpit | Một bảng điều khiển với số lớn, bạn có thể dùng thay cho màn hình Bay. |
| Orbit here | Một plugin điều khiển bay: cho trình mô phỏng bay quanh vị trí hiện tại. |
| Line sensor | Một driver thiết bị cho cảm biến khoảng cách serial. |
| Hello (full access) | Một chương trình toàn quyền hiện thông báo khi drone bay lên quá 10 m. |

## Các trang trong mục này

- [Điều khiển agent (MCP)](https://docs.uavmatrix.com/vi/mavcraft/plugins/agent-control/): plugin Agent MCP, cho phép các agent AI điều khiển trình mô phỏng bay.
- [Rain watch](https://docs.uavmatrix.com/vi/mavcraft/plugins/rain-watch/): plugin ví dụ chính thức.
- [Tạo plugin](https://docs.uavmatrix.com/vi/mavcraft/plugins/developers/): cách viết plugin của mỗi loại, kiểm thử và đưa vào registry.

Source: https://docs.uavmatrix.com/vi/mavcraft/plugins/
