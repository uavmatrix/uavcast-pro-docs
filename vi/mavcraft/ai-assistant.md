# Trợ lý AI

> Cách hoạt động của Trợ lý AI tùy chọn trong MavCraft GCS: trả lời cách làm kèm liên kết tới đúng trang, chẩn đoán lỗi arm và va chạm từ nhật ký bay, tham số, chế độ bay và bản nháp nhiệm vụ, khóa API riêng của bạn, và vì sao nó không bao giờ gửi gì tới bộ điều khiển bay.

Trợ lý AI trả lời các câu hỏi về MavCraft GCS và phương tiện của bạn bằng ngôn ngữ đời thường. Hãy hỏi “làm sao để một nút cần điều khiển đổi chế độ bay?”, “đặt baud của serial0 thành 57600”, “sao không arm được?”, “chuyến bay trước sao bị rơi?” hoặc “khảo sát khu vực trên bản đồ ở độ cao 60 m”. Trợ lý sẽ tra cứu câu trả lời, đọc tình trạng sức khỏe và nhật ký bay của phương tiện, chỉ bạn tới đúng trang bằng một nút, đề xuất thay đổi hoặc soạn nhiệm vụ.

Trợ lý **mặc định tắt**. Bạn bật nó, chọn nhà cung cấp AI và nhập khóa API riêng của bạn. Khi tắt, không có gì được gửi tới nhà cung cấp.

> **Nó không bao giờ gửi lệnh tới bộ điều khiển bay**
>
> Trợ lý chỉ có thể đọc và đề xuất. Một thay đổi tham số được đề xuất sẽ đưa vào trang Params dưới dạng chỉnh sửa chưa lưu, và chỉ tới phương tiện khi **bạn** nhấn **Ghi** ở đó, giống như một thay đổi bạn tự nhập. Một nhiệm vụ đã soạn sẽ đưa vào chế độ xem Kế hoạch dưới dạng chỉnh sửa chưa lưu, và chỉ tới phương tiện khi **bạn** nhấn **Ghi** ở đó. Trợ lý không thể arm, đổi chế độ bay, ghi tham số, tải nhiệm vụ lên hay gửi bất kỳ lệnh nào khác.

