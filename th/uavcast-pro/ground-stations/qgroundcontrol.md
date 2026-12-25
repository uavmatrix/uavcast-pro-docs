# QGroundControl

> รับเทเลเมทรีและวิดีโอ H.264 สดของ UAVcast-Pro เข้า QGroundControl บน Windows, macOS หรือ Linux: เชื่อมต่ออัตโนมัติผ่าน UDP 14550, แหล่งวิดีโอ UDP h.264 พอร์ต 5600, โหมดหน่วงต่ำ และวิธีแก้

QGroundControl รับ MAVLink ทาง UDP พอร์ต 14550 เป็นค่าเริ่มต้น ดังนั้นโดรน UAVcast-Pro จะปรากฏทันทีที่เทเลเมทรีมาถึง สำหรับวิดีโอ ให้ตั้งแหล่งวิดีโอเป็น **UDP h.264 Video Stream** บนพอร์ต 5600 เพียงครั้งเดียว QGroundControl มี GStreamer ในตัว จึงไม่ต้องติดตั้งอะไรเพิ่ม วิธีนี้ใช้เหมือนกันบน Windows, macOS และ Linux สำหรับแท็บเล็ตดู [Android](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/android/)

## ก่อนเริ่ม

- บนโดรน เพิ่มปลายทางในหน้า[สถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/) ด้วย IP ของคอมพิวเตอร์เครื่องนี้ (ที่อยู่ VPN เมื่อใช้ 4G) เปิด **เปิดใช้เทเลเมทรี** และเปิด **เปิดใช้วิดีโอ** สำหรับวิดีโอ
- กล้องกำลังสตรีมอยู่ใน **กล้อง → การตั้งค่ากล้อง**
- QGroundControl จาก [qgroundcontrol.com](https://qgroundcontrol.com/)

## เทเลเมทรี

เปิด QGroundControl ภายในไม่กี่วินาทีหลังแพ็กเก็ตแรก อากาศยานจะปรากฏและแถบเครื่องมือจะแสดงโหมดการบินและแบตเตอรี่

![มุมมอง Fly ของ QGroundControl ที่เชื่อมต่อกับอากาศยาน ArduPilot แถบเครื่องมือแสดง Not Ready และ Stabilize ภารกิจห้าจุดบนแผนที่พร้อม No GPS Lock for Vehicle และหน้าต่างวิดีโอมุมล่างซ้ายแสดง WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*เทเลเมทรีทำงานอยู่: แถบเครื่องมือแสดงสถานะและโหมดการบินของอากาศยาน (Not Ready, Stabilize) เป็นการตั้งค่าบนโต๊ะทดสอบที่ไม่มี GPS จึงแสดง No GPS Lock for Vehicle หน้าต่างวิดีโอ (มุมล่างซ้าย) แสดง WAITING FOR VIDEO จนกว่าจะตั้งค่าวิดีโอด้านล่าง*

ไม่มีอะไรปรากฏ? ตรวจว่าการเชื่อมต่อ UDP อัตโนมัติเปิดอยู่: ไอคอน **Q** → **Application Settings** จากนั้น **AutoConnect to the following devices** → ติ๊ก **UDP** (ค่าเริ่มต้น) ขึ้นกับเวอร์ชัน QGroundControl รายการ AutoConnect อาจอยู่ในหน้า **Comm Links** หรือหน้า **General** ถ้าคุณตั้ง **พอร์ตเทเลเมทรี** บนโดรนเป็นค่าอื่นที่ไม่ใช่ 14550 ให้เพิ่มลิงก์แทน: **Application Settings** → **Comm Links** → **Add** พิมพ์ **UDP** พอร์ตที่คุณเลือก แล้ว **Connect**

## วิดีโอ

1. คลิกไอคอน **Q** (มุมซ้ายบน) → **Application Settings**
2. เปิดหน้า **Video** ในเวอร์ชันเก่า วิดีโอจะเป็นส่วน **Video** ในหน้า **General**
3. ตั้ง **Source** เป็น **UDP h.264 Video Stream**
4. ตรวจที่อยู่ UDP ค่าเริ่มต้น `0.0.0.0:5600` รับฟังพอร์ต 5600 ซึ่งตรงกับ **พอร์ตวิดีโอ** เริ่มต้นของโดรน ถ้าคุณเปลี่ยน **พอร์ตวิดีโอ** บนโดรน ให้ใช้พอร์ตนั้นที่นี่ เวอร์ชันปัจจุบันเรียกช่องนี้ว่า **UDP URL** ส่วนเวอร์ชันเก่าจะแสดงช่องหมายเลข **UDP Port**
5. กลับไปที่มุมมอง **Fly** วิดีโอจะปรากฏในหน้าต่างเล็กที่มุม คลิกเพื่อสลับวิดีโอกับแผนที่

*ภาพประกอบการตั้งค่าแอปพลิเคชันของ QGroundControl: หน้า Video ที่ตั้ง Source เป็น UDP h.264 Video Stream ที่อยู่ UDP 0.0.0.0:5600 และโหมดความหน่วงต่ำ*

*ภาพประกอบ QGroundControl แบบย่อ (1) ไอคอน Q → Application Settings (2) Video (3) Source UDP h.264 Video Stream (4) UDP URL พร้อมพอร์ต 5600*

### โหมดหน่วงต่ำ

ในการตั้งค่าวิดีโอเดียวกัน เปิด **Low Latency Mode** QGroundControl จะทิ้งเฟรมที่มาช้าแทนการพักไว้ ซึ่งลดความหน่วงได้เห็นชัดบนลิงก์ที่ดี แต่บนลิงก์ 4G ที่อ่อนอาจทำให้ภาพกระตุก ถ้าเกิดแบบนั้น ให้ปิดอีกครั้ง

## ไฟร์วอลล์

- **Windows**: อนุญาต QGroundControl บนเครือข่าย **Private** และ **Public** เมื่อ Windows ถาม อะแดปเตอร์ VPN (ZeroTier, Tailscale) มักถูกจัดเป็น Public ในการเปิดพอร์ตด้วยตนเอง ดู [Mission Planner: ไฟร์วอลล์ของ Windows](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall) กฎเดียวกันใช้ได้
- **macOS**: อนุญาตการเชื่อมต่อขาเข้าให้ QGroundControl เมื่อ macOS ถาม
- **Linux**: ถ้า `ufw` ทำงานอยู่ ให้รัน `sudo ufw allow 14550/udp` และ `sudo ufw allow 5600:5602/udp`

## กล้องตัวที่สองและเสียง

QGroundControl เล่นสตรีมวิดีโอได้หนึ่งสตรีม เมื่อเปิด[dual stream](https://docs.uavmatrix.com/th/uavcast-pro/camera/multi-camera/) กล้อง 2 จะไปที่พอร์ต 5601 ให้เปลี่ยน UDP port เป็น `5601` เพื่อดู หรือเปิดกล้อง 2 ในหน้าต่าง GStreamer ([Windows](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-macos/)) ควบคู่กับ QGroundControl

QGroundControl ไม่สนใจเสียง ให้เล่นด้วย GStreamer ที่พอร์ตวิดีโอ + 2 (`5602`)

## ปัญหาที่พบบ่อย

| อาการ | สาเหตุและวิธีแก้ |
| --- | --- |
| *Waiting For Vehicle Connection* | ไม่มีเทเลเมทรีมาถึงคอมพิวเตอร์นี้ ตรวจ IP ปลายทาง (IP ของ VPN เมื่อใช้ 4G) **เปิดใช้เทเลเมทรี** และไฟร์วอลล์ |
| เทเลเมทรีใช้ได้ แต่หน้าต่างวิดีโอบอกว่าไม่มีวิดีโอ | **เปิดใช้วิดีโอ** ปิดอยู่ กล้องไม่ได้ทำงาน แหล่งไม่ใช่ **UDP h.264 Video Stream** หรือ UDP 5600 ถูกบล็อก |
| วิดีโอขึ้นแล้วค้างบน 4G | แพ็กเก็ตสูญหาย ลดบิตเรตบนโดรน ตั้ง **อัตราการกู้คืนสตรีม** เป็น 15–30 เฟรม และปิด **Low Latency Mode** |
| อากาศยานปรากฏสองครั้ง | มีปลายทางสองรายการชี้มาที่คอมพิวเตอร์นี้ หรือลิงก์ที่สองซ้ำกับการเชื่อมต่ออัตโนมัติ ลบหนึ่งรายการ |
| วิดีโอหยุดเมื่อคุณเริ่มการทดสอบ GStreamer | พอร์ต UDP รับฟังได้โปรแกรมเดียว ปิดโปรแกรมหนึ่งตัว |

ตรวจเพิ่มเติม: [ไม่มีวิดีโอใน QGroundControl หรือ Mission Planner](https://docs.uavmatrix.com/th/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/qgroundcontrol/
