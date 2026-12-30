# Android และแท็บเล็ต

> รับเทเลเมทรีและวิดีโอสดของ UAVcast-Pro บนโทรศัพท์หรือแท็บเล็ต Android ด้วย QGroundControl ผ่าน Wi-Fi หรือ 4G ผ่าน VPN พร้อมทางเลือกผ่านเบราว์เซอร์สำหรับ iPad

QGroundControl สำหรับ Android รับเทเลเมทรีของ UAVcast-Pro ทาง UDP 14550 และวิดีโอทาง UDP 5600 เหมือนเวอร์ชันบนคอมพิวเตอร์ทุกประการ เมื่อใช้ 4G ให้ติดตั้งแอป Tailscale หรือ ZeroTier บนแท็บเล็ต เพื่อให้โดรนเข้าถึงแท็บเล็ตได้

## ตั้งค่า QGroundControl บน Android

1. ติดตั้ง **QGroundControl** จาก [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol)

2. เชื่อมต่อแท็บเล็ตเข้ากับเครือข่ายที่โดรนส่งไป:

   - **Wi-Fi เดียวกัน**: หา IP ของแท็บเล็ตใน **การตั้งค่า → Wi-Fi → (เครือข่ายของคุณ) → ขั้นสูง** หรือที่คล้ายกัน
   - **ผ่าน 4G**: ติดตั้งแอป [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) หรือ [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn) เข้าร่วมเครือข่ายเดียวกับโดรน (ดู [VPN](https://docs.uavmatrix.com/th/uavcast-pro/connectivity/vpn/)) และจดที่อยู่ VPN ของแท็บเล็ต

3. บนโดรน เพิ่มปลายทางในหน้า[สถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/) ด้วย IP ของแท็บเล็ต โดยเปิด **เปิดใช้เทเลเมทรี** และ **เปิดใช้วิดีโอ**

4. เปิด QGroundControl อากาศยานจะปรากฏเมื่อเทเลเมทรีมาถึง

5. สำหรับวิดีโอ: ไอคอน **Q** → **Application Settings** → **Video** (ในเวอร์ชันเก่า ใช้ส่วน **Video** ของ **General**) ตั้ง **แหล่งข้อมูล** เป็น **UDP h.264 Video Stream** และตรวจว่าที่อยู่ UDP ใช้พอร์ต `5600`

เมื่อทำงานได้แล้ว มุมมอง **Fly** จะแสดงโดรนบนแผนที่ พร้อมโหมดการบินและแบตเตอรี่บนแถบเครื่องมือ และภาพกล้องในหน้าต่างวิดีโอเล็กที่มุม แตะหน้าต่างเพื่อสลับวิดีโอกับแผนที่

> **เปิดแอป VPN ทิ้งไว้**
>
> Android อาจหยุดแอป VPN ในพื้นหลังเพื่อประหยัดแบตเตอรี่ ให้ยกเว้น ZeroTier หรือ Tailscale จากการเพิ่มประสิทธิภาพแบตเตอรี่ และเปิด VPN ไว้ตลอดเวลาที่บิน

รายละเอียดการตั้งค่าวิดีโอ โหมดหน่วงต่ำ และปัญหาที่พบบ่อย อยู่ในหน้า[QGroundControl](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/qgroundcontrol/)

## iPad, iPhone และอุปกรณ์อื่น: ใช้เบราว์เซอร์

เว็บอินเทอร์เฟซของ UAVcast-Pro ทำงานได้บนเบราว์เซอร์สมัยใหม่ทุกตัว บน iPad หรือโทรศัพท์ ให้เปิด `http://<drone-ip>` (ที่อยู่ VPN เมื่อใช้ 4G) แล้วใช้[แผนที่การบิน](https://docs.uavmatrix.com/th/uavcast-pro/flight-map/) ได้แก่ แผนที่สด HUD บนคอกพิท วิดีโอกล้อง อาร์ม/ปลดอาร์ม และ RTL วิดีโอในนั้นคือภาพตัวอย่างสด (WebRTC) ดังนั้นเบราว์เซอร์ต้องเข้าถึงพอร์ต 8889 บนโดรนได้

## ปัญหาที่พบบ่อย

| อาการ | วิธีแก้ |
| --- | --- |
| อากาศยานไม่เคยปรากฏผ่าน 4G | แอป VPN บนแท็บเล็ตปิดอยู่ หรือปลายทางใช้ IP ของ Wi-Fi ใช้ที่อยู่ VPN ของแท็บเล็ต |
| ใช้ได้จนกว่าหน้าจอจะดับ | Android หยุดแอป VPN ชั่วคราว ปิดการเพิ่มประสิทธิภาพแบตเตอรี่สำหรับแอปนี้ |
| เทเลเมทรีใช้ได้ แต่ไม่มีวิดีโอ | ตรวจ **เปิดใช้วิดีโอ** กล้อง และการตั้งค่าแหล่งวิดีโอใน QGroundControl |

Source: https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/android/