![Ngăn Trợ lý đề xuất giá trị SERIAL0_BAUD mới trên chế độ xem Bay](https://docs.uavmatrix.com/vi/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Bật trợ lý

1. Mở ngăn **Trợ lý**: tab hình ngôi sao lấp lánh ở dưới cùng mép phải của chế độ xem Bay. Cho tới khi lưu khóa, ngăn sẽ mở ở tab **Cài đặt**. (**Ứng dụng › Trợ lý AI** cũng có nút đưa bạn tới đó.)

2. Chọn **Nhà cung cấp**:

   - **Anthropic** cho các mẫu Claude. Tạo khóa tại [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** cho các mẫu GPT. Tạo khóa tại [platform.openai.com](https://platform.openai.com/api-keys).
   - **Máy chủ riêng** cho bất kỳ máy chủ tương thích OpenAI nào, như Ollama, LM Studio hoặc vLLM, trên máy tính hoặc mạng của bạn.

3. Kiểm tra **Mẫu**. MavCraft điền sẵn mặc định cho từng nhà cung cấp. **Kiểm tra kết nối** tải các mẫu mà khóa của bạn dùng được, để bạn chọn mẫu khác từ danh sách.

4. Dán **Khóa API** của bạn và nhấn **Lưu khóa**. Lưu khóa sẽ bật **Trợ lý**. Máy chủ cục bộ thường không cần khóa: hãy tự chuyển **Trợ lý** sang **Bật**.

5. Với **Máy chủ riêng**, nhập **Địa chỉ máy chủ**, ví dụ `http://localhost:11434/v1` cho Ollama.

6. Nhấn **Kiểm tra kết nối** để xem khóa và địa chỉ có hoạt động không.

Khi khóa đã được lưu, ngăn sẽ chuyển sang tab **Trò chuyện**, và bạn có thể bắt đầu hỏi. Bạn có thể chuyển giữa **Trò chuyện** và **Cài đặt** ở đầu ngăn bất cứ lúc nào. Nhấn **Ctrl+K** (**Cmd+K** trên macOS) rồi gõ “trợ lý” hoặc “khóa API” để mở nó từ bất cứ đâu.

![Tab Cài đặt của ngăn Trợ lý, với ghi chú an toàn ở đầu](https://docs.uavmatrix.com/vi/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Khóa API của bạn

Khóa là của bạn, và nhà cung cấp tính phí theo những gì bạn hỏi. MavCraft lưu khóa trong chuỗi khóa của hệ thống: Windows Credential Manager, Keychain trên macOS hoặc Linux Secret Service. Nếu không có chuỗi khóa, khóa chỉ được giữ tới khi bạn đóng MavCraft, và phần cài đặt sẽ ghi rõ điều đó. Nhấn **Xóa khóa** (nút **×** bên cạnh) để xóa khóa.

Khóa chỉ được gửi tới nhà cung cấp bạn đã chọn, và chỉ khi bạn đặt câu hỏi.

## Đặt câu hỏi

Gõ vào ô ở dưới cùng ngăn rồi nhấn **Enter**. **Shift+Enter** thêm một dòng mới. Các ví dụ hiện dưới một cuộc trò chuyện trống là điểm khởi đầu tốt.

Trong lúc làm việc, trợ lý tra cứu trong MavCraft: mọi trang, ngăn, tiện ích và công cụ Kế hoạch, cùng cách mỗi thứ được dùng, các chế độ bay riêng của phương tiện, tên tham số và tài liệu của chúng, cổng serial, thông báo gần đây của phương tiện, và vị trí của từng cài đặt. Dưới mỗi câu trả lời, **Đã xem** liệt kê những gì nó đã kiểm tra. Nhấn **Dừng** để hủy, và **Cuộc trò chuyện mới** để bắt đầu lại.

Trợ lý trả lời bằng ngôn ngữ bạn viết. Nó biết tên tham số của ArduPilot và PX4, kể cả những tham số mà ArduPilot 4.7 đã đổi tên, và các tham số mà MavCraft biết trên bộ điều khiển bay ACFLY.

### Làm sao để...?

Hỏi một thứ nằm ở đâu hoặc làm thế nào, và câu trả lời sẽ đưa ra đường dẫn và các bước, ví dụ **Thiết lập › Radio › Cần điều khiển** cùng cách gán cho một nút hành động **Chế độ**. Một nút dưới câu trả lời, như **Mở Thiết lập › Radio › Cần điều khiển**, sẽ đưa bạn tới đó.

### Chế độ bay

Các chế độ khác nhau giữa các autopilot: ArduPilot có **Loiter** và, trên máy bay, **Cruise**, còn PX4 và ACFLY có **Position**. Trợ lý đọc danh sách chế độ riêng của phương tiện bạn. Nếu bạn hỏi một chế độ mà phương tiện không có, như Cruise trên multicopter, nó sẽ nói rõ và nêu chế độ gần nhất trong số các chế độ của chính phương tiện đó.

## Đề xuất thay đổi

Khi câu trả lời là một thay đổi, trợ lý hiển thị nó dưới dạng thẻ có nhãn **Đề xuất thay đổi · chưa gửi**:

- tham số, giá trị hiện tại và giá trị đề xuất, kèm ý nghĩa của từng giá trị
- đơn vị, và **Cần khởi động lại** khi phương tiện chỉ dùng giá trị mới sau khi khởi động lại
- lý do đề xuất thay đổi
- cảnh báo khi cần: phương tiện đang arm, giá trị là kết quả hiệu chuẩn, cổng là cổng USB, hoặc thay đổi sẽ tắt MAVLink trên cổng bạn đang kết nối qua

MavCraft kiểm tra mọi đề xuất trước khi hiển thị thẻ. Tham số phải có trên phương tiện của bạn, không được chỉ đọc, và giá trị phải nằm trong phạm vi và là một trong các lựa chọn cho phép. Ví dụ, ArduPilot không có tốc độ baud 57000, nên trợ lý đề xuất 57600 (được lưu là `57`) và giải thích lý do.

### Xem lại và ghi

Nhấn **Xem lại trong Params** trên thẻ. MavCraft mở trang Params đã lọc theo tham số, với giá trị đề xuất là một chỉnh sửa chưa lưu được đánh dấu **từ trợ lý**.

![Trang Params với giá trị đề xuất đã đưa vào như chỉnh sửa chưa lưu, đánh dấu từ trợ lý, và nút Ghi](https://docs.uavmatrix.com/vi/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Kiểm tra giá trị, rồi nhấn **Ghi** để gửi tới phương tiện. Nhấn **×** trong ô giá trị để bỏ nó đi. Không có gì được ghi cho tới khi bạn nhấn **Ghi**. **Bỏ qua** trên thẻ sẽ bỏ qua đề xuất.

### Cài đặt MavCraft

Một số yêu cầu là về chính MavCraft, không phải phương tiện: “chuyển cảnh báo lên đầu cửa sổ”, “hiện độ cao theo feet”, “bản đồ vệ tinh”, “làm chữ to hơn”. Trợ lý biết các cài đặt của MavCraft, giá trị hiện tại của chúng và mọi lựa chọn theo tên mà ứng dụng hiển thị, và thay đổi chúng giúp bạn trên máy tính này:

- Các cài đặt thường ngày (vị trí và cỡ chữ của cửa sổ bật lên, đơn vị, giao diện, ngôn ngữ, kích thước giao diện, bản đồ, video, mặc định khi lập kế hoạch, v.v.) thay đổi ngay lập tức. Thẻ hiện **Đã đổi**, với **Hoàn tác** để trả lại và **Hiện** để mở ngăn ở đúng cài đặt đó.
- Các cài đặt quyết định bạn có thấy hay nghe cảnh báo hay không (cảnh báo bằng giọng nói, âm thanh cảnh báo, cửa sổ bật lên nào xuất hiện, mức cảnh báo pin và kết nối) sẽ chờ bạn: thẻ hiện **Áp dụng**, và không có gì thay đổi cho tới khi bạn nhấn. **Hoàn tác** cũng hoạt động ở đó.

Các cài đặt trợ lý không thể đổi, như khóa bản đồ hoặc địa chỉ kết nối, sẽ có một nút mở ngăn chứa cài đặt đó và trỏ tới nó. Không cài đặt nào trong số này tới được phương tiện.

## Chẩn đoán sự cố

Hỏi trợ lý điều gì đã xảy ra sai, ví dụ:

- “Sao không arm được?”
- “Chuyến bay trước sao bị rơi?”
- “Sao nó chuyển sang RTL?”
- “Độ rung chuyến bay trước có quá cao không?”
- “Nó bay vòng xoáy (toilet bowl) ở Loiter, tôi nên kiểm tra gì?”

Trợ lý trả lời dựa trên bằng chứng, không đoán mò. Nó nêu các thời điểm, giá trị và thông báo đã tìm thấy, giải thích ý nghĩa, và đề xuất bước tiếp theo với một nút dẫn tới đúng trang. Khi bằng chứng chưa đủ, nó sẽ nói như vậy và cho bạn biết cần kiểm tra gì.

### Trợ lý xem xét gì

- **Tình trạng phương tiện:** cùng các kiểm tra arm và cảm biến như danh sách kiểm tra trước chuyến bay và thanh trên cùng, cộng với các thông báo PreArm mới nhất, cho mọi phương tiện đã kết nối.
- **Nhật ký bay:** các tệp nhật ký `.bin` và `.ulg` trên trang **Nhật ký**, và nhật ký đang mở trong **Xem nhật ký**. Trước tiên, nó đọc tóm tắt chuyến bay (chế độ, lỗi, failsafe, sự kiện, độ rung, pin, GPS, EKF, đầu ra động cơ, cách chuyến bay kết thúc), rồi xem kỹ hơn thời điểm quan trọng, ví dụ vài giây trước khi rơi. Nhật ký telemetry `.tlog` chỉ có những gì đã được gửi qua kết nối, nên nó có thể nói được ít hơn.
- **Nhật ký ứng dụng:** nhật ký gần đây của chính MavCraft, dùng cho sự cố kết nối, video và liên lạc.
- **Tham số đã đổi:** các tham số khác với mặc định, và các giá trị hiệu chuẩn được tách riêng.
- **Hướng dẫn khắc phục sự cố** cho các lỗi thường gặp (arm, la bàn, GPS, EKF, độ rung, va chạm, failsafe, pin, nguồn điện, động cơ, tinh chỉnh, radio, kết nối, video, nhiệm vụ), kèm các tham số và trang dùng để sửa chúng.

Để trợ lý đọc nhật ký của một chuyến bay vẫn còn trên phương tiện, hãy tải nó về trước: mở **Nhật ký**, rồi **Trên phương tiện**, và tải chuyến bay về. Trợ lý chỉ đọc nhật ký trên máy tính này.

Vị trí trong nhật ký (vĩ độ và kinh độ) không bao giờ được gửi tới nhà cung cấp. Trợ lý chỉ nhận sự kiện, lỗi và số đo như độ cao, tốc độ, tư thế, độ rung và pin.

## Soạn nhiệm vụ

Yêu cầu điểm đường bay hoặc một cuộc khảo sát, ví dụ:

- “Khảo sát khu vực trên bản đồ ở 60 m”
- “Thêm 6 điểm đường bay trên vòng tròn bán kính 40 m quanh home”
- “Bay một hành lang dọc theo con đường này, rộng 50 m”

Trợ lý không thể nhìn thấy bản đồ. Nó đặt nhiệm vụ tại tâm bản đồ Kế hoạch (hoặc quanh home, hoặc tại tọa độ bạn cung cấp), và tạo khảo sát bằng cùng công cụ khảo sát như chế độ xem Kế hoạch. Thẻ có nhãn **Nhiệm vụ đã soạn · chưa gửi** hiển thị số dòng, quãng đường, thời gian bay, độ cao và số ảnh, đồng thời cảnh báo về vùng trời mà đường bay đi vào hoặc các sân bay gần đó, dựa trên cùng kiểm tra như thanh công cụ Kế hoạch.

Nhấn **Đưa vào Plan**. Các dòng xuất hiện trong chế độ xem Kế hoạch dưới dạng chỉnh sửa chưa lưu. Khảo sát vẫn có thể chỉnh sửa: kéo các góc của nó tới khu vực thực tế, rồi nhấn **Cập nhật** trong bảng khảo sát. Kiểm tra nhiệm vụ, rồi nhấn **Ghi** để gửi tới phương tiện.

## Trợ lý được đọc gì

Trong **Trợ lý được đọc gì** ở tab **Cài đặt** của trợ lý, bạn chọn những gì MavCraft được phép chia sẻ với nhà cung cấp:

| Mục | Mặc định | Nội dung được chia sẻ |
| --- | --- | --- |
| Loại phương tiện, firmware và tham số | Bật | Tên tham số, giá trị và tài liệu của chúng, cổng serial |
| Cài đặt MavCraft GCS | Bật | Bản đồ, video, đơn vị, cửa sổ bật lên, cảnh báo và các cài đặt ứng dụng khác cùng giá trị hiện tại, và mỗi cài đặt nằm trong ngăn nào. Tắt cũng ngăn trợ lý thay đổi chúng |
| Thông báo phương tiện, lý do PreArm và tình trạng | Bật | Các thông báo trạng thái gần đây và kiểm tra arm và cảm biến, để trợ lý giải thích lỗi PreArm |
| Nhật ký bay và nhật ký ứng dụng | Bật | Sự kiện, lỗi và số đo từ nhật ký bay trên máy tính này (không bao giờ có vị trí), và nhật ký ứng dụng gần đây của MavCraft |
| Nhiệm vụ đang chỉnh sửa và khu vực bản đồ | Bật | Điểm đường bay, home và tâm bản đồ, để trợ lý có thể soạn nhiệm vụ |
| Telemetry trực tiếp và vị trí | Tắt | Chế độ, tư thế, tốc độ, độ cao, vị trí, GPS, pin và chất lượng kết nối |

Trợ lý chỉ thấy những gì được đánh dấu. Nó nhận một bản sao của các giá trị khi bạn hỏi, chứ không phải kết nối trực tiếp tới phương tiện. Câu hỏi của bạn và các giá trị được chia sẻ sẽ gửi tới nhà cung cấp bạn đã chọn, theo điều khoản quyền riêng tư của nhà cung cấp đó. Với **Máy chủ riêng**, không có gì rời khỏi mạng của bạn.

## Cách MavCraft ngăn trợ lý điều khiển drone của bạn

Quy tắc rằng trợ lý không bao giờ gửi gì tới bộ điều khiển bay được xây dựng ngay trong MavCraft, không để cho mô hình AI tự quyết:

- Trợ lý có hai loại công cụ: công cụ **đọc** một bản sao trạng thái của MavCraft, và công cụ **đề xuất** một thay đổi dưới dạng thẻ. Thứ duy nhất nó tự thay đổi được là cài đặt của chính MavCraft trên máy tính này, được liệt kê từng cái một, mỗi cái đều có Hoàn tác. Không có công cụ nào ghi tham số, tải nhiệm vụ lên hay gửi lệnh.
- Phần của MavCraft giao tiếp với nhà cung cấp AI không có quyền truy cập kết nối tới phương tiện.
- Một tham số được đề xuất chỉ trở thành chỉnh sửa chưa lưu trên trang Params khi bạn nhấn **Xem lại trong Params**. Ghi nó vẫn cần bạn nhấn **Ghi**, với cùng các kiểm tra như mọi thay đổi tham số khác. Một nhiệm vụ đã soạn cũng hoạt động theo cách tương tự trong chế độ xem Kế hoạch.
- Các bài kiểm tra tự động kiểm tra mỗi bản phát hành để đảm bảo không đoạn mã nào của trợ lý có thể chạm tới các phần của MavCraft gửi lệnh tới phương tiện.

Dù vậy, câu trả lời của AI vẫn có thể sai. Hãy đọc từng đề xuất trước khi ghi, đặc biệt với failsafe, cổng serial và giá trị hiệu chuẩn, và thử các thay đổi trên mặt đất.

## Khắc phục sự cố

- **Chưa lưu khóa:** dán khóa của bạn ở tab **Cài đặt** của trợ lý và nhấn **Lưu khóa**.
- **Khóa bị từ chối:** kiểm tra xem bạn đã sao chép đủ toàn bộ khóa và khóa đó thuộc nhà cung cấp bạn đã chọn.
- **Không tìm thấy mẫu:** nhấn **Kiểm tra kết nối** và chọn một mẫu trong danh sách.
- **Bị giới hạn tốc độ hoặc hết tín dụng:** hãy chờ một lát, hoặc kiểm tra trang thanh toán của nhà cung cấp.
- **Không tìm thấy nhật ký của tôi:** tải chuyến bay từ phương tiện tại **Nhật ký** › **Trên phương tiện**, hoặc mở nó trong **Xem nhật ký**, rồi hỏi lại.
- **Máy chủ riêng không phản hồi:** kiểm tra Địa chỉ máy chủ, bao gồm `/v1` ở cuối, và xem máy chủ có đang chạy và truy cập được từ máy tính này không.

Source: https://docs.uavmatrix.com/vi/mavcraft/ai-assistant/
