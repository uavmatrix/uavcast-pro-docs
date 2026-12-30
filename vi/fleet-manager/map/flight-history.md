# Lịch sử bay

> Phát lại chuyến bay đã ghi của drone trên bản đồ Fleet Manager, xem thời lượng, độ cao và tốc độ tối đa, lưu chuyến bay có tên và đặt thời gian lưu telemetry.

Fleet Manager ghi telemetry của mỗi drone mỗi giây khi drone đang kết nối: vị trí, độ cao, tốc độ, hướng, pin, chế độ bay, trạng thái arm và GPS. **Lịch sử bay** phát lại bản ghi đó trên bản đồ.

## Mở lịch sử của drone

Trên **Bản đồ đội bay**, chọn điểm đánh dấu của drone rồi chọn **Lịch sử** trong cửa sổ bật lên. Ngăn *tên* - Lịch sử bay sẽ mở ở cuối bản đồ.

![Ngăn lịch sử bay bên dưới bản đồ với bộ chọn phiên, nút điều khiển phát, số liệu và đường bay được phát lại](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Lịch sử bay của một drone kiểm tra: chuyến bay đã lưu Kiểm tra cánh tuabin được chọn, phát ở tốc độ 4x, và Thời lượng, Độ cao tối đa, Tốc độ tối đa và Pin trung bình.*

## Chọn phiên bay

**Chọn phiên bay** liệt kê:

1. **Chuyến bay đã lưu** trước tiên (có biểu tượng đánh dấu), là những chuyến mà nhóm bạn đã đặt tên.
2. Sau đó là mỗi **ngày** có telemetry đã ghi, trong 30 ngày gần nhất.

Một ngày gom toàn bộ telemetry của ngày đó, nên nhiều chuyến bay trong cùng một ngày sẽ hiện thành một phiên. Hãy lưu đoạn bạn quan tâm thành chuyến bay có tên để tìm lại nhanh.

## Phát lại

- Phát và tạm dừng, lùi hoặc tiến 5 % phiên, hoặc nhảy tới đầu hoặc cuối. Kéo dòng thời gian để tua.
- Tốc độ: **0.5x**, **1x** (thời gian thực), **2x**, **4x**, **8x**, **10x** và **20x**.
- Bàn phím: **Space** phát/tạm dừng, **←** / **→** lùi/tiến, **Esc** đóng.

Trên bản đồ, điểm **Bắt đầu** màu xanh lá và điểm **Kết thúc** màu đỏ đánh dấu hai đầu chuyến bay. Phần đã phát được vẽ màu xanh lam, phần còn lại là nét đứt màu xám, và biểu tượng drone kèm độ cao di chuyển dọc theo đường bay.

Bảng số liệu hiển thị **Thời lượng**, **Độ cao tối đa**, **Tốc độ tối đa** và **Pin trung bình**, còn **Vị trí hiện tại** hiển thị **Độ cao**, **Tốc độ**, **Hướng** và **Chế độ** tại điểm đang phát.

## Lưu, đổi tên và xóa chuyến bay

Owner và Admin có thể lưu, đổi tên và xóa chuyến bay có tên. Viewer chỉ có thể phát lại.

- **Lưu và đặt tên chuyến bay này** lưu khoảng thời gian hiện tại với một tên (tối đa 100 ký tự), ví dụ “Khảo sát Field A”. Hai chuyến bay đã lưu không được chồng lên nhau: **Đã có phiên được lưu cho khoảng thời gian này**.
- **Đổi tên chuyến bay** thay đổi tên.
- **Xóa chuyến bay đã lưu** chỉ xóa tên. **Xóa chuyến bay đã lưu?** giải thích rằng bản thân telemetry không bị xóa.

## Thời gian lưu lịch sử

Owner và Admin đặt thời gian lưu cho từng tổ chức trong **Cài đặt → Lịch sử** (**Lịch sử telemetry**):

- **Thời gian lưu giữ:** 7, 14, 30, 60 hoặc 90 ngày, **6 tháng** hoặc **1 năm**. Mặc định cũng là mức tối đa: 1 năm.
- **Dọn ngay** xóa dữ liệu cũ hơn 7, 14, 30, 60 hoặc 90 ngày ngay lập tức (mặc định 30 ngày), sau khi xác nhận **Dọn lịch sử cũ**.
- **Xóa lịch sử drone** (biểu tượng thùng rác ở mỗi drone) hoặc **Chọn tất cả** → **Xóa mục đã chọn (n)** sẽ xóa lịch sử của các drone đã chọn.
- Các thẻ hiển thị **Dung lượng đã dùng**, **Tổng số bản ghi** và **Thời gian lưu giữ**.

Fleet Manager xóa dữ liệu quá thời gian lưu giữ mỗi ngày một lần. Dữ liệu cũ hơn 7 ngày sẽ được nén, nên lịch sử một năm của đội bay lớn vẫn dễ quản lý.

![Tab Lịch sử trong Cài đặt với bộ chọn thời gian lưu giữ, các tùy chọn dọn dữ liệu và danh sách lịch sử từng drone](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Cài đặt → Lịch sử của một tổ chức có 46 drone: Dung lượng đã dùng, Tổng số bản ghi, Thời gian lưu giữ 90 ngày, và danh sách từng drone với nút Xóa.*

> **Không xuất nhật ký**
>
> Fleet Manager không xuất lịch sử bay thành tệp, và không lưu video hay nhật ký của bộ điều khiển bay (`.tlog`, DataFlash). Hãy giữ các tệp này từ phần mềm trạm mặt đất hoặc thẻ SD của bộ điều khiển bay. Về các bản ghi video trên drone, xem [Bản ghi và xem lại chuyến bay](https://docs.uavmatrix.com/vi/guides/recording-flight-review/).

Xóa drone sẽ xóa toàn bộ lịch sử của drone, kể cả các chuyến bay đã lưu. Xem [Ghép nối lại, xóa hoặc chuyển drone](https://docs.uavmatrix.com/vi/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/vi/fleet-manager/map/flight-history/
