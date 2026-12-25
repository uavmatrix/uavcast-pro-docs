# ไม่มีวิดีโอใน QGroundControl หรือ Mission Planner

> เทเลเมทรีใช้งานได้แต่วิดีโอดำใน QGroundControl หรือ Mission Planner? ตรวจกล้อง เปิดใช้วิดีโอ IP ปลายทาง UDP 5600 และสถานีภาคพื้นดิน

เทเลเมทรีมาถึงและโดรนแสดงบนแผนที่ แต่พื้นที่วิดีโอยังดำ หรือหน้าต่างวิดีโอของ QGroundControl แสดง **WAITING FOR VIDEO** ไล่ตรวจตามลำดับ กรณีส่วนใหญ่แก้ได้ด้วยการตรวจที่ 2 หรือ 3

![มุมมอง Fly ของ QGroundControl ที่เชื่อมต่อกับยานพาหนะ ArduPilot: แถบเครื่องมือแสดง Not Ready และ Stabilize แผนภารกิจห้าจุดบนแผนที่ และหน้าต่างวิดีโอมุมล่างซ้ายแสดง WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*อาการใน QGroundControl: เทเลเมทรีมาถึง (Not Ready, Stabilize บนแถบเครื่องมือ และ No GPS Lock เพราะการตั้งค่าบนโต๊ะนี้ไม่มี GPS) แต่หน้าต่างวิดีโอมุมล่างซ้ายแสดง WAITING FOR VIDEO*

| สิ่งที่คุณเห็น | สาเหตุที่เป็นไปได้ | เริ่มที่ |
| --- | --- | --- |
| วิดีโอดำใน GCS และใน ตัวอย่างสด ของ UAVcast-Pro | กล้องไม่ได้ทำงานบนโดรน | [ตรวจสอบ 1](https://docs.uavmatrix.com/th/troubleshooting/no-video-in-gcs/#check-1) |
| ตัวอย่างสดทำงาน แต่สถานีภาคพื้นดินยังดำ | เปิดใช้วิดีโอ ปิดอยู่สำหรับสถานีนี้ หรือ IP ผิด | [ตรวจสอบ 2](https://docs.uavmatrix.com/th/troubleshooting/no-video-in-gcs/#check-2) |
| ใช้ได้ที่บ้านบน Wi-Fi แต่ดำผ่าน 4G | ปลายทางใช้ IP ภายในแทน IP ของ VPN | [ตรวจสอบ 2](https://docs.uavmatrix.com/th/troubleshooting/no-video-in-gcs/#check-2) |
| ทุกอย่างดูถูกต้อง แต่ยังดำบน Windows | ไฟร์วอลล์บล็อก UDP ขาเข้าพอร์ต 5600 | [ตรวจสอบ 3](https://docs.uavmatrix.com/th/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl แสดงวิดีโอ แต่ Mission Planner ไม่แสดง | Mission Planner ยังไม่ได้ตั้งแหล่ง GStreamer | [ตรวจสอบ 4](https://docs.uavmatrix.com/th/troubleshooting/no-video-in-gcs/#check-4) |

## การตรวจที่ 1: ยืนยันว่ากล้องสตรีมอยู่บนโดรน

ถ้าโดรนไม่ได้ผลิตวิดีโอ การตั้งค่าใดๆ ของสถานีภาคพื้นดินก็ช่วยไม่ได้

1. เปิดเว็บอินเทอร์เฟซของ UAVcast-Pro แล้วไปที่ **กล้อง → การตั้งค่ากล้อง**
2. ตรวจว่า **เปิดใช้กล้องหรือไม่?** เป็น **ใช่** และเลือกกล้องใน **เลือกกล้อง**
3. ตรวจว่ากล้องทำงาน แถว **วิดีโอ** บนแดชบอร์ดควรแสดง **กำลังทำงาน** ถ้าหยุดอยู่ ให้กด **เริ่ม** ในหน้ากล้อง (ปุ่มจะอ่านว่า **รีสตาร์ต** ขณะที่กล้องทำงาน)
4. เปิด **เปิดใช้ตัวอย่างสดหรือไม่?** แล้วดู **ตัวอย่างสด** ถ้าเห็นภาพ แสดงว่ากล้องใช้งานได้ และไปที่การตรวจที่ 2 ได้
5. ถ้า **เลือกกล้อง** แสดง **ไม่มีกล้องที่พร้อมใช้งาน** ให้ไปที่ [ไม่พบกล้อง](https://docs.uavmatrix.com/th/troubleshooting/camera-not-detected/)

![หน้าการตั้งค่ากล้องของ UAVcast-Pro โดย CAM 1 เปิดอยู่ และแผงตัวอย่างสดแสดงว่าไม่มีวิดีโอให้แสดง](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*กล้อง → การตั้งค่ากล้องโดย CAM 1 เปิดอยู่ ตัวอย่างสดจะแสดง ไม่มีวิดีโอให้แสดง จนกว่าจะเลือก เปิดใช้ตัวอย่างสดหรือไม่?*

> **ตัวอย่างไม่ใช่สตรีมไปยังสถานีภาคพื้นดิน**
>
> ตัวอย่างในเบราว์เซอร์ส่งผ่านเซิร์ฟเวอร์สื่อในตัว (WebRTC บนพอร์ต 8889) สถานีภาคพื้นดินจะได้รับสตรีม H.264 แยกผ่าน UDP ตัวอย่างที่ทำงานได้พิสูจน์ว่ากล้องใช้ได้ แต่ไม่ได้พิสูจน์ว่าสตรีม UDP ไปถึงแล็ปท็อปของคุณ

ถ้า **บันทึกการดำเนินการ** บนหน้ากล้องแสดงว่ากล้องไม่รองรับความละเอียดใด ให้เลือกค่าอื่นใน **ความละเอียด** UAVcast-Pro จะสลับไปใช้ขนาดที่ใหญ่ที่สุดที่รองรับและบันทึกว่าใช้ขนาดใด

## การตรวจที่ 2: ตรวจปลายทางของสถานีภาคพื้นดิน

UAVcast-Pro ส่งวิดีโอไปยังปลายทางที่เปิดวิดีโอไว้เท่านั้น เทเลเมทรีและวิดีโอมีสวิตช์แยกกัน และ **ทั้งสองปิดอยู่บนปลายทางใหม่**

1. ไปที่ **สถานีภาคพื้นดิน** แล้วหาการ์ดของคอมพิวเตอร์ที่รันสถานีภาคพื้นดินของคุณ
2. ตรวจว่า **เปิดใช้ปลายทาง** และ **เปิดใช้วิดีโอ** เปิดอยู่ทั้งคู่
3. ตรวจ **IP หรือโฮสต์ปลายทาง** ต้องเป็นที่อยู่ IPv4 ของคอมพิวเตอร์ที่รันสถานีภาคพื้นดิน เมื่อมองจากโดรน ไม่รับชื่อโฮสต์
4. ตรวจว่า **พอร์ตวิดีโอ** เป็น `5600` หรือพอร์ตที่สถานีภาคพื้นดินของคุณรับฟัง
5. ฟิลด์จะบันทึกเมื่อคุณออกจากฟิลด์หรือกด Enter เครื่องหมายถูกสีเขียวยืนยันการบันทึก

![พอร์ตวิดีโอ 5600 และสวิตช์ เปิดใช้วิดีโอ เปิดอยู่](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*สถานีภาคพื้นดิน: ปลายทางที่เปิด เปิดใช้วิดีโอ และพอร์ตวิดีโอ 5600*

> **ใช้งานผ่าน 4G? ใช้ IP ของ VPN**
>
> ผ่านลิงก์เซลลูลาร์ โดรนเข้าถึงที่อยู่ภายในของแล็ปท็อปของคุณ (เช่น `192.168.1.20`) ไม่ได้ ให้ใช้ที่อยู่ที่แล็ปท็อปได้จาก VPN (VPN ของ Fleet Manager, Tailscale หรือ ZeroTier) บน Windows ให้รัน `ipconfig` แล้วดูอะแดปเตอร์ Tailscale หรือ ZeroTier

ใช้ Fleet Manager อยู่หรือไม่? ปลายทางจะถูกสร้างให้เมื่อคุณเพิ่มการผูกสตรีม และโดรนแต่ละลำเพิ่มเติมบนสถานีภาคพื้นดินเดียวกันจะได้พอร์ตของตัวเอง ให้ตรวจพอร์ตวิดีโอที่แสดงบนการผูกนั้น ไม่ใช่ 5600 ดู [การผูกสตรีม](https://docs.uavmatrix.com/th/fleet-manager/network/stream-bindings/)

## การตรวจที่ 3: อนุญาต UDP 5600 ผ่านไฟร์วอลล์

วิดีโอมาถึงเป็นทราฟฟิก UDP ขาเข้า บน Windows ถูกบล็อกโดยค่าเริ่มต้น แม้เทเลเมทรีจะผ่านได้ เพราะสถานีภาคพื้นดินขอข้อยกเว้นไว้

**Windows**

เปิด **PowerShell as Administrator** แล้วรัน:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

อะแดปเตอร์ ZeroTier และ Tailscale มักถูกจัดเป็นเครือข่าย *Public* กฎที่สร้างแบบนี้ใช้กับทุกโปรไฟล์

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

ไฟร์วอลล์ของ macOS อนุญาต UDP ขาเข้าสำหรับแอปที่คุณอนุมัติ ถ้าคุณกด *Deny* ตอน QGroundControl เริ่มทำงานครั้งแรก ให้อนุญาตอีกครั้งใน **System Settings → Network → Firewall → Options**

## การตรวจที่ 4: ตั้งค่าวิดีโอในสถานีภาคพื้นดินของคุณ

**QGroundControl**

1. คลิกไอคอน **Q** แล้วคลิก **Application Settings**
2. เปิดการตั้งค่าวิดีโอ (**Video** หรือ **General → Video** ในเวอร์ชันเก่า)
3. ตั้ง **Source** เป็น **UDP h.264 Video Stream** และตรวจว่าที่อยู่ UDP ใช้พอร์ต `5600` (**UDP URL** `0.0.0.0:5600` ในเวอร์ชันปัจจุบัน **UDP Port** `5600` ในเวอร์ชันเก่า)
4. กลับไปที่มุมมอง Fly วิดีโอควรแสดงภาพภายในไม่กี่วินาที

**Mission Planner**

Mission Planner แสดงวิดีโอใน HUD ถ้ายังดำ ให้ตั้งแหล่งด้วยมือ:

1. คลิกขวาที่ HUD แล้วเลือก **Video → Set GStreamer Source**
2. วาง pipeline นี้แล้วยืนยัน:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## การตรวจที่ 5: ทดสอบสตรีมโดยไม่ใช้สถานีภาคพื้นดิน

วิธีนี้ตัดซอฟต์แวร์สถานีภาคพื้นดินออกจากการทดสอบ ถ้าหน้าต่างที่มีวิดีโอเปิดขึ้น แสดงว่าโดรน เครือข่าย และไฟร์วอลล์ปกติ ปัญหาอยู่ที่การตั้งค่า GCS

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: เลือกการติดตั้งแบบ Complete**
>
> เมื่อติดตั้ง GStreamer (ตัวรันไทม์ MSVC 64-bit) ให้เลือก **Complete** การติดตั้งแบบ **Typical** ไม่มีตัวถอดรหัส H.264 และคำสั่งจะล้มเหลวพร้อม `no element "avdec_h264"`

ปิดการทดสอบก่อนเปิดสถานีภาคพื้นดินของคุณอีกครั้ง เพราะในเวลาหนึ่งมีโปรแกรมเดียวที่รับฟังพอร์ต 5600 ได้ ขั้นตอนการตั้งค่าตัวรับทีละขั้นอยู่ที่ [Mission Planner](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/qgroundcontrol/) และ GStreamer บน [Windows](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-linux/) หรือ [macOS](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-macos/)

> **วิดีโอใช้ได้แล้ว แต่กระตุกผ่าน 4G?**
>
> ดู [วิดีโอกระตุกหรือหน่วง](https://docs.uavmatrix.com/th/troubleshooting/choppy-or-delayed-video/)

## ยังไม่มีวิดีโอ?

[รวบรวมบันทึก](https://docs.uavmatrix.com/th/troubleshooting/collect-logs/) โดยเลือก **เซิร์ฟเวอร์กล้อง** ในรายการบันทึก แล้วส่งไปที่ **[support@uavmatrix.com](mailto:support@uavmatrix.com)** พร้อมเวอร์ชัน UAVcast-Pro รุ่นกล้อง และสถานีภาคพื้นดินที่คุณใช้

ที่เกี่ยวข้อง: [การตั้งค่ากล้อง](https://docs.uavmatrix.com/th/uavcast-pro/camera/) · [สถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/th/troubleshooting/no-video-in-gcs/
