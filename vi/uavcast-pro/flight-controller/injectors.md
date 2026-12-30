# Injector

> Dùng injector của UAVcast-Pro để đẩy số liệu cảm biến từ script, Arduino hoặc modem LTE vào luồng MAVLink qua HTTP, UDP hoặc serial, để QGC và Mission Planner nhận được.

Injector đưa dữ liệu từ bên ngoài UAVcast-Pro, như script Python, Arduino hoặc cảm biến trên mạng, vào luồng MAVLink dưới dạng thông điệp `NAMED_VALUE_FLOAT` (hoặc `NAMED_VALUE_INT`). Mọi trạm mặt đất đang kết nối nhận các giá trị như telemetry bình thường: Mission Planner hiển thị chúng ở tab **Status**, còn QGroundControl hiển thị trong MAVLink Inspector. Chúng cũng tự động xuất hiện trên bảng điều khiển [Luồng dữ liệu](https://docs.uavmatrix.com/vi/uavcast-pro/data-streams/). Mở **Bộ điều khiển bay → Injector**.

Các ứng dụng điển hình: cảm biến bức xạ, khí hoặc thời tiết trên máy tính đồng hành, giá trị tín hiệu LTE (RSRP, SINR) để giám sát kết nối, hoặc các giá trị do script của bạn tính.

## Chọn kiểu truyền

| Kiểu | Cách dữ liệu đến | Phù hợp nhất cho |
| --- | --- | --- |
| **HTTP** | Gửi POST JSON tới một URL riêng kèm token bí mật | Dễ nhất. Mọi thứ có thể gửi yêu cầu HTTP. |
| **UDP** | Gói tin tới một cổng trên drone, dạng dòng `NAME=VALUE` hoặc JSON | Chi phí thấp nhất, mạng cục bộ đáng tin cậy. Không có xác thực. |
| **Serial** | Các dòng đọc từ thiết bị `/dev/tty*` | Cảm biến đấu dây cứng như Arduino qua USB. |

Không thể đổi kiểu sau khi tạo injector.

## Tạo injector

1. Vào **Bộ điều khiển bay → Injector** rồi chọn **Thêm injector**.
2. Nhập **Tên** (chỉ hiện trong giao diện) và chọn **Loại đầu vào**.
3. Giữ **MAVLink sysid** là `1` để các giá trị thuộc cùng phương tiện với bộ điều khiển bay, và **MAVLink compid** là `194` (tải trọng người dùng) trừ khi bạn cần giá trị khác.
4. Tùy chọn: đặt **Tiền tố tên**, ví dụ `BAL_`, để `RAD1` được gửi thành `BAL_RAD1`.
5. Với UDP hoặc Serial, điền các cài đặt lắng nghe. Sau đó chọn **Tạo**.
6. Chọn **Gửi tín hiệu thử** trên thẻ của injector để gửi một giá trị, rồi kiểm tra trên trạm mặt đất.

![Tab Injector với dòng Chưa có injector nào, các ứng dụng điển hình, ba kiểu HTTP, UDP và Serial và nút Thêm injector](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Bộ điều khiển bay → Injector trước khi có injector đầu tiên: các ứng dụng điển hình và ba kiểu truyền.*

## Gửi dữ liệu

**HTTP**

Sau khi tạo injector HTTP, thẻ của nó hiện **Điểm cuối HTTP**. URL có dạng `http://<drone-ip>/api/inject/<token>` và đi qua cổng giao diện web thông thường. **Sao chép URL** sẽ sao chép nó.

```bash
curl -X POST http://192.168.1.50/api/inject/<token> \
  -H "Content-Type: application/json" \
  -d '{"name":"RAD1","value":0.077}'
```

```bash
curl -X POST http://192.168.1.50/api/inject/<token> \
  -H "Content-Type: application/json" \
  -d '{"samples":[{"name":"TEMP","value":21.4},{"name":"HUM","value":48}]}'
```

Phản hồi đếm kết quả: `{"accepted":2,"rateLimited":0,"rejected":0}`. Token là lớp bảo vệ duy nhất. Nếu token bị lộ, chọn **Đổi token** và cập nhật client của bạn.

**UDP**

Injector mặc định lắng nghe trên **Cổng** `14600` và **Địa chỉ lắng nghe** `0.0.0.0` (mọi giao diện). Dùng `127.0.0.1` nếu bên gửi chạy trên chính drone.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Serial**

Injector đọc các dòng kết thúc bằng ký tự xuống dòng từ **Đường dẫn thiết bị** (mặc định `/dev/ttyUSB0`) ở **Tốc độ baud** (mặc định `115200`). Mỗi dòng là một mẫu: `NAME=VALUE` với giao thức Key=Value, hoặc một đối tượng JSON. Nếu thiết bị bị rút ra, nó tự kết nối lại.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **Tên MAVLink tối đa 10 ký tự**
>
> Tên `NAMED_VALUE_FLOAT` giới hạn 10 ký tự, kể cả tiền tố. Hãy giữ tiền tố ngắn (tối đa 8 ký tự) và tên gọn.

## Tham chiếu cài đặt

| Cài đặt | Mặc định | Giá trị | Ghi chú |
| --- | --- | --- | --- |
| **Tên** | trống | văn bản | Nhãn chỉ hiện trên giao diện. |
| **Loại đầu vào** | **HTTP** | **HTTP**, **UDP**, **Serial** | Không đổi được sau khi tạo. |
| **Đã bật** | Bật | Bật, tắt | Tắt sẽ giữ cấu hình nhưng dừng bộ lắng nghe. |
| **MAVLink sysid** | `1` | 1–255 | Giữ bằng với bộ điều khiển bay để các giá trị được nhóm cùng phương tiện đó. |
| **MAVLink compid** | `194` | 0–255 | 194 thường dùng cho cảm biến tải trọng người dùng. |
| **Tiền tố tên** | trống | tối đa 8 ký tự ASCII | Được thêm trước mọi tên tín hiệu. |
| **Giới hạn tốc độ (Hz mỗi tín hiệu)** | `10` | mẫu mỗi giây | Mẫu thừa bị bỏ và được đếm là **Bị giới hạn tốc độ**. Bảo vệ kết nối khỏi bên gửi bị lỗi và gửi dồn dập. |
| **Giao thức** (UDP, Serial) | **Key=Value (theo dòng)** | **Key=Value (theo dòng)**, **JSON** (`{name, value}`) |  |
| **Cổng** (UDP) | `14600` | 1–65535 |  |
| **Địa chỉ lắng nghe** (UDP) | `0.0.0.0` | Địa chỉ IP | `127.0.0.1` chỉ nhận bên gửi cục bộ. |
| **Đường dẫn thiết bị** (Serial) | `/dev/ttyUSB0` | đường dẫn thiết bị | Chạy `ls /dev/tty*` để tìm. |
| **Tốc độ baud** (Serial) | `115200` |  | Phải khớp với bên gửi. |

Mỗi thẻ hiện bộ đếm **Đã nhận**, **Bị giới hạn tốc độ** và **Bị từ chối**, để bạn thấy dữ liệu có đến không và có hợp lệ không.

Injector chạy bên trong các dịch vụ UAVcast-Pro và khởi động cùng máy, nên giá trị vẫn tiếp tục chạy mà không cần mở giao diện web.

Source: https://docs.uavmatrix.com/vi/uavcast-pro/flight-controller/injectors/
