# Mission Planner

> เชื่อมต่อ Mission Planner กับโดรน UAVcast-Pro: MAVLink ผ่าน UDP 14550, วิดีโอ H.264 สดใน HUD ด้วยแหล่ง GStreamer ที่ถูกต้อง, ไฟร์วอลล์ของ Windows, กล้องตัวที่สอง และข้อผิดพลาดที่พบบ่อย

Mission Planner รับเทเลเมทรีของ UAVcast-Pro ผ่าน UDP พอร์ต 14550 และแสดงวิดีโอสดใน HUD ผ่านแหล่ง GStreamer บนพอร์ต 5600 เทเลเมทรีต้องคลิกเพียงครั้งเดียว ส่วนวิดีโอต้องวางไปป์ไลน์ครั้งเดียว ซึ่ง Mission Planner จะจำไว้

## ก่อนเริ่ม

- บนโดรน มีปลายทางในหน้า[สถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/) ด้วย IP ของพีซีเครื่องนี้ (ที่อยู่ VPN เมื่อใช้ 4G) เปิด **เปิดใช้เทเลเมทรี** และเปิด **เปิดใช้วิดีโอ** สำหรับวิดีโอ
- กล้องกำลังสตรีมอยู่ใน **กล้อง → การตั้งค่ากล้อง**
- Mission Planner เวอร์ชันล่าสุดบน Windows หา IP ของพีซีเครื่องนี้ด้วย `ipconfig` ใน Command Prompt

## เชื่อมต่อเทเลเมทรี

1. ที่มุมขวาบนของ Mission Planner เลือก **UDP** ในรายการการเชื่อมต่อแบบดรอปดาวน์ ค่า baud rate จะถูกละเว้น
2. เลือก **Connect**
3. เมื่อถามหาพอร์ตที่จะรับฟัง ให้คงค่า `14550` (หรือ **พอร์ตเทเลเมทรี** ที่คุณตั้งไว้บนโดรน) แล้วเลือก **OK**
4. Mission Planner จะดาวน์โหลดพารามิเตอร์ และโดรนจะปรากฏบนแผนที่

![มุมมอง Flight Data ของ Mission Planner ที่เชื่อมต่อผ่าน UDP กล่องการเชื่อมต่อด้านขวาบนแสดง UDP ลิงก์ UDP14550-1-QUADRO และปุ่ม DISCONNECT HUD แสดง DISARMED, Unhealthy AHRS และ GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*เชื่อมต่อแล้ว กล่องด้านขวาบนแสดง UDP และลิงก์ UDP14550-1-QUADRO ปุ่มเปลี่ยนเป็น DISCONNECT นี่เป็นการตั้งค่าบนโต๊ะทดสอบที่ไม่มี GPS ดังนั้น HUD จึงแสดง DISARMED, Unhealthy AHRS และ GPS: No Fix*

## แสดงวิดีโอใน HUD

1. คลิกขวาที่ HUD (เส้นขอบฟ้าเทียม) แล้วเลือก **Video → Set GStreamer Source**

2. วางไปป์ไลน์นี้แล้วเลือก **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. วิดีโอจะแทนที่พื้นหลังของ HUD ภายในไม่กี่วินาที ข้อมูลการบินยังคงอยู่ด้านบน

*ภาพประกอบของ Mission Planner: เมนูคลิกขวาบน HUD โดยเน้น Video และรายการย่อย Set GStreamer Source*

*ภาพประกอบ Mission Planner แบบย่อ (1) คลิกขวาที่ HUD (2) Video (3) Set GStreamer Source จากนั้นวางไปป์ไลน์*

Mission Planner ใช้ GStreamer ของตัวเองสำหรับ HUD ดังนั้นคุณไม่ต้องติดตั้งแยกตาม[GStreamer บน Windows](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-windows/) สำหรับการนี้ ถ้า Mission Planner เสนอให้ดาวน์โหลด GStreamer ให้ดำเนินการต่อ

ให้คงส่วนท้ายของไปป์ไลน์ไว้ตามที่แสดงทุกประการ Mission Planner ต้องใช้ `video/x-raw,format=BGRA ! appsink name=outsink` เพื่อวาดภาพ ให้เปลี่ยนเฉพาะพอร์ต

### ความหน่วงต่ำ

`rtpjitterbuffer` ช่วยปรับให้แพ็กเก็ตที่มาช้าราบรื่นขึ้น โดยแลกกับความหน่วงประมาณ 200 ms บนลิงก์ที่ดี คุณลดค่านี้ได้:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

บนลิงก์ 4G ที่อ่อน ให้ใช้ jitter buffer ค่าเริ่มต้น ภาพจะขาดช่วงน้อยลง

## อนุญาต Mission Planner ผ่านไฟร์วอลล์ของ Windows

Windows จะถามในครั้งแรกที่ Mission Planner รับฟังบนเครือข่าย อนุญาตบนเครือข่าย **Private** และ **Public** อะแดปเตอร์ ZeroTier หรือ Tailscale มักถูกจัดเป็น **Public** ดังนั้นถ้าติ๊กเฉพาะ Private จะบล็อก VPN

ถ้าคุณปิดหน้าต่างนั้นไป ให้เปิดพอร์ตใน PowerShell ที่รันด้วยสิทธิ์ผู้ดูแล:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## กล้องตัวที่สอง (dual stream)

เมื่อเปิด[dual stream](https://docs.uavmatrix.com/th/uavcast-pro/camera/multi-camera/) กล้อง 2 จะส่งไปยัง **พอร์ตวิดีโอ (กล้อง 2)** ซึ่งค่าเริ่มต้นคือ `5601` HUD ของ Mission Planner แสดงได้หนึ่งแหล่ง ดังนั้นเมื่อต้องการดูกล้อง 2 ให้สลับแหล่ง HUD ไปที่พอร์ต 5601 หรือดูกล้อง 2 ในหน้าต่าง GStreamer แยก ดู[GStreamer บน Windows](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-windows/)

Mission Planner จะไม่สนใจเสียง (พอร์ตวิดีโอ + 2) ให้เล่นด้วย GStreamer

## ปัญหาที่พบบ่อย

| อาการ | สาเหตุและวิธีแก้ |
| --- | --- |
| เชื่อมต่อได้บน Wi-Fi แต่ผ่าน 4G ไม่ได้ | ปลายทางใช้ IP ของ LAN ให้ใช้ IP ของ VPN ของพีซีเครื่องนี้ |
| *No heartbeat packets received* | โดรนไม่ได้ส่งมายังพีซีนี้: IP ผิด **เปิดใช้เทเลเมทรี** ปิดอยู่ หรือไฟร์วอลล์บล็อก UDP 14550 |
| เทเลเมทรีใช้ได้ แต่ HUD ดำอยู่ | **เปิดใช้วิดีโอ** ปิดสำหรับปลายทางนี้ กล้องไม่ได้ทำงาน หรือ UDP 5600 ถูกบล็อก ทดสอบด้วย [GStreamer บน Windows](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-windows/) |
| วิดีโอค้างหรือเป็นลายเบลอสีเทา | แพ็กเก็ตสูญหาย ลดบิตเรตบนโดรน และตั้ง **อัตราการกู้คืนสตรีม** เป็น 15–30 เฟรม |
| วิดีโอหยุดเมื่อโปรแกรมอื่นเปิดขึ้น | พอร์ต UDP รับฟังได้เพียงโปรแกรมเดียว ปิด GStreamer หรือ QGroundControl ที่ใช้ 5600 อยู่ |

ตรวจเพิ่มเติม: [ไม่มีวิดีโอใน QGroundControl หรือ Mission Planner](https://docs.uavmatrix.com/th/troubleshooting/no-video-in-gcs/) และ[ไม่มีเทเลเมทรีในสถานีภาคพื้น](https://docs.uavmatrix.com/th/troubleshooting/no-telemetry-in-gcs/)

Source: https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/mission-planner/
